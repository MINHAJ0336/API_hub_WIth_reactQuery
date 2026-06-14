import React from 'react';

const PostCard = ({ post }) => {
  return (
    <div className="card post-card">
      <div className="card-badge">📝 Post #{post.id}</div>
      <h3>{post.title}</h3>
      <p>{post.body.substring(0, 120)}...</p>
      <div className="card-footer">
        <small>User ID: {post.userId}</small>
        <button className="read-more">Read More →</button>
      </div>
    </div>
  );
};

export default PostCard;