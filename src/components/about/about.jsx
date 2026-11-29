import React from "react";
import sitting from "../../assets/sitting.png"
import { GiHeartWings } from "react-icons/gi";


const About = () => {
    return(
    <>
    <div className="flex flex-col justify-center items-center bg-[#f6efe7]  pt-10 pb-10">
          <h1 className="text-[#633d25] text-2xl">About Us</h1>
          <div className="flex items-center justify-center text-[#df7773] gap-2 my-5"><span className="w-[1.5cm] h-[2px] bg-[#df7773]"></span><GiHeartWings /><span className="w-[1.5cm] h-[2px] bg-[#df7773]"></span></div>
          <i className="text-[black] text-3xl  ">Where Taste Meets Comfort</i> 
          </div>
    <div className="flex justify-around bg-[#f6efe7] h-[600px]">
    <div className="flex flex-col justify-center gap-8 ml-26 pt-20 pb-20 w-[50%]">
        <h1 className="text-[#7a3027] text-xl font-bold">A LITTLE ABOUT US</h1>
        <i className="text-[black] text-5xl font-semibold">More Than Just a Cafe</i>
        <p className="text-[#633d25]">Brew is a small cozy cafe where every cup <br />of coffee and every bite of cake is a celebration of <br /> flavor and happiness. Thank you for being a part <br />of our sweet journey!</p>
    <button className="bg-[#633d25] w-[33%] hover:bg-[#4a2c1a] pt-4 pb-4 text-[#faede4] font-bold py-2 px-4 rounded">Read Our Story</button>
    </div>
    <div className="flex justify-center pt-20 pb-20 w-[50%]">
        <img src={sitting} alt="" width="520" height="400"/>
    </div>
    </div>
    </>
    )
}
export default About