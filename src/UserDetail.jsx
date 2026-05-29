import { useGetUserByIdQuery } from './store/userApi'

function UserDetail({ userId = 1 }) {
  const { data: user, isLoading, error } = useGetUserByIdQuery(userId)

  if (isLoading) return <p>Loading user {userId}...</p>
  if (error)     return <p>Error loading user — try id 999 to trigger this!</p>
  if (!user)     return null

  return (
    <div style={{ border: '1px solid #ccc', padding: '12px', borderRadius: '8px', marginTop: '8px' }}>
      <h3 style={{ margin: '0 0 8px' }}>{user.name}</h3>
      <p style={{ margin: '4px 0' }}>📧 {user.email}</p>
      <p style={{ margin: '4px 0' }}>🏢 {user.company?.name}</p>
      <p style={{ margin: '4px 0' }}>🌐 {user.website}</p>
    </div>
  )
}

export default UserDetail
