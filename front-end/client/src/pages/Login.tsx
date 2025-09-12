import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../components/Auth/LoginForm";
import { AuthContext } from "../context/AuthContext";
import styles from "./Login.module.css";

const Login: React.FC = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSuccess = () => {
    login();
    navigate("/dashboard");
  };

  return (
    <div className={styles.container}>
      <LoginForm onSuccess={handleSuccess} />
    </div>
  );
};

export default Login;
