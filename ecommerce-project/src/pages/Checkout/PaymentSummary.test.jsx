import { it, expect, describe, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import { MemoryRouter, useLocation } from "react-router";
import { PaymentSummary } from "./PaymentSummary";

vi.mock("axios");

describe("PaymentSummary Component", () => {
  let paymentSummary;
  let loadCart;
  let user;
  beforeEach(() => {
    paymentSummary = {
      totalItems: 3,
      productCostCents: 5280,
      shippingCostCents: 0,
      totalCostBeforeTaxCents: 5280,
      taxCents: 528,
      totalCostCents: 5808,
    }
    loadCart = vi.fn();
    user = userEvent.setup();
  });

  it("tests the payment summary", async () => {
    function Location() {
      const location = useLocation();
      return <div data-testid="url-path">{location.pathname}</div>;
    }

    render(
      <MemoryRouter>
        <PaymentSummary 
          paymentSummary={paymentSummary} 
          loadCart={loadCart} />
          <Location data-testid="location-test"/>
      </MemoryRouter>,
    );

    const totalQuantity = screen.getByTestId("total-quantity");
    expect(totalQuantity).toHaveTextContent('3');
    
    const totalprice = screen.getByTestId("total-price");
    expect(totalprice).toHaveTextContent('$52.80');

    await user.click(
      screen.getByTestId("place-button")
    )

    expect(axios.post).toHaveBeenCalledWith('/api/orders');
    expect(loadCart).toHaveBeenCalled();

    expect(screen.getByTestId("url-path")).toHaveTextContent("/orders");
  
  });
});
