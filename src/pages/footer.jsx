import { assets } from "../assets/assets";
import { FaFacebook , FaTwitterSquare ,FaLinkedin , FaInstagram , FaYoutube , FaTelegramPlane} from "react-icons/fa";
export default function Footer(){

    const tittels =[
        "الصفحات الرئيسية",
        "المسارات المهنية",
        "خدماتنا",
        "من نحن",
        "الاسئلة الشائعة",
        "التوصيات",
        "تواصل معنا",
    ]

    return(<div className="footer">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8  pb-4 border-b-1 border-[#fff]">
                <div>
                    <div className="flex mb-10">
                        <img src={assets.logofooter} alt="logofooter " className="w-[60px]"/>
                        <img src={assets.frame} alt=" frame" className=""/>
                    </div>
                    <p className="font-[400] text-[14px] Regular leading-[160%] text-[#D9D9D9]">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do tempor incididunt  labore et dolore magna aliqua. </p>
                    <h1 className="mt-4" >تابعنا على:</h1>
                    <ul className="flex gap-6 px-[5px] py-[10px]">
                        <li className="text-[20px]"><FaTelegramPlane/></li>
                        <li className="text-[20px]"><FaInstagram/></li>
                        <li className="text-[20px]"><FaFacebook/></li>
                        <li className="text-[20px]"><FaTwitterSquare/></li>
                        <li className="text-[20px]"><FaLinkedin/></li>
                        <li className="text-[20px]"><FaYoutube/></li>
                    </ul>
                </div>
                <div>
                    <h1>الاختصارات</h1>
                    <ul>
                        {tittels.map((tittle , index)=>(
                             <li key={index} className="flex items-center p-2 ">
                            <span className="w-[5px] h-[5px] rounded-lg ml-[10px] bg-[#D9D9D9]"></span>
                            <p>{tittle}</p>
                            
                        </li>
                        ))}
                       
                                                
                    </ul>
                </div>
                <div>
                    <h1>السياسات والقوانين</h1>
                    <ul>
                    <li  className="flex items-center p-2 ">
                            <span className="w-[5px] h-[5px] rounded-lg ml-[10px] bg-[#D9D9D9]"></span>
                            <p>شروط الاستعمال</p>   
                            </li>   
                    <li className="flex items-center p-2 ">
                            <span className="w-[5px] h-[5px] rounded-lg ml-[10px] bg-[#D9D9D9]"></span>
                            <p>شروط الخصوصية</p>
                    </li>
                    </ul>
                </div>
                <div>
                    <h1>ابقى على تواصل!</h1>
                    <p className="font-[400] text-[14px] Regular leading-[160%] text-[#D9D9D9]">ابقى دوماً على اطلاع لآخر الأخبار والتحدثيات التي يقدمها احترافي</p>
                    <div className="">
                    <input type="text" placeholder=" ....ادخل بريدك الالكتروني "/>
                    <button className="px-6 py-1 rounded-xl bg-gradient-to-r
                    from-[#3C9FE3] to-[#91D2FFC9]  block Bold leading-[160%] text-[#fff] mt-2">اشترك</button>
                    </div>
                </div>

            </div>
            
            <div className="flex md:flex-row flex-col items-center justify-between py-8 text-[#fff]">
                <p className="py-2"> Ehtirafy, كل الحقوق محفوظة @ 2023</p>
               <div className="flex md:flex-row flex-col gap-4">
                 <div className="flex  gap 2">
                    <div className="pl-2 text-[15px]"><FaTelegramPlane/></div>
                    <div>Ehtirafy@Ehtirafy.com</div>
                </div>
                <div className=" flex gap-2"> 
                    <div><FaFacebook/></div>
                    <div>+9 551629 - 7353</div>
                </div>
               </div>
            </div>

    </div>)}