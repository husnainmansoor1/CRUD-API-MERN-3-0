import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import LoginUser from "../../pages/login/LoginUser";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

const ControllerLogin = () => {
  const navigate = useNavigate();

  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const res = await axios.post("http://localhost:4000/auth/login", values);
      const token = res.data.token;

      // Store token in localStorage
      localStorage.setItem("authToken", token);

      toast.success("Login successful!", { position: "top-right" });

      //  Redirect to home page after 1.5 seconds
      setTimeout(() => navigate("/"), 1500);

      //  Clear the form
      resetForm();
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed.", {
        position: "top-right",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <ToastContainer />
      <LoginUser
        handleSubmit={handleSubmit}
        validationSchema={validationSchema}
        initialValues={initialValues}
      />
    </div>
  );
};

export default ControllerLogin;
