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
                <div className="delivery-date">
                  Arriving on{" "}
                  {dayjs(selectedProduct.estimatedDeliveryTimeMs).format("MMMM D")}
                </div>

                <div className="product-info">{selectedProduct.product.name}</div>

                <div className="product-info">Quantity: {selectedProduct.quantity}</div>

                <img className="product-image" src={selectedProduct.product.image} />
              </Fragment>

          <div className="progress-labels-container">
            <div className="progress-label">Preparing</div>
            <div className="progress-label current-status">Shipped</div>
            <div className="progress-label">Delivered</div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar"></div>
          </div>
        </div>
      </div>
    </>
  );
}
