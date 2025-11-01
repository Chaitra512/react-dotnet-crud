import React, { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import { USERS_API } from "./api";

function App() {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    const res = await fetch(USERS_API);
    const data = await res.json();
    setUsers(data);
  }

  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>CRUD App — React + ASP.NET Core + MySQL</h2>
      <UserForm onSaved={load} editingUser={editing} clearEditing={() => setEditing(null)} />
      <hr />
      <UserList users={users} onEdit={(u) => setEditing(u)} onDeleted={load} />
    </div>
  );
}

export default App;
