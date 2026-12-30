
import "./Header.css"
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import authSlice, { fetchProfile } from '../../Features/AuthSlice'
import './Header.css'

export default function Header() {
  const dispatch = useDispatch()
    const navigate = useNavigate()
    const { user, token } = useSelector((state) => state.auth)

    useEffect(() => {
        if (token && !user){
            dispatch(fetchProfile())
        } 
    }, [token, user, dispatch])

    const handleLogout = () => {
        dispatch(authSlice.actions.logout())
        navigate('/')
    }
  return (
    <header>
        <div className='logo'>
            <Link className='Link' to={"/"}><img src='./images/logo.png'/></Link>
        </div>
        <div className='nav_bar'>
            <Link className='Link' to={"/"}>Home</Link>
            <Link className='Link' to={"/page2"}>Page2</Link>
            <Link className='Link' to={"/about"}>About</Link>
            <Link className='Link' to={"/doctors"}>Doctors</Link>
            <Link className='Link' to={"/categories"}>Categories</Link>
            {user?.role === "chief" ? <Link className='Link' to={"/addcategory"}>Add Category</Link> : ""}
            {user?.role === "chief" ? <Link className='Link' to={"/addcard"}>Add Card</Link> : ""}
            {!token ? <Link className='Link' to={"/register"}>Register</Link> : ""}
            {!token ? <Link className='Link' to={"/login"}><button>Login <span>→</span></button></Link> : <button onClick={handleLogout}>Log Out</button>}
            
            
        </div>
    </header>
  )
}
