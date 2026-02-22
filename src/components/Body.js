import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import { useState } from "react";

const Body = () => {
  
  const [listofRestaurants, setlistofRestaurants] = useState(
    Object.values(resList[0])
  );

  return (
    <div className="body">

      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => {

            const filteredList = listofRestaurants.filter(
              (res) => parseFloat(res.rating) > 4
            );

            setlistofRestaurants(filteredList);

          }}
        >
          Top Rated Restaurants
        </button>
      </div>

      <div
        className="res-container"
        style={{
          display: "flex",
          flexWrap: "wrap"
        }}
      >

        {listofRestaurants.map((restaurant, index) => (
          <RestaurantCard
            key={index}
            resData={restaurant}
          />
        ))}

      </div>

    </div>
  );
};

export default Body;