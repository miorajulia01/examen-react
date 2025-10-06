import React, { useEffect, useState } from "react";

export function App() {
  const [data, setData] = useState([]);
  const [question, setQuestion] = useState([]);
  const [response, setResponse] = useState(null);

  useEffect(() => {
    fetch("/api/question")
      .then((response) => response.json())
      .then((data) => setData(data));
  }, []);

  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}
export default App;
