import React from 'react'
import { useEffect } from 'react'
import "./Categories.css"
import { fetchCategories } from '../../Features/CategorySlice'
import { useDispatch, useSelector } from 'react-redux'

export default function Categories() {
  const dispatch = useDispatch()
    const { categories, loading, error } = useSelector((state) => state.categories)

    useEffect(() => {
        dispatch(fetchCategories())
    }, [dispatch])

    

    if (categories.length === 0){
        return <p className='status'>Категорий пока нет</p>
    } 
  return (
   <>
  <div className='categories-list'>
    {categories.map((elem) => (
      <div className='category'>
        <span>{elem.name}</span>
        <span>{elem.slug}</span>
      </div>
          
    ))}
  </div>
</>
  )
}

