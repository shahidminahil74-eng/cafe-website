import React from "react";
import { PiCoffeeLight } from "react-icons/pi";
import { GiCupcake } from "react-icons/gi";
import { TbCakeRoll } from "react-icons/tb";
import { GiCakeSlice } from "react-icons/gi";
import { BsCake2Fill } from "react-icons/bs";
import { SiCakephp } from "react-icons/si";
import { LuCandy } from "react-icons/lu";
import { SiCodefresh } from "react-icons/si";
import { RiCake3Line } from "react-icons/ri";
import { FaRegHeart } from "react-icons/fa6";
import { LuSofa } from "react-icons/lu";
import { BsSuitHeart } from "react-icons/bs";

import beans from "../../assets/beansCoffee.png"
 import brownie from "../../assets/fudgeBrownie.png"
  import crossant from "../../assets/pasteries.png"
import cake from "../../assets/donnuts.png"
     import velvet from "../../assets/redVelvet.png"
import macrons from "../../assets/macrons.jpg"
         import oreo from "../../assets/oreoCupcake.png"



const Menu = () => {
    return (
    <>
    <div className="flex flex-col justify-center items-center gap-2 mt-10 mb-10">
        <i className="text-4xl font-semibold text-[#3a1e13]">OUR MENU</i>
         <span className="text-[#df7773] "><BsSuitHeart /></span>
        <p className="text-2xl font-semibold text-[#3a1e13]"> FRESH • SWEET • DELICIOUS</p>
    </div>
    <div className="flex flex-col justify-center items-center gap-8 mt-10 mb-10">
        <div className="flex w-[80%] justify-between bg-[#FFF5ED] border border-[#dec5b5] rounded-lg">
            <div className="flex flex-col gap-3 pt-8 pb-8 pl-20 w-[60%]">
                        <h2 className="flex gap-2  items-center text-[brown] text-2xl"><PiCoffeeLight />COFFEE</h2>
                        <p >Expresso <span>.........................Rs .  190</span></p>
                        <p >Americano <span>........................Rs .  190</span></p>
                        <p >Cappuccino <span>.......................Rs .  190</span></p>
                        <p >Latte <span>.............................Rs .  190</span></p>
                        <p >Mocha <span>.............................Rs .  190</span></p>
       </div>
       <div className="flex justify-end w-[40%]">
       <img src={beans} alt="coffee" width="340" height="140" className="rounded-2xl"/>
       </div>
            </div>
          <div className="flex w-[80%] justify-between bg-[#fff5ed] border border-[#dec5b5] rounded-lg">
            <div className="flex flex-col gap-3 pt-8 pb-8 pl-20 w-[60%]">
                        <h2 className="flex gap-2  items-center text-[brown] text-2xl"><BsCake2Fill />CAKES</h2>
                        <p >Chocolate Cake <span>...........Rs .  340</span></p>
                        <p >Red Velvet Cake<span>..........Rs .  420</span></p>
                        <p >Cheesecake <span>..........Rs .  520</span></p>
                        <p >Caramel Cake <span>...........Rs .  480</span></p>
                        <p >Oreo Delight Cake <span>............Rs .  450</span></p>
       </div>
       <div className="flex justify-end w-[40%]">
       <img src={velvet} alt="moose" width="340" height="140" className="rounded-2xl"/>
       </div>
            </div>
            <div className="flex w-[80%] justify-between bg-[#FFF5ED] rounded-lg border border-[#dec5b5]">
                <div className="flex flex-col gap-3 pt-8 pb-8 pl-20 w-[60%]">
            <h2 className="flex gap-2  items-center text-[brown] text-2xl"><GiCupcake />CUPCAKES</h2>
                        <p >Chocolate Cupcake<span>.............Rs .  340</span></p>
                        <p >Strawberry Cupcake<span>...............Rs .  280</span></p>
                        <p >Caramel Cupcake <span>...............Rs .  420</span></p>
                        <p >Blueberry Cupcake <span>..............Rs .  480</span></p>
                        <p >Lotus Cupcake<span>................Rs .  460</span></p>
                        <p>Vanilla Cupcake <span>.................Rs .  320</span></p>
       </div>
       <div className="flex justify-end w-[40%]">
       <img src={oreo} alt="cupcakes"  width="340" height="140" className="rounded-2xl"/>
               </div>
                </div>
                <div className="flex w-[80%] justify-between bg-[#FFF5ED] border border-[#dec5b5] rounded-lg">
                <div className="flex flex-col gap-3 pt-8 pb-13 pl-20  w-[60%]">
            <h2 className="flex gap-2  items-center text-[brown] text-2xl"><SiCakephp />PASTRIES</h2>
                        <p >Chocolate Crroissant<span>...............Rs .  240</span></p>
                        <p >Almond Croissant<span>.................Rs .  280</span></p>
                        <p >Cinamon Roll <span>.................Rs .  420</span></p>
                        <p >Blueberry Danish <span>.................Rs .  480</span></p>
                        <p >Banana Croissant<span>.................Rs .  360</span></p>
       </div>
       <div className="flex justify-end w-[40%]">
       <img src={crossant} alt="crossant"  width="340" height="180" className="rounded-2xl"/>
       </div>
                </div>
                <div className="flex w-[80%] justify-between bg-[#FFF5ED] border border-[#dec5b5] rounded-lg  mt-8 mb-8 ">
                <div className="flex flex-col gap-3 pt-8 pb-8 pl-20  w-[60%]">
            <h2 className="flex gap-2  items-center text-[brown] text-2xl"><GiCakeSlice />BROWNIES</h2>
                        <p >Classic Brownie<span>.............Rs .  380</span></p>
                        <p >Walnut Brownie<span>..............Rs .  420</span></p>
                        <p >Fuddy Baked Brownie <span>..........Rs .  450</span></p>
                        <p >Brownie with ice cream <span>............Rs .  580</span></p>
       </div>
       <div className="flex justify-end w-[40%]">
       <img src={brownie} alt="brownies"  width="340" height="140" className="rounded-2xl"/>
       </div>
                </div>
                  <div className="flex w-[80%] justify-between bg-[#fff5ed] border border-[#dec5b5] rounded-lg">
                <div className="flex flex-col gap-3 pt-8 pb-13 pl-20 w-[60%] " >
            <h2 className="flex gap-2  items-center text-[brown] text-2xl"><TbCakeRoll />DONUTS</h2>
                        <p >Chocolate Glazed<span>.................Rs .  380</span></p>
                        <p >Strawberry Frosted<span>.................Rs .  320</span></p>
                        <p >Cinamon with sugar coated <span>.................Rs .  350</span></p>
                        <p >Caramel Drizzle<span>.................Rs .  380</span></p>
                        <p>Oreo Crunch <span>.................Rs .  380</span></p>
       </div>
       <div className="flex justify-end w-[40%]">
       <img src={cake} alt="donuts"  width="340" height="140" className="rounded-2xl"/>
       </div>
                </div>
                 <div className="flex w-[80%] justify-between bg-[#FFF5ED] border border-[#dec5b5] rounded-lg">
                    <div className="flex flex-col gap-4 pt-8 pb-8 pl-20 w-[60%]">
                        <h2 className="flex gap-2  items-center text-[brown] text-2xl"><LuCandy />MACRONS</h2>
                        <p >Chocolate Macron<span>.................Rs .  680</span></p>
                        <p >Pistachio Macron<span>.................Rs .  620</span></p>
                        <p >Strawberry Macron <span>.................Rs .  650</span></p>
                        <p>Rasberry Macron <span>.................Rs .  580</span></p>
                    </div>
                    <div className="flex justify-end w-[40%]">
                     <img src={macrons} alt="macrons"  width="340" height="140" className="rounded-2xl"/> 
                </div>
                </div>
    </div>
    <div className="flex bg-[#f8c1ba] text-[#faede4] justify-around mt-20 mb-20 pt-10 pb-10 pl-10 pr-10">
        <div className="flex flex-col justify-around">
            <div className="flex justify-center items-center text-2xl bg-[transparent] text-[#633d25]"><SiCodefresh /></div>
            <b>Fresh Ingredients</b>
            <p>We use only fresh <br />ingredients</p>
        </div>
        <div className="flex flex-col justify-around">
            <div className="flex justify-center items-center text-2xl bg-[transparent] text-[#633d25]"><RiCake3Line /></div>
            <b>Daily Baked</b>
            <p>Freshly baked <br />every morning</p>
        </div>
        <div className="flex flex-col justify-around">
            <div className="flex justify-center items-center text-2xl bg-[transparent] text-[#633d25]"><FaRegHeart /></div>
            <b>Daily Baked</b>
            <p>Freshly baked <br />every morning</p>
        </div>
        <div className="flex flex-col justify-around">
            <div className="flex justify-center items-center text-2xl bg-[transparent] text-[#633d25]"><LuSofa /></div>
            <b>Daily Baked</b>
            <p>Freshly baked <br />every morning</p>
        </div>
    </div>

    
    
    </>
   )
}
  export default Menu


