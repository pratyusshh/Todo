import React, { useState } from 'react';

function CreateTodo({ setTodos }) {   // receiving setTodos from parent (App)

  const [title, setTitle] = useState(""); //title use to send the value and set use for the text appaearing on the placeholder
  const [description, setDescription] = useState("");

  async function addTodo() {
    // frontend body, creating js object , this should be same aas the. the vackend title and descrotpion
    const bodyData = {
      title: title,
      description: description
    };

    try {
      const response = await fetch("http://localhost:4000/todo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(bodyData) // convertin gthe js obj to the json format so that the backend can identify , jsut like we send it on the postman 
      });

      const data = await response.json();
      console.log("Todo Created:", data);
      alert("Todo added successfully!");

      // instantly update UI after adding todo
      setTodos(prev => [...prev, data]);

      // clear input fields
      setTitle("");
      setDescription("");

    } catch (err) {
      console.error(err);
      alert("Error adding todo");
    }
  }

  // ⭐ NEW FUNCTION → GET ALL TODOS ON CLICK
  async function getAllTodos() {
    try {
      const response = await fetch("http://localhost:4000/todos");
      const data = await response.json();

      // backend sends: { getTodo: [...] }
      setTodos(data.getTodo);   // update UI

      console.log("Fetched all todos:", data.getTodo);

    } catch (err) {
      console.error(err);
      alert("Error fetching todos");
    }
  }

  return (
    <>
      <input
        style={{ padding: 10, margin: 10 }}
        type="text"
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        style={{ padding: 10, margin: 10 }}
        type="text"
        placeholder="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />

      {/* Add Todo Button */}
      <button 
        style={{ padding: 10, margin: 10 }}
        onClick={addTodo}
      >
        Add todo
      </button>

      {/* NEW BUTTON: Get All Todos */}
      <button 
        style={{ padding: 10, margin: 10, background: "lightblue" }}
        onClick={getAllTodos}
      >
        Get All Todos
      </button>
    </>
  );
}

export default CreateTodo;



// ✔ GET → useEffect
// ✔ POST → onClick
// ✔ DELETE → onClick
// ✔ PUT → onClick

// READ (GET) = useEffect , WRITE (POST / PUT / DELETE) = NO useEffect
// This is the industry best practice.
