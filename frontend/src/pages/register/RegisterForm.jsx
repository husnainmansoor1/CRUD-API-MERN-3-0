import { Formik, Form, Field, ErrorMessage } from "formik";
import Button from "../../components/Button";
import { Link } from "react-router-dom";

import "./RegisterForm.css";

const RegisterForm = ({ initialValues, validationSchema, handleSubmit }) => {
  return (
    <div className="register-container">
      <h2 className="register-title">Register</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form className="form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <Field type="text" id="name" name="name" />
            <ErrorMessage name="name" component="div" className="error" />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <Field type="email" id="email" name="email" />
            <ErrorMessage name="email" component="div" className="error" />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <Field type="password" id="password" name="password" />
            <ErrorMessage name="password" component="div" className="error" />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <Field
              type="password"
              id="confirmPassword"
              name="confirmPassword"
            />
            <ErrorMessage
              name="confirmPassword"
              component="div"
              className="error"
            />
          </div>

          <Button type="submit">Register</Button>
          <Link to="/login" className="login-route">
            Login
          </Link>
        </Form>
      </Formik>
    </div>
  );
};

export default RegisterForm;
