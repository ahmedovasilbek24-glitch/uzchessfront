import {useState} from "react";

export default function CourseFilter() {
    const [selectedRating, setSelectedRating] = useState<number | null>(null);
    return (
        <div className="w-[280px] shrink-0 flex flex-col gap-4">
            <div className="bg-[#1A1D1F] p-1 rounded-xl flex items-center border border-gray-800/30">
                <div className="text-3xl text-[#4785FF]">
                    <img src="/graduation-cap.3%201.svg" alt="oqish" />
                </div>
                <p className="text-[32px] font-bold text-white tracking-wide">Kurslar</p>
            </div>
            <div className="bg-[#1A1D1F] p-5 rounded-xl border border-gray-800/20">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-base font-bold text-white">Filter</h2>
                    <button className="text-[#4785FF] text-sm hover:underline">Tozalash</button>
                </div>
                <div className="mb-5">
                    <label className="text-[10px] text-gray-400 block mb-2 tracking-wider">DARAJANI TANLANG:</label>
                    <select className="w-full bg-[#272B30] border border-gray-800 rounded-lg p-2.5 text-sm outline-none text-white cursor-pointer focus:border-gray-700">
                        <option>Barchasi</option>
                        <option>Boshlang'ich</option>
                        <option>Havaskor</option>
                        <option>Professional</option>
                    </select>
                </div>
                <div className="mb-5">
                    <label className="text-[10px] text-gray-400 block mb-2 tracking-wider">KATEGORIYA:</label>
                    <select className="w-full bg-[#272B30] border border-gray-800 rounded-lg p-2.5 text-sm outline-none text-white cursor-pointer focus:border-gray-700">
                        <option>Barchasi</option>
                        <option>Strategiya</option>
                        <option>Hujum qilish</option>
                        <option>Qoidalar</option>
                    </select>
                </div>
                <div className="mb-5">
                    <label className="text-[10px] text-gray-400 block mb-2 tracking-wider">DARSLIK TILI:</label>
                    <select className="w-full bg-[#272B30] border border-gray-800 rounded-lg p-2.5 text-sm outline-none text-white cursor-pointer focus:border-gray-700">
                        <option>Barchasi</option>
                        <option>O'zbekcha</option>
                        <option>Ruscha</option>
                    </select>
                </div>
                <div>
                    <label className="text-[10px] text-gray-400 block mb-2 tracking-wider uppercase">Reyting:</label>
                    <div className="flex gap-2 text-5xl">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onClick={() => setSelectedRating(star)}
                                className={`transition-colors duration-200 outline-none hover:text-yellow-500 ${
                                    selectedRating && star <= selectedRating
                                        ? "text-[#96F226]"
                                        : "text-[#272B30]"
                                }`}
                            >
                                ★
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}