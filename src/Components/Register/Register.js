import React from 'react'
import { useState, useEffect } from 'react'
import { useDispatch , useSelector } from 'react-redux'
import { useNavigate , Link } from 'react-router-dom'
import { registerUser } from '../../Features/AuthSlice'
import authSlice from '../../Features/AuthSlice'
import "./Register.css"


export default function Register() {
  const dispatch = useDispatch()
    const navigate = useNavigate()

    const {loading , error} = useSelector((state) =>{
        return state.auth
    })
    const [firstname , setFirstName] = useState('')
    const [lastname , setLastName] = useState('')
    const [email , setEmail] = useState('')
    const [password , setPassword] = useState('')
    const [avatar , setAvatar] = useState('')

    const handleRegister = async ()=>{
        const result = await dispatch(registerUser({firstname, lastname , email , password , avatar}))
        if (registerUser.fulfilled.match(result)) {
            navigate("/")
        }
    }
  return (
    <form>
        <input type='text' placeholder='FirstName' value={firstname} onChange={(e) => setFirstName(e.target.value)}/>
        <input type='text' placeholder='LastName' value={lastname} onChange={(e) => setLastName(e.target.value)}/>
        <input type='email' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)}/>
        <input type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)}/>
        <input type='text' placeholder='Avatar' value={avatar} onChange={(e) => setAvatar(e.target.value)}/>

        <button onClick={() => handleRegister()} disabled={loading}>Register <span>→</span></button>
    </form>
  )
}




