import React, { useState } from "react";
import { TextField, Button, Typography } from "@mui/material";
import axios, { AxiosError } from "axios";
import styles from "./ProfileSettings.module.css";

const ProfileSettings: React.FC = () => {
  const [oldPassword, setOldPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.put(
        "http://localhost:5000/api/profile/password",
        { oldPassword, newPassword },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setSuccess("Mot de passe mis à jour");
      setOldPassword("");
      setNewPassword("");
    } catch (err) {
      const error = err as AxiosError<{ error?: string }>;
      setError(error.response?.data?.error || "Erreur lors de la mise à jour");
    }
  };

  return (
    <form className={styles.form} onSubmit={handlePasswordChange}>
      <TextField
        label="Ancien mot de passe"
        type="password"
        value={oldPassword}
        onChange={(e) => setOldPassword(e.target.value)}
        fullWidth
        className={styles.input}
      />
      <TextField
        label="Nouveau mot de passe"
        type="password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        fullWidth
        className={styles.input}
      />
      {error && (
        <Typography color="error" className={styles.error}>
          {error}
        </Typography>
      )}
      {success && (
        <Typography color="success" className={styles.success}>
          {success}
        </Typography>
      )}
      <Button type="submit" variant="contained" className={styles.button}>
        Changer le mot de passe
      </Button>
    </form>
  );
};

export default ProfileSettings;
