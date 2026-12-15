import { Routes, Route } from 'react-router'
import axios from 'axios';
import { useEffect, useState } from 'react';
import { HomePage } from './pages/Home/HomePage'
import { CheckoutPage } from './pages/Checkout/CheckoutPage';
import { OrderPage } from './pages/Order/OrderPage';
import { TrackingPage } from './pages/TrackingPage';
import './App.css'
import { NotFoundPage } from './pages/NotFoundPage';

function App() {
    const [cart, setCart] = useState([]);
    useEffect(() => {
      const fetchCartData = async () => {
        const response = await axios.get("/api/cart-items?expand=product")
        setCart(response.data);
      };

      fetchCartData();
    }, []);
  return (
   
    <Routes>
      <Route index element={<HomePage cart={cart}/>}/>
      <Route path="checkout" element={<CheckoutPage cart={cart}/>} />
      <Route path="orders" element={<OrderPage cart={cart}/>}></Route>
      <Route path="tracking/:orderId/:productId" element={<TrackingPage cart={cart}/>}></Route>
      <Route path="*" element={<NotFoundPage cart={cart}/>} ></Route>
    </Routes>
      
  );
}

export default App
