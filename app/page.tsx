import HeroSection from "./components/HeroSection";

export default function Home() {
  return (
    <main>
      <HeroSection />

      <section className="section">
        <div className="sectionTitle">
          <p>Apa yang Sela Studio kerjakan?</p>
          <h2>
            Membantu brand kecil tampil lebih rapi, jelas, dan berkarakter.
          </h2>
        </div>

        <div className="featureGrid">
          <div className="featureCard">
            <h3>01</h3>
            <h4>Visual yang Terarah</h4>
            <p>
              Sela Studio membuat tampilan digital yang tidak hanya enak
              dilihat, tetapi juga punya arah visual yang jelas sesuai karakter
              brand.
            </p>
          </div>

          <div className="featureCard">
            <h3>02</h3>
            <h4>Pesan yang Mudah Dipahami</h4>
            <p>
              Setiap elemen dibuat untuk membantu pengunjung memahami produk,
              layanan, atau cerita brand tanpa harus membaca terlalu banyak.
            </p>
          </div>

          <div className="featureCard">
            <h3>03</h3>
            <h4>Desain yang Tidak Berlebihan</h4>
            <p>
              Sela Studio percaya bahwa desain yang baik tidak harus ramai. Yang
              penting tampil bersih, konsisten, dan terasa dekat dengan target
              pengunjung.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
