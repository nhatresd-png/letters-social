import { useEffect, useState } from 'react'
import Header from './components/Header'
import CreatePostForm from './components/CreatePostForm'
import NewsFeed from './components/NewsFeed'
import Footer from './components/Footer'
import { initialPosts } from './data/posts'
import { formatCurrentTime } from './utils/sanitize'

function App() {
  const [posts, setPosts] = useState(initialPosts)
  const [showFeed, setShowFeed] = useState(true)
  console.log('Render App')

  function handleAddPost(newPostData) {
    const newPost = {
      id: Date.now(),
      author: newPostData.author,
      topic: newPostData.topic,
      time: formatCurrentTime(),
      content: newPostData.content,
      likes: 0,
      isLiked: false,
      comments: [],
    }
    // Thêm bài viết mới lên đầu danh sách theo nguyên tắc bất biến
    setPosts((prev) => [newPost, ...prev])
  }

  function handleLike(id) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== id) return post
        const nextLiked = !post.isLiked
        return {
          ...post,
          isLiked: nextLiked,
          likes: nextLiked ? post.likes + 1 : Math.max(0, post.likes - 1),
        }
      }),
    )
  }

  function handleAddComment(postId, commentData) {
    const newComment = {
      id: Date.now(),
      author: commentData.author,
      text: commentData.text,
      time: formatCurrentTime(),
    }
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...(post.comments ?? []), newComment] }
          : post,
      ),
    )
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`
  }, [posts.length])

  return (
    <>
      <Header />
      <main className="page">
        <CreatePostForm onAddPost={handleAddPost} />
        <button type="button" onClick={() => setShowFeed((prev) => !prev)}>
          {showFeed ? 'Ẩn bảng tin' : 'Hiện bảng tin'}
        </button>
        {showFeed && (
          <NewsFeed
            posts={posts}
            onLike={handleLike}
            onAddComment={handleAddComment}
          />
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
