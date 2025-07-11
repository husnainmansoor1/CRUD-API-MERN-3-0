import React from "react";
import "./Button.css"; // Optional CSS file for styling

const Button = ({ type='button',children }) => {
  return <button type={type} className="custom-button">{children}</button>;
};

export default Button;
