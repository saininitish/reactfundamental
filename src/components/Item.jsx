import React from "react";
import { useCart } from "../Context/Cart";

const Item = (props) => {
  const cart =  useCart();
  console.log(cart)
    
  return (
    <>
    <div className="cont">
    <div className="item-cart">
      <h4>{props.name}</h4>

      <p>Price: ${props.price}</p>
      <button onClick={()=>cart.setitems([...cart.items,{name:props.name, price:props.price},])}
      >
        Add To Cart
      </button>
    </div>
    </div>
    </>
  );
};

export default Item;
