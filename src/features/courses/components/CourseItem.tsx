interface CourseItemProps {
    title: string;
    author: string;
    price: number;
    isFree: boolean;
    rating: number;
    language: string;
    lessonsCount: number;
    category: string;
    image: string;
}

export default function CourseItem({
                                       title,
                                       author,
                                       price,
                                       isFree,
                                       rating,
                                       language,
                                       lessonsCount,
                                       category,
                                       image
                                   }: CourseItemProps) {
    return (
        <div
            className="bg-[#1A1D1F] rounded-xl p-4 flex gap-4 border border-transparent hover:border-gray-800 transition cursor-pointer">
            <div className="w-[200px] h-[120px] bg-gray-800 rounded-lg overflow-hidden shrink-0 relative">
                <img src={image} alt={title} className="w-full h-full object-cover"/>
                <span
                    className="absolute bottom-2 left-2 bg-[#1A1D1F]/80 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
                    {language}
                </span>
            </div>
            <div className="flex-1 flex flex-col justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span
                            className="bg-[#272B30] text-yellow-500 text-xs px-2 py-0.5 rounded flex items-center gap-1">
                            ★ {rating}
                        </span>
                        <span className="text-gray-400 text-xs">{author}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white hover:text-[#4785FF] transition">{title}</h3>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span>👥 {author === 'Robert Fisher' ? "Boshlang'ich" : "Havaskor"}</span>
                    <span>📚 {lessonsCount} ta bo'lim</span>
                    <span>🧩 {category}</span>
                </div>
            </div>
            <div className="flex flex-col justify-between items-end shrink-0 w-[140px]">
                <button className="text-gray-400 hover:text-red-500 text-lg transition">🤍</button>
                <div className="text-right">
                    {isFree ? (
                        <span className="text-[#96F226] font-bold">Bepul kurs</span>
                    ) : (
                        <span className="text-[#96F226] font-bold">{price.toLocaleString()} uzs</span>
                    )}
                </div>
            </div>
        </div>
    );
}