import React, { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider, data } from "react-router";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";
import projects from './assets/data/projects';

// Secondary pages are code-split so the home page loads less JavaScript.
const Work = lazy(() => import("./pages/Work"));
const Contact = lazy(() => import("./pages/Contact"));
const About = lazy(() => import("./pages/About"));
const Project = lazy(() => import("./pages/Project"));

const withSuspense = (element: React.ReactNode) => (
    <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>{element}</Suspense>
);

const projectLoader = ({ params }) => {
    for (const group of projects as any[]) {
        for (const project of group.projects) {
            if (String(project.id) !== params.id) continue;
            if (group.type === 'miscellaneous') {
                return {
                    id: project.id,
                    mainFolder: project.projects[0].mainFolder,
                    title: project.name,
                    description: project.description,
                    place: project.city,
                    order: project.order,
                    images: project.projects.map(p => [p.squarePic, p.widePic]),
                };
            }
            return {
                id: project.id,
                mainFolder: project.mainFolder,
                title: project.title,
                description: project.description,
                place: project.place,
                order: project.order,
                images: project.imageNumber,
            };
        }
    }
    throw data("Progetto non trovato", { status: 404 });
};

const router = createBrowserRouter([{
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
        { index: true, element: <Home /> },
        { path: "about", element: withSuspense(<About />) },
        { path: "work", element: withSuspense(<Work />) },
        { path: "project/:id", element: withSuspense(<Project />), loader: projectLoader },
        { path: "contact", element: withSuspense(<Contact />) },
    ],
}]);

const App = () => <RouterProvider router={router} />;

export default App;
