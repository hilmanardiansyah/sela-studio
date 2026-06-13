export default function Contact() {
  return (
    <main className="pageWrapper">
      <section className="contactBox">
        <p className="eyebrow">Contact</p>

        <h1 className="pageHeading">
          Punya ide project? Mulai dari obrolan singkat dulu.
        </h1>

        <p>
          Halaman ini bisa dipakai sebagai contoh bagian kontak pada landing
          page. Form belum disambungkan ke database, tetapi tampilannya sudah
          siap dikembangkan.
        </p>

        <form className="contactForm">
          <input type="text" placeholder="Nama kamu" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Ceritakan kebutuhan project"></textarea>
          <button type="button">Kirim Pesan</button>
        </form>
      </section>
    </main>
  );
}
