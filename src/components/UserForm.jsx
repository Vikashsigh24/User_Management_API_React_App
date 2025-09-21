import { useEffect, useState } from "react"

export default function UserForm({ onAdd, onUpdate, editUser, cancelEdit }) {

  const [user, setUser] = useState({
    name: "",
    email: "",
    title: "",
    content: ""
  })

  useEffect(() => {
    if (editUser) {
      setUser(editUser)
    } else {
      setUser({
        name: "",
        email: "",
        title: "",
        content: ""
      })
    }
  }, [editUser])

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editUser) {
      onUpdate(user)
    } else {
      onAdd(user);
      setUser({ name: "", email: "", title: "", content: "" }); // Clear local state
    }

  };

  return (

    <form onSubmit={handleSubmit} className="border p-4 m-2 w-96 bg-white rounded shadow">
      <h2 className="text-xl mb-4">{editUser ? "Edit User" : "Add User"}</h2>

      <div className="mb-4">
        <label className="block mb-1">Name:</label>

        <input
          name="name"
          type="text"
          value={user.name}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
          placeholder="Enter name"
        />

      </div>
      <div className="mb-4">
        <label className="block mb-1">Email:</label>

        <input
          name="email"
          type="email"
          value={user.email}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
          placeholder="Enter email"
        />

      </div>
      <div className="mb-4">
        <label className="block mb-1">Title:</label>

        <input
          name="title"
          type="text"
          value={user.title}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
          placeholder="Enter title"
        />

      </div>
      <div className="mb-4">
        <label className="block mb-1">Content:</label>

        <textarea
          name="content"
          value={user.content}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
          placeholder="Enter content"
        />

      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded mr-2">
        {editUser ? "Update User" : "Add User"}
      </button>
      {editUser && (
        <button type="button" onClick={cancelEdit} className="bg-gray-500 text-white px-4 py-2 rounded">
          Cancel
        </button>
      )}
    </form>
  )
}