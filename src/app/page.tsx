'use client';

import React, { useState } from 'react';
import { Menu, X, ChevronDown, Check, MessageCircle } from 'lucide-react';

const WA_BASE = 'https://wa.me/6285888585366';

const SERVICES = [
  {
    id: 'pt',
    category: 'pendirian',
    badge: 'Terlaris',
    featured: true,
    title: 'Pendirian PT Lengkap',
    price: 'Mulai dari Rp4 juta',
    note: '',
    image: 'https://www.izinamanah.com/wp-content/uploads/2022/01/pendirian-pt.jpg',
    alt: 'Jasa Pendirian PT Lengkap Tangerang',
    items: ['Akta & SK Kemenkumham', 'NIB OSS RBA & Sertifikat Standar', 'NPWP Badan, SKT & BPJS'],
    ctaLabel: 'Tanya Paket PT',
    waText: 'Halo Izin Amanah, saya ingin konsultasi Pendirian PT.',
  },
  {
    id: 'cv-pma',
    category: 'pendirian',
    title: 'CV, Firma, Koperasi & PT PMA',
    price: 'Mulai dari Rp2,5 juta',
    note: 'Firma Rp2,5 juta • CV Rp3 juta • PMA Rp8 juta',
    image: 'https://www.izinamanah.com/wp-content/uploads/2023/09/pendirian-pt-tangerang.jpg',
    alt: 'Jasa Pendirian CV Firma Koperasi dan PT PMA',
    items: ['Akta Notaris & Pengesahan', 'NIB OSS RBA & NPWP Badan', 'Pendampingan PMA (BKPM)'],
    ctaLabel: 'Tanya Paket CV / PMA',
    waText: 'Halo Izin Amanah, saya ingin tanya paket CV/Firma/Koperasi/PMA.',
  },
  {
    id: 'sbu',
    category: 'sertifikasi',
    badge: 'Siap Tender',
    featured: true,
    title: 'Paket SBU, SBUJK, SBUJPTL & IUJP',
    price: 'Mulai dari Rp12 juta',
    note: 'Paket lengkap',
    image: 'https://www.izinamanah.com/wp-content/uploads/2023/09/pengurusan-sbu-tangerang.jpg',
    alt: 'Jasa Pengurusan SBU SBUJK SBUJPTL IUJP',
    items: ['SBU + Kartu Tanda Anggota (KTA)', 'SKK Konstruksi, PJTBU & PJSKBU', 'NIB & SBU Terverifikasi OSS RBA'],
    ctaLabel: 'Tanya Syarat SBUJK',
    waText: 'Halo Izin Amanah, saya butuh pengurusan SBU/SBUJK/IUJP.',
  },
  {
    id: 'izin-khusus',
    category: 'sertifikasi',
    title: 'ISO, HAKI, PIRT & IPAK',
    price: 'Mulai dari Rp3,9 juta',
    note: 'HAKI Rp3,9 juta • PIRT Rp6,5 juta • IPAK Rp15 juta',
    image: 'https://www.izinamanah.com/wp-content/uploads/2022/01/izin-lanjutan.jpg',
    alt: 'Jasa Pengurusan ISO HAKI PIRT dan IPAK',
    items: ['HAKI Merek & Paten (DJKI)', 'ISO 9001, 14001 & 45001', 'Izin PIRT (SPP-IRT) & IPAK'],
    ctaLabel: 'Tanya Izin & Sertifikasi',
    waText: 'Halo Izin Amanah, saya ingin tanya ISO/HAKI/PIRT/IPAK.',
  },
  {
    id: 'notaris',
    category: 'notaris',
    title: 'Perubahan Akta & Likuidasi PT',
    price: 'Mulai dari Rp700 ribu',
    note: 'Waarmerking • Akta Rp5,5 juta',
    image: 'https://www.izinamanah.com/wp-content/uploads/2022/01/layanan-1-1.jpg',
    alt: 'Jasa Perubahan Akta Notaris dan Likuidasi PT',
    items: ['Perubahan Akta & Akta Cabang', 'Akta Jual Beli & Pisah Harta', 'Likuidasi / Penutupan PT'],
    ctaLabel: 'Tanya Layanan Notaris',
    waText: 'Halo Izin Amanah, saya butuh layanan Perubahan Akta / Likuidasi.',
  },
  {
    id: 'vo-pkp',
    category: 'kantor',
    title: 'Virtual Office & Pengurusan PKP',
    price: 'Alamat di Jabodetabek, Siap Verifikasi PKP',
    note: '',
    image: 'https://www.izinamanah.com/wp-content/uploads/2022/01/layanan-2-1.jpg',
    alt: 'Layanan Virtual Office Jabodetabek dan Pengurusan PKP',
    items: ['Domisili Resmi Jakarta & Tangerang', 'SPPKP & Aktivasi Akun PKP', 'Sertifikat Elektronik & Faktur'],
    ctaLabel: 'Tanya Virtual Office & PKP',
    waText: 'Halo Izin Amanah, saya ingin tanya Virtual Office & PKP.',
  },
];

const STEPS = [
  { num: '01', title: 'Konsultasi', desc: 'Diskusikan kebutuhan legalitas dan rincian biaya di awal.' },
  { num: '02', title: 'Kirim Berkas', desc: 'Kirimkan data persyaratan sesuai arahan tim kami.' },
  { num: '03', title: 'Proses & Update', desc: 'Pengerjaan diurus dengan update progres melalui WhatsApp.' },
  { num: '04', title: 'Dokumen Diantar', desc: 'Berkas asli diantar langsung ke lokasi Anda.' },
];

const GALLERY = [
  'https://www.izinamanah.com/wp-content/uploads/2022/01/galeri-izin-amanah-7-360x360.jpg',
  'https://www.izinamanah.com/wp-content/uploads/2022/01/galeri-izin-amanah-10-360x360.jpg',
  'https://www.izinamanah.com/wp-content/uploads/2022/01/galeri-izin-amanah-11-360x360.jpg',
  'https://www.izinamanah.com/wp-content/uploads/2022/01/galeri-izin-amanah-12-360x360.jpg',
  'https://www.izinamanah.com/wp-content/uploads/2022/01/galeri-izin-amanah-13-360x360.jpg',
];

const ARTICLES = [
  {
    meta: 'Konstruksi • Juli 2025',
    title: 'Syarat Pengurusan SBUJK Kontraktor',
    desc: 'Checklist tenaga ahli SKK Konstruksi, PJTBU, dan OSS RBA untuk proyek konstruksi.',
    img: 'https://www.izinamanah.com/wp-content/uploads/2025/07/Jasa-Pengurusan-SBUJK.jpg',
    wa: 'Halo Izin Amanah, saya ingin tanya panduan SBUJK.',
  },
  {
    meta: 'Energi • Juni 2025',
    title: 'Alur Pengurusan SBUJPTL Kelistrikan',
    desc: 'Klasifikasi bidang tenaga listrik dan syarat PJSKBU hingga sertifikat terbit.',
    img: 'https://www.izinamanah.com/wp-content/uploads/2025/06/Jasa-Pengurusan-SBUJPTL.jpg',
    wa: 'Halo Izin Amanah, saya ingin tanya panduan SBUJPTL.',
  },
  {
    meta: 'Legalitas • Panduan KBLI',
    title: 'Memilih KBLI 2025 untuk PT & CV',
    desc: 'Panduan menentukan kode KBLI agar NIB dan PKP perusahaan langsung disetujui.',
    img: 'https://www.izinamanah.com/wp-content/uploads/2023/09/jasa-pengurusan-izin-usaha-tangerang.jpg',
    wa: 'Halo Izin Amanah, saya ingin konsultasi KBLI 2025.',
  },
];

const FAQS = [
  {
    q: 'Apakah pembayaran bisa setelah berkas selesai?',
    a: 'Ya. Anda dapat memilih pembayaran DP atau pelunasan setelah berkas selesai sesuai kesepakatan.',
  },
  {
    q: 'Apakah melayani di luar Tangerang & Jabodetabek?',
    a: 'Ya. Kantor kami di Tangerang melayani pendirian badan usaha dan perizinan untuk seluruh Indonesia.',
  },
  {
    q: 'Apa syarat dasar mendirikan PT atau CV?',
    a: 'Cukup siapkan KTP & NPWP pendiri, 3 opsi nama perusahaan, bidang KBLI 2025, dan domisili/Virtual Office.',
  },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [nama, setNama] = useState('');
  const [layanan, setLayanan] = useState('Pendirian PT');

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === filter);

  const handleWaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Halo Izin Amanah, saya *${nama || 'Calon Klien'}* ingin konsultasi mengenai *${layanan}*.`;
    window.open(`${WA_BASE}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Izin Amanah',
    url: 'https://www.izinamanah.com/',
    telephone: '+62-858-8858-5366',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Graha Citra Unit BC Estrela, Banjar Wijaya No. 6, Pinang',
      addressLocality: 'Kota Tangerang',
      addressRegion: 'Banten',
      addressCountry: 'ID',
    },
    areaServed: 'Indonesia',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Topbar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Konsultan Legalitas Resmi — Tangerang, Jabodetabek &amp; Seluruh Indonesia</span>
          <div className="topbar-links">
            <a href={`${WA_BASE}`} target="_blank" rel="noopener">WA: +62 858-8858-5366</a>
            <a href="https://www.instagram.com/izinamanah" target="_blank" rel="noopener">@izinamanah</a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="header">
        <div className="container nav-inner">
          <a href="#beranda" aria-label="Beranda Izin Amanah">
            <img
              src="https://www.izinamanah.com/wp-content/uploads/2022/01/logo-1.png"
              alt="Logo Izin Amanah"
              className="brand-logo"
            />
          </a>

          <nav aria-label="Navigasi Utama">
            <ul className="nav-links">
              <li><a href="#solusi">Solusi</a></li>
              <li><a href="#layanan">Layanan</a></li>
              <li><a href="#tentang">Tentang</a></li>
              <li><a href="#portofolio">Portofolio</a></li>
              <li><a href="#artikel">Panduan</a></li>
              <li><a href="#kontak">Kontak</a></li>
            </ul>
          </nav>

          <a
            href={`${WA_BASE}?text=${encodeURIComponent('Halo Izin Amanah, saya ingin konsultasi legalitas usaha.')}`}
            target="_blank"
            rel="noopener"
            className="btn btn-gold nav-cta"
          >
            Konsultasi Sekarang
          </a>

          <button
            className="menu-toggle"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <nav className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-label="Menu Mobile">
        <a href="#solusi" className="m-link" onClick={() => setMenuOpen(false)}>Solusi Bisnis</a>
        <a href="#layanan" className="m-link" onClick={() => setMenuOpen(false)}>Layanan &amp; Harga</a>
        <a href="#tentang" className="m-link" onClick={() => setMenuOpen(false)}>Tentang Kami</a>
        <a href="#portofolio" className="m-link" onClick={() => setMenuOpen(false)}>Portofolio</a>
        <a href="#artikel" className="m-link" onClick={() => setMenuOpen(false)}>Panduan</a>
        <a href="#kontak" className="m-link" onClick={() => setMenuOpen(false)}>Kontak</a>
        <a
          href={`${WA_BASE}?text=${encodeURIComponent('Halo Izin Amanah, saya ingin konsultasi legalitas usaha.')}`}
          target="_blank"
          rel="noopener"
          className="btn btn-gold"
          style={{ marginTop: 8 }}
        >
          Konsultasi via WhatsApp
        </a>
      </nav>

      <main>
        {/* Hero */}
        <section className="hero" id="beranda">
          <div className="container hero-grid">
            <div>
              <span className="hero-pill">Konsultan Legalitas &amp; Perizinan Usaha</span>
              <h1 className="hero-h1">
                Urus PT, CV, PMA &amp; SBUJK <span>Tanpa Ribet, Biaya Jelas Sejak Awal</span>
              </h1>
              <p className="hero-desc">
                Solusi legalitas usaha resmi OSS RBA &amp; KBLI 2025 untuk UMKM, kontraktor, dan investor asing.
              </p>
              <p className="hero-note">
                Bisa bayar setelah berkas jadi. Dokumen asli diantar ke lokasi Anda.
              </p>
              <div className="hero-cta">
                <a
                  href={`${WA_BASE}?text=${encodeURIComponent('Halo Izin Amanah, saya ingin konsultasi legalitas usaha.')}`}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-gold"
                >
                  Konsultasi Sekarang
                </a>
                <a href="#layanan" className="btn btn-outline-white">
                  Lihat Layanan &amp; Harga
                </a>
              </div>
              <div className="hero-badges">
                <div><strong>Bayar DP atau Setelah Berkas Jadi</strong><span>Pembayaran aman</span></div>
                <div><strong>Tanpa Biaya Tambahan</strong><span>Harga jelas di awal</span></div>
                <div><strong>Antar Dokumen</strong><span>Langsung ke lokasi</span></div>
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-img">
                <img
                  src="https://www.izinamanah.com/wp-content/uploads/2023/09/jasa-pendirian-badan-usaha-tangerang.jpg"
                  alt="Jasa Pendirian Badan Usaha Tangerang Izin Amanah"
                />
              </div>
              <div className="promo-grid">
                <div className="promo-item"><strong>Pendirian PT</strong><span>Mulai dari Rp4 juta</span></div>
                <div className="promo-item"><strong>CV / Firma</strong><span>Firma mulai Rp2,5 juta • CV Rp3 juta</span></div>
                <div className="promo-item"><strong>PT PMA</strong><span>Mulai dari Rp8 juta</span></div>
                <div className="promo-item"><strong>SBUJK / IUJP</strong><span>Mulai dari Rp12 juta</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* PAS Section */}
        <section className="section section-alt" id="solusi">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Mengapa Izin Amanah</span>
              <h2 className="h2">Legalitas Beres Tanpa Hambatan Bisnis</h2>
              <p className="sub">Kami selesaikan kendala perizinan Anda dari awal hingga dokumen siap pakai.</p>
            </div>

            <div className="pas-grid">
              <article className="pas-card p">
                <span className="pas-tag">1. Masalah</span>
                <h3>Proses Rumit &amp; Biaya Tidak Jelas</h3>
                <ul>
                  <li>• Bingung pilih kode KBLI 2025 di OSS RBA</li>
                  <li>• Khawatir biaya tambahan di tengah proses</li>
                  <li>• Takut bayar penuh sebelum berkas jadi</li>
                </ul>
              </article>

              <article className="pas-card a">
                <span className="pas-tag">2. Dampak</span>
                <h3>Peluang Proyek &amp; Klien Tertunda</h3>
                <ul>
                  <li>• Gagal ikut tender karena SBUJK/IUJP belum terbit</li>
                  <li>• Transaksi B2B tertolak karena belum PT atau PKP</li>
                  <li>• Waktu habis mengurus notaris &amp; domisili sendiri</li>
                </ul>
              </article>

              <article className="pas-card s">
                <span className="pas-tag">3. Solusi Kami</span>
                <h3>Cepat, Transparan &amp; Bayar Fleksibel</h3>
                <ul>
                  <li>✓ Bisa DP atau bayar setelah berkas selesai</li>
                  <li>✓ Harga disepakati di awal tanpa biaya tersembunyi</li>
                  <li>✓ Update progres WhatsApp &amp; dokumen diantar</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section" id="layanan">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Layanan Resmi</span>
              <h2 className="h2">Paket Pendirian &amp; Perizinan Usaha</h2>
              <p className="sub">Pilih kategori layanan sesuai kebutuhan perusahaan Anda.</p>
            </div>

            <div className="tabs" role="tablist">
              {[
                { id: 'all', label: 'Semua' },
                { id: 'pendirian', label: 'PT, CV & PMA' },
                { id: 'sertifikasi', label: 'SBUJK, ISO & HAKI' },
                { id: 'notaris', label: 'Akta & Likuidasi' },
                { id: 'kantor', label: 'Virtual Office & PKP' },
              ].map((t) => (
                <button
                  key={t.id}
                  className={`tab-btn ${filter === t.id ? 'active' : ''}`}
                  onClick={() => setFilter(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="services-grid">
              {visibleServices.map((s) => (
                <article key={s.id} className={`service-card ${s.featured ? 'featured' : ''}`}>
                  <div className="service-thumb">
                    <img src={s.image} alt={s.alt} loading="lazy" />
                    {s.badge && <span className="service-badge">{s.badge}</span>}
                  </div>
                  <div className="service-body">
                    <div>
                      <h3 className="service-title">{s.title}</h3>
                      <div className="service-price">
                        {s.price}{s.note ? <small> / {s.note}</small> : null}
                      </div>
                      <ul className="service-list">
                        {s.items.map((item) => (
                          <li key={item}>
                            <Check size={14} style={{ display: 'inline', color: '#16a34a', marginRight: 6 }} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <a
                      href={`${WA_BASE}?text=${encodeURIComponent(s.waText)}`}
                      target="_blank"
                      rel="noopener"
                      className={`btn ${s.featured ? 'btn-gold' : 'btn-outline-navy'}`}
                      style={{ width: '100%' }}
                    >
                      {s.ctaLabel}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Flow */}
        <section className="section section-alt" id="alur">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Alur Proses</span>
              <h2 className="h2">4 Langkah Mudah Urus Legalitas</h2>
            </div>
            <div className="steps-grid">
              {STEPS.map((st) => (
                <article key={st.num} className="step-card">
                  <span className="step-num">{st.num}</span>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About & Why */}
        <section className="section" id="tentang">
          <div className="container">
            <div className="about-grid">
              <div className="about-img">
                <img
                  src="https://www.izinamanah.com/wp-content/uploads/2022/01/layanan-tentang-kami.jpg"
                  alt="Tentang Izin Amanah Tangerang"
                  loading="lazy"
                />
              </div>
              <div>
                <span className="eyebrow">Tentang Kami</span>
                <h2 className="h2">Mitra Legalitas Terpercaya di Indonesia</h2>
                <p className="sub" style={{ marginBottom: 18 }}>
                  Berbasis di Tangerang, Izin Amanah melayani pendirian badan usaha, sertifikasi konstruksi, HAKI, hingga Virtual Office siap PKP untuk klien di Jabodetabek dan seluruh Indonesia.
                </p>
                <a
                  href={`${WA_BASE}?text=${encodeURIComponent('Halo Izin Amanah, saya ingin konsultasi dengan tim legal.')}`}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-navy"
                >
                  Hubungi Konsultan
                </a>
              </div>
            </div>

            <div className="why-grid">
              <div className="why-card"><strong>1. Bayar DP atau Setelah Berkas Jadi</strong><span>Skema pembayaran fleksibel dan aman.</span></div>
              <div className="why-card"><strong>2. Harga Transparan</strong><span>Tanpa biaya tambahan tersembunyi.</span></div>
              <div className="why-card"><strong>3. Notifikasi Progres</strong><span>Update pengerjaan rutin via WhatsApp.</span></div>
              <div className="why-card"><strong>4. Antar Dokumen</strong><span>Berkas asli dikirim ke lokasi Anda.</span></div>
              <div className="why-card"><strong>5. Tanda Tangan di Akhir</strong><span>Akta ditandatangani setelah berkas siap.</span></div>
              <div className="why-card"><strong>6. Virtual Office Jabodetabek</strong><span>Tersedia alamat resmi siap PKP.</span></div>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section className="section" id="portofolio" style={{ background: '#0a1936', color: '#fff' }}>
          <div className="container">
            <div className="section-head">
              <span className="eyebrow" style={{ background: 'rgba(255,255,255,0.12)', color: '#d9ad5b' }}>
                Portofolio Klien
              </span>
              <h2 className="h2" style={{ color: '#fff' }}>Dokumentasi Layanan Izin Amanah</h2>
            </div>
            <div className="gallery-grid">
              {GALLERY.map((src, i) => (
                <div key={src} className="gallery-item">
                  <img src={src} alt={`Dokumentasi Klien Izin Amanah ${i + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog */}
        <section className="section" id="artikel">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Blog</span>
              <h2 className="h2">Panduan &amp; Konsultasi</h2>
            </div>
            <div className="articles-grid">
              {ARTICLES.map((a) => (
                <article key={a.title} className="article-card">
                  <div className="article-thumb">
                    <img src={a.img} alt={a.title} loading="lazy" />
                  </div>
                  <div className="article-body">
                    <div>
                      <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#b28228', marginBottom: 6 }}>
                        {a.meta}
                      </span>
                      <h3>{a.title}</h3>
                      <p>{a.desc}</p>
                    </div>
                    <a
                      href={`${WA_BASE}?text=${encodeURIComponent(a.wa)}`}
                      target="_blank"
                      rel="noopener"
                      style={{ fontWeight: 700, fontSize: '0.86rem', color: '#02428a' }}
                    >
                      Tanya Konsultan →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section-alt" id="faq">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">FAQ</span>
              <h2 className="h2">Pertanyaan Umum</h2>
            </div>
            <div className="faq-list">
              {FAQS.map((f, idx) => (
                <div key={f.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-btn"
                    aria-expanded={openFaq === idx}
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  >
                    <span>{f.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: openFaq === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {openFaq === idx && <div className="faq-ans">{f.a}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section" id="kontak">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Kontak</span>
              <h2 className="h2">Konsultasi Sekarang</h2>
            </div>
            <div className="contact-grid">
              <div className="contact-card">
                <h3>Kantor &amp; Kontak Resmi</h3>
                <div className="info-list">
                  <div>
                    <strong>WhatsApp &amp; Telepon</strong>
                    <a href={WA_BASE} target="_blank" rel="noopener">+62 858-8858-5366</a>
                  </div>
                  <div>
                    <strong>Kantor Utama</strong>
                    <span>Graha Citra Unit BC Estrela, Banjar Wijaya No. 6, Cipete, Pinang, Kota Tangerang</span>
                  </div>
                  <div>
                    <strong>Kantor Layanan</strong>
                    <span>Metropolis Town Square Blok GM5 No. 15–16, Kelapa Indah, Tangerang 15117</span>
                  </div>
                  <div>
                    <strong>Instagram</strong>
                    <a href="https://www.instagram.com/izinamanah" target="_blank" rel="noopener">@izinamanah</a>
                  </div>
                </div>
              </div>

              <div className="contact-card">
                <h3>Kirim Pesan WhatsApp</h3>
                <form onSubmit={handleWaSubmit}>
                  <div className="form-group">
                    <label htmlFor="nama">Nama / Perusahaan</label>
                    <input
                      id="nama"
                      type="text"
                      className="form-control"
                      placeholder="Contoh: Budi / PT Maju Jaya"
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="layanan">Pilih Layanan</label>
                    <select
                      id="layanan"
                      className="form-control"
                      value={layanan}
                      onChange={(e) => setLayanan(e.target.value)}
                    >
                      <option value="Pendirian PT">Pendirian PT (Mulai dari Rp4 juta)</option>
                      <option value="CV / Firma / Koperasi">CV / Firma / Koperasi</option>
                      <option value="Pendirian PT PMA">Pendirian PT PMA</option>
                      <option value="SBU / SBUJK / IUJP">SBU / SBUJK / SBUJPTL / IUJP</option>
                      <option value="ISO / HAKI / PIRT / IPAK">ISO / HAKI / PIRT / IPAK</option>
                      <option value="Virtual Office & PKP">Virtual Office &amp; PKP</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                    Lanjut ke WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <img
                src="https://www.izinamanah.com/wp-content/uploads/2022/01/logo-1.png"
                alt="Logo Izin Amanah"
                style={{ height: 38, width: 'auto', marginBottom: 10, background: '#fff', padding: '4px 10px', borderRadius: 6 }}
              />
              <p>Konsultan legalitas &amp; perizinan badan usaha terpercaya di Indonesia.</p>
            </div>
            <div>
              <h4>Layanan</h4>
              <ul>
                <li><a href="#layanan">Pendirian PT &amp; CV</a></li>
                <li><a href="#layanan">Pendirian PT PMA</a></li>
                <li><a href="#layanan">Paket SBUJK &amp; IUJP</a></li>
                <li><a href="#layanan">Virtual Office &amp; PKP</a></li>
              </ul>
            </div>
            <div>
              <h4>Kontak</h4>
              <ul>
                <li><a href={WA_BASE} target="_blank" rel="noopener">+62 858-8858-5366</a></li>
                <li><a href="https://www.instagram.com/izinamanah" target="_blank" rel="noopener">@izinamanah</a></li>
                <li><a href="https://www.izinamanah.com" target="_blank" rel="noopener">www.izinamanah.com</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2026 Izin Amanah. Seluruh Hak Cipta Dilindungi.</span>
            <span>Konsultan Legalitas Usaha Indonesia</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={`${WA_BASE}?text=${encodeURIComponent('Halo Izin Amanah, saya ingin konsultasi perizinan usaha.')}`}
        target="_blank"
        rel="noopener"
        className="wa-float"
        aria-label="Chat WhatsApp Izin Amanah"
      >
        <MessageCircle size={20} />
        <span>Chat Konsultan</span>
      </a>
    </>
  );
}
