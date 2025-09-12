import React from "react";
import { Typography } from "@mui/material";
import ProfileSettings from "../components/Profile/ProfileSettings";
import styles from "./Profile.module.css";

const Profile: React.FC = () => {
  return (
    <div className={styles.container}>
      <Typography variant="h4">Profil</Typography>
      <ProfileSettings />
    </div>
  );
};

export default Profile;
