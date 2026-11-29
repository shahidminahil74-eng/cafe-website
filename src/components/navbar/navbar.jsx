import React from "react";
import cup from "../../assets/heartCup.jpeg"
import { Link } from "react-router-dom";

const Navbar = () => {
    return(
    <>
    <header>
    <nav >
        <div className="flex justify-around items-center pt-6 pb-6 bg-[#F6EFE7]">
        <div className="flex py-2 px-4 bg-[#F6EFE7]">
         <img src={cup} alt="" width={80} height={80}/> 
        <div className="flex flex-col justify-center items-center text-[#3a1e13]">
            <i>SweetBrew</i>
            <small>CAFE & BAKERY</small>
        </div>
        </div>
        <div className="flex justify-center items-center gap-4 list-none bg-[#F6EFE7] text-[black]  font-bold py-2 px-4 rounded">
            <li><Link className="hover:text-[#7a3027]" to="/">Home</Link></li>
           <li><Link className="hover:text-[#7a3027]" to="/specialities">Specialities</Link></li>
           <li><Link className="hover:text-[#7a3027]" to="/menu">Menu</Link></li>
           <li><Link className="hover:text-[#7a3027]" to="/about">About</Link></li>
            <li><Link className="hover:text-[#7a3027]" to="/contact">Contact</Link></li>
        </div>
        <div><Link to="/menu"><button className=" flex bg-[#df7773] justify-center items-center hover:bg-[#c0605d] text-[#faede4] font-bold py-2 px-4 rounded">Order Online</button></Link></div>
        </div>
    </nav>
    </header>
    
    </>
) 
}
export default Navbar