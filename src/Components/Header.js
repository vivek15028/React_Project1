import { useState } from "react";
import {Logo_URL} from "../Utils/constant";

const Header = () => {
   const [btnName,setbtnName]=useState("Login")
   return (
      <div className="header">
         <div className="Logo">
            <img src= {Logo_URL}/>
         </div>
         <div className="NavItem">
            <ul>
               <li>
                  Home
               </li>
               <li>
                  About us
               </li>
               <li>
                  Contact us
               </li>
               <li>
                  Cart
               </li>
               <button className="login" onClick={()=>{btnName==="Login"? setbtnName("LogOut"):setbtnName("Login")}}>{btnName}</button>
            </ul>

         </div>
      </div>
   )
}

export default Header;