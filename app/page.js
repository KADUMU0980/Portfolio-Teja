import { projects as staticProjects } from "@/data/projects";
import connectToDatabase from "@/lib/mongodb";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export const metadata = {
  title: "Sri Sai Teja Reddy | Full Stack Developer",
  description:
    "Portfolio of Sri Sai Teja Reddy — B.Sc CS student, Full Stack Developer from Telangana, India. React, Next.js, MERN Stack.",
  keywords: ["Sri Sai Teja", "portfolio", "full stack developer", "react developer", "next.js", "MERN"],
};

async function getProjects() {
  try {
    const db = await connectToDatabase();
    if (!db) return staticProjects;
    const { default: mongoose } = await import("mongoose");
    const ProjectSchema = new mongoose.Schema({
      title: String, description: String, liveLink: String,
      githubLink: String, technologies: [String], color: String,
      featured: Boolean, order: Number,
    });
    const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
    const dbProjects = await Project.find({}).sort({ order: 1 }).lean();
    return dbProjects.length > 0 ? JSON.parse(JSON.stringify(dbProjects)) : staticProjects;
  } catch {
    return staticProjects;
  }
}

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <Navbar />
      <main style={{ display: "flex", flexDirection: "column", minHeight: "100vh", overflow: "hidden" }}>
        <Hero />
        <About />
        <Skills />
        <Projects initialProjects={projects} />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
