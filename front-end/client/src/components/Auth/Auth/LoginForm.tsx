import React, { useState } from "react";
import { TextField, Button, Typography } from "@mui/material";
import axios, { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import styles from "./LoginForm.module.css";

interface ErrorResponse {
  error?: string;
  errors?: { msg: string }[];
}

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post<{ token: string }>(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );
      localStorage.setItem("token", response.data.token);
      navigate("/dashboard");
    } catch (err) {
      const error = err as AxiosError<ErrorResponse>;
      setError(error.response?.data?.error || "Erreur lors de la connexion");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Typography variant="h5">Connexion</Typography>
      <TextField
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
        margin="normal"
        className={styles.input}
      />
      <TextField
        label="Mot de passe"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
        margin="normal"
        className={styles.input}
      />
      {error && (
        <Typography color="error" className={styles.error}>
          {error}
        </Typography>
      )}
      <Button
        type="submit"
        variant="contained"
        fullWidth
        className={styles.button}
      >
        Se connecter
      </Button>
    </form>
  );
};

export default LoginForm;
