import React from "react";
import styles from "../styles/CartModal.module.css";
import { useCustomeContextHook } from "../itemContext";

function CartModal() {
  const{total,handleReset,toggleModal,cartItem} = useCustomeContextHook()
  return (
    <div className={styles.cartModal}>
      <div className={styles.closeButton} onClick={toggleModal}>
        Close
      </div>
      <div className={styles.clearButton} onClick={handleReset}>
        Clear
      </div>
      <div className={styles.itemContainer}>
        
        {cartItem.map((item,index)=>(
          <div className={styles.cartCard} key={index}>
          <h1>{item.name}</h1>
          <h3>X {item.qnty}</h3>
          <h3> &#x20B9; {item.qnty*item.price}</h3>
        </div>
        ))}
        
      </div>
      <div className={styles.total}>
        <div className={styles.totalText}>Total</div>
        <div className={styles.totalPrice}> &#x20B9; {total}</div>
      </div>
    </div>
  );
}

export default CartModal;
