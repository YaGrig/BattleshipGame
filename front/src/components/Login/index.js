import React, { useCallback, useEffect, useState } from "react";
import { usersApi } from "../../api/userApi";
import styles from "./index.module.scss";
import { useUser } from "../../context/user-context";
import { useSocketConnections } from "../../api/io";
import Button from "../Button";
import Input from "../Input";
import Modal from "../Modal";

const Login = ({ handleModal }) => {
  const { currentUser, setCurrentUser } = useUser();
  const { authentificate } = useSocketConnections();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!currentUser) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [currentUser]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const res = await usersApi.createUser({ userName, password });

      authentificate(res.data.user.userId);
      setCurrentUser(res.data.user);
      handleModal(false);
    },
    [authentificate, handleModal, password, setCurrentUser, userName]
  );

  return (
    <Modal>
      <h2>Login</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formElement}>
          <label htmlFor="userName">userName:</label>
          <Input
            type="text"
            id="userName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
        </div>
        <div className={styles.formElement}>
          <label htmlFor="password">Password:</label>
          <Input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <Button type="submit">Login</Button>
      </form>
    </Modal>
  );
};

export default Login;
