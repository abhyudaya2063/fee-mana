import React from 'react'

const Sidebar= ({setShowDash}) => {
  return (
    <div className='h-full w-[20%] bg-gray-400 '>
                <p className='text-blue-600 font-bold font-serif text-xl'>Fee Management</p>
                <p onClick={()=>setShowDash(true)} className='font-serif'>Dashboard </p>
                <p onClick={()=>setShowDash(false)} className='font-serif'>Student Management</p>
            </div>
  )
}

export default Sidebar;