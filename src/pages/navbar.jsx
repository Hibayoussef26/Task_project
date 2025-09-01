import { useEffect, useRef } from "react";
import { assets } from "../assets/assets";

export default function Navbar(){
    
    const sidemenuRef =useRef();
    const openMenu = ()=>{
        sidemenuRef.current.style.transform ='translateX(-16rem)';
    }
    const closeMenu = ()=>{
        sidemenuRef.current.style.transform ='translateX(16rem)';
    }
    useEffect(( )=>{
            if(sidemenuRef.current){
                sidemenuRef.current.style.transform='translateX(16rem)';
} },[])

    return(<>
    <nav className=" w-full h-[60px] px-5 rounded-t-lg lg:px-8 xl:px-[8%] py-4 flex items-center justify-between ">
        <a href="#top">
            <div className="w-28 cursor-pointer text-xl  md:mr-14 mr-6"><img src={assets.Logo} alt="logo"/></div>
        </a>
        <ul className="hidden md:flex items-center  gap-6 lg:gap-8 px-12 py-3 text-[#646464] ">
            <li><a href="#" className="cursor-pointer font-[500] text-[11px]  lg:text-[16px] ">الرئيسية</a></li>
            <li><a href="#" className="cursor-pointer font-[500] text-[11px]  lg:text-[16px] ">المسارات المهنية</a></li>
            <li><a href="#"  className="cursor-pointer font-[500] text-[11px] lg:text-[16px]">احترافي</a></li>
            <li><a  href="#" className="cursor-pointer font-[500] text-[11px] lg:text-[16px] ">حولنا</a></li>
            <li><a href="#" className="cursor-pointer font-[500] text-[11px]  lg:text-[16px]">المدونة</a></li>

        </ul>

        <div className="flex items-center gap-4">
    
            <button className="block  md:hidden ml-3 " ><img className="w-6" src={assets.OpenMenu} alt="open" onClick={openMenu}/></button>
             <div class=" md:block hidden p-[2px] bg-gradient-to-r from-[#ED0BF1] via-[#A078F3] to-[#A0DAFF] rounded-lg">
        <button class="w-full bg-white px-6 py-1 rounded-lg font-bold text-gray-800">تسجيل الدخول</button>
    </div>

        </div>
        
        <ul ref={sidemenuRef} className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-66 top-[60px]
             z-50 bg-gradient-to-r from-[#ED0BF1] via-[#A078F3] to-[#A0DAFF] text-[#333] transition duraion-500 h-screen  ">
            <div  className="absolute right-6 top-6"  >
            <img className="w-8 " src={assets.CloseMenu} alt="close" onClick={closeMenu}/>
            </div>
            <li><a  onClick={closeMenu} href="#top">الرئيسية</a></li>
            <li><a  onClick={closeMenu} href="#">المسارات المهنية</a></li>
            <li><a  onClick={closeMenu} href="#">احترافي</a></li>
            <li><a  onClick={closeMenu} href="#"></a>حولنا</li>
            <li><a  onClick={closeMenu} href="#">المدونة</a></li>
            <div class="block md:hidden p-[2px] bg-gradient-to-r from-[#ED0BF1] via-[#A078F3] to-[#A0DAFF] rounded-lg">
        <button class="w-full bg-white px-6 py-1 rounded-lg font-bold text-gray-800">تسجيل الدخول</button>
    </div>
        </ul>
    </nav>
    </>)

}