import "./Dashboard.css";
import { Link, useNavigate } from "react-router-dom";
import GetData from "../../components/getData/GetData";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  return (
    <div>
      <div className="dashboard-container">
        <div className="top-container">
          <h1>Welcome to Dashboard </h1>
          <button className="logout-Btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="create">
          <Link to="/CandU" className="createBtn">
            Create
          </Link>
          <ToastContainer />
        </div>
        <div className="data">
          <GetData />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
