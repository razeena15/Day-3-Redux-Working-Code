import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement } from './store/counterSlice'
import Posts    from './Posts'        // Activity 1 — selectors
import UsersList from './UsersList'   // Section 3  — RTK Query getUsers
import UserDetail from './UserDetail' // Activity 3 — RTK Query getUserById
import AddUser  from './AddUser'      // Mutation   — RTK Query addUser
import Todos    from './Todos'        // Activity 2 — EntityAdapter

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div style={{ maxWidth: '720px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 16px' }}>
      <h1>RTK Day 3 — Working Code</h1>

      {/* ── Counter ── */}
      <section>
        <h2>Counter: {count}</h2>
        <button onClick={() => dispatch(decrement())}>−</button>
        <button onClick={() => dispatch(increment())} style={{ marginLeft: '8px' }}>+</button>
        <p style={{ fontSize: '13px', color: '#666' }}>
          Increment the counter then check DevTools — Posts selector does NOT recompute.
        </p>
      </section>

      <hr />

      {/* ── Activity 1: Selectors ── */}
      <section>
        <h2>Activity 1 — Selectors (createSelector)</h2>
        <p style={{ fontSize: '13px', color: '#666' }}>
          Posts sorted by likes (most liked first). Total likes computed with selectTotalLikes.
        </p>
        <Posts />
      </section>

      <hr />

      {/* ── Section 3: RTK Query — getUsers ── */}
      <section>
        <h2>Section 3 — RTK Query: getUsers</h2>
        <UsersList />
         <UsersList />
      </section>

      <hr />

      {/* ── Activity 3: getUserById ── */}
      <section>
        <h2>Activity 3 — RTK Query: getUserById</h2>
        <p style={{ fontSize: '13px', color: '#666' }}>
          Fetches a single user by id. Change the id prop to test different users.
          Try userId=999 to see the error state.
        </p>
        <UserDetail userId={1} />
        <UserDetail userId={3} />
      </section>

      <hr />

      {/* ── Mutation: addUser ── */}
      <section>
        <h2>Mutation — addUser (POST)</h2>
        <AddUser />
      </section>

      <hr />

      {/* ── Activity 2: EntityAdapter ── */}
      <section>
        <h2>Activity 2 — EntityAdapter: Todos</h2>
        <p style={{ fontSize: '13px', color: '#666' }}>
          Open DevTools → todos slice → see ids[] and entities{'{}'} shape.
        </p>
        <Todos />
      </section>

    </div>
  )
}

export default App
