import Ship from "../../Ship";
import styles from "./index.module.scss";


const ShipItem = ({ size, count }) => (
  <div className={styles.figure}>
    <Ship size={size} id={size} />
    <span className={styles.count}>× {count}</span>
  </div>
);

export default ShipItem;
