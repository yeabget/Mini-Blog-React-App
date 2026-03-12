import React from 'react'
import Home from './components/Home'
import About from './components/About'
import PostDetail from './components/PostDetail'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'
export default function App() {
  return (
    <BrowserRouter>
    <nav>
      <Link to='/'>Home</Link>
       <Link to='/about'>About</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About/>}></Route>
         <Route path="/posts/:id" element={<PostDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
