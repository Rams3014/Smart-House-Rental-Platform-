// src/pages/Home.js

import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { Link } from "react-router-dom";
import ListingCard from "../components/ListingCard";

export default function Home() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const unsubscribe = onSnapshot(
      collection(db, "listings"),
      (snapshot) => {
        const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        setListings(data);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching listings:", error);
        alert("Failed to load listings.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this listing?"
    );
    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "listings", id));
      alert("Listing deleted successfully.");
    } catch (err) {
      console.error("Error deleting listing:", err);
      alert("Failed to delete listing.");
    }
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      {/* Header with title + Add New button */}
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">🏡 House Listings</h1>

        {/* Only Add New link now */}
        <div className="flex">
          <Link
            to="/new"
            className="inline-block bg-gray-200 hover:bg-gray-300 text-black font-medium px-6 py-2 rounded-md shadow-sm transition duration-200"
          >
            Add New
          </Link>
        </div>
      </header>

      {/* Listings Grid */}
      {loading ? (
        <p>Loading listings...</p>
      ) : listings.length === 0 ? (
        <p className="text-gray-600">No houses available. Add a new listing!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {listings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
