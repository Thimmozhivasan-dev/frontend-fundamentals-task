import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CounterPage from "./pages/CounterPage";
import StringPage from "./pages/StringPage";
import ArrayPage from "./pages/ArrayPage";
import TodoPage from "./pages/TodoPage";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar />

      <div className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/counter" element={<CounterPage />} />
          <Route path="/string" element={<StringPage />} />
          <Route path="/array" element={<ArrayPage />} />
          <Route path="/todo" element={<TodoPage />} />
        </Routes>
      </div>
    </>
  );
}