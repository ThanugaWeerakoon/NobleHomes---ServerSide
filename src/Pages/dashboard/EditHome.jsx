import React, { useState } from "react";
import { updateProperty } from "../../lib/propertyService";

const EditHome = ({ home, onUpdated, onClose }) => {
  const [title, setTitle] = useState(home.title ?? "");
  const [address, setAddress] = useState(home.address ?? "");
  const [price, setPrice] = useState(home.price ?? "");
  const [bedrooms, setBedrooms] = useState(home.bedrooms ?? "");
  const [bathrooms, setBathrooms] = useState(home.bathrooms ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const updated = await updateProperty(home.id, {
        title,
        address,
        price: price === "" ? null : Number(price),
        bedrooms: bedrooms === "" ? null : Number(bedrooms),
        bathrooms: bathrooms === "" ? null : Number(bathrooms),
      });
      onUpdated?.(updated);
      onClose();
    } catch (err) {
      setError(err.message || "Error updating property.");
    } finally {
      setSaving(false);
    }
  };

  const formatPriceInput = (value) => {
    if (value === "" || value === null || value === undefined) return "";
    const strValue = value.toString().replace(/,/g, "");
    const numericValue = Number(strValue);
    if (isNaN(numericValue)) return "";
    return numericValue.toLocaleString("en-LK");
  };

  return (
    <div className="modal fixed inset-0 flex justify-center items-center bg-gray-500 bg-opacity-50 z-50">
      <div className="modal-content bg-white p-6 rounded-lg shadow-lg w-1/3">
        <h3 className="text-2xl font-bold mb-4">Edit Property</h3>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleUpdate}>
          <div className="mb-4">
            <label className="block">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block">Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block font-medium mb-1">Price</label>
            <input
              type="text"
              value={formatPriceInput(price)}
              onChange={(e) => {
                const rawValue = e.target.value.replace(/,/g, "");
                if (!isNaN(rawValue)) {
                  setPrice(rawValue);
                }
              }}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="Enter price"
              required
            />
          </div>

          {home.property_type !== "land" && (
            <>
              <div className="mb-4">
                <label className="block">Bedrooms</label>
                <input
                  type="number"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>

              <div className="mb-4">
                <label className="block">Bathrooms</label>
                <input
                  type="number"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded"
                />
              </div>
            </>
          )}

          <div className="flex justify-between">
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-500 text-white p-2 rounded disabled:opacity-60"
            >
              {saving ? "Updating..." : "Update"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-500 text-white p-2 rounded"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditHome;
