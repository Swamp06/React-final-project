import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addDoctors } from "../../Features/DoctorSlice";

export default function AddProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
    
  const {loading , error} = useSelector((state) =>{
          return state.doctors
      })


    const [name , setName] = useState('')
    const [clinic , setClinic] = useState('')
    const [experience , setExperience] = useState('')
    const [price , setPrice] = useState('')
    const [categoryId , setCategoryId] = useState('')
    const [images , setImages] = useState('')
    const [description , setDescription] = useState('')
    const [userId , setUserId] = useState('')
  const handleSubmit = async (e) => {

    const result = await dispatch(addDoctors({name, clinic, experience, price, categoryId, images, description, userId}))
    if (addDoctors.fulfilled.match(result)) {
      navigate("/")
    }
  };

  return (
    <form className="form">
        <input type='text' placeholder='Name' value={name} onChange={(e) => setName(e.target.value)}/>
        <input type='text' placeholder='Clinic' value={clinic} onChange={(e) => setClinic(e.target.value)}/>
        <input type='text' placeholder='Experience' value={experience} onChange={(e) => setExperience(e.target.value)}/>
        <input type='number' placeholder='Price' value={price} onChange={(e) => setPrice(e.target.value)}/>
        <input type='text' placeholder='CategoryId' value={categoryId} onChange={(e) => setCategoryId(e.target.value)}/>
        <input type='text' placeholder='Images' value={images} onChange={(e) => setImages(e.target.value)}/>
        <input type='text' placeholder='Description' value={description} onChange={(e) => setDescription(e.target.value)}/>
        <input type='text' placeholder='UserId' value={userId} onChange={(e) => setUserId(e.target.value)}/>

      <button onClick={()=>handleSubmit()} disabled={loading}>Добавить товар</button>
    </form>
  );
}