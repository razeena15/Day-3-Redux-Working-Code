import { createSelector } from '@reduxjs/toolkit'

// Input selector — reads raw state
const selectPostsList = (state) => state.posts.list

// Memoized: total likes across all posts
export const selectTotalLikes = createSelector(
  [selectPostsList],
  (posts) => posts.reduce((sum, post) => sum + post.likes, 0)
)

// Memoized: posts sorted by likes (most liked first)
export const selectPostsSortedByLikes = createSelector(
  [selectPostsList],
  (posts) => [...posts].sort((a, b) => b.likes - a.likes)
)
