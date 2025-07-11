import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link } from "react-router-dom";
import Button from "../../components/Button";

import "./LoginUser.css";

const LoginUser = ({ initialValues, validationSchema, handleSubmit }) => {
  return (
    <div>
      <div className="login-container">
        <h2>Login</h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="form">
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

            <Button type="submit">Login</Button>
            <Link to="/register" className="register-route">
              Register
            </Link>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default LoginUser;
