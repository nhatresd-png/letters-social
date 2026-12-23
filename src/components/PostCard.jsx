import { useState } from 'react'
import { sanitizeText } from '../utils/sanitize'

const MAX_COMMENT_LENGTH = 200

function PostCard({ post, onLike, onAddComment }) {
  console.log('Render PostCard:', post.id)

  const [showComments, setShowComments] = useState(false)
  const [commentAuthor, setCommentAuthor] = useState('')
  const [commentText, setCommentText] = useState('')
  const [commentError, setCommentError] = useState('')

  const comments = post.comments ?? []

  function handleCommentSubmit(e) {
    e.preventDefault()

    const cleanAuthor = sanitizeText(commentAuthor) || 'Bạn'
    const cleanText = sanitizeText(commentText)

    if (!cleanText) {
      setCommentError('Vui lòng nhập nội dung bình luận.')
      return
    }
    if (cleanText.length > MAX_COMMENT_LENGTH) {
      setCommentError(`Bình luận tối đa ${MAX_COMMENT_LENGTH} ký tự.`)
      return
    }

    onAddComment(post.id, {
      author: cleanAuthor,
      text: cleanText,
    })

    setCommentText('')
    setCommentError('')
  }

  return (
    <article className="post-card">
      <div className="post-meta">
        <div>
          <strong>{post.author}</strong>
          {post.topic && <span className="topic-badge">{post.topic}</span>}
        </div>
        <span>{post.time}</span>
      </div>

      <p>{post.content}</p>

      <div className="post-actions">
        <span className="post-stats">
          {post.likes} lượt thích · {comments.length} bình luận
        </span>
        <div className="post-action-buttons">
          <button
            type="button"
            className={post.isLiked ? 'btn-liked' : ''}
            onClick={() => onLike(post.id)}
          >
            {post.isLiked ? 'Hủy thích' : 'Thích'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowComments((prev) => !prev)}
          >
            {showComments ? 'Ẩn bình luận' : `Bình luận (${comments.length})`}
          </button>
        </div>
      </div>

      {showComments && (
        <div className="comments-section">
          {comments.length === 0 ? (
            <p className="comments-empty">Chưa có bình luận nào. Hãy là người đầu tiên!</p>
          ) : (
            <ul className="comments-list">
              {comments.map((comment) => (
                <li key={comment.id} className="comment-item">
                  <div className="comment-header">
                    <strong>{comment.author}</strong>
                    <span>{comment.time}</span>
                  </div>
                  <p className="comment-body">{comment.text}</p>
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={handleCommentSubmit} className="comment-form" noValidate>
            <input
              type="text"
              className="comment-author-input"
              placeholder="Tên bạn (tùy chọn)"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
            />
            <input
              type="text"
              className="comment-text-input"
              placeholder="Viết bình luận..."
              value={commentText}
              onChange={(e) => {
                setCommentText(e.target.value)
                if (commentError) setCommentError('')
              }}
            />
            <button type="submit">Gửi</button>
          </form>
          {commentError && <small className="error-text">{commentError}</small>}
        </div>
      )}
    </article>
  )
}

export default PostCard
