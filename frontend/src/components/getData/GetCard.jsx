import axios from "axios";
import "./GetCard.css";
import { Link, useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

const GetCard = ({ author, title, id, description }) => {
  const navigate = useNavigate();

  const handleDeleteBtn = async () => {
    const token = localStorage.getItem("authToken");

    try {
      await axios.delete(`http://localhost:4000/dash/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Deleted Successfully", { position: "top-right" });

      // Redirect or refresh
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      console.error("Deletion Error:", err.message);
      toast.error("Failed to delete. Check console for error.", {
        position: "top-right",
      });
    }
  };

  return (
    <div className="get-Card">
      <div className="id">
        <div className="btn-top">
          <Link to={`/edit/${id}`} className="btn-edit">
            Edit
          </Link>
          <button onClick={handleDeleteBtn} className="btn-Delete">
            Delete
          </button>
        </div>
      </div>

      <h3 className="author">
        <b style={{ color: "black", fontSize: "20px" }}>Author:</b> {author}
      </h3>
      <h3 className="title">
        <b style={{ color: "black", fontSize: "20px" }}>Title:</b> {title}
      </h3>
      <p className="discription">
        <b style={{ color: "black", fontSize: "20px" }}>Description:</b>{" "}
        {description}
      </p>
    </div>
  );
};

export default GetCard;
