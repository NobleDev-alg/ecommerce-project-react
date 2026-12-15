import "../../Components/Header";
import "./OrdersPage.css";
import axios from "axios";
import dayjs from "dayjs";
import { Header } from "../../Components/Header";
import { useState, useEffect, Fragment } from "react";
import BuyAgainIcon from "../../assets/images/icons/buy-again.png";
import { FormatMoney } from "../../utils/Money";
export function OrderPage({ cart }) {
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

        <div className="orders-grid">
          {Orders.map((Order) => {
            return (
              <div key={Order.id} className="order-container">
                <div className="order-header">
                  <div className="order-header-left-section">
                    <div className="order-date">
                      <div className="order-header-label">Order Placed:</div>
                      <div>{dayjs(Order.orderTimeMs).format("MMMM D")}</div>
                    </div>
                    <div className="order-total">
                      <div className="order-header-label">Total:</div>
                      <div>{FormatMoney(Order.totalCostCents)}</div>
                    </div>
                  </div>

                  <div className="order-header-right-section">
                    <div className="order-header-label">Order ID:</div>
                    <div>{Order.id}</div>
                  </div>
                </div>
                <div className="order-details-grid">
                  {Order.products.map((item) => {
                    return (
                      <Fragment key={item.product.id}>
                        <div className="product-image-container">
                          <img src={item.product.image} />
                        </div>

                        <div className="product-details">
                          <div className="product-name">
                            {item.product.name}
                          </div>
                          <div className="product-delivery-date">
                            Arriving on:{" "}
                            {dayjs(item.estimatedDeliveryTimeMs).format(
                              "MMMM D",
                            )}
                          </div>
                          <div className="product-quantity">
                            Quantity: {item.quantity}
                          </div>
                          <button className="buy-again-button button-primary">
                            <img
                              className="buy-again-icon"
                              src={BuyAgainIcon}
                            />
                            <span className="buy-again-message">
                              Add to Cart
                            </span>
                          </button>
                        </div>

                        <div className="product-actions">
                          <a href="tracking">
                            <button className="track-package-button button-secondary">
                              Track package
                            </button>
                          </a>
                        </div>
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
