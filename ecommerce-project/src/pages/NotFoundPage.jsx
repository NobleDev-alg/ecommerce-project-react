import './NotFoundPage.css'
import { Header } from "../Components/Header";
export function NotFoundPage({cart}){
  return(
    <>
      <Header cart={cart}/>
      <div className="notFound">
        <h1>/404 Error</h1>
        <h1>Page Not Found</h1>
      </div>
    </>
  );
}