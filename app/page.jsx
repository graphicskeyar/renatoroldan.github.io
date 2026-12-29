import Hero from "@/components/Hero";
import Works from "@/components/Works";
import About from "@/components/About";
import Contact from "@/components/Contact";

import { projects, categories } from "@/data/projects";

const cards = projects.map(({ slug, title, category, description, image, tone }) => ({
  slug, title, category, description, image, tone,
}));

export default function HomePage() {
  return (
    <>
      <Hero />
      <Works projects={cards} categories={categories} />
      <About />
      <Contact />
    </>
  );
}
