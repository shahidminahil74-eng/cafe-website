import React from "react";
import { IoLocationSharp } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaClock } from "react-icons/fa6";
import { GiHeartWings } from "react-icons/gi";
import asthetics from "../../assets/beautifull.png"

const Contact = () => {
    return(
    <>
     <div className="flex flex-col justify-center items-center gap-4">
        <h1 className="text-[#633d25] text-xl ">LET'S CONNECT</h1>
         <div className="flex items-center justify-center text-[#df7773] gap-2 my-3"><span className="w-[1.5cm] h-[2px] bg-[#df7773]"></span><GiHeartWings /><span className="w-[1.5cm] h-[2px] bg-[#df7773]"></span></div>
        <i className="text-[black] text-3xl ">We'd Love to Hear From You!</i>
     </div>
     <div className="flex justify-around gap-4 mt-10 mb-10">
     <div className="flex flex-col items-center gap-3 bg-[#f5e3d8] p-7 rounded-lg shawdow-xl">
        <div className="text-[#df7773] text-xl"><IoLocationSharp /></div>
        <b>Visit Us</b>
        <p>123 Coffe Lane,<br /> Lahore, Pakistan</p>
     </div>
     <div className="flex flex-col items-center gap-3 bg-[#f5e3d8] p-5 rounded-lg shawdow-xl">
          <div className="text-[#df7773] text-xl"><FaPhoneAlt /></div>
          <b>Call Us</b>
          <p>+92 300 1234567</p>
     </div>
     <div className="flex flex-col items-center gap-3 bg-[#f5e3d8] p-5 rounded-lg shawdow-xl">
          <div className="text-[#df7773] text-xl"><MdEmail /></div>
          <b>Email Us</b>
          <p>hello@sweetbrew.com</p>
     </div>
     <div className="flex flex-col items-center gap-3 bg-[#f5e3d8] p-7 rounded-lg shawdow-xl">
        <div className="text-[#df7773] text-xl"><FaClock /></div>
        <b>Opening Hours</b>
        <p>Mon - Sun<br /> 8:00 AM - 11:00 PM</p>
     </div>
     </div>
     <div className="flex justify-around ">
     <div className="mt-20 mb-20">
           <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13604.946885953845!2d74.27359998715819!3d31.517657700000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919037406be239f%3A0xd60bce733e296d24!2sBundu%20Khan%20Sweets%20%26%20Bakers%20-%20Iqbal%20Town!5e0!3m2!1sen!2s!4v1794329889098!5m2!1sen!2s" width="600" height="450" style={{border:0}} allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
     </div>
     <div className="flex flex-col justify-center">
            <i className="flex justify-center mb-8 text-2xl">You are Welcome Here To <br /> Taste Richness & Feel Comfy!!</i>
      <img src={asthetics} alt="" width={400} height={400}/>
     </div>
     </div>
    
    
    </>
    )
}
export default Contact