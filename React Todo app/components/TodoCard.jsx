export default function TodoCard({ todo, onDelete }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12 }}>
      <strong>{todo.title}</strong>
      <br />
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
  );
}
