import { Header } from "../Components/Header";
import { Link } from "react-router";
import "../Components/header.css";
import "./TrackingPage.css";
import { useParams } from "react-router";
import axios from "axios";
import { Fragment, useEffect, useState } from "react";
import dayjs from "dayjs";

export function TrackingPage({ cart }) {
  const { orderId, productId } = useParams();

  const [OrderItems, setOrderItems] = useState(null);

  useEffect(() => {
    axios.get(`/api/orders/${orderId}?expand=products`).then((response) => {
      setOrderItems(response.data);
    });
  }, [orderId]);
  if (!OrderItems) {
    return null;
  }

  const selectedProduct = OrderItems.products.find((item) => {
    return item.productId === productId;
  });

  const totalDeliveryTimeMs = selectedProduct.estimatedDeliveryTimeMs - OrderItems.orderTimeMs; 

  let timePassedMs = dayjs().valueOf() - OrderItems.orderTimeMs;

  timePassedMs = totalDeliveryTimeMs * 1;
 
  const deliveryProgress = (timePassedMs / totalDeliveryTimeMs) * 100;


  return (
    <>
      <title>Tacking</title>

      <Header cart={cart} />

      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

              <Fragment key={productId}>
                <div className="delivery-date">{deliveryProgress >= 100 ? 'Delivered on' : 'Arriving on'}{" "}
                  {dayjs(selectedProduct.estimatedDeliveryTimeMs).format("MMMM D")}
                </div>

                <div className="product-info">{selectedProduct.product.name}</div>

                <div className="product-info">Quantity: {selectedProduct.quantity}</div>

                <img className="product-image" src={selectedProduct.product.image} />
              </Fragment>

          <div className="progress-labels-container" >
            <div className={`progress-label ${deliveryProgress < 33 &&'current-status'}`}>Preparing</div>
            <div className={`progress-label ${deliveryProgress >= 33 && deliveryProgress < 100  && 'current-status'}`}>Shipped</div>
            <div className={`progress-label ${deliveryProgress === 100 && 'current-status'}`}>Delivered</div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar" style={{width: `${deliveryProgress}%`}}></div>
          </div>
        </div>
      </div>
    </>
  );
}
