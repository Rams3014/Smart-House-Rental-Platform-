import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NewListing from "./pages/NewListing";
import EditListing from "./pages/EditListing";
import RentalApplication from "./pages/RentalApplication";
import "./App.css";

export default function App() {
  // State to keep track of which image is selected
  const [selectedDescription, setSelectedDescription] = useState("");

  // Data for images + descriptions
  const images = [
    {
      src: "/images/apart.jpeg",
      alt: "Apartment",
      description: "Modern apartment with city views, 2 bedrooms, 1 bath.",
    },
    {
      src: "/images/cozy.jpg",
      alt: "Cozy House",
      description: "Warm and inviting cozy house with a beautiful garden.",
    },
    {
      src: "/images/villa.jpg",
      alt: "Villa",
      description: "Luxurious villa with a pool and spacious living areas.",
    },
    {
      src: "/images/familyhouse.jpg",
      alt: "Family House",
      description: "Perfect family house located near schools and parks.",
    },
  ];

  return (
    <Router>
      <div className="App">
        {/* Header with rounded images */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1rem",
            flexWrap: "wrap",
            margin: "20px 0",
          }}
        >
          {images.map((img, idx) => (
            <img
              key={idx}
              src={img.src}
              alt={img.alt}
              className="round-image"
              style={{ cursor: "pointer", border: selectedDescription === img.description ? "3px solid #00796b" : "2px solid #d1d5db" }}
              onClick={() => setSelectedDescription(img.description)}
            />
          ))}
        </div>

        {/* Show description when an image is clicked */}
        {selectedDescription && (
          <p
            style={{
              textAlign: "center",
              fontFamily: "'Rubik', sans-serif",
              fontSize: "1.1rem",
              color: "#004d40",
              marginBottom: "1.5rem",
            }}
          >
            {selectedDescription}
          </p>
        )}

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<NewListing />} />
          <Route path="/edit/:id" element={<EditListing />} />
          <Route path="/apply" element={<RentalApplication />} />
        </Routes>
      </div>
    </Router>
  );
}
