import React from "react";
import icon01 from "../assets/img/icon-01.png";
import icon02 from "../assets/img/icon-02.png";
import icon03 from "../assets/img/icon-03.png";
function Community() {
  return (
    <main className="container mx-auto max-w-[1320px] text-center">
      <h2 className="text-[#4D4D4D] font-semibold text-[25.05px]">
        Manage your entire community <br /> in a single system
      </h2>
      <p className="text-[#717171]">Who is Nextcent suitable for?</p>
      <div className="grid  grid-cols-1 md:grid-cols-3 gap-[100px] m-10 md:m-0 md:mt-5">
        <div className="shadow-lg p-10 rounded-lg">
            <img className="mx-auto" src={icon01} alt="" />
            <h3 className="font-bold text-[#4D4D4D] text-[19.49px]">Membership<br />Organisations</h3>
            <p className="text-[#717171]">Our membership management software provides full automation of membership renewals and payments</p>
        </div>
        <div className="shadow-lg p-10 rounded-lg">
            <img className="mx-auto" src={icon02} alt="" />
            <h3 className="font-bold text-[#4D4D4D] text-[19.49px]">National<br />Associations</h3>
            <p className="text-[#717171]">Our membership management software provides full automation of membership renewals and payments</p>
        </div>
        <div className="shadow-lg p-10 rounded-lg">
            <img className="mx-auto" src={icon03} alt="" />
            <h3 className="font-bold text-[#4D4D4D] text-[19.49px]">Clubs And<br />Groups</h3>
            <p className="text-[#717171]">Our membership management software provides full automation of membership renewals and payments</p>
        </div>
      </div>
    </main>
  );
}

export default Community;
