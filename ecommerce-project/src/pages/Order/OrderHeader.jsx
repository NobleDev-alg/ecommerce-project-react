import { FormatMoney } from "../../utils/Money";
import dayjs from "dayjs";

export function OrderHeader({Order}) {
  return (
    <>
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
    </>
  );
}
