import React from "react";
import image from "../../assets/footerCup.jpeg"
import { FaHeart } from "react-icons/fa6";
import { FaRegCopyright } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { GrPhone } from "react-icons/gr";
import { MdLocationPin } from "react-icons/md";
import { MdOutlineMailOutline } from "react-icons/md";


import cakii from "../../assets/cakii.png"


const Footer = () => {
    return(
    <>
    <div className="flex justify-around items-center gap-6 text-[#faede4] bg-[#FEC5BC] h-[243px]">
    <div className="flex flex-col justify-around gap-4 ">
        <h2 className="text-[#633d25] text-3xl font-semibold">Stay in the Loop</h2>
        <p className="text-[black]">Subscribe to get special offers and <br />sweet updates!</p>
    </div>
    <div className=" flex justify-center items-center">
        <form>
     <input type="email" placeholder=" enter your email" className="bg-[#faede4] text-[brown] border border-gray-300 rounded py-2 px-4"/>
     <button className="bg-[#633d25] text-[#faede4] py-2 px-4">Subscibe</button>
     </form>
     <div className="flex justify-center items-center">
           <img src={image} alt="coffee cup" height={200} className="border-[#633d25] w-[50%] object-cover "/>
     </div>
    </div>
    </div>
    <div className="flex justify-around items-center gap-6 bg-[#3B1F14] text-[#faede4] h-[600px]"> 
    <div className="flex flex-col  w-[30%] justify-around gap-6">
       <div className="flex py-2 px-4 text-[#faede4]">
                <img src={cakii} alt="" width={80} height={80}/> 
               <div className="flex flex-col justify-center">
                   <i>SweetBrew</i>
                   <small>CAFE & BAKERY</small>
         </div>
        </div>
        <p className="flex flex-col justify-center pl-10">A cozy place for coffee <br />lovers and dessert <br />enthusiasts.</p>
        <div className="flex items-center gap-4 pl-10 ">
            <div className="rounded-full bg-[#FEC5BC] text-[#3B1F14] p-2"><FaFacebookF /></div>
           <div className="rounded-full bg-[#FEC5BC] text-[#3B1F14] p-2"><FaInstagram /></div>
            <div className="rounded-full bg-[#FEC5BC] text-[#3B1F14] p-2"><FaTwitter /></div>
        </div>
        </div>
        <div>
            <div className="flex justify-around gap-24">
                <div className="flex flex-col gap-4">
                    <p>Quick Links</p>
                    <p>Home</p>
                    <p>Menu</p>
                    <p>About Us</p>
                    <p>Specialities</p>
                    <p>Contact</p>
                </div>
                <div className="flex flex-col gap-4">
                   <p>Opening Hours</p>
                    <p>Monday - Friday</p>
                    <p>8:00 AM - 10:00 PM</p>
                    <p className="pt-4">Saturday - Sunday</p>
                     <p>9:00 AM - 11:00 PM</p>
                </div>
                <div className="flex flex-col gap-4">
                <p className="pl-4">Contact Us</p>
                 <p className="flex items-center gap-2"><GrPhone />+92 300 1234567</p>
                  <p className="flex items-center gap-2"><MdOutlineMailOutline />hello@sweetbrew.com</p>
                  <p className="flex items-center gap-2"><MdLocationPin />123 Coffee Lane, Lahore Pakistan.</p>
                </div>
            </div>
         </div> 
      </div>  
          <div className="bg-[#3B1F14] text-[#faede4]  h-[140px]">
                <div className="w-[95%] h-1 bg-[#faede4] font-bold ml-10 mr-10"></div>
                <div className="flex justify-between ml-20 mr-20">
                    <p className="flex gap-4 text-[#faede4] justify-center items-center pt-10 pb-10"><FaRegCopyright />2026 Sweet Brew Cafe & Bakery. All rights reserved.</p>
                    <div className="text-[#df7773] pt-10 pb-10"><FaHeart /></div>
                </div>
          </div>
       
    </>
    )
}
export default Footer