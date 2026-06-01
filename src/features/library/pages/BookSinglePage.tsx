import HeaderItem from "../../shared/components/Headers/Header.tsx";
import Section from "../../shared/components/Section.tsx";
import Footer from "../../shared/components/Footers/Footer.tsx";


export default function BookSinglePage() {
    return <div className="flex flex-col">
        <HeaderItem/>
        <Section/>
        <div className="w-[1026px] h-[535px] flex gap-[20px] mt-[20px] ml-[38px]">
            <img src="/BookImage/image1.svg" alt="book img"/>
            <div className="w-full">
                <h1 className="w-[715px] h-[72px] font-poppins font-bold text-[28px] pr-[200px]">Shaxmatdagi qobiliyatlaringizga qayta baxo bering</h1>
            </div>
        </div>
        <Footer/>
    </div>
}