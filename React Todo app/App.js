import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { getTodos, createTodo, deleteTodo } from "./api/todosApi";

export default function App() {
  const [todos, setTodos] = useState([]); // visada array!
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setError("");
        const list = await getTodos(); // getTodos jau grąžina array
        setTodos(list);
      } catch (e) {
        setError(e.message || "Klaida kraunant todo");
        setTodos([]); // apsauga
      }
    })();
  }, []);

  async function handleAdd(newTodo) {
    try {
      setIsLoading(true);
      setError("");

      const created = await createTodo(newTodo);

      // apsauga nuo "prev is not iterable"
      setTodos((prev) => {
        const safePrev = Array.isArray(prev) ? prev : [];
        return [created, ...safePrev];
      });
    } catch (e) {
      setError(e.message || "Nepavyko pridėti");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete(id) {
    // optimistinis trynimas + rollback
    setError("");
    setTodos((prev) =>
      Array.isArray(prev) ? prev.filter((t) => t.id !== id) : []
    );

    try {
      await deleteTodo(id);
    } catch (e) {
      setError(e.message || "Nepavyko ištrinti");
      // paprasčiausias rollback: persikraunam sąrašą iš API
      try {
        const list = await getTodos();
        setTodos(list);
      } catch {
        setTodos([]);
      }
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: "30px auto", padding: 16 }}>
      <h1>Todo App</h1>

      <TodoForm onAdd={handleAdd} isLoading={isLoading} />

      {error ? <p style={{ color: "crimson" }}>{error}</p> : null}

      <div style={{ marginTop: 16 }}>
        <TodoList todos={todos} onDelete={handleDelete} />
      </div>
    </div>
  );
}
