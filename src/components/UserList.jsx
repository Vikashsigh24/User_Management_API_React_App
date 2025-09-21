export default function UserList({users, onEdit, onDelete}){
  if(users.length === 0){
    <div >No users found</div>
  }
  return (
    <div className="grid grid-cols-2 gap-4" >
      {users.slice(0).reverse().map((user) => (
        <div key={user.id} className="border p-4 m-2 w-96 bg-white rounded shadow">
          <h4><strong>Id:</strong> {user.id}</h4>
          <h4><strong>Name:</strong> {user.name}</h4>
          <h4><strong>Email:</strong> {user.email}</h4>
          <h4><strong>Title:</strong> {user.title}</h4>
          <p><strong>Content:</strong> {user.content}</p>
          <button onClick={() => onEdit(user)} className="bg-blue-500 text-white px-4 py-2 rounded mr-2">Edit</button>
          <button onClick={() => onDelete(user.id)} className="bg-red-500 text-white px-4 py-2 rounded">Delete</button>

        </div>
      ))}
    </div>

  )
}