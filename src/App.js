import React from "react";
import Profile from "./Profile";
import Card from "./Card";
import { scientist1, scientist2 } from "./Data";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Scientists</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding:"20px"
        }}
      >
        <Card>
          <Profile {...scientist1} />
        </Card>

        <Card>
          <Profile {...scientist2} />
        </Card>
      </div>
    </div>
  );
}

export default App;