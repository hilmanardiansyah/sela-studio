import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/" className="logo">
        sela<span>.</span>
      </Link>
      <div className="navLinks">
        <Link href="/">Home</Link>
        <Link href="/about">Tentang</Link>
        <Link href="/project">Projek</Link>
        <Link href="/contact">Kontak</Link>
      </div>
    </nav>
  );
}
