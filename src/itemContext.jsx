import { createContext, useContext, useState } from "react";
import CartModal from "./components/CartModal";

// => Create Context
const itemContext = createContext();

// => Consume Context
// !! create a custom hook that consume context
  function useCustomeContextHook(){
    const value = useContext(itemContext)
    return value;
  }

// => Provider
// !! create a custom provider
function CustomContexProvider(props){
    const [total, setTotal] = useState(0);
    const [item, setItem] = useState(0);
    const[showCart,setShowCart] = useState(false)
    const [cartItem,setCartItem] = useState([])

    // => Update logic
    const handleAdd = (itemData) => {
        setTotal(total+itemData.price)
        setItem(item+1)
        let itemPosn = cartItem.findIndex((item) => item.id === itemData.id )
        if(itemPosn === -1){
            setCartItem([...cartItem,{...itemData,qnty:1}]);

        }else{
            setCartItem(cartItem.map((item,index)=>index === itemPosn ? {...item,qnty:item.qnty+1} :  item))
            // cartItem[itemPosn].qnty++; //!(Not recommended as React state should be treated as immutable.)
            // setCartItem(cartItem);
        }
        
    };

    const handleRemove = (itemData) => {
        if(total <= 0){
        return;
        }
        console.log(cartItem);
        
        let itemPosn = cartItem.findIndex((item) => item.id === itemData.id );
        if(itemPosn === -1){
            return;
        }else{
            if(cartItem[itemPosn].qnty == 1){
                setCartItem(cartItem.filter((item)=> item.id !== itemData.id))
            }else{
                setCartItem(cartItem.map((item,index)=>index === itemPosn ? {...item,qnty:item.qnty-1} :  item))
                // cartItem[itemPosn].qnty--;
                // setCartItem(cartItem);
            }
            
        }
        setTotal(total-itemData.price)
        setItem(item-1)
    };

    const clear = () => {
        setTotal(0)
        setItem(0)
        setCartItem([])
    };

    const toggleModal = ()=>{
        setShowCart(!showCart)
    }
   
    return (
        <itemContext.Provider  value={{total,item,handleAdd,handleRemove,clear,toggleModal,cartItem}}>
            {showCart && <CartModal/>}
            {props.children}
        </itemContext.Provider>
    )
}
export {useCustomeContextHook};
export default CustomContexProvider;