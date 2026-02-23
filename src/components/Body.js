import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";

const Body = () => {

  const [listofRestaurants, setlistofRestaurants] = useState([]);
  const [filteredRestaurant,setfilteredRestaurant] = useState([])

  const [searchText,setSearchText] = useState("")

  

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await fetch("https://corsproxy.io/?https://dummyjson.com/products")
    const data = await response.json()

    setlistofRestaurants(data.products);
    setfilteredRestaurant(data.products)
  }
  
  return listofRestaurants.length === 0 ? <Shimmer /> : (
    <div className="body">


      <div className="filter">
        <div className="search">
          <input type="text" placeholder="Search Restaurant" value={searchText} onChange={(e) => setSearchText(e.target.value)}></input>
          <button onClick={() => {
            const filteredRestaurants = listofRestaurants.filter((res) =>{
              return res.title.toLowerCase().includes(searchText.toLowerCase())
            })
            setfilteredRestaurant(filteredRestaurants)
          }}>Search</button> 
        </div>


        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = listofRestaurants.filter(
              (item) => item.rating > 4
            );

            setlistofRestaurants(filteredList);
          }}
        >
          Top Rated Items
        </button>
      </div>

      <div
        className="res-container"
        style={{ display: "flex", flexWrap: "wrap" }}
      >
        {filteredRestaurant.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            resData={restaurant}
          />
        ))}
      </div>

    </div>
  );
};

export default Body;