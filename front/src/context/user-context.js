import React, { createContext, useContext, useEffect, useState } from "react";
import { usersApi } from "../api/userApi";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState({});
  const [isPlayerOne, setIsPlayerOne] = useState(false);
  useEffect(() => {
    const loadUser = async () => {
      try {
        const sessionUser = await usersApi.getCurrentUser();
        setCurrentUser(sessionUser?.data ?? {});
      } catch (error) {
        console.log(error);
      }
    };
    loadUser();
  }, []);

  const handleLogout = async () => {
    await usersApi.logout();
    setCurrentUser({});
  };

  return (
    <UserContext.Provider
      value={{
        currentUser,
        handleLogout,
        setCurrentUser,
        setIsPlayerOne,
        isPlayerOne,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  return useContext(UserContext);
};
