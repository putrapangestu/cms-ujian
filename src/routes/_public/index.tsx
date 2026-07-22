import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/_public/')({
  component: RouteComponent,
})

function RouteComponent() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A4043]">
        <div className="text-center">
          {/* Custom Spinner */}
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-secondary border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]">
            <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
              Loading...
            </span>
          </div>
          <p className="mt-4 text-sm font-semibold tracking-wide text-secondary uppercase">
            AN Learning
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-slate-50 text-slate-900 antialiased selection:bg-secondary/30 selection:text-primary">
      {/* Floating Glassmorphic Navigation */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-7xl rounded-full border border-white/20 bg-white/70 backdrop-blur-md shadow-[0_8px_32px_rgba(26,64,67,0.06)] px-6 py-3 transition-all duration-300">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <img
              src="/logo-anlearning.jpeg"
              alt="AN Learning Logo"
              className="h-10 w-10 rounded-full object-cover border border-gold-sand/40 shadow-sm"
            />
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-primary leading-tight">
                AN Learning
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-gold-sand uppercase">
                Bimbingan Belajar
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#beranda"
              className="text-sm font-medium text-slate-700 transition-colors hover:text-primary"
            >
              Beranda
            </a>
            <a
              href="#program"
              className="text-sm font-medium text-slate-700 transition-colors hover:text-primary"
            >
              Program
            </a>
            <a
              href="#keunggulan"
              className="text-sm font-medium text-slate-700 transition-colors hover:text-primary"
            >
              Keunggulan
            </a>
            <a
              href="#galeri"
              className="text-sm font-medium text-slate-700 transition-colors hover:text-primary"
            >
              Galeri
            </a>
            <a
              href="#testimoni"
              className="text-sm font-medium text-slate-700 transition-colors hover:text-primary"
            >
              Testimoni
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-teal-medium hover:shadow-lg hover:shadow-primary/20 active:scale-95"
            >
              Login Siswa
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="beranda"
        className="relative flex min-h-screen items-center justify-center overflow-hidden pt-28 bg-gradient-to-br from-primary via-[#214A4E] to-[#143235] text-white"
      >
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/15 rounded-full filter blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-gold-sand/10 rounded-full filter blur-[100px] pointer-events-none"></div>
        
        <div className="mx-auto max-w-7xl px-6 py-20 text-center relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-xs font-semibold text-secondary tracking-wide uppercase">
            <i
              className="iconify text-secondary"
              data-icon="solar:star-fall-linear"
              data-width="16"
            ></i>
            Bimbingan Belajar Kedinasan Terbaik
          </div>
          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white md:text-7xl leading-[1.15]">
            Wujudkan Impian Menjadi{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-gold-sand drop-shadow-sm">
              Abdi Negara
            </span>{' '}
            Bersama Kami.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-300">
            Persiapan intensif menghadapi seleksi Akpol, Akmil, CPNS, dan
            Sekolah Kedinasan lainnya dengan metode pembelajaran terukur dan
            pengajar berpengalaman.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#program"
              className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-secondary to-gold-sand px-8 text-sm font-bold text-primary transition-all duration-300 hover:brightness-110 hover:shadow-[0_4px_20px_rgba(222,194,130,0.3)] hover:scale-105 active:scale-95"
            >
              Lihat Program Kami
            </a>
            <a
              href="https://wa.me/628123456789"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-8 text-sm font-medium text-white transition-all duration-300 hover:bg-white/10 hover:border-white/40"
            >
              <i
                className="iconify"
                data-icon="solar:phone-calling-linear"
                data-width="18"
              ></i>
              Konsultasi Gratis
            </a>
          </div>
        </div>
      </section>

      {/* Program Section */}
      <section id="program" className="bg-white py-24 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 flex flex-col items-end justify-between gap-4 border-b border-slate-100 pb-8 md:flex-row">
            <div className="max-w-xl text-left">
              <h2 className="text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
                Program Unggulan Kami
              </h2>
              <p className="mt-4 text-slate-600">
                Kami menyediakan kurikulum khusus yang disesuaikan dengan
                standar kelulusan tes seleksi terbaru.
              </p>
            </div>
            <div className="flex gap-2">
              <div className="h-2 w-12 rounded-full bg-secondary"></div>
              <div className="h-2 w-2 rounded-full bg-slate-200"></div>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Program Card 1 */}
            <div className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-slate-50/50 p-8 transition-all duration-300 hover:border-gold-sand/40 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-md shadow-primary/20">
                <i
                  className="iconify"
                  data-icon="solar:shield-user-linear"
                  data-width="24"
                ></i>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-primary">
                AKPOL & AKMIL
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Persiapan fisik, psikotes, dan akademik mendalam untuk seleksi
                masuk TNI dan POLRI.
              </p>
              <ul className="mt-6 space-y-3 text-xs text-slate-500">
                <li className="flex items-center gap-2">
                  <i
                    className="iconify text-gold-sand"
                    data-icon="solar:check-circle-linear"
                  ></i>
                  Latihan CAT Berkala
                </li>
                <li className="flex items-center gap-2">
                  <i
                    className="iconify text-gold-sand"
                    data-icon="solar:check-circle-linear"
                  ></i>
                  Pendampingan Jasmani & Fisik
                </li>
              </ul>
            </div>

            {/* Program Card 2 */}
            <div className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-slate-50/50 p-8 transition-all duration-300 hover:border-gold-sand/40 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary shadow-md shadow-secondary/20">
                <i
                  className="iconify text-primary"
                  data-icon="solar:case-linear"
                  data-width="24"
                ></i>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-primary">
                CPNS & PPPK
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Bedah materi TIU, TWK, dan TKP secara komprehensif dengan trik
                menjawab cepat.
              </p>
              <ul className="mt-6 space-y-3 text-xs text-slate-500">
                <li className="flex items-center gap-2">
                  <i
                    className="iconify text-gold-sand"
                    data-icon="solar:check-circle-linear"
                  ></i>
                  Ribuan Bank Soal & Pembahasan
                </li>
                <li className="flex items-center gap-2">
                  <i
                    className="iconify text-gold-sand"
                    data-icon="solar:check-circle-linear"
                  ></i>
                  Update Kisi-kisi SKD Terbaru
                </li>
              </ul>
            </div>

            {/* Program Card 3 */}
            <div className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-slate-50/50 p-8 transition-all duration-300 hover:border-gold-sand/40 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-medium text-white shadow-md shadow-teal-medium/20">
                <i
                  className="iconify"
                  data-icon="solar:diploma-linear"
                  data-width="24"
                ></i>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-primary">
                Sekolah Kedinasan
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Bimbingan intensif masuk STAN, IPDN, STIS, Poltekip, dan instansi
                kedinasan favorit lainnya.
              </p>
              <ul className="mt-6 space-y-3 text-xs text-slate-500">
                <li className="flex items-center gap-2">
                  <i
                    className="iconify text-gold-sand"
                    data-icon="solar:check-circle-linear"
                  ></i>
                  Simulasi CAT Nasional
                </li>
                <li className="flex items-center gap-2">
                  <i
                    className="iconify text-gold-sand"
                    data-icon="solar:check-circle-linear"
                  ></i>
                  Konseling Pemilihan Instansi
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="keunggulan" className="bg-primary py-24 text-white relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none"></div>

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                Mengapa Memilih AN Learning?
              </h2>
              <p className="mt-6 text-slate-300 leading-relaxed">
                Kami bukan sekadar tempat belajar, tapi partner perjalanan karir
                Anda menuju masa depan yang gemilang sebagai aparatur negara.
              </p>

              <div className="mt-12 space-y-8">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                    <i
                      className="iconify"
                      data-icon="solar:medal-star-linear"
                      data-width="20"
                    ></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Pengajar Profesional</h4>
                    <p className="mt-1 text-sm text-slate-400">
                      Dibimbing langsung oleh praktisi, akademisi, dan alumni kedinasan yang ahli
                      di bidangnya.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                    <i
                      className="iconify"
                      data-icon="solar:graph-up-linear"
                      data-width="20"
                    ></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Sistem Monitoring Terpadu</h4>
                    <p className="mt-1 text-sm text-slate-400">
                      Pantau perkembangan hasil belajar dan simulasi tryout
                      secara berkala melalui sistem CMS Ujian kami yang canggih.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                    <i
                      className="iconify"
                      data-icon="solar:users-group-two-rounded-linear"
                      data-width="20"
                    ></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Kelas Kondusif & Interaktif</h4>
                    <p className="mt-1 text-sm text-slate-400">
                      Jumlah siswa dibatasi per kelas untuk memastikan fokus
                      dan bimbingan yang personal.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative justify-self-center lg:justify-self-end w-full max-w-[450px]">
              <div className="aspect-square rounded-3xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm relative">
                <div className="flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-teal-medium/60 to-primary/80">
                  <i
                    className="iconify text-secondary/30"
                    data-icon="solar:square-academic-cap-linear"
                    data-width="140"
                  ></i>
                </div>
                
                {/* Floating badge */}
                <div className="absolute -bottom-6 -left-6 rounded-2xl bg-gradient-to-r from-secondary to-gold-sand p-6 shadow-2xl text-primary border border-secondary/20">
                  <div className="text-4xl font-extrabold leading-none">95%</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider mt-1 text-primary/80">
                    Tingkat Kelulusan Alumni
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeri Kegiatan Section */}
      <section id="galeri" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
              Galeri Kegiatan AN Learning
            </h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
              Dokumentasi suasana belajar mengajar, latihan fisik, dan persiapan intensif para calon Abdi Negara.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Kegiatan 1 (Large / Featured) */}
            <div className="group relative overflow-hidden rounded-3xl bg-white shadow-md border border-slate-100 lg:col-span-2 lg:row-span-2 h-[450px]">
              <img
                src="/kegiatan1.jpeg"
                alt="Kegiatan Belajar AN Learning"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-90 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <span className="inline-block px-3 py-1 bg-secondary text-primary text-xs font-semibold rounded-full mb-3">
                  Sesi Kelas Intensif
                </span>
                <h3 className="text-2xl font-bold">Pembelajaran Teori & Bedah Soal</h3>
                <p className="mt-2 text-sm text-slate-200">
                  Fokus tinggi dalam menguasai kisi-kisi terupdate bersama pengajar berpengalaman.
                </p>
              </div>
            </div>

            {/* Kegiatan 2 */}
            <div className="group relative overflow-hidden rounded-3xl bg-white shadow-md border border-slate-100 h-[213px]">
              <img
                src="/kegiatan2.jpeg"
                alt="Simulasi Ujian AN Learning"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <span className="inline-block px-2.5 py-0.5 bg-secondary text-primary text-[10px] font-semibold rounded-full mb-2">
                  Ujian CAT
                </span>
                <h3 className="text-lg font-bold">Simulasi CAT Real-Time</h3>
              </div>
            </div>

            {/* Kegiatan 3 */}
            <div className="group relative overflow-hidden rounded-3xl bg-white shadow-md border border-slate-100 h-[213px]">
              <img
                src="/kegiatan3.jpeg"
                alt="Konseling AN Learning"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <span className="inline-block px-2.5 py-0.5 bg-secondary text-primary text-[10px] font-semibold rounded-full mb-2">
                  Konsultasi
                </span>
                <h3 className="text-lg font-bold">Evaluasi & Konseling Jurusan</h3>
              </div>
            </div>

            {/* Kegiatan 4 */}
            <div className="group relative overflow-hidden rounded-3xl bg-white shadow-md border border-slate-100 h-[213px]">
              <img
                src="/kegiatan4.jpeg"
                alt="Fisik dan Jasmani"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <span className="inline-block px-2.5 py-0.5 bg-secondary text-primary text-[10px] font-semibold rounded-full mb-2">
                  Latihan Jasmani
                </span>
                <h3 className="text-lg font-bold">Pembinaan Fisik & Jasmani</h3>
              </div>
            </div>

            {/* Kegiatan 5 */}
            <div className="group relative overflow-hidden rounded-3xl bg-white shadow-md border border-slate-100 h-[213px]">
              <img
                src="/kegiatan5.jpeg"
                alt="Sesi Motivasi"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <span className="inline-block px-2.5 py-0.5 bg-secondary text-primary text-[10px] font-semibold rounded-full mb-2">
                  Mentoring
                </span>
                <h3 className="text-lg font-bold">Sesi Motivasi & Kesiapan Mental</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimoni" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
              Kisah Sukses Alumni Kami
            </h2>
            <p className="mt-4 text-slate-600">
              Mereka telah membuktikannya, sekarang giliran Anda menjadi abdi negara berikutnya.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Testi 1 */}
            <div className="rounded-3xl border border-slate-100 bg-slate-50/50 p-8 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300">
              <div className="mb-6 flex gap-1 text-secondary">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className="iconify"
                    data-icon="solar:star-bold"
                  ></i>
                ))}
              </div>
              <p className="text-sm italic leading-relaxed text-slate-600">
                "Metode pembelajarannya sangat terstruktur. Materi TIU yang
                awalnya sulit jadi terasa mudah dengan trik menjawab cepat dari para pengajar."
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  AP
                </div>
                <div>
                  <div className="text-sm font-bold text-primary">
                    Andi Pratama
                  </div>
                  <div className="text-xs text-slate-500">Lulus Akpol 2023</div>
                </div>
              </div>
            </div>

            {/* Testi 2 */}
            <div className="rounded-3xl border border-slate-100 bg-slate-50/50 p-8 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300">
              <div className="mb-6 flex gap-1 text-secondary">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className="iconify"
                    data-icon="solar:star-bold"
                  ></i>
                ))}
              </div>
              <p className="text-sm italic leading-relaxed text-slate-600">
                "Sangat terbantu dengan simulasi CAT yang sistemnya sangat mirip dengan tes
                aslinya. Mental saya jadi jauh lebih siap saat tes CPNS kemarin."
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-secondary/20 flex items-center justify-center text-primary font-bold text-sm">
                  SA
                </div>
                <div>
                  <div className="text-sm font-bold text-primary">
                    Siti Aminah
                  </div>
                  <div className="text-xs text-slate-500">
                    Lulus CPNS Kemenkumham
                  </div>
                </div>
              </div>
            </div>

            {/* Testi 3 */}
            <div className="rounded-3xl border border-slate-100 bg-slate-50/50 p-8 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300">
              <div className="mb-6 flex gap-1 text-secondary">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className="iconify"
                    data-icon="solar:star-bold"
                  ></i>
                ))}
              </div>
              <p className="text-sm italic leading-relaxed text-slate-600">
                "Fasilitas konsultasi pemilihan jurusan kedinasan gratisnya sangat membantu saya 
                menentukan langkah yang realistis sesuai minat dan kemampuan akademik."
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-teal-medium/10 flex items-center justify-center text-primary font-bold text-sm">
                  BS
                </div>
                <div>
                  <div className="text-sm font-bold text-primary">
                    Budi Santoso
                  </div>
                  <div className="text-xs text-slate-500">Lulus IPDN 2022</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12 relative z-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            {/* Footer Logo & Brand */}
            <div className="flex items-center gap-3">
              <img
                src="/logo-anlearning.jpeg"
                alt="AN Learning Logo"
                className="h-10 w-10 rounded-full object-cover border border-gold-sand/40"
              />
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-tight text-primary leading-tight">
                  AN Learning
                </span>
                <span className="text-[10px] font-semibold tracking-widest text-gold-sand uppercase">
                  Bimbingan Belajar
                </span>
              </div>
            </div>

            <div className="flex gap-8">
              <a
                href="#"
                className="text-slate-400 transition-colors hover:text-secondary"
              >
                <i
                  className="iconify"
                  data-icon="solar:camera-linear"
                  data-width="24"
                ></i>
              </a>
              <a
                href="#"
                className="text-slate-400 transition-colors hover:text-secondary"
              >
                <i
                  className="iconify"
                  data-icon="solar:letter-linear"
                  data-width="24"
                ></i>
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between border-t border-slate-100 pt-8 text-xs text-slate-400 md:flex-row">
            <p>© 2026 AN Learning. All rights reserved.</p>
            <div className="mt-4 flex gap-6 md:mt-0">
              <a href="#" className="hover:text-primary">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
