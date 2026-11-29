import React from "react";
import { GoDotFill } from "react-icons/go";
import { BsBalloonHeart } from "react-icons/bs";


 import mainCakes from "../../assets/mainCakes.jpeg"
import Specialities from "../specialities/specialities";
import Menu from "../menu/menu";
import About from "../about/about";
import Contact from "../contact/contact";
import { Link } from "react-router-dom";

const Home = () => {
    return(
    <>
    <div className="flex justify-around bg-[#F6EFE7] gap-10  pb-30 h-[700px] ">
    <div className="w-[40%] flex flex-col mx-20 mt-30 justify-around ">
        <span className="flex items-center gap-2text-[#633d25]">COFFEE<GoDotFill />CAKES<GoDotFill />MEMORIES</span>
        <h1 className="text-[#7a3027] text-3xl font-semibold">CAFE MOMENTS</h1>
        <i className="flex items-center gap-2 text-[#633d25] text-6xl">Made Sweeter<BsBalloonHeart /></i>
        <p>From rich coffees to delightful bakes,<br />every bite is made with love.</p>
        <div className="flex  gap-2 ">
            <Link to="/menu"><button className=" flex bg-[#df7773] justify-center items-center hover:bg-[#c0605d] text-[#faede4] font-bold py-2 px-4 rounded">Explore Menu</button></Link>
            <Link to="/contact"><button className=" flex bg-[#df7773] justify-center items-center hover:bg-[#c0605d] text-[#faede4] font-bold py-2 px-4 rounded">Visit Us</button></Link>
        </div>
    </div>
    <div className="w-[40%] flex flex-col mt-20 justify-around ">
    <img src={mainCakes} alt="" width={600} height={600}/>
    </div>
    </div>
     <Specialities/>
     <Menu/>
     <About/>
      <Contact/>
     {/* <Footer/> */}
    
    
    </>
    )
}
export default Home