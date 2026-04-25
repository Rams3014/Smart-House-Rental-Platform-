import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import ListingForm from "../components/ListingForm";

export default function NewListing() {
  const navigate = useNavigate();

  const handleAdd = async (form) => {
    await addDoc(collection(db, "listings"), form);
    navigate("/");
  };

  return <ListingForm onSubmit={handleAdd} />;
}
