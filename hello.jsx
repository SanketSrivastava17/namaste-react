// Header.jsx

import React from "react";

const Header = () => {
  return (
    <header style={{ backgroundColor: "#eee", padding: "10px" }}>
      <h1>My Website</h1>
    </header>
  );
};

export default Header;
Step 3: Body.jsx

Create file: Body.jsx

// Body.jsx

import React from "react";

const Body = () => {
  return (
    <main style={{ padding: "10px" }}>
      <p>This is the body section.</p>
    </main>
  );
};

export default Body;
Step 4: Footer.jsx

Create file: Footer.jsx

// Footer.jsx

import React from "react";

const Footer = () => {
  return (
    <footer style={{ backgroundColor: "#eee", padding: "10px" }}>
      <p>© 2026 My Website</p>
    </footer>
  );
};

export default Footer;
Step 5: App.jsx (combine all components)

Create file: App.jsx

// App.jsx

import React from "react";

import Header from "./Header";
import Body from "./Body";
import Footer from "./Footer";

const App = () => {
  return (
    <div>

      <Header />

      <Body />

      <Footer />

    </div>
  );
};

export default App;
Step 6: main.jsx (entry point)

Create file: main.jsx

// main.jsx

import React from "react";
import ReactDOM from "react-dom/client";

import App from "./src/app";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);

 const [count, setCount] = useState(0);
