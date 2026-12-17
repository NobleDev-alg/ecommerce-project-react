import "../../Components/Header";
import "./OrdersPage.css";
import axios from "axios";
import { Header } from "../../Components/Header";
import { useState, useEffect} from "react";
import BuyAgainIcon from "../../assets/images/icons/buy-again.png";
import { FormatMoney } from "../../utils/Money";
import { OrdersGrid } from "./OrdersGrid";
export function OrderPage({ cart, loadCart }) {
  const [Orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrderData = async () => {
      const response = await axios.get("/api/orders?expand=products")
      setOrders(response.data);
    }

    fetchOrderData();
  }, []);
  return (
    <>
      <link
        rel="icon"
        type="image/svg+xml"
        href="../../../../public/images/orders-favicon.png"
      />
      <title>Orders</title>

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid Orders={Orders} BuyAgainIcon={BuyAgainIcon} loadCart={loadCart}/>
      </div>
    </>
  );
}
