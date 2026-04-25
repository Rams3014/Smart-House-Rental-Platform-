import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useNavigate, useParams } from "react-router-dom";
import ListingForm from "../components/ListingForm";

export default function EditListing() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    (async () => {
      const snap = await getDoc(doc(db, "listings", id));
      if (snap.exists()) setData(snap.data());
    })();
  }, [id]);

  const handleUpdate = async (form) => {
    await updateDoc(doc(db, "listings", id), form);
    navigate("/");
  };

  return data ? <ListingForm onSubmit={handleUpdate} initialData={data} /> : <p>Loading...</p>;
}
