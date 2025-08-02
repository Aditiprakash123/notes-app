import React from 'react'
import pen from './Components/pen.jpg'
import sticky from './Components/sticky.png'
function Header() {
  return (
   <div className="flex justify-center items-center ">
      <img src={pen} alt="pen" className="w-12 hover:scale-110 transition-transform" />
      <h1 className="text-[90px] font-serif text-white">NOTES APP</h1>
      <img src={sticky} alt="sticky note" className="w-12 hover:scale-110 transition-transform" />
    </div>
  )
}

export default Header
