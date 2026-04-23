import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (

    <div className='p-5 bg-success text-white d-flex justify-content-center'>
      <h1>Employees</h1>
      <Link to={'/'} className='text-white p-2'>Go back</Link>
    </div>
  )
}

export default Header