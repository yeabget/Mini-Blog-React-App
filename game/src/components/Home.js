import React from 'react'
import { Link } from 'react-router-dom'
import { useState,useEffect } from 'react'
export default function Home() {
    const [posts,setPosts]=useState([])
   useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);
  return (
    <div className='container'>
         <h2>Mini Blog</h2>
      {posts.map((post)=><div key={post.id} className='box'>
        <h3>{post.title}</h3>
        <p>{post.body}</p>
         <Link to={`/posts/${post.id}`}>Read More</Link>
      </div>)}
    </div>
  )
}
