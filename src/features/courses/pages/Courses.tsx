import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../../shared/components/Headers/Header.tsx";
import Footer from "../../shared/components/Footers/Footer.tsx";
import CourseFilter from "../components/CourseFilter.tsx";
import CourseSearch from "../components/CourseSearch.tsx";
import CourseItem from "../components/CourseItem.tsx";
import RightSideBar from "../components/RightSideBar.tsx";

interface CourseType {
    id: number;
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

export default function CoursesPage() {
    const [courses, setCourses] = useState<CourseType[]>([]);

    useEffect(() => {
        async function fetchCourses() {
            try {
                const response = await axios.get("http://localhost:8888/public/courses");
                if (response.data && response.data.data) {
                    setCourses(response.data.data);
                }
            } catch (error) {
                console.error("Kurslarni yuklashda xatolik:", error);
            }
        }
        fetchCourses();
    }, []);

    return (
        <div className="bg-[#202020] text-white min-h-screen flex flex-col justify-between">
            <div>
                <Header />
                <div className="max-w-[1440px] mx-auto px-[50px] py-6 flex gap-6 mt-4">
                    <CourseFilter />
                    <div className="flex-1 flex flex-col">
                        <CourseSearch />
                        <div className="flex flex-col gap-4">
                            {Array.isArray(courses) && courses.map((course) => (
                                <CourseItem
                                    key={course.id}
                                    title={course.title}
                                    author={course.author || "Robert Fisher"}
                                    price={course.price}
                                    isFree={course.isFree}
                                    rating={course.rating || 5.0}
                                    language={course.language || "O'z"}
                                    lessonsCount={course.lessonsCount || 0}
                                    category={course.category || "Strategiya"}
                                    image={course.image}
                                />
                            ))}
                        </div>
                        <div className="flex justify-center mt-6">
                            <button className="bg-[#1A1D1F] border border-gray-800 px-6 py-2.5 rounded-xl text-sm hover:bg-[#272B30] transition text-white">
                                Ko'proq
                            </button>
                        </div>
                    </div>
                    <RightSideBar />
                </div>
            </div>
            <Footer />
        </div>
    );
}