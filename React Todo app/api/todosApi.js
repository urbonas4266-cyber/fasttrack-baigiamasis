const BASE_URL = "https://testapi.io/api/urbonas4266-cyber/resource/todos";

export async function getTodos() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("GET failed");
  return res.json();
}

export async function createTodo(todo) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });
  if (!res.ok) throw new Error("POST failed");
  return res.json();
}

export async function deleteTodo(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("DELETE failed");
}
