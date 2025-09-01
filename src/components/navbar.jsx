import React from "react";
function navbar(){
 
    return <nav className="bg-[#3c1323]">
        <ul className="nav-list flex text-white justify-between items-center ">
            <li id="logo" className="sm:ml-5"><img src="logo.jpg" className="h-20 sm:h-28 rounded-2xl"alt="" /></li>
            <li id="title" className="  text-xl sm:text-4xl font-bold ">MovieScout</li>

            <li className="flex">
                
                <div className="flex-col mr-6 sm:mr-0">
                 <div id="title" className=" text-sm sm:mr-5">Soumya Suryan</div>
                 <div id="title" className=" text-sm sm:mr-5">CSE-Aiml</div>
            </div></li>
           
        </ul>
    </nav>
}
export default navbar;