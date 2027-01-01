import React, { useEffect } from "react";
import { useAuthContext } from "../context/AuthProvider";
import useApi from "../../shared/useApi";

const Profile = () => {
  const authContext = useAuthContext();
  const api = useApi();

  async function fetchProfile() {
    const res = await api.get("/auth/me");

    authContext.setUser(res.data.data.user);
    console.log(res);
    
  }

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <div>
      {authContext.user?.name} <br />
      {authContext.user?.email}
    </div>
  );
};

export default Profile;
