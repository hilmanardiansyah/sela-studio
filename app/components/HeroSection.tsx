"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function HeroSection() {
  const [showModal, setShowModal] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  const words = ["brand kecil", "usaha lokal", "produk rumahan", "ide kreatif"];

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="heroText">
        <p className="eyebrow">Creative Landing Page</p>

        <h1>
          Bikin tampilan digital yang terasa hidup untuk{" "}
          <span>{words[wordIndex]}</span>
        </h1>

        <p className="heroDesc">
          Sela Studio membantu membuat tampilan web yang rapi, ringan, dan tetap
          punya karakter. Tidak perlu terlalu ramai, yang penting jelas dan enak
          dilihat.
        </p>

        <div className="heroActions">
          <button onClick={() => setShowModal(true)} className="primaryBtn">
            Lihat Konsep
          </button>

          <Link href="/project" className="secondaryBtn">
            Cek Project
          </Link>
        </div>
      </div>

      <div className="heroCard">
        <div className="floatingDot"></div>
        <p className="cardLabel">Current Focus</p>
        <h3>Simple visual, clear message.</h3>
        <p>
          Desain dibuat supaya pengunjung langsung paham apa yang ditawarkan.
        </p>
      </div>

      {showModal && (
        <div className="modalOverlay">
          <div className="modalBox">
            <button className="closeBtn" onClick={() => setShowModal(false)}>
              ×
            </button>

            <h2>Konsep Landing Page</h2>
            <p>
              Landing page ini memakai 4 halaman, yaitu Home, About, Project,
              dan Contact. Animasi dibuat ringan supaya halaman tetap nyaman
              digunakan.
            </p>

            <div className="modalNote">
              Cocok untuk tugas web karena sudah ada routing, komponen,
              useState, modal, animasi, dan tampilan responsive.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
