import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='bg-black p-5'>
        <ul className='flex justify-center '>
            <li className='border rounded text-white p-3 m-2'>
                <Link to='/home' >Home</Link>
            </li>
            <li className='border rounded text-white p-3 m-2'>
                <Link to='/about' >About</Link>
            </li>
            <li className='border rounded text-white p-3 m-2'>
                <Link to='/contact' >Contact Us</Link>
            </li>
        </ul>
    </div>
  )
}

export default Navbar