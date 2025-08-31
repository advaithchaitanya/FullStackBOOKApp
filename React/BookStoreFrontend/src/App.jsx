import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import ShowBook from './Components/ShowBook'
import CreateBooks from './Components/CreateBooks'
import EditBook from './Components/EditBook'
import DeleteBook from './Components/DeleteBook'

const App = () => {
  return (

   <>
   

    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/books/create' element={<CreateBooks/>}></Route>
      <Route path='/books/details/:id' element={<ShowBook/>}></Route>
      <Route path='/books/edit/:id' element={<EditBook/>}></Route>
      <Route path='/books/delete/:id' element={<DeleteBook/>}></Route>
    </Routes>
   </>
  )
}

export default App