import { useState } from "react";
import { assets } from "../assets/assets";
import { FaFacebook , FaTwitterSquare ,FaLinkedin} from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { motion } from "framer-motion";


export default function Team ( ){
    
    const images = [
    assets.foto_1,
    assets.foto_2,
    assets.foto_3,
    assets.foto_4,
  ];

  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };


    return(
    <div id="about" className="w-full px-[12%] py-10 scroll-mt-20  lg:mt-10 mt-10 ">

       

        <div className='flex  flex-col  m-auto xl:flex-row items-center  gap-20 md:my-20 my-5'>
                
                 <div className="w-full flex flex-col items-center gap-6 p-6">

      <div className="relative w-72 h-96 rounded-2xl overflow-hidden flex items-center justify-center bg-gray-100 shadow-lg">
        
        <img
          key={images[index]}
          src={images[index]}
          alt="slide"
          className="w-full h-full object-cover brightness-80 rounded-2xl"
        />
        
    <svg
      class="pointer-events-none absolute inset-0"
      viewBox="0 0 100 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
    
      <defs>
        <linearGradient id="pinkGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#ec4899" stop-opacity="0.9"/>
          <stop offset="1" stop-color="#d946ef" stop-opacity="0.2"/>
        </linearGradient>
        <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#22d3ee" stop-opacity="0.2"/>
          <stop offset="1" stop-color="#38bdf8" stop-opacity="0.9"/>
        </linearGradient>
      </defs>

      
      <path
        d="M -10,15 C 40,10 90,10 130,80"
        stroke="url(#pinkGrad)"
        stroke-width="1.4"
        stroke-linecap="round"
      />

      
      <path
        d="M -15,95 C 30,120 80,100 115,90"
        stroke="url(#blueGrad)"
        stroke-width="1.4"
        stroke-linecap="round"
      />
    </svg>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={prevSlide}
          className="w-10 h-10 rounded-xl cursor-pointer bg-gradient-to-r from-[#ED0BF1] via-[#8B87F5] to-[#A0DAFF] flex items-center justify-center text-white shadow-md"
        ><IoIosArrowForward/>
          
        </button>

        {/* Progress + Numbers */}
        <div className="flex  mb-[20px] items-center">
          <div className="text-[20px]  text-[#3C9FE3]">
          <div> {String(index + 1).padStart(2, "0")} {" "}</div> 
            <div className="w-40 h-1 bg-gray-300 rounded-full mt-2 overflow-hidden">
            <motion.div
              className="h-full  border border-[#64646433]"
              initial={{ width: 0 }}
              animate={{ width:` ${((index + 1) / images.length) * 100}% `}}
              transition={{ duration: 0.5 }}
            />
          </div>
           <div> {String(images.length).padStart(2, "0")}</div>
          </div>
         
        </div>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="w-10 h-10 rounded-xl cursor-pointer bg-gradient-to-r from-[#ED0BF1] via-[#8B87F5] to-[#A0DAFF] flex items-center justify-center text-white shadow-md"
        ><IoIosArrowBack/>
         
        </button>
      </div>
    </div>
            


            
            
           
                <div className="flex-1 p-5">
                <h4  className="font-[400] text-[20px] Regular text-[#3c9fe3] mb-3">فريقنا</h4>
                <h2 className="font-[800] text[35px] ExtraBold text-[#333333] mb-6">نيكولا اليكساندر</h2>
                <h5 className="font-[500] text[20px] Medium text-[#646464] mb-12">خبير في العمل الاستشاري</h5>
                <p  className=" font-[400] md:text[16px] text[1px] Regular md:w-[607px] w-[100%] text-[#646464] leading-[30px]">كن أن يكون إنشاء الدورات التعليمية التي يجدها الطلاب ممتعة وجذابة مهمة صعبة للمعلمين. علاوة على ذلك ، يجب أن تكون مفيدة أيضًا في تعليمهم المهارات المطلوبة. يجب أن تراعي هذه الدورات أيضًا حقيقة أن كل طالب مختلف ، .... </p>
                    <ul className="flex gap-[10px] px-[20px] py-[10px] text-[#4099FF]">
                        <li><FaFacebook/></li>
                        <li><FaTwitterSquare/></li>
                        <li><FaLinkedin/></li>
                    </ul>
                    <ul  className="flex md:flex-row flex-col items-center gap-3 sm:gap-5 " >
                        <li className="object-cover brightness-50 "><img src={assets.foto_4} alt="foto-2" className=""/></li>
                        <li  className="object-cover brightness-50"><img src={assets.foto_3} alt="foto-3" className=""/></li>
                        <li  className="object-cover brightness-50"><img src={assets.foto_2} alt="foto-4" className=""/></li>
                    </ul>
                    <div class="hidden md:inline-block mt-[15px] p-[2px] bg-gradient-to-r from-[#ED0BF1] via-[#A078F3] to-[#A0DAFF] rounded-xl">
        <button class="w-full bg-white px-6 py-3 cursor-pointer rounded-xl"><span className="bg-gradient-to-r  from-[#ED0BF1] via-[#A078F3]
    to-[#A0DAFF] bg-clip-text text-transparent font-bold">رؤية الجميع</span></button>
    </div>
                </div>
            
        </div>

    </div>)
}