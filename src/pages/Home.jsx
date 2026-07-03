import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const cards = [
    { name: "Counter", path: "/counter" },
    { name: "String Operations", path: "/string" },
    { name: "Array Operations", path: "/array" },
    { name: "Todo App", path: "/todo" },
  ];

  return (
    <div className="home">
      <h1>React Fundamentals Dashboard</h1>

      <div className="grid">
        {cards.map((item) => (
          <div
            key={item.name}
            className="card"
            onClick={() => navigate(item.path)}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}