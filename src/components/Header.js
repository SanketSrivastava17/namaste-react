import { LOGO_URL } from "../utils/constants";

const Header = () => {
  return (
    <div className="header" style={{ display: "flex", justifyContent: "space-between", border: "1px solid black", padding: "10px" }}>

      <div className="logo-container">
        <img
          className="logo"
          src= {LOGO_URL}
          style={{ width: "100px" }}
        />
      </div>

      <div className="nav-items">
        <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>

    </div>
  );
};

export default Header;