import Counter from "./components/counter";
import Home from "./components/Home";
import Welcome from "./components/welcome.jsx";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      {/* Left Section */}
      <div className="left-section">
        <Counter />
      </div>

      {/* Right Section */}
      <div className="right-section">
        <div className="top">
          <Home />
        </div>
        <div className="bottom">
          <Welcome />
        </div>
      </div>
    </div>
  );
}

export default App;