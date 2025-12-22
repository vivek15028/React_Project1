import { useState, useEffect } from "react";
import Shimmer from "./Shimer";

import RestaurantCard from "./RestaurantCard"
const Body = () => {

   let [listOfRaustarant, setResList] = useState([]);

   useEffect(() => {
      fetchData();
   }, [])
   async function fetchData() {
      const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=25.59430&lng=85.13520&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
      const finalData= await data.json();
      console.log(finalData)
      setResList(finalData?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
      // setResList(finalData.data.)
  
   }

   const filterTopRatedRasturant = () => {
      let toprated = listOfRaustarant.filter((restaurant) => {

         return restaurant.info.avgRatingString > 4.2
      })



      setResList(toprated)
   }

//   if(listOfRaustarant.length===0){
//    return (
//      <Shimmer/>
//    )
//   }
   return listOfRaustarant.length===0 ? ( <Shimmer/>) :(<div className="Body">
      <div className="filter">
         <button className="filter_btn" onClick={() => { filterTopRatedRasturant() }}>Top rated restaurant</button></div>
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