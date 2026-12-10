import React, { useState } from "react";
import { createProperty } from "../../lib/propertyService";

const ListApartments = () => {
  const [title, setTitle] = useState("");
  const [address, setAddress] = useState("");
  const [price, setPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [parkingAvailable, setParkingAvailable] = useState(false);
  const [parkingSpace, setParkingSpace] = useState("");
  const [floorArea, setFloorArea] = useState("");
  const [furnishedStatus, setFurnishedStatus] = useState("unfurnished");
  const [description, setDescription] = useState("");
  const [propertyFeatures, setPropertyFeatures] = useState([]);
  const [town, setTown] = useState("");
  const [city, setCity] = useState("");
  const [propertyType, setPropertyType] = useState("apartment");
  const [mapUrl, setMapUrl] = useState("");

  const [imageFiles, setImageFiles] = useState([]);
  const [videoFiles, setVideoFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles(files);
  };

  const handleVideoChange = (e) => {
    const files = Array.from(e.target.files);
    setVideoFiles(files);
  };

  const handleFeatureChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setPropertyFeatures([...propertyFeatures, value]);
    } else {
      setPropertyFeatures(
        propertyFeatures.filter((feature) => feature !== value),
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !title ||
      !address ||
      !price ||
      !bedrooms ||
      !bathrooms ||
      !floorArea ||
      !description ||
      !town ||
      !city ||
      !propertyType ||
      imageFiles.length === 0
    ) {
      setError(
        "Please fill in all fields and upload at least one image. Video is optional.",
      );
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccessMessage("");

      await createProperty({
        mediaFolder: "apartments",
        imageFiles,
        videoFiles,
        propertyData: {
          title,
          address,
          price: Number(price),
          bedrooms: Number(bedrooms),
          bathrooms: Number(bathrooms),
          parking_available: parkingAvailable,
          parking_space: parkingSpace === "" ? null : Number(parkingSpace),
          floor_area: Number(floorArea),
          furnished_status: furnishedStatus,
          description,
          property_features: propertyFeatures,
          town,
          city,
          property_type: propertyType,
          map_url: mapUrl,
        },
      });

      setSuccessMessage("Apartment listed successfully!");
      setTitle("");
      setAddress("");
      setPrice("");
      setBedrooms("");
      setBathrooms("");
      setParkingAvailable(false);
      setParkingSpace("");
      setFloorArea("");
      setFurnishedStatus("unfurnished");
      setDescription("");
      setPropertyFeatures([]);
      setTown("");
      setCity("");
      setPropertyType("apartment");
      setMapUrl("");
      setImageFiles([]);
      setVideoFiles([]);
    } catch (err) {
      setError(
        err.message || "Failed to list the apartment. Please try again later.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold text-center mb-6">
        List a New Apartment
      </h2>

      {error && (
        <div className="bg-red-500 text-white p-3 mb-4 rounded">{error}</div>
      )}
      {successMessage && (
        <div className="bg-green-500 text-white p-3 mb-4 rounded">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Address */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Price */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Price
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Bedrooms */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Bedrooms
          </label>
          <input
            type="number"
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Bathrooms */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Bathrooms
          </label>
          <input
            type="number"
            value={bathrooms}
            onChange={(e) => setBathrooms(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Floor Area */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Floor Area (sq.ft)
          </label>
          <input
            type="number"
            value={floorArea}
            onChange={(e) => setFloorArea(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Parking space */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Parking Space
          </label>
          <input
            type="number"
            value={parkingSpace}
            onChange={(e) => setParkingSpace(e.target.value)}
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Furnished Status */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Furnished Status
          </label>
          <select
            value={furnishedStatus}
            onChange={(e) => setFurnishedStatus(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="unfurnished">Un-Furnished</option>
            <option value="furnished">Furnished</option>
            <option value="semiFurnished">Semi-Furnished</option>
          </select>
        </div>

        {/* Property Features */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Property Features
          </label>
          <div className="flex flex-wrap py-4 px-4">
            <label className="w-1/2">
              <input
                type="checkbox"
                value="attached-toilets"
                checked={propertyFeatures.includes("attached-toilets")}
                onChange={handleFeatureChange}
              />
              Attached Toilets
            </label>
            <label className="w-1/2">
              <input
                type="checkbox"
                value="ac-rooms"
                checked={propertyFeatures.includes("ac-rooms")}
                onChange={handleFeatureChange}
              />
              AC Rooms
            </label>
            <label className="w-1/2">
              <input
                type="checkbox"
                value="24-hour-security"
                checked={propertyFeatures.includes("24-hour-security")}
                onChange={handleFeatureChange}
              />
              24 Hour Security
            </label>
          </div>
        </div>

        {/* Town */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Town
          </label>
          <input
            type="text"
            value={town}
            onChange={(e) => setTown(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* City */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            City
          </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Property Type */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Property Type
          </label>
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="house">House</option>
            <option value="land">Land</option>
            <option value="hotel">Hotel</option>
            <option value="villa">Villa</option>
            <option value="apartment">Apartment</option>
          </select>
        </div>

        {/* Map URL */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Map URL
          </label>
          <input
            type="text"
            value={mapUrl}
            onChange={(e) => setMapUrl(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Image Upload */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Images (Select 5 or more)
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            required
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Image Previews */}
        <div className="form-group">
          {imageFiles.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mt-2">
              {imageFiles.map((file, index) => (
                <img
                  key={index}
                  src={URL.createObjectURL(file)}
                  alt={`Image preview ${index + 1}`}
                  className="w-full h-32 object-cover rounded-md"
                />
              ))}
            </div>
          )}
        </div>

        {/* Video Upload */}
        <div className="form-group">
          <label className="block text-sm font-medium text-gray-700">
            Videos (Optional)
          </label>
          <input
            type="file"
            accept="video/*"
            multiple
            onChange={handleVideoChange}
            className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="mt-2 space-y-1">
            {videoFiles.map((file, index) => (
              <div
                key={index}
                className="text-sm text-gray-600 p-2 bg-gray-100 rounded"
              >
                {file.name} ({(file.size / 1024 / 1024).toFixed(2)}MB)
              </div>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <svg
                className="w-5 h-5 mr-3 -ml-1 text-white animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Listing...
            </div>
          ) : (
            "List Apartment"
          )}
        </button>
      </form>
    </div>
  );
};

export default ListApartments;
