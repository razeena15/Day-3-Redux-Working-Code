import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { todoAdded, todoRemoved, todoToggled, selectAllTodos } from './store/todosSlice'

function Todos() {
  const [text, setText] = useState('')
  const todos = useSelector(selectAllTodos)
  const dispatch = useDispatch()

  const handleAdd = () => {
    if (!text.trim()) return
    dispatch(todoAdded({ id: Date.now(), text, completed: false }))
    setText('')
  }

  return (
    <div>
      <h2>Todos (EntityAdapter)</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a todo..." />
      <button onClick={handleAdd} style={{ marginLeft: '8px' }}>Add</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={{ margin: '8px 0' }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(todoToggled(todo.id))}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', margin: '0 8px' }}>
              {todo.text}
            </span>
            <button onClick={() => dispatch(todoRemoved(todo.id))}>🗑 Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todos
