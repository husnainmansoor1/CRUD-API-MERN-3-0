import { useEffect, useState } from "react";
import axios from "axios";
import GetCard from "./GetCard";

import "./GetData.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const GetData = () => {
  const [dataList, setDataList] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("authToken");

      if (!token) {
        toast.error("You must be logged in to view data.", {
          position: "top-right",
        });
        navigate("/login"); 
        return;
      }

      try {
        const res = await axios.get("http://localhost:4000/dash", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setDataList(res.data);
      } catch (err) {
        console.error("Error fetching data:", err);
        toast.error("Unauthorized or failed to fetch data.", {
          position: "top-right",
        });
        navigate("/login"); 
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <div className="get-Container">
        {dataList.map((item, index) => (
          <div className="Card-show" key={index}>
            <GetCard
              id={item._id}
              author={item.author}
              title={item.title}
              description={item.description}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GetData;
