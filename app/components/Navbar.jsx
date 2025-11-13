import React from 'react'
import ThemeToggleButton from './ThemeToggleButton'
function Navbar() {
  return (
    <nav className='w-full'>
        <div className='flex items-center justify-between'>
          <span className='text-lg sm:text-2xl'>𝑫𝒆𝒗𝑭𝒊𝒏𝒅𝒆𝒓</span>
             <ThemeToggleButton />
        </div>
    </nav>
  )
}

export default Navbar





