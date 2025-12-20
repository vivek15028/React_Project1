
import {Logo_URL} from "../Utils/constant"
const Header = () => {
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
            </ul>

         </div>
      </div>
   )
}

export default Header;