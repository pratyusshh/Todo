import React from "react";

function GetTodos({ setTodos }) {

  async function fetchTodos() {
    try {
      const response = await fetch("http://localhost:4000/todos");
      const data = await response.json();

      setTodos(data.getTodo);  // update UI
      console.log("Fetched Todos:", data.getTodo);

    } catch (err) {
      console.error(err);
      alert("Error fetching todos");
    }
  }

  return (
    <button 
      style={{ padding: 10, margin: 10 }}
      onClick={fetchTodos}
    >
      Get Todos
    </button>
  );
}

export default GetTodos;
