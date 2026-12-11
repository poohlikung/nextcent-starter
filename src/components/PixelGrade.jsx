import React from "react";
import img01 from "../assets/img/img-01.png";
function PixelGrade() {
  return (
    <div className="py-10">
      <div className="container mx-auto max-w-[1320px] p-10 grid grid-cols-1 md:grid-cols-2">
        <div>
            <img src={img01} alt="" />
        </div>
        <div className="">
            <h3 className="mt-5 md:mt-0 text-[#717171] font-semibold text-[25.06px]">The unseen of spending three <br />years at Pixelgrade</h3>
            <p className="my-5 text-[#717171] text-[9.74px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
        <a href="#" className="inline-flex justify-center items-center py-3 px-8 text-white
                        border rounded-sm bg-[#4CAF4F] mt-5">Learn More</a>
        </div>
      </div>
    </div>
  );
}

export default PixelGrade;
