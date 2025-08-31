

import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import BackButton from './BackButton'
import Spinner from './Spinner'
import { useEffect } from 'react'

const EditBook = () => {
    const [title,setTitle]=useState('')
    const [author,setAuthor]=useState('')
    const [publishedYear,setPublishedYear]=useState('')
    const [loading,setLoading]=useState(false);
    const {id}=useParams();
    useEffect(()=>{
        setLoading(true);
        axios.get(`http://localhost:8000/api/books/${id}`)
        .then(res=>{
                        console.log(res)

            setLoading(false)
            setTitle(res.data.data.title)
            setAuthor(res.data.data.author)
            setPublishedYear(res.data.data.publishedYear)
        })
        .catch(err=>{
            setLoading(false)
            console.log(err)
        })
    },[])
    const navigate=useNavigate();
    const handleSaveBook=()=>{
        const data={
            title,
            author,
            publishedYear
        };
        setLoading(true);
        axios.put(`http://localhost:8000/api/books/${id}`,data)
        .then(()=>{
            setLoading(false);
            navigate('/')

        }).catch((error)=>{
            setLoading(false);
            alert("An error occured.Please Check Console",error)
        })
    }
  return (
    <div className="p-4">
        <BackButton/>
        <h1 className='text-3xl my-4'>Edit Book</h1>
        {loading?(
            <Spinner/>
        ):''}
        <div className="flex flex-col border-2 border-sky-400 rounded-xl w-[600px] p-4 mx-auto">
            <div className="my-4">
                <label htmlFor="" className="text-xl mr-4 text-gray-500">Title</label>
                <input type="text" className='border-2 border-gray-500 px-4 py-2 w-full' value={title} onChange={(e)=>setTitle(e.target.value)} name="" id="" />
            </div>
            <div className="my-4">
                <label htmlFor="" className="text-xl mr-4 text-gray-500">Author:</label>
                <input type="text" className='border-2 border-gray-500 px-4 py-2 w-full' value={author} onChange={(e)=>setAuthor(e.target.value)} name="" id="" />
            </div>
            <div className="my-4">
                <label htmlFor="" className="text-xl mr-4 text-gray-500">Published Year</label>
                <input type="number" className='border-2 border-gray-500 px-4 py-2 w-full' value={publishedYear} onChange={(e)=>setPublishedYear(e.target.value)} name="" id="" />
            </div>
            <button className="p-2 bg-sky-300 m-8" onClick={handleSaveBook}>
                Save
            </button>
        </div>
        
        

    </div>

  )
}

export default EditBook