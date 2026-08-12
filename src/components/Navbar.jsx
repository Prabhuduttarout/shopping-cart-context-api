import React from "react";
// import React, { useContext } from "react";
import styles from "../styles/Total.module.css";
// import { itemContext } from "../itemContext";
import { useCustomeContextHook } from "../itemContext";

function Navbar() {
  // const {total,item} = useContext(itemContext)
const{total,item,handleReset,toggleModal} = useCustomeContextHook()
  return (
    <div className={styles.container}>
      <h1>Total : &#x20B9; {total}</h1>
      <h1>Items: {item}</h1>
      <button className={styles.itemButton} onClick={toggleModal} >Cart</button>
      <button className={styles.itemButton} onClick={handleReset} >Reset</button>
    </div>
  );
}

export default Navbar;
