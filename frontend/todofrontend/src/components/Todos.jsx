function Todos({ todos }) {
  return (
    <div style={{ marginTop: 20 }}>
      <h2>Your Todos:</h2>

      {todos.length === 0 && <p>No todos yet</p>}

      {todos.map((todo) => (
        <div 
          key={todo._id}
          style={{
            padding: 10,
            border: "1px solid gray",
            marginBottom: 10,
            borderRadius: 6
          }}
        >
          <h3>{todo.title}</h3>
          <p>{todo.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Todos;
