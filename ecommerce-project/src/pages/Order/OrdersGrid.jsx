import { OrderDetailsGrid } from "./OrderDetailsGrid";
import { OrderHeader } from "./OrderHeader";

export function OrdersGrid({Orders, BuyAgainIcon, loadCart}) {
  return (
    <div className="orders-grid">
      {Orders.map((Order) => {
        return (
          <div key={Order.id} className="order-container">
            <OrderHeader Order={Order}/>

            <OrderDetailsGrid Order={Order} BuyAgainIcon={BuyAgainIcon} loadCart={loadCart}/>
          </div>
        );
      })}
    </div>
  );
}
