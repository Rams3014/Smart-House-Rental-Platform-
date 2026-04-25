// src/components/ListingCard.js

import React from "react";
import { Link } from "react-router-dom";

export default function ListingCard({ listing, onDelete }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: 20,
        borderRadius: 8,
        marginBottom: 20,
        backgroundColor: "#f9f9f9",
      }}
    >
      <h2>{listing.location}</h2>

      <p>
        <strong>Price:</strong> ₹{listing.price}
      </p>

      <p>
        <strong>Area:</strong> {listing.squareFeet} sq.ft
      </p>

      <p>
        <strong>Type:</strong> {listing.houseType}
      </p>

      <div style={{ display: "flex", gap: "10px", marginTop: 10 }}>
        <Link
          to={`/edit/${listing.id}`}
          style={{
            padding: "6px 12px",
            backgroundColor: "#ffc107",
            color: "#000",
            textDecoration: "none",
            borderRadius: 4,
          }}
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(listing.id)}
          style={{
            padding: "6px 12px",
            backgroundColor: "#dc3545",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
