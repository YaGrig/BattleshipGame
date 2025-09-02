import styles from "./index.module.scss";
import { Account } from "./Account";

export const Header = () => {
  return (
    <div className={styles.header}>
      <Account />
    </div>
  );
};
