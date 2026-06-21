import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex justify-around mx-auto bg-indigo-800 text-white py-2">
        <div className="logo">
            <span className='font-bold text-2xl mx-8'>iTask</span>
        </div>
        <ul className='gap-8 mx-9 flex'>
            <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all'>My Tasks</li>
        </ul>
    </nav>
  )
}

export default Navbar
