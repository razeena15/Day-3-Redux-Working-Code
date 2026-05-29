import { useSelector, useDispatch } from 'react-redux'
import { postLiked, deletePost } from './store/postsSlice'
import { selectTotalLikes, selectPostsSortedByLikes } from './store/selectors'

function Posts() {
  const posts = useSelector(selectPostsSortedByLikes)
  const totalLikes = useSelector(selectTotalLikes)
  const dispatch = useDispatch()

  return (
    <div>
      <h2>Posts</h2>
      <p>Total likes: {totalLikes}</p>
      {posts.map((post) => (
        <div key={post.id} style={{ marginBottom: '12px' }}>
          <span>{post.title}</span>
          <button onClick={() => dispatch(postLiked(post.id))} style={{ marginLeft: '8px' }}>
            ❤️ {post.likes}
          </button>
          <button onClick={() => dispatch(deletePost(post.id))} style={{ marginLeft: '4px' }}>
            🗑
          </button>
        </div>
      ))}
    </div>
  )
}

export default Posts
