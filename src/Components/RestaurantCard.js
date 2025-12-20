import {CDN_URL} from "../Utils/constant";

const RestaurantCard = ({ resObj1 }) => {
   const { name, cuisines, avgRating, costForTwo, sla } = resObj1.info
   return (
      <div className="res-card" style={{ backgroundColor: "#f0f0F0" }}>
         <img
            className="res-logo"
            alt="reslogo" src={CDN_URL + resObj1.info.cloudinaryImageId} />
         <h4>{name}</h4>
         <h4>{cuisines.join(",")}</h4>
         <h4>{avgRating}</h4>
         <h4>{costForTwo}</h4>
         <h4>{sla.deliveryTime}</h4>

      </div>
   )
}

export default RestaurantCard;