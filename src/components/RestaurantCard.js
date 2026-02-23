const RestaurantCard = ({ resData }) => {

  const { title, category, rating, price, thumbnail } = resData;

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
        src={thumbnail}
        alt="product"
        style={{ width: "100%" }}
      />

      <h3>{title}</h3>
      <h4>Category: {category}</h4>
      <h4>Rating: {rating} ⭐</h4>
      <h4>Price: ₹{price}</h4>
    </div>
  );
};

export default RestaurantCard;