import styles from "../styles/Item.module.css";
import ItemCard from "./ItemCard";
import cartItems from "../data/itemData"

function Items() {
  // console.log(cartItems);
  
  return (
    <div className={styles.wrapper}>
      {cartItems.map((item,index)=>(
          <ItemCard key={item.id} id={item.id} name={item.name} price={item.price} />
      ))}
      
    </div>
  );
}

export default Items;
