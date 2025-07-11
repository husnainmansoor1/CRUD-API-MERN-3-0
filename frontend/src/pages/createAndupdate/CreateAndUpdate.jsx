import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./CreateandUpdate.css";

const CreateandUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  const isEdit = Boolean(id); // returns true if editing

  // Fetch data for editing
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          toast.error("You must be logged in.");
          navigate("/login");
          return;
        }

        const res = await axios.get(`http://localhost:4000/data/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const { author, title, description } = res.data;
        setAuthor(author || "");
        setTitle(title || "");
        setBody(description || "");
      } catch (err) {
        toast.error("Error fetching data to edit.", {
          position: "top-right",
        });
        console.error("Fetch Error:", err.message);
      }
    };

    if (isEdit) fetchData();
  }, [id, isEdit, navigate]);

  // Submit handler for create or update
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!author.trim() || !title.trim() || !body.trim()) {
      toast.error("Please fill out all fields", {
        position: "top-right",
      });
      return;
    }

    const token = localStorage.getItem("authToken");
    const config = {
      headers: { Authorization: `Bearer ${token}` },
    };

    try {
      setLoading(true);

      if (isEdit) {
        await axios.put(
          `http://localhost:4000/data/${id}`,
          { author, title, description: body },
          config
        );
        toast.success("Data updated successfully!", {
          position: "top-right",
        });
      } else {
        await axios.post(
          "http://localhost:4000/data",
          { author, title, description: body },
          config
        );
        toast.success("Data added successfully!", {
          position: "top-right",
        });
      }

      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      toast.error("Failed to submit. See console for details.", {
        position: "top-right",
      });
      console.error("Submission Error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="createContainer">
      <ToastContainer />
      <h1 className="context">
        {isEdit ? "Update User Information" : "Create User Information"}
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="form-Data">
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            className="title-Data"
            placeholder="Enter your Author"
            value={author}
            maxLength="50"
            onChange={(e) => setAuthor(e.target.value)}
          />

          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            className="title-Data"
            placeholder="Enter your Title"
            value={title}
            maxLength="50"
            onChange={(e) => setTitle(e.target.value)}
          />

          <label htmlFor="textarea">Description</label>
          <textarea
            id="textarea"
            className="textarea"
            placeholder="Enter your Description"
            value={body}
            maxLength="100"
            onChange={(e) => setBody(e.target.value)}
          />

          <button className="add-Btn" disabled={loading}>
            {loading ? "Please wait..." : isEdit ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateandUpdate;
