import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => setPost(data));
  }, [id]);

  if (!post) return <p>Loading...</p>;

  return (
    <div className="post">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <button onClick={() => setLikes(likes + 1)}>👍 Like {likes}</button>
    </div>
  );
}

export default PostDetail;
