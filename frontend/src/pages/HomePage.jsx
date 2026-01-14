import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Navbar from "../component/Navbar";
import RateLimitedUI from "../component/RateLimitedUI";
import NoteCard from "../component/NoteCard.jsx";

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoadind] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/notes");
        const data = await res.json();
        console.log(data);
        setNotes(data);
        setIsRateLimited(false);
        if (res.status === 429) {
          setIsRateLimited(true);
        }
      } catch (error) {
        console.log("error fetching data");
        console.log(error);
      } finally {
        setLoadind(false);
      }
    };
    fetchNotes();
  }, []);
  return (
    <div className="min-h-screen">
      <Toaster />
      <Navbar />
      {isRateLimited && <RateLimitedUI />}
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && (
          <div className="text-center text-primary py-10">loading...</div>
        )}
        {notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-2 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <div>
                <NoteCard key={note._id} note={note} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
