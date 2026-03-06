import { useEffect, useState } from "react";
import VirtualGrid from "./components/VirtualGrid";

function App() {

  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/transactions.json")
      .then((res) => res.json())
      .then((json) => {
        console.log("Loaded rows:", json.length);
        setData(json);
      });
  }, []);

  if (!data) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Financial Transactions Grid</h2>
        <p>Loading dataset...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Financial Transactions Grid</h2>
      <VirtualGrid data={data} />
    </div>
  );
}

export default App;