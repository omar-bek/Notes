import { ArrowLeftIcon } from "lucide-react";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error("All field are required");
      return;
    }
    setLoading(true);
    try {
      const formDate = {
        title,
        content,
      };
      const res = await fetch("http://localhost:5000/api/notes", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formDate),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "something went wrong");
      }
      toast.success("Note successfully created");
      setContent("");
      setTitle("");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-300">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={"/"} className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" />
            Back to notes
          </Link>
          <div className="card bg-base-200">
            <div className="card-body">
              <h1 className="card-title text-2xl mb-4"> create new note</h1>
              <form onSubmit={handleSubmit}>
                <div className="form-control mb-4 w">
                  <label className="label">
                    <span className="label-text">TItle</span>
                  </label>
                  <Toaster />
                  <input
                    type="text"
                    name="title"
                    placeholder="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="input input-bordered"
                  />
                  <label className="label">
                    <span className="label-text">Note Content</span>
                  </label>
                  <textarea
                    name="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="textarea textarea-bordered mt-4 h-32"
                  ></textarea>
                  <div className="card-actions justify-end">
                    <button
                      className="btn btn-secondary m-4"
                      disabled={loading}
                    >
                      {loading ? "Creating ..." : "Create Note"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
