import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import BlogPostDetails from "./pages/BlogPostDetails";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProjectDetails from "./pages/ProjectDetails";
import NotFound from "./pages/NotFound";
import FluidBackground from "./components/FluidBackground";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <div className="App overflow-x-hidden">
      <FluidBackground />
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPostDetails />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/project/:id" element={<ProjectDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
