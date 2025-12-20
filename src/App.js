import React from "react";
import ReactDOM from "react-dom/client";
import Header from  "./Components/Header"
import Body from "./Components/Body"

/**
 * Header
 *   -Logo
 *   -Nav Items
 *   -
 *  Body
 *  - search
 *  - rESTAURANTcONTAINER
 *     - rESTAURANTcARD
 *         -img
 *          -name of res, star rating,cusine, delevry time
 * Footer
 *  - Copyright
 *  -Links
 *  -Address
 *  -Contact
 */







const AppLayout = () => {
   console.log(<body/>)
   return (
      <div className="APP">
         <Header />
         <Body />
      </div>
   )
}

let root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />)