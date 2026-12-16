import "./HomePage.css";
import "../../Components/header.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../../Components/Header";
import { ProductGrid } from "./ProductGrid";

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchHomeData = async () => {
      const response = await axios.get("/api/products")
      setProducts(response.data);
    }

    fetchHomeData();
  }, []);
  return (
    <>
      <link
        rel="icon"
        type="image/svg+xml"
        href="../../../../public/images/home-favicon.png"
      />
      <title>ecommerce project</title>
      <Header cart={cart}/>
      <div className="home-page">
        <ProductGrid products={products} loadCart={loadCart}/>
      </div>
    </>
  );
}
