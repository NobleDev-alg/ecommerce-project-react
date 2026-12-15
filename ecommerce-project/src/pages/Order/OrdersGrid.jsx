import { FormatMoney } from "../../utils/Money";
import { Fragment } from "react";
import dayjs from "dayjs";

export function OrdersGrid({Orders, BuyAgainIcon}) {
  return (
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
                      <div className="product-name">{item.product.name}</div>
                      <div className="product-delivery-date">
                        Arriving on:{" "}
                        {dayjs(item.estimatedDeliveryTimeMs).format("MMMM D")}
                      </div>
                      <div className="product-quantity">
                        Quantity: {item.quantity}
                      </div>
                      <button className="buy-again-button button-primary">
                        <img className="buy-again-icon" src={BuyAgainIcon} />
                        <span className="buy-again-message">Add to Cart</span>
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
  );
}
