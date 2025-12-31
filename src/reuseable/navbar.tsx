import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center p-4 mt-5 mx-10'>
       <h1 className='text-4xl font-bold leading-8'>Lando <br/> <span className='font-light'>Norris</span></h1>
       <div className='flex gap-5'>
        <p className='bg-[#d2ff00] py-3 px-5 rounded-lg font-bold text-xl'>Store</p>
       <p className='bg-[#d2ff00] py-3 px-5 rounded-lg font-bold text-xl'>Menu</p>
       </div>
    </div>
  )
}

export default Navbar