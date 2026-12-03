import Parent from "./components/Parent";

import Counter from "./components/Counter";
import Result from "./components/Result";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Google from "./pages/Google";
import LinkedIn from "./pages/LinkedIn";
import Github from "./pages/Github";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }
  function decrement() {
    setCount(count - 1);
  }

  return (
    <div>
      <Parent />
      <Counter increment={increment} decrement={decrement} />

      <Navbar />

      <Result count={count} />

      <Routes>
        <Route path="/" element={<Dashboard />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/google" element={<Google />} />
        <Route path="/linkedin" element={<LinkedIn />} />
        <Route path="/github" element={<Github />} />
      </Routes>
    </div>
  );
}

export default App;
