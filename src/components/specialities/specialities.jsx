import React from "react";
import { GiHeartWings } from "react-icons/gi";

import { TiShoppingCart } from "react-icons/ti";

  import flower from "../../assets/beanscoffee.png"
 import brownie from "../../assets/fudgeBrownie.png"
  import crossant from "../../assets/pasteries.png"
    import promotion from "../../assets/promotion.jpeg"
     import velvet from "../../assets/redVelvet.png"
         import oreo from "../../assets/oreoCupcake.png"


const Specialities = () => {
    return(
    <>
    <div className="flex flex-col justify-center items-center bg-[#f6efe7]  pt-10 pb-14">
      <h1 className="text-[#633d25] text-xl mb-2">Our Specialities</h1>
      <div className="flex items-center justify-center text-[#df7773] gap-2 my-5"><span className="w-[1.5cm] h-[2px] bg-[#df7773]"></span><GiHeartWings /><span className="w-[1.5cm] h-[2px] bg-[#df7773]"></span></div>
      <i className="text-[black] text-3xl  ">Made For You, Fresh Every Day</i> 
      </div>
      <div className="flex justify-around bg-[#f6efe7] gap-4 pl-20 pr-20 mb-30">
        <div className="flex flex-col bg-[#F1E2CF] w-[15%] h-[20%] border-2 border-[#F1E2CF] rounded-lg justify-center items-center">
            <img src={flower} alt="" className="w-full h-40 object-cover rounded-lg"/>
            <h2 className="text-[#633d25] font-semibold mb-4 mt-4">Coffee</h2>
            <p className="text-[#633d25] mb-4">Warm, rich & <br /> perfectly brewed.</p>
        </div>
        <div className="flex flex-col bg-[#F1E2CF] w-[15%] h-[20%] border-2 border-[#F1E2CF] rounded-lg justify-center items-center">
            <img src={brownie} alt="" className="w-full h-40 object-cover rounded-lg"/>
            <h2 className="text-[#633d25] font-semibold mb-4 mt-4">Brownies</h2>
            <p className="text-[#633d25] mb-4">Fudgy, chocolatey <br /> & irrestible.</p>
        </div>
        <div className="flex flex-col bg-[#F1E2CF] w-[15%] h-[18%] border-2 border-[#F1E2CF] rounded-lg justify-center items-center">
            <img src={velvet} alt="" className="w-full h-40 object-cover rounded-lg"/>
            <h2 className="text-[#633d25] font-semibold mb-4 mt-4">Cupcakes</h2>
            <p className="text-[#633d25] mb-4">Cute, creamy & <br /> full of joy.</p>
        </div>
        <div className="flex flex-col bg-[#F1E2CF] w-[15%] h-[18%] border-2 border-[#F1E2CF] rounded-lg justify-center items-center">
            <img src={crossant} alt="" className="w-full h-40 object-cover rounded-lg"/>
            <h2 className="text-[#633d25] font-semibold mb-4 mt-4">Pastries</h2>
            <p className="text-[#633d25] mb-4">Flakey, buttery & <br /> absolutely tasty.</p>
        </div>
        <div className="flex flex-col bg-[#F1E2CF] w-[15%] h-[18%] border-2 border-[#F1E2CF] rounded-lg justify-center items-center">
            <img src={oreo} alt="" className="w-full h-40 object-cover rounded-lg"/>
            <h2 className="text-[#633d25] font-semibold mb-4 mt-4">Cakes</h2>
           <p className="text-[#633d25] mb-4">Soft, delicious & <br /> made with love.</p>
        </div>
      </div>
       <div className="bg-[#0A0A08] flex justify-around h-[360px] ml-20 mr-20">  
        <div className="flex flex-col justify-around text-[#f6efe7] pl-30 w-1/2 h-[360px]">
            <p className="text-xl">Good Food. Good Mood.</p>
            <i className="text-5xl">Great Coffee!</i>
            <button className=" flex bg-[#df7773] hover:bg-[#c0605d] text-[#faede4] pl-8 font-bold py-2 px-4 w-[120px] rounded">Visit Us</button>
        </div>
        <div className="flex w-1/2 justify-end pr-30">
            <img src={promotion} alt="" className="w-[80%] h-[360px] object-cover"/>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center bg-[#f6efe7]  pt-6 pb-14">
      <h1 className="text-[#633d25] text-xl ">Our Popular Picks</h1>
      <div className="flex items-center justify-center text-[#df7773] gap-2 my-5"><span className="w-[1.5cm] h-[2px] bg-[#df7773]"></span><GiHeartWings /><span className="w-[1.5cm] h-[2px] bg-[#df7773]"></span></div>
      </div>


    <div className="flex justify-around gap-4 mt-8 mb-20 h-90">
            <div className="flex flex-col bg-[#F1E2CF] w-60 h-90 border-2 border-[#F1E2CF] rounded-lg ">
            <img src={flower} alt="" className="w-60 h-50 object-cover rounded-lg"/>
           <center><h2 className="text-[#633d25] font-semibold mb-7 mt-6">Chocolate Brownie </h2></center>
            <div className="text-[#df7773] ml-8 w-12 h-px bg-[#df7773]"></div>
            <div className="flex justify-around gap-2 mt-5">
            <p className="text-[#633d25] mb-4">Rs 280</p>
            <div className="flex justify-center items-center bg-[#df7773] text-[#ddb7a6] rounded-full p-3"><TiShoppingCart /></div>
        </div>
        </div>
        <div className="flex flex-col bg-[#F1E2CF] w-60 h-90 border-2 border-[#F1E2CF] rounded-lg ">
            <img src={brownie} alt="" className="w-60 h-50 object-cover rounded-lg"/>
            <center><h2 className="text-[#633d25] font-semibold mb-7 mt-6">Chocolate Brownie</h2></center>
            <div className="text-[#df7773] ml-8 w-12 h-px bg-[#df7773]"></div>
            <div className="flex justify-around gap-2 mt-5">
            <p className="text-[#633d25] mb-4">Rs 340</p>
           <div className="flex justify-center items-center bg-[#df7773] text-[#ddb7a6] rounded-full p-3"><TiShoppingCart /></div>
        </div>
        </div>
        <div className="flex flex-col bg-[#F1E2CF] w-60 h-90 border-2 border-[#F1E2CF] rounded-lg">
            <img src={velvet} alt="" className="w-60 h-50 object-cover rounded-lg"/>
           <center><h2 className="text-[#633d25] font-semibold mb-7 mt-6">Red Velvet Cupcake</h2></center>
            <div className="text-[#df7773] ml-8 w-12 h-px bg-[#df7773]"></div>
            <div className="flex justify-around gap-2 mt-5">
            <p className="text-[#633d25] mb-4 ">Rs 420</p>
            <div className="flex justify-center items-center bg-[#df7773] text-[#ddb7a6] rounded-full p-3"><TiShoppingCart /></div>
        </div>
        </div>
        <div className="flex flex-col bg-[#F1E2CF] w-60 h-90 border-2 border-[#F1E2CF] rounded-lg">
            <img src={oreo} alt="" className="w-60 h-50 object-cover rounded-lg"/>
            <center><h2 className="text-[#633d25] font-semibold mb-7 mt-6">Oreo Cupcake</h2></center>
            <div className="text-[#df7773] ml-8 w-12 h-px bg-[#df7773]"></div>
            <div className="flex justify-around gap-2 mt-5">
            <p className="text-[#633d25] mb-4">Rs 480</p>
          <div className="flex justify-center items-center bg-[#df7773] p-3 text-[#ddb7a6] rounded-full "><TiShoppingCart /></div>
        </div>
        </div>
        </div>
    </>
    )
}
export default Specialities