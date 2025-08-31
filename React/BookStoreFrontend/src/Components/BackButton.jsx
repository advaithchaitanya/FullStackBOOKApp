import React from 'react'
import {BsArrowLeft} from 'react-icons/bs'
import { Link } from 'react-router-dom'
const BackButton = ({destination='/'}) => {
  return (
    <Link className='  text-black px-4 py-1 rounded-lg w-fit' to={destination}>
        <BsArrowLeft className='text-2xl'/>
        
    </Link>
  )
}

export default BackButton