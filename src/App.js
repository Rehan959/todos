import React, { useState } from "react";
import "./App.css";

function App() {
  const [insertItem, setInsertItem] = useState("");
  const [list, setList] = useState([]);

  function handleChange(e) {
    setInsertItem(e.target.value);
  }

  function addItem(e) {
    e.preventDefault();
    if (insertItem.trim() !== "") {
      setList((prevList) => [...prevList, insertItem]);
      setInsertItem(""); // clear input
    }
  }

  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      <form className="form" onSubmit={addItem}>
        <input type="text" value={insertItem} onChange={handleChange} />
        <button type="submit">
          <span>Add</span>
        </button>
      </form>
      <div>
        <ul>
          {list.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;