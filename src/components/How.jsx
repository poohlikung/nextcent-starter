import React from 'react'
import img02 from '../assets/img/img-02.png'
function How() {
  return (
    <div className="py-10">
          <div className="container mx-auto max-w-[1320px] p-10 grid grid-cols-1 md:grid-cols-2">
            <div>
                <img src={img02} alt="" />
            </div>
            <div className="">
                <h3 className="mt-5 md:mt-0 text-[#717171] font-semibold text-[25.06px]">How to design your site footer like  <br />we did</h3>
                <p className="my-5 text-[#717171] text-[9.74px]">Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.</p>
            <a href="#" className="inline-flex justify-center items-center py-3 px-8 text-white
                            border rounded-sm bg-[#4CAF4F] mt-5">Learn More</a>
            </div>
          </div>
        </div>
  )
}

export default How