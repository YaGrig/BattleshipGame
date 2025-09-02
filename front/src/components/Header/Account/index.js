import { useCallback } from "react";
import { useSocketConnections } from "../../../api/io";
import { useUser } from "../../../context/user-context";
import styles from "./index.module.scss";
import { GAME_STATUSES } from "../../../constants";
import { ACCOUNT_OPTIONS } from "./constants";
import profileImg from "../../../assets/images/profile.png";
import Button from "../../Button";

export const Account = () => {
  const { currentUser, handleLogout } = useUser();
  const { setGameStatus } = useSocketConnections();

  const logout = useCallback(() => {
    handleLogout();
    setGameStatus(GAME_STATUSES.NONE);
  }, [handleLogout, setGameStatus]);

  return (
    <div className={styles.account}>
      <img src={profileImg} alt="profile" />
      {Object.keys(currentUser).length > 0 && (
        <Button onClick={logout}>{ACCOUNT_OPTIONS.LOGOUT}</Button>
      )}
    </div>
  );
};
