import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

export default function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = () => {
    fetch("http://localhost:8080/users")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
  }, []);


  const addUser = (user) => {
    fetch("http://localhost:8080/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to add user...");
        return res.json();
      })
      .then(() => {
        setEditUser(null);
        fetchUsers();
      })
      .catch((err) => {
        setError(err.message);
        alert("Add user error: " + err.message);
      });

  }

  const updateUser = (user) => {
    fetch(`http://localhost:8080/user/${user.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to update user...");
        return res.json();
      })
      .then(() => {
        setEditUser(null);
        fetchUsers();
      })
      .catch((err) => {
        setError(err.message);
        alert("Update user error: " + err.message);
      });
  }

  const deleteUser = (id) => {
    fetch(`http://localhost:8080/user/${id}`, {
      method: "DELETE"
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to delete user...");
        fetchUsers();
      })
      .catch(err => {
        setError(err.message);
        alert("Delete user error: " + err.message);
      });
  }



  return (

    <div className="justify-center min-h-screen bg-gray-0 flex gap-8">
      <div className="container mx-auto p-4 w-1/3">
        <h1 className="text-2xl mb-4">User Management</h1>

        <UserForm
          onAdd={addUser}
          onUpdate={updateUser}
          editUser={editUser}
          cancelEdit={() => setEditUser(null)}
        />
      </div>
      <div className="container mx-auto p-14">
        <UserList
          users={users}
          onEdit={setEditUser}
          onDelete={deleteUser}
        />


      </div>
    </div>
  );
}
