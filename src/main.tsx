import {createRoot} from "react-dom/client";
import {createBrowserRouter, RouterProvider} from "react-router";
import './index.css';
import NewsPage from "./features/news/pages/News.tsx";
import CoursesPage from "./features/courses/pages/Courses.tsx";

const routes = createBrowserRouter([
    {path: '/news', element: <NewsPage></NewsPage>},
    {path: '/course', element: <CoursesPage></CoursesPage>},
])

const root = document.getElementById('root')
createRoot(root!).render(<RouterProvider router={routes}/>)