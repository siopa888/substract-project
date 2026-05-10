import { createBrowserRouter, Navigate } from "react-router";
import { Root } from "./Root";
import { Home } from "./pages/Home";
import { Works } from "./pages/Works";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { ProjectDetail } from "./pages/ProjectDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "projects", Component: Works },
      { path: "projects/:id", Component: ProjectDetail },
      { path: "works", element: <Navigate to="/projects" replace /> },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
    ],
  },
]);