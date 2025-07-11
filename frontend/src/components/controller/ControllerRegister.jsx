import axios from "axios";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import RegisterForm from "../../pages/register/RegisterForm";

import "react-toastify/dist/ReactToastify.css";

const ControllerRegister = () => {
  const navigate = useNavigate();

  const initialValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(/[A-Z]/, "Must contain at least one uppercase letter")
      .matches(/[@$!%*?&]/, "Must contain at least one special character")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Confirm password is required"),
  });

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const { name, email, password } = values;

      
      await axios.post("http://localhost:4000/auth/register", {
        name,
        email,
        password,
      });

      toast.success("Registration successful!", { position: "top-right" });

      setTimeout(() => navigate("/login"), 2000);
      resetForm();
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed.", {
        position: "top-right",
      });
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <ToastContainer />
      <RegisterForm
        handleSubmit={handleSubmit}
        validationSchema={validationSchema}
        initialValues={initialValues}
      />
    </div>
  );
};

export default ControllerRegister;
