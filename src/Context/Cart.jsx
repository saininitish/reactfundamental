import { createContext,useState,useContext } from "react";

 export const CardContext = createContext(null);
 export const useCart = ()=>{
     const cart = useContext(CardContext);
     return cart;
 }
export const CartProvider = (props)=>{
    const [items,setitems]=useState([])
    return(
        <CardContext.Provider value={{items,setitems}}>
            {props.children}

     </CardContext.Provider>  
  )
}