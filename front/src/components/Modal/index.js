import styles from "./index.module.scss";

const Modal = ({ children }) => {
  return (
    <>
      <div className={styles.overlay}></div>
      <div className={styles.modal}>{children}</div>
    </>
  );
};

export default Modal;
