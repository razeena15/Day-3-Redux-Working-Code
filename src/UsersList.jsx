import { useGetUsersQuery } from './store/userApi'

function UsersList() {
  const { data: users, isLoading, error } = useGetUsersQuery()

  if (isLoading) return <p>Loading users...</p>
  if (error)     return <p>Error loading users</p>

  return (
    <div>
      <h2>Users (RTK Query)</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name} — {u.email}</li>
        ))}
      </ul>
    </div>
  )
}

export default UsersList
