import styles from "./index.module.scss";

const Button = ({ type, children, onClick }) => {
  return (
    <button type={type} onClick={onClick && onClick} className={styles.btn}>
      {children}
    </button>
  );
};

export default Button;
