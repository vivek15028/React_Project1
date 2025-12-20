import { useState } from "react"
import {RES_LIST} from "../Utils/resfdata"
import RestaurantCard from "./RestaurantCard"
const Body = () => {

    let [listOfRaustarant,setResList]=useState(RES_LIST)

    const filterTopRatedRasturant=()=>{
       let toprated= listOfRaustarant.filter((restaurant)=>{
           
            return restaurant.info.avgRatingString>4.2
        })

       

        setResList(toprated)
    }
   return (<div className="Body">
      <div className="filter">
        <button className="filter_btn" onClick={()=>{filterTopRatedRasturant()}}>Top rated restaurant</button></div>
      <div className="res-container">
         {
           listOfRaustarant.map((restaurant) => (
               <RestaurantCard key={restaurant.info.id} resObj1={restaurant} />
            )
            )
         }

      </div>
   </div>
   )
}

export default Body;