
import "./Login.css"

import React from 'react'
import { useState, useEffect } from 'react'
import { useDispatch , useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../../Features/AuthSlice'
import authSlice from '../../Features/AuthSlice'

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

    const {loading , error} = useSelector((state) =>{
        return state.auth
    })
    const [email , setEmail] = useState('')
    const [password , setPassword] = useState('')


    const handleLogin = async ()=>{
        const result = await dispatch(loginUser({email , password}))
        if (loginUser.fulfilled.match(result)) {
            navigate("/")
        }
    }
  return (
    <form>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type='email' placeholder='Email'/>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type='password' placeholder='Password'/>
        <button onClick={() => handleLogin()} disabled={loading}>Login <span>→</span></button>
    </form>
  )
}


