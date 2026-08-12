import React from "react";
// import React, { useContext} from "react";
import styles from "../styles/ItemCard.module.css";
import { useCustomeContextHook } from "../itemContext";
// import { itemContext } from "../itemContext";

function ItemCard({ id,name, price }) {

  const {handleAdd,handleRemove} = useCustomeContextHook()

  // const {total,item,setTotal,setItem} = useCustomeContextHook()
  // ? move below logic into context file
  // const handleAdd = () => {
  //   setTotal(total+price)
  //   setItem(item+1)
  // };

  // const handleRemove = () => {
  //   if(total <= 0){
  //     return;
  //   }
  //   setTotal(total-price)
  //   setItem(item-1)
  // };

  return (
    <div className={styles.itemCard}>
      <div className={styles.itemName}>{name}</div>
      <div className={styles.itemPrice}>&#x20B9; {price}</div>
      <div className={styles.itemButtonsWrapper}>
        <button className={styles.itemButton} onClick={() => handleAdd({ id,name, price })}>
          Add
        </button>
        <button className={styles.itemButton} onClick={() => handleRemove({ id,name, price })}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default ItemCard;
