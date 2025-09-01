import { assets } from "../assets/assets";
import { FaArrowLeft } from "react-icons/fa";
import { MdArrowOutward } from "react-icons/md";


export default function Features(){


    return(<div className=" px-[2%] py-10  ">
        
        <div className="flex  flex-col  items-center gap-20 my-20">
            <div className=" flex md:flex-row flex-col ">
                <div>
                    <h4 className="font-[400] text-[20px] Regular text-[#3c9fe3] mb-3">ميزاتنا</h4>
                    <h2 className="font-[800] text-[35px]  ExtraBold leading-[100%] text-[#333] mb-3">كن خبيراً في أي مهنة</h2>
                    <p className="font-[500] text-[14px]  Medium leading-[150%] text-[#646464] mb-3">لوريم إيبسوم نص وهمي وطريقة لكتابة النصوص وغالباً ما يستخدم في تخطيط الطباعة أو الرسوم .</p>
                </div >
                    <div className="flex items-center gap-3">
                    <div className="font-[700] text-[14px]  Bold leading-[180%] text-[#646464]">معرفة المزيد</div>
                    <FaArrowLeft className="text-[#3C9FE3]"/>
                    </div>
            </div>
            <div className="flex md:flex-row flex-col items-center justify-between">
                   <ul className="w-[435px] pr-10">
                    <li className="font-[500] text-[14px]  Medium leading-[150%] 
                    bg-gradient-to-r from-[#646464] to-[#CACACA] bg-clip-text text-transparent mb-4">التعرف على الشركة</li>
                    <li className="font-[500] text-[16px]  Medium leading-[120%] text-[#646464] mb-4">اجتياز اختبارات التوظيف</li>
                    
                    <li className=" inline-flex gap-1 p-[2px] bg-gradient-to-r  from-[#ED0BF1] via-[#A078F3] to-[#A0DAFF] rounded-lg mb-4">
                       <div className="bg-gradient-to-r text-[20px] text-[#fff] p-2 rounded-xl from-[#ED0BF1] via-[#8B87F5] to-[#A0DAFF]"> <MdArrowOutward/></div>
                        <div className="text-[16px] font-[500] Medium rounded-xl  leading-[120%] bg-white px-6 py-3 text-[#646464]">الوظائف المسندة</div>
                    </li>
                    <li className="font-[500] text-[16px]  Medium leading-[120%] text-[#646464] mb-4">التقدم مهنياً بشكل أسرع</li>
                    <li className="font-[500] text-[14px]  Medium leading-[150%] 
                    bg-gradient-to-r from-[#646464] to-[#CACACA] bg-clip-text text-transparent mb-4">القيام بمقابلات عمل</li>
                    <li className="font-[500] text-[16px]  Medium leading-[120%] 
                    bg-gradient-to-r from-[#CACACA] to-[##F5F8FF] bg-clip-text text-transparent mb-4"> بيئة عمل افتراضية</li>
                </ul>
                <div className="flog" >
                    <p className="font-[400] text-[12px]  Medium leading-[14px] text-[#fff] w-[250px] absolute bottom-[10px]
                    right-[10px]">لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي (بمعنى أن الغاية هي الشكل وليس المحتوى) ويُستخدم في صناعات المطابع ودور النشر. كان لوريم إيبسوم ولايزال المعيار للنص الشكلي منذ القرن الخامس عشر عندما بشكل عشوائي  ريم إيبسوم ولايزال المعيار للنص الشكلي منذ القرن الخامس عشر عندما بشكل عشوائي أخذتها من نص...</p>
                    <img className="tflog" src={assets.flog_1} alt="flog-1" />
                    <img className="bflog" src={assets.flog_2} alt="flog-2"/>
                </div>
            </div>
        </div>
    </div>)
}