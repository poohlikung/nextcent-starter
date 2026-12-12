import React from "react";
import articleImg01 from "../assets/img/article-01.png";
import articleImg02 from "../assets/img/article-02.png";
import articleImg03 from "../assets/img/article-03.png";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
const articleImg = [articleImg01,articleImg02,articleImg03];
const articleText = [
   " Creating Streamlined Safeguarding Processes with OneRen",
   "What are your safeguarding responsibilities and how can you manage them?",
   "Revamping the Membership Model with Triathlon Australia"
]
function Article() {
  return (
    <div className="pt-10 p-20 text-center">
      <div className="container mx-auto max-w-[1320px]">
        <h3 className="text-[25.06] font-semibold text-[#4D4D4D]">
          Caring is the new marketing
        </h3>
        <p className="text-[#717171]">
          The Nextcent blog is the best place to read about the latest
          membership insights,
          <br /> trends and more. See who's joining the community,
          <br /> read about how our community are increasing their membership
          income and lot's more.​
        </p>
        <div className="my-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {articleImg.map((items,index)=>(
             <div className="relative m-5 md:m-0" key={index}>
              <img className="rounded-xl" src={items} alt="" />
              <div className="absolute bg-[#F5F7FA] bottom-[-50px] left-[50%] w-full p-5 shadow-lg rounded-xl  translate-x-[-50%] max-w-[350px]">
                <p className="font-bold text-[1.25rem] text-[#71717] mb-5">{articleText[index]}</p>
                <a className="font-bold text-[#4CAF4F] justify-center flex flex-row items-center" href="#">Readmore <HiOutlineArrowNarrowRight className="ml-2"/></a>
              </div>
            </div>   
            ))
            
            }
           
          </div>
        </div>
      </div>
    </div>
  );
}

export default Article;
