import TodoCard from "./TodoCard.jsx";

export default function TodoList({ todos, onDelete }) {
  if (!todos.length) return <p>Todo sąrašas tuščias.</p>;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      {todos.map((t) => (
        <TodoCard key={t.id} todo={t} onDelete={onDelete} />
      ))}
    </div>
  );
}
