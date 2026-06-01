import {useState} from "react";

interface NavItemProps {
    label: string;
    index: number;
    activeIndex: number;
    setActiveIndex: (index: number) => void;
}

function NavItem({label, index, activeIndex, setActiveIndex}: NavItemProps) {
    const isActive = activeIndex === index;

    return (
        <li
            onClick={() => setActiveIndex(index)}
            className="relative cursor-pointer py-2 group"
        >
      <span
          className={`font-poppins text-sm transition-all duration-300 ${
              isActive ? "text-white" : "text-gray-400 hover:text-white"
          }`}
      >
        {label}
      </span>

            {isActive && (
                <div className="left-0 w-full h-[2px] bg-[#00A3FF]"></div>
            )}
        </li>
    );
}

export default function HeaderItem() {

    const [activeIndex, setActiveIndex] = useState(1);
    const menuItems = ["Asosiy", "Yangiliklar", "Kurslar", "Kutubxona", "Bog'lanish"];

    return <header className="w-[1473px] h-[76px] bg-[#1A1D1F] rounded-2xl flex items-center justify-between ml-[34px]">
        <div className="flex items-center my-[26px] ml-[24px]">
            <img src='/icon.svg' alt="bu shaxmat iconi rasmi" className="w-[103.61px] h-[28px] mb-[4px]"/>

            <div className="h-[24px] w-px bg-gray-500"></div>

            <div className="flex w-[112px] h-[24px] gap-14">
                <span className="text-white text-sm font-medium size-4 font-poppins mb-1 ml-4">O'zbekcha</span>
                <img src="/icon2.svg" alt="bu select iconni"/>
            </div>
        </div>
        <div>
            <ul className="flex items-center gap-10">
                {menuItems.map((item, index) => (
                    <NavItem
                        key={index}
                        label={item}
                        index={index}
                        activeIndex={activeIndex}
                        setActiveIndex={setActiveIndex}
                    />
                ))}
            </ul>
        </div>
        <div className="w-[293px] h-[40px] flex items-center gap-6">
            <div className="w-[120px] h-[24px] flex gap-6">
                <img src="/search.svg" alt="icon" className="w-[24px] h-[24px]"/>
                <img src="/savat.svg" alt="icon" className="w-[24px] h-[24px]"/>
                <img src="/notification.svg" alt="icon" className="w-[24px] h-[24px]"/>
            </div>
            <div className="h-[24px] w-px bg-gray-500"></div>
            <button
                className="text-white flex justify-center items-center bg-[#1C92E0] w-33 h-10 gap-[10px] rounded-[8px] mr-5 cursor-pointer hover:bg-gray-600">
                Kirish
                <img src="/log-in.svg" alt="icon" className="w-5 h-5"/>
            </button>
        </div>
    </header>
}