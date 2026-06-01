export default function RightSideBar() {
    return (
        <div className="w-[280px] shrink-0 flex flex-col gap-4">
            <div
                className="relative w-full p-5 bg-[#0B4789] overflow-hidden rounded-[16px] h-[210px] flex flex-col justify-between text-white select-none">
                <img className="absolute inset-0 w-full h-full object-cover pointer-events-none" src="/bg.svg" alt=""/>
                <img src="/Vector.svg" alt="" className="absolute top-0 right-0 pointer-events-none"/>
                <div className="relative z-10">
                    <img src="/Frame.svg" alt="Yoshlar portali" className="h-[24px] object-contain"/>
                    <h1 className="font-poppins font-bold text-[16px] leading-snug max-w-full mt-3 pr-4">
                        Aynan <span className="text-[#ffff00]">siz</span> uchun qanday imtiyozlar borligini bilib oling
                    </h1>
                </div>
                <button
                    className="relative z-10 flex items-center justify-center gap-2 w-full bg-[#1C92E0] text-[14px] text-white py-2.5 font-poppins font-medium h-[40px] cursor-pointer hover:bg-[#1676b5] transition-all rounded-[12px] active:scale-[0.98]">
                    <span>Batafsil</span>
                    <img src="/arrow-forward-circle.svg" alt="arrow" className="w-3 h-3 object-contain"/>
                </button>
            </div>
            <div
                className="bg-[#1A1D1F] p-4 rounded-2xl border border-gray-800 flex items-center gap-3 transition-colors hover:bg-[#222629]">
                <div className="w-11 h-11 bg-[#272B30] rounded-xl flex items-center justify-center text-xl shrink-0">
                    <img src="/Vector2.svg" alt="vector 2" />
                </div>
                <div className="flex-1 flex flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                        <h4 className="text-[13px] font-bold text-white tracking-wide">Loyiha rivojiga xissa</h4>
                        <span
                            className="bg-[#00A3FF]/10 text-[#00A3FF] text-[9px] px-1.5 py-0.5 rounded font-black tracking-wider uppercase scale-90 origin-left">
                            soon
                        </span>
                    </div>
                    <p className="text-[11px] text-gray-400 font-medium leading-tight">
                        Shaxmat rivojiga hissa qo'shing
                    </p>
                </div>
            </div>
        </div>
    );
}