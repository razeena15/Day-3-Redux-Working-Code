import { createSlice, createEntityAdapter } from '@reduxjs/toolkit'

const todosAdapter = createEntityAdapter()

const todosSlice = createSlice({
  name: 'todos',
  initialState: todosAdapter.getInitialState(),
  reducers: {
    todoAdded: todosAdapter.addOne,
    todoRemoved: todosAdapter.removeOne,
    todoToggled: (state, action) => {
      const todo = state.entities[action.payload]
      if (todo) todo.completed = !todo.completed
    },
  },
})

export const { todoAdded, todoRemoved, todoToggled } = todosSlice.actions
export default todosSlice.reducer

export const { selectAll: selectAllTodos } = todosAdapter.getSelectors(
  (state) => state.todos
)
