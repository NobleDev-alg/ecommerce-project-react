import { useState } from "react";
import "./MyWebSite.css";

export function MyWebSite() {
  const [isShowing, setIsShowing] = useState(true);

  function Showing() {
    if (isShowing) {
      setIsShowing(false);
    } else {
      setIsShowing(true);
    }
  }
  return (
    <div className="web-container">
      <p>Hello, welcome to my website</p>

      <input placeHolder="Email" className="web-input" />

      <div>
        <input
          placeHolder="PassWord"
          className="web-input"
          type={isShowing ? "password" : "type"}
        />
        <button onClick={Showing}>{isShowing ? "Show" : "Hide"}</button>
      </div>

      <div>
        <button className="log-button">Login</button>
        <button className="sign-button">Sign Up</button>
      </div>
    </div>
  );
}
