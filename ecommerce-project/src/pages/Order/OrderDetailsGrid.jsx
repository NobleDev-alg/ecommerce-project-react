import { Fragment } from "react";
import dayjs from "dayjs";

export function OrderDetailsGrid({Order, BuyAgainIcon}) {
  return (
    <>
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
                <a href={`/tracking/${Order.id}/${item.product.id}`}>
                  <button className="track-package-button button-secondary">
                    Track package
                  </button>
                </a>
              </div>
            </Fragment>
          );
        })}
      </div>
    </>
  );
}
