import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Spinner from './Spinner'
import BackButton from './BackButton'

const DeleteBook = () => {
    const [loading,setLoading]=useState(false);
    const {id}=useParams()
    const navigate=useNavigate()
    const handleDelete=()=>{
        setLoading(true);
        axios.delete(`http://localhost:8000/api/books/${id}`)
        .then(()=>{
            setLoading(false)
            navigate('/')
        })
        .catch(err=>{
            console.log(err)
            setLoading(false)
            alert('failed')
        })
    }
  return (
    <div className="p-4">
        <BackButton/>
        <h1 className="text-3xl my-4">Delete Book</h1>
        {
            loading?<Spinner/>:''
        }
        <div className="flex mx-auto flex-col items-center border-2 border-sky-400 rounded-4xl w-[600px] p-8">
            <h3 className="text-2xl">Are you Sure You Want to delete this book</h3>
            <button className="p-4 bg-red-600 text-white m-8 w-full" onClick={handleDelete}>Yes Delete it</button>
            <button onClick={()=>navigate('/')}>No go back</button>
        </div>
    </div>

  )
}

export default DeleteBook