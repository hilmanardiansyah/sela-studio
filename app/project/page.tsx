"use client";

import { useState } from "react";

type ProjectItem = {
  title: string;
  category: string;
  desc: string;
};

export default function Project() {
  const [active, setActive] = useState("All");

  const projects: ProjectItem[] = [
    {
      title: "Landing Page Kopi Lokal",
      category: "Website",
      desc: "Tampilan promosi untuk kedai kopi kecil dengan gaya hangat.",
    },
    {
      title: "Catalog Produk Handmade",
      category: "Catalog",
      desc: "Halaman sederhana untuk menampilkan produk buatan tangan.",
    },
    {
      title: "Portfolio Mahasiswa",
      category: "Website",
      desc: "Web personal untuk menampilkan profil, karya, dan kontak.",
    },
    {
      title: "Poster Digital Event",
      category: "Design",
      desc: "Konsep visual promosi acara dengan gaya minimalis.",
    },
  ];

  const categories = ["All", "Website", "Catalog", "Design"];

  const filteredProjects =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <main className="pageWrapper">
      <section className="projectHeader">
        <p className="eyebrow">Project</p>
        <h1 className="pageHeading">Beberapa contoh karya yang bisa dibuat.</h1>
        <p>
          Bagian ini memakai useState untuk filter kategori project. Klik tombol
          kategori untuk melihat perubahan card.
        </p>
      </section>

      <div className="filterButtons">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={active === category ? "activeFilter" : ""}
          >
            {category}
          </button>
        ))}
      </div>

      <section className="projectGrid">
        {filteredProjects.map((project, index) => (
          <div className="projectCard" key={index}>
            <span>{project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
