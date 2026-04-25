import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ListingForm({ onSubmit, initialData }) {
  const navigate = useNavigate();

  const [form, setForm] = useState(
    initialData || {
      location: "",
      price: "",
      squareFeet: "",  // ✅ Replaced description
      houseType: "Apartment",
    }
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSubmit(form);
      alert("Listing saved successfully!");
      navigate("/apply"); // Navigate to rental application page
    } catch (error) {
      alert("Failed to save listing. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-4 border rounded max-w-md mx-auto bg-white shadow"
    >
      <input
        name="location"
        value={form.location}
        onChange={handleChange}
        placeholder="Location (City, Area)"
        className="border p-2 w-full rounded"
        required
      />

      <input
        name="price"
        value={form.price}
        onChange={handleChange}
        placeholder="Price in ₹"
        type="number"
        className="border p-2 w-full rounded"
        required
      />

      <input
        name="squareFeet"
        value={form.squareFeet}
        onChange={handleChange}
        placeholder="Area in Square Feet"
        type="number"
        className="border p-2 w-full rounded"
        required
      />

      <select
        name="houseType"
        value={form.houseType}
        onChange={handleChange}
        className="border p-2 w-full rounded"
      >
        <option value="Apartment">Apartment</option>
        <option value="Cozy House">Cozy House</option>
        <option value="Villa">Villa</option>
        <option value="Family House">Family House</option>
        <option value="Townhouse">Townhouse</option>
        <option value="Cottage">Cottage</option>
        <option value="Penthouse">Penthouse</option>
      </select>

      <button
        type="submit"
        className="bg-blue-600 text-white font-semibold px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Save Listing
      </button>
    </form>
  );
}
