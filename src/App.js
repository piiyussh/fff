import React from "react";
import Shortener from "./components/Shortener";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>TinyLink URL Shortener</h1>
      <Shortener />
    </div>
  );
}

export default App;