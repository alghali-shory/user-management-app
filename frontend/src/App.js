import './App.css'
import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const fetchUsers = async () => {
    const res = await axios.get('http://localhost:5000/api/users')
    setUsers(res.data)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    await axios.post('http://localhost:5000/api/users', {
      name,
      email,
    })

    setName('')
    setEmail('')

    fetchUsers()
  }
const deleteUser = async (id) => {
  await axios.delete(`http://localhost:5000/api/users/${id}`)
  fetchUsers()
}
  useEffect(() => {
    fetchUsers()
  }, [])

  return (
<div className="container">
        <h1>User List</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br />
        <br />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Add User</button>
      </form>

      <hr />

      <ul>
        {users.map((u) => (
          <li key={u.id}>
  {u.name} - {u.email}

  <button
    onClick={() => deleteUser(u.id)}
    style={{
      marginLeft: '10px',
      backgroundColor: 'red',
    }}
  >
    Delete
  </button>
</li>
        ))}
      </ul>
    </div>
  )
}

export default App