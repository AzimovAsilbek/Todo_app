import { useState, useEffect } from "react";
import "./Todo_app.css"

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  // localStorage dan o'qish
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  // o'zgarishlarni localStorage ga yozish
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos([
      ...todos,
      {
        text: input,
        completed: false,
        id: Date.now(),
      },
    ]);
    setInput("");
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div style={styles.container}>
      <a href="https://portfolio-in-react-pearl.vercel.app/"><button className="btn-back">back</button></a>
      <h1 style={styles.title}>React Todo App</h1>

      <div style={styles.inputRow}>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Yangi vazifa..."
        />
        <button style={styles.btnAdd} onClick={addTodo}>
          Qo‘shish
        </button>
      </div>

      {/* Filter tugmalari */}
      <div style={styles.filters}>
        <button
          onClick={() => setFilter("all")}
          style={filter === "all" ? styles.activeFilter : styles.filterBtn}
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          style={filter === "active" ? styles.activeFilter : styles.filterBtn}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={filter === "completed" ? styles.activeFilter : styles.filterBtn}
        >
          Completed
        </button>
      </div>

      <ul style={styles.list}>
        {filteredTodos.map((todo) => (
          <li key={todo.id} style={styles.item}>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() => toggleComplete(todo.id)}
            >
              {todo.text}
            </span>

            <button style={styles.deleteBtn} onClick={() => deleteTodo(todo.id)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    padding: 30,
    maxWidth: 450,
    margin: "0 auto",
    fontFamily: "sans-serif",
  },
  title: {
    textAlign: "center",
  },
  inputRow: {
    display: "flex",
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    padding: 10,
    fontSize: 16,
  },
  btnAdd: {
    padding: "10px 20px",
    cursor: "pointer",
  },
  filters: {
    display: "flex",
    gap: 10,
    marginBottom: 20,
  },
  filterBtn: {
    padding: "6px 12px",
    cursor: "pointer",
  },
  activeFilter: {
    padding: "6px 12px",
    cursor: "pointer",
    background: "#000",
    color: "#fff",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #ddd",
  },
  deleteBtn: {
    cursor: "pointer",
    border: "none",
    background: "transparent",
    fontSize: 18,
  },
};
