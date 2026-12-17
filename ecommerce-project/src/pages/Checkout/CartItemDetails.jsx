import axios from 'axios';
import { useState } from 'react';
import { FormatMoney } from "../../utils/Money";

export function CartItemDetails({cartItem, loadCart}) {
  const [quantity, setQuantity] = useState(cartItem.quantity);
  const [isUpdating, setIsUpdating] = useState(false);
  const deleteCartItem = async() => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`)

    await loadCart();
  }

  const UpdateCartItemQuantity = async() => {
    if(quantity > 0 ){
      await axios.put(`/api/cart-items/${cartItem.productId}`,{
        quantity: quantity
      })

      await loadCart();

    }else {
      alert("Quantity must be greater than 0");
    }
    
  }

  const UpdateQuantity = async () => {
    if(!isUpdating) {
      setIsUpdating(true);
    }else{
       await UpdateCartItemQuantity();
       setIsUpdating(false);
    }
  }

  const NewQuantity = (event) => {
    setQuantity(Number(event.target.value));
  }

  const EnterKey = async (event) => {
    if(event.key === 'Enter'){
      await UpdateQuantity();
    }
  }

  
  return (
    <>
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          {FormatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:{" "}
             <input type="text" value={quantity} onChange={NewQuantity} style={{width: "50px", display: !isUpdating ? "none" : "inline"}}  onKeyDown={EnterKey}/>
             {!isUpdating && <span className="quantity-label">{cartItem.quantity}</span>}
          </span>
          <span className="update-quantity-link link-primary" onClick={UpdateQuantity}>{!isUpdating ? "Update" : "Save"}</span>
          <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>Delete</span>
        </div>
      </div>
    </>
  );
}
