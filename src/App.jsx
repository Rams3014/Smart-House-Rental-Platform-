import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NewListing from "./pages/NewListing";
import EditListing from "./pages/EditListing";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<NewListing />} />
        <Route path="/edit/:id" element={<EditListing />} />
      </Routes>
    </Router>
  );
}
