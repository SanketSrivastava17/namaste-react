import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {

  const { resData } = props;

  return (
    <div
      className="res-card"
      style={{
        backgroundColor: "#f0f0f0",
        padding: "10px",
        margin: "10px",
        width: "200px"
      }}
    >

      <img
        className="res-logo"
        alt="res-logo"
        src={CDN_URL + "?random=" + encodeURIComponent(resData.name)}
        style={{ width: "100%" }}
      />

      <h3>{resData.name}</h3>

      <h4>{resData.cuisine}</h4>

      <h4>{resData.rating} stars</h4>

      <h4>{resData.rating_count}</h4>

      <h4>{resData.address}</h4>

    </div>
  );
};

export default RestaurantCard;