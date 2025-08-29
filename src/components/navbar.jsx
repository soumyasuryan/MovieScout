import React from "react";
function navbar(){
 
    return <nav className="bg-[#3c1323]">
        <ul className="nav-list flex text-white justify-between ">
            <li id="logo" className="ml-5"><img src="logo.jpg" className="h-28 rounded-2xl"alt="" /></li>
            <li id="title" className=" text-4xl font-bold mt-7">MovieScout</li>

            <li className="flex">
                <img src="https://picsum.photos/seed/picsum/200/300" className="h-10 w-10 rounded-4xl mt-7 mr-2" alt="" />
                <div className="flex-col">
                 <div id="title" className=" text-sm mt-7 mr-5">Soumya Suryan</div>
                 <div id="title" className=" text-sm mr-5">CSE-Aiml</div>
            </div></li>
           
        </ul>
    </nav>
}
export default navbar;