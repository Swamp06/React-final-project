import React from 'react'
import { useEffect } from 'react'
import "./DoctorList.css"
import { fetchDoctors , deleteDoctors } from '../../Features/DoctorSlice'
import { useDispatch, useSelector } from 'react-redux'

export default function DoctorCardList() {
  const dispatch = useDispatch()
    const { doctors, loading, error } = useSelector((state) => state.doctors)
    const { categories } = useSelector((state) => state.categories)
    useEffect(() => {
        dispatch(fetchDoctors())
    }, [dispatch])

    const handleDelete = async (id) => {
        if (!window.confirm('Удалить товар?')) return
        const result = await dispatch(deleteDoctors(id))
    }

    if (doctors.length === 0){
        return <p className='status'>Товаров пока нет</p>
    } 
  return (
   <>
  <div className='doctor-list'>
    {doctors.map((elem) => (
      <div key={elem._id} className="doctor-card">
        <div className='doctor-card-top'>
          <img 
            src={elem.images } 
          />
          <button className='delete' onClick={()=>handleDelete(elem._id)}>❌</button>
          {categories.map((category)=>(
            <div className='doctor-category'>{category.slug}</div>
          ))}
          
        </div>  
        <div className='doctor-card-bottom'>
          <span className='doctor-name'>{elem.name}</span>

          <div className='doctor-info-row'>
            <span className='info-label'>КЛИНИКА:</span>
            <span className='info-value'>{elem.clinic}</span>
          </div>

          <div className='doctor-info-row'>
            <span className='info-label'>ОПЫТ:</span>
            <span className='info-value'>{elem.experience}</span>
          </div>

          <span className='doctor-description'>{elem.description || "Описание отсутствует"}</span>

          <div className='doctor-btn-box'>
            <span className='doctor-price'>{elem.price} ₽</span>
            <button className='doctor-btn'>ЗАПИСАТЬСЯ</button>
          </div>
        </div>
      </div>      
    ))}
  </div>
</>
  )
}

