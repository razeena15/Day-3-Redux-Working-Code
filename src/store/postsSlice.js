import { createSlice } from '@reduxjs/toolkit'

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    list: [
      { id: 1, title: 'Redux is painful', likes: 0 },
      { id: 2, title: 'Redux Toolkit is great', likes: 0 },
      { id: 3, title: 'createSlice is my favourite thing', likes: 0 },
    ],
  },
  reducers: {
    postLiked: (state, action) => {
      const post = state.list.find((p) => p.id === action.payload)
      if (post) post.likes += 1
    },
    deletePost: (state, action) => {
      state.list = state.list.filter((p) => p.id !== action.payload)
    },
  },
})

export const { postLiked, deletePost } = postsSlice.actions
export default postsSlice.reducer
