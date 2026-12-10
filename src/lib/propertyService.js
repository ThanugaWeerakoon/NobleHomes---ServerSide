import { PROPERTY_MEDIA_BUCKET, supabase } from "./supabaseClient";

const sanitizeFileName = (name) =>
  name.replace(/[^a-zA-Z0-9._-]/g, "_");

const extractStoragePath = (publicUrl) => {
  const marker = `/storage/v1/object/public/${PROPERTY_MEDIA_BUCKET}/`;
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return null;
  return decodeURIComponent(publicUrl.slice(idx + marker.length));
};

/**
 * Upload an array of File objects to the property-media Supabase Storage bucket
 * and return their paths and public URLs.
 */
export async function uploadPropertyMedia(files, folder, userId) {
  if (!files || files.length === 0) {
    return { paths: [], publicUrls: [] };
  }

  const paths = [];
  const publicUrls = [];

  for (const file of files) {
    const safeName = sanitizeFileName(file.name);
    const uniqueId =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID().slice(0, 8)
        : Math.random().toString(36).slice(2, 10);
    const filePath = `${userId}/${folder}/${Date.now()}_${uniqueId}_${safeName}`;

    const { data, error } = await supabase.storage
      .from(PROPERTY_MEDIA_BUCKET)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      if (paths.length > 0) {
        await supabase.storage.from(PROPERTY_MEDIA_BUCKET).remove(paths);
      }
      throw error;
    }

    paths.push(data.path);
    const { data: urlData } = supabase.storage
      .from(PROPERTY_MEDIA_BUCKET)
      .getPublicUrl(data.path);
    publicUrls.push(urlData.publicUrl);
  }

  return { paths, publicUrls };
}

/**
 * Upload property images/videos and insert a new record into public.properties.
 */
export async function createProperty({
  propertyData,
  imageFiles = [],
  videoFiles = [],
  mediaFolder = "homes",
}) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("You must be signed in to list a property.");
  }

  const uploadedImages = await uploadPropertyMedia(
    imageFiles,
    `${mediaFolder}/images`,
    user.id
  );

  let uploadedVideos = { paths: [], publicUrls: [] };
  try {
    uploadedVideos = await uploadPropertyMedia(
      videoFiles,
      `${mediaFolder}/videos`,
      user.id
    );

    const { data, error } = await supabase
      .from("properties")
      .insert([
        {
          ...propertyData,
          user_id: user.id,
          image_urls: uploadedImages.publicUrls,
          video_urls: uploadedVideos.publicUrls,
        },
      ])
      .select()
      .single();

    if (error) {
      throw error;
    }

    return data;
  } catch (err) {
    const allUploadedPaths = [
      ...uploadedImages.paths,
      ...uploadedVideos.paths,
    ];
    if (allUploadedPaths.length > 0) {
      await supabase.storage
        .from(PROPERTY_MEDIA_BUCKET)
        .remove(allUploadedPaths);
    }
    throw err;
  }
}

export async function fetchProperties() {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function updateProperty(id, updates) {
  const { data, error } = await supabase
    .from("properties")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function deleteProperty(property) {
  const { error } = await supabase
    .from("properties")
    .delete()
    .eq("id", property.id);

  if (error) {
    throw error;
  }

  const mediaUrls = [
    ...(property.image_urls ?? []),
    ...(property.video_urls ?? []),
  ];
  const pathsToRemove = mediaUrls
    .map(extractStoragePath)
    .filter(Boolean);

  if (pathsToRemove.length > 0) {
    await supabase.storage
      .from(PROPERTY_MEDIA_BUCKET)
      .remove(pathsToRemove);
  }
}
