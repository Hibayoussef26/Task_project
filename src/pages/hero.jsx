import { assets } from "../assets/assets";
import { FaPlay } from "react-icons/fa";


export default function Header (){
    return(<div className="bg_header">
        <div className="cover"> </div>
        <div className="flex  flex-col md:flex-row mx-auto pt-10 w-[80%] items-center relative z-4 gap-10">

            <div className="md:items-center ">
                <p className="font-[500] text-[16px] Medium mb-2 text-[#fff] leading-[160%]">
                    <span className=" border-1 border-[#3C9FE3] rounded-2xl px-4 py-1 ml-2 text-[#3C9FE3]">مجانا</span>كافة المراحل الاولى في اي مسار</p>
                <h1  className="font-[700] lg:text-[50px] md:text-[35px] text-[#fff] mb-6 leading-[121%]">أصعد إلى القمة 
                    وأدخل بوابة<span className="font-[700] lg:text-[50px] md:text-[35px] Bold text-[#3C9FE3] leading-[121%]">الاحتراف</span> الآن ...</h1>
                <p className="font-[400] lg:text-[18px] md:text-[12px]  Regular text-[#fff] w-[100%] lg:w-[471px] mb-10 leading-[160%]">احترافي يقدم للطلاب والخريجين تدريبات مهنية ضمن أي اختصاص ليساعدهم على التقدم بحياتهم المهنية أسرع ما يمكن ، ضمن بيئة عمل لشركات افتراضية وشبه حقيقة</p>
                <div className="flex gap-5">
                    <button className="px-8 py-2 rounded-lg text-white font-semibold 
                    bg-gradient-to-r from-[#ED0BF1] via-[#8B87F5] to-[#A0DAFF]  ">ابدا الان مجانا</button>
                    <div className="flex gap-2">
                        <div className=" w-[30px] h-[30px] rounded-2xl pt-[6px] pr-[4px] bg-gradient-to-r text-[#fff] from-[#ED0BF1] via-[#8B87F5] to-[#A0DAFF]" ><FaPlay/></div> 
                        <button className="border-b-1 border-black cursor-pointer ">من هو احترافي ؟</button>
                    </div>
                </div>
            </div>
            <div className=" lg:w-[623px] md:w-[380px] sm:w-[300px] h-[569]"><img  src={assets.Logo_hero}  /></div>

        </div>
        
            <div><img  src={assets.Buttom} /></div>
    </div>)
}