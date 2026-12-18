import "./HomePage.css";
import "../../Components/header.css";
import axios from "axios";
import { useEffect, useState} from "react";
import { Header } from "../../Components/Header";
import { ProductGrid } from "./ProductGrid";
import { useSearchParams } from 'react-router';

export function HomePage({ cart, loadCart }) {
  const [SearchParams] = useSearchParams();
  const search = SearchParams.get('search');

  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchHomeData = async () => {
      const urlPath = search ? `/api/products?search=${search}` : '/api/products'
      const response = await axios.get(urlPath);
      setProducts(response.data);
    }

    fetchHomeData();
  }, [search]);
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
