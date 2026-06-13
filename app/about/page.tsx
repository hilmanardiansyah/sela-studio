export default function About() {
  return (
    <main className="pageWrapper">
      <section className="aboutLayout">
        <div>
          <p className="eyebrow">About Sela Studio</p>
          <h1 className="pageHeading">
            Studio kecil yang fokus pada tampilan web sederhana dan mudah
            dipahami.
          </h1>
        </div>

        <div className="aboutContent">
          <p>
            Sela Studio adalah konsep studio kreatif yang membantu membuat
            tampilan digital untuk usaha kecil, brand personal, dan proyek
            kampus. Fokus utamanya bukan membuat desain yang terlalu ramai,
            tetapi membuat halaman yang jelas, rapi, dan punya arah visual.
          </p>

          <p>
            Halaman ini dibuat sebagai contoh landing page menggunakan Next.js
            dengan struktur multi-page, navigasi, animasi, dan komponen
            interaktif.
          </p>
        </div>
      </section>

      <section className="values">
        <div>
          <h3>Simple</h3>
          <p>Desain tidak dibuat berlebihan.</p>
        </div>

        <div>
          <h3>Useful</h3>
          <p>Setiap bagian punya fungsi yang jelas.</p>
        </div>

        <div>
          <h3>Readable</h3>
          <p>Teks dan layout dibuat mudah dipahami.</p>
        </div>
      </section>
    </main>
  );
}
