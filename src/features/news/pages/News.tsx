import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../../shared/components/Headers/Header.tsx";
import Section from "../../shared/components/Section.tsx";
import NewsItem2 from "../components/NewsItem2.tsx";
import NewsItem from "../components/NewsItem.tsx";
import BookItem from "../../shared/components/Book/BookItem.tsx";
import Footer from "../../shared/components/Footers/Footer.tsx";

interface NewsType {
    id: number;
    title: string;
    date: string;
    image: string;
    content: string;
}

export default function NewsPage() {
    const [news, setNews] = useState<NewsType[]>([]);

    // useEffect(() => {
    //     async function getAllNews() {
    //         try {
    //             const response = await axios.get('http://localhost:8888/public/news/2');
    //             console.log(response.data);
    //             if (response.data && response.data.data) {
    //                 setNews(response.data.data);
    //             }
    //         } catch (error) {
    //             console.error("Yangiliklarni yuklashda xatolik:", error);
    //         }
    //     }
    //     getAllNews();
    // }, []);

    useEffect(() => {
        async function getAllNews() {
            try {
                const response = await axios.get('http://localhost:8888/public/news');
                console.log("Backenddan kelgan ma'lumot:", response.data);
                if (Array.isArray(response.data)) {
                    setNews(response.data);
                }
                else if (response.data && response.data.data) {
                    setNews(response.data.data);
                }
                else if (response.data && response.data.items) {
                    setNews(response.data.items);
                }
            } catch (error) {
                console.error("Yangiliklarni yuklashda xatolik:", error);
            }
        }
        getAllNews();
    }, []);

    return (
        <div className="bg-[#202020]">
            <Header />
            <Section />
            <NewsItem2 />
            <div className="flex ml-[50px] gap-10">
                <div className="flex flex-wrap gap-5 mt-[26px] w-[1026px] justify-between">
                    {Array.isArray(news) && news.map((item) => (
                        <NewsItem
                            key={item.id}
                            title={item.title}
                            date={item.date}
                            image={item.image}
                            content={item.content}
                        />
                    ))}
                    <button className="ml-[50%] w-[131px] h-[40px] bg-[#1A1D1F] rounded-[8px] text-white">Ko'proq</button>
                </div>
                <BookItem />
            </div>
            <Footer />
        </div>
    );
}