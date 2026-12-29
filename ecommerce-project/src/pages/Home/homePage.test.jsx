import { it, expect, describe, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import { HomePage } from "./HomePage";
import { MemoryRouter } from "react-router";

vi.mock("axios");

describe("Homepage component", () => {
  let loadCart;
  let user;
  beforeEach(() => {
    loadCart = vi.fn();

    axios.get.mockImplementation( async(urlPath) => {
      if (urlPath === "/api/products") {
        return {
          data: [
            {
              id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
              image: "images/products/athletic-cotton-socks-6-pairs.jpg",
              name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
              rating: {
                stars: 4.5,
                count: 87,
              },
              priceCents: 1090,
              keywords: ["socks", "sports", "apparel"],
            },
            {
              id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
              image: "images/products/intermediate-composite-basketball.jpg",
              name: "Intermediate Size Basketball",
              rating: {
                stars: 4,
                count: 127,
              },
              priceCents: 2095,
              keywords: ["sports", "basketballs"],
            }
          ],
        };
      }
    });

    user = userEvent.setup();
  });

  it("displays products correctly", async () => {
    render(
     <MemoryRouter>
        <HomePage cart={[]} loadCart={loadCart} />
     </MemoryRouter>
    );
    const productContainer = await screen.findAllByTestId('product-container');

    expect(productContainer.length).toBe(2);

    expect(
      within(productContainer[0])
      .getByText('Black and Gray Athletic Cotton Socks - 6 Pairs')
    ).toBeInTheDocument();


    expect(
      within(productContainer[1])
      .getByText('Intermediate Size Basketball')
    ).toBeInTheDocument();
    

    //get the element
    let updateQuantity;
    for(let i = 0; i <= 1; i++) {
      if (i === 0){
        updateQuantity = within(productContainer[i]).getByTestId('quantity-selector');
        await user.selectOptions(updateQuantity, '2');
      }else{
        updateQuantity = within(productContainer[i]).getByTestId('quantity-selector');
        await user.selectOptions(updateQuantity, '3');
      } 
    }
    
    await user.click(
       within(productContainer[0]).getByTestId('add-to-cart-button')
    );

    await user.click(
       within(productContainer[1]).getByTestId('add-to-cart-button')
    );
   
    expect(
      axios.post
    ).toHaveBeenNthCalledWith(1, "/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 2,
    })

    expect(
      axios.post
    ).toHaveBeenNthCalledWith(2, "/api/cart-items", {
      productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 3,
    })

    expect(loadCart).toHaveBeenCalledTimes(2);
  });
});
