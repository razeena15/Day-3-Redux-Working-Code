import { useState } from 'react'
import { useAddUserMutation } from './store/userApi'

function AddUser() {
  const [name, setName]   = useState('')
  const [email, setEmail] = useState('')
  const [result, setResult] = useState(null)

  // addUser is the trigger fn. isLoading tracks the in-flight request.
  const [addUser, { isLoading }] = useAddUserMutation()

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim()) return
    try {
      const response = await addUser({ name, email }).unwrap()
      setResult(response)           // jsonplaceholder echoes back what you sent + fake id
      setName('')
      setEmail('')
    } catch (err) {
      console.error('Failed to add user:', err)
    }
  }

  return (
    <div style={{ marginTop: '12px' }}>
      <h3>Add User (mutation demo)</h3>
      <p style={{ fontSize: '13px', color: '#666' }}>
        Note: jsonplaceholder is a fake API — it returns a response but doesn't actually save.
        In a real app, invalidatesTags would cause getUsers to refetch.
      </p>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        style={{ marginRight: '8px' }}
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        style={{ marginRight: '8px' }}
      />
      <button onClick={handleSubmit} disabled={isLoading}>
        {isLoading ? 'Adding...' : 'Add User'}
      </button>

      {result && (
        <div style={{ marginTop: '12px', padding: '10px', background: '#e1f5ee', borderRadius: '6px' }}>
          <strong>Server response:</strong>
          <pre style={{ margin: '6px 0 0', fontSize: '12px' }}>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}

export default AddUser
