import { NavLink } from 'react-router';
import './header.css'
import SearchIcon from '../assets/images/icons/search-icon.png';
import CartIcon from '../assets/images/icons/cart-icon.png';
import WhiteLogo from '../assets/images/logo-white.png';
import { useState } from 'react';
import MobileLogo from '../assets/images/mobile-logo-white.png';
import { useNavigate } from 'react-router';

export function Header({ cart }) {
  const navigate = useNavigate();
  const [Text, setText] = useState(' ');

  let totalQuantity = 0;

  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  })

  const getText = (event) => {
    setText(event.target.value);
  }

  const navigation = () => {
    console.log(Text);
    navigate(`/?search=${Text}`);
  }
  return(
    <>
      <div className="header">
        <div className="left-section">
          <NavLink to="/" className="header-link">
            <img className="logo" src={WhiteLogo} />
            <img className="mobile-logo" src={MobileLogo} />
          </NavLink>
        </div>

        <div className="middle-section">
          <input className="search-bar" value={Text} onChange={getText} type="text" placeholder="Search" />

          <button className="search-button">
            <img className="search-icon" onClick={navigation} src={SearchIcon} />
          </button>
        </div>

        <div className="right-section">
          <NavLink className="orders-link header-link" to="/orders">
            <span className="orders-text">Orders</span>
          </NavLink>

          <NavLink className="cart-link header-link" to="/checkout">
            <img className="cart-icon" src={CartIcon} />
            <div className="cart-quantity">{totalQuantity}</div>
            <div className="cart-text">Cart</div>
          </NavLink>
        </div>
      </div>
    </>
  );
}