import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addCategories } from "../../Features/CategorySlice";

export default function addCategory() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
    
  const {loading , error} = useSelector((state) =>{
          return state.doctors
      })
    const { categories } = useSelector((state) => state.categories)


    const [name , setName] = useState('')
    const [slug , setSlug] = useState('')

  const handleSubmit = async (e) => {

    const result = await dispatch(addCategories({name, slug}))
    if (addCategories.fulfilled.match(result)) {
      navigate("/")
    }
  };

  return (
    <form className="form">
        <input type='text' placeholder='Name' value={name} onChange={(e) => setName(e.target.value)}/>
        <input type='text' placeholder='Slug: "Терапевт", "Стоматолог", "Хирург", "Педиатр", "Дерматолог"' value={slug} onChange={(e) => setSlug(e.target.value)}/>

      <button onClick={()=>handleSubmit()} disabled={loading}>Добавить категорию</button>
    </form>
  );
}