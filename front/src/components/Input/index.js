import styles from "./index.module.scss";

const Input = ({ children, placeholder, type, onChange }) => {
  return (
    <input
      placeholder={placeholder}
      type={type}
      onChange={onChange}
      className={styles.input}
    >
      {children}
    </input>
  );
};

export default Input;
