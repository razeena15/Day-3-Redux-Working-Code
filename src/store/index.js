import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counterSlice'
import postsReducer from './postsSlice'
import todosReducer from './todosSlice'
import { userApi } from './userApi'

const store = configureStore({
  reducer: {
    counter: counterReducer,
    posts: postsReducer,
    todos: todosReducer,
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware),
})

export default store
