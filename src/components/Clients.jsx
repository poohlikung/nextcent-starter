import React from "react";
import clientImgLogo01 from "../assets/img/clients/client-01.png";
import clientImgLogo02 from "../assets/img/clients/client-02.png";
import clientImgLogo03 from "../assets/img/clients/client-03.png";
import clientImgLogo04 from "../assets/img/clients/client-04.png";
import clientImgLogo05 from "../assets/img/clients/client-05.png";
import clientImgLogo06 from "../assets/img/clients/client-06.png";
import clientImgLogo07 from "../assets/img/clients/client-07.png";

const clientsImgLogo = [
  clientImgLogo01,
  clientImgLogo02,
  clientImgLogo03,
  clientImgLogo04,
  clientImgLogo05,
  clientImgLogo06,
  clientImgLogo07,
];
function Clients() {
  return <main className="container mx-auto max-w-[1320px] py-10 text-center">
    <h2 className="text-[25.06px] font-semibold text-[#4D4D4D]">Our Clients</h2>
    <p className="text-[#717171]">We have been working with some Fortune 500+ clients</p>
    <ul className="flex flex-col items-center md:flex-row md:justify-between my-10">

    {clientsImgLogo.map((item,index)=>{
        return <li key={index}>
            <img src={item}  className=""></img>
            </li>
    })}
    </ul>
  </main>;
}

export default Clients;
