import React from 'react'
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
function Demo() {
  return (
    <div className='mx-auto max-w-[1320px] bg-[#F5F77FA] py-10 flex flex-col justify-center items-center'>
      
        <h1 className='w-full text-center text-[#263238] md:text-6xl font-semibold text-[4rem] leading-[1]'>Pellentesque suscipit <br />fringilla libero eu.</h1>

    <a className='inline-flex justify-center items-center py-3 px-8 text-white
                        border rounded-sm bg-[#4CAF4F] mt-5' href="">Get a Demo <HiOutlineArrowNarrowRight/></a>
    </div>
  )
}

export default Demo