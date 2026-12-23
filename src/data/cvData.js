/**
 * ============================================================
 *  SEMUA KONTEN WEBSITE ADA DI FILE INI
 * ============================================================
 *  - Gambar      : simpan di /public/images/
 *  - File PDF CV : simpan sebagai /public/cv.pdf
 *  - Tambah item : salin satu blok { ... }, tempel, lalu ubah isinya
 *  - Hapus item  : hapus satu blok { ... } beserta koma setelahnya
 *  - Ikon        : pakai nama yang terdaftar di src/components/Icon.jsx
 *  - Section yang datanya kosong ([]) otomatis disembunyikan
 *
 *  Komentar "GANTI" menandai bagian yang masih perlu Anda isi.
 * ============================================================
 */
export const cvData = {
  // ---------- PROFIL ----------
  profile: {
    name: 'Muhamad Yasin Iskandar',
    shortName: 'Yasin Iskandar', // tampil di navbar
    title: 'Digital Marketing Specialist',
    tagline:
      'Iklan mendatangkan orang, website yang meyakinkan mereka untuk membeli. Sejak 2017 saya menangani iklan, SEO, dan website perusahaan.',
    photo: '/images/profil.jpg',
    photoAlt: 'Foto Muhamad Yasin Iskandar mengenakan jas dan dasi',
    cvFile: '/cv.pdf', // GANTI: timpa file public/cv.pdf dengan CV Anda
  },

  // ---------- TENTANG SAYA ----------
  // Satu string = satu paragraf
  about: [
    'Halo, saya Yasin. Saya belajar pemasaran sejak SMK dan mulai menangani iklan digital pada 2017, saat masih kuliah di Yogyakarta. Sejak itu saya sudah bekerja untuk tiga perusahaan—dari memasang iklan, optimasi kata kunci, sampai mengelola website.',
    'Iklan, SEO, dan website sering dipegang orang berbeda. Saya terbiasa mengerjakan ketiganya, jadi bisa melihat alurnya utuh. Kalau iklan ramai diklik tapi penjualan sepi, saya periksa iklannya, halaman tujuannya, dan kata kuncinya, lalu memperbaiki bagian yang bermasalah.',
    'Materi gambar dan video juga bisa saya siapkan sendiri dengan Photoshop, CorelDRAW, dan Premiere Pro. Saya juga memahami dan terbiasa bekerja dengan AI. Yang saya utamakan: kerja sama tim, komunikatif, dan saling membantu.',
  ],

  // ---------- KONTAK ----------
  // `href` boleh dihapus jika tidak perlu bisa diklik.
  // Alamat lengkap sengaja tidak dicantumkan karena website bisa dilihat siapa saja.
  contacts: [
    { icon: 'location', label: 'Lokasi', value: 'Kota Tangerang, Banten' },
    {
      icon: 'email',
      label: 'Email',
      value: 'muhamadyasiniskandar.id@gmail.com',
      href: 'mailto:muhamadyasiniskandar.id@gmail.com',
    },
    {
      icon: 'phone',
      label: 'Telepon',
      value: '0813-9866-5959',
      href: 'tel:+6281398665959',
    },
    // GANTI: hapus tanda // di bawah dan isi username LinkedIn Anda
    // {
    //   icon: 'linkedin',
    //   label: 'LinkedIn',
    //   value: 'linkedin.com/in/username',
    //   href: 'https://www.linkedin.com/in/username',
    // },
  ],

  // GANTI: isi akun media sosial Anda. Contoh:
  // { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/username' },
  socials: [],

  // ---------- PENGALAMAN KERJA ----------
  // Urutkan dari yang terbaru
  experience: [
    {
      position: 'Digital Marketing Specialist',
      company: 'PT. Groundcheck Inti Indonesia',
      period: '2022 – Sekarang',
      current: true, // true = masih bekerja di sini
      points: [
        'Merencanakan sekaligus menjalankan iklan dan media sosial perusahaan.',
        'Mengembangkan website perusahaan dan menangani SEO-nya.',
        'Mengarahkan semua kegiatan itu ke dua tujuan: merek yang lebih dikenal dan penjualan yang meningkat.',
      ],
    },
    {
      position: 'Digital Advertiser & WordPress Developer',
      company: 'PT. Dinamika Inovasi Global Indonesia',
      period: '2021 – 2022',
      points: [
        'Bertanggung jawab mendatangkan calon pelanggan (lead) lewat iklan Facebook dan Instagram.',
        'Mengembangkan website perusahaan dengan WordPress sambil tetap menjalankan iklannya.',
      ],
    },
    {
      position: 'Digital Advertiser & SEO',
      company: 'CV. Hammus Creative Land',
      period: '2017 – 2019',
      points: [
        'Menjalankan iklan Facebook dan Instagram, serta iklan Google Search untuk website utama perusahaan.',
        'Mengoptimasi kata kunci supaya website lebih mudah ditemukan di Google.',
      ],
    },
  ],

  // ---------- PENDIDIKAN ----------
  // Urut dari yang paling awal. `major` (jurusan) boleh dihapus.
  education: [
    { institution: 'MI Sullamun Najah', period: '2000 – 2006' },
    { institution: 'MTs Nurul Khairat', period: '2006 – 2009' },
    { institution: 'SMK Bandara', major: 'Pemasaran', period: '2009 – 2012' },
    {
      institution: 'STEBI Al-Muhsin Yogyakarta',
      major: 'Perbankan Syariah',
      period: '2015 – 2020',
    },
  ],

  // ---------- KEAHLIAN ----------
  // `icon` opsional
  skills: [
    {
      group: 'Iklan digital',
      items: [
        { name: 'Meta Ads', icon: 'meta' },
        { name: 'Google Ads', icon: 'googleads' },
        { name: 'TikTok Ads', icon: 'tiktok' },
        { name: 'Marketplace', icon: 'marketplace' },
      ],
    },
    {
      group: 'SEO, website, dan AI',
      items: [
        { name: 'SEO', icon: 'search' },
        { name: 'WordPress', icon: 'wordpress' },
        { name: 'AI Operator', icon: 'ai' },
      ],
    },
    {
      group: 'Desain dan video',
      items: [
        { name: 'Adobe Photoshop', icon: 'image' },
        { name: 'Adobe Premiere Pro', icon: 'video' },
        { name: 'CorelDRAW', icon: 'coreldraw' },
      ],
    },
  ],

  // ---------- PROYEK ----------
  // GANTI: isi dengan kampanye atau website yang pernah Anda kerjakan.
  // Selama kosong, section dan menu Projects tidak ditampilkan. Contoh:
  // {
  //   title: 'Website PT ...',
  //   image: '/images/project-1.jpg', // rasio 16:10, mis. 1200x750
  //   description: 'Apa masalahnya, apa yang Anda kerjakan, apa hasilnya.',
  //   tags: ['WordPress', 'SEO'],
  //   live: 'https://...', // hapus baris ini jika tidak ada tautan
  // },
  projects: [],

  // ---------- DOKUMEN ----------
  // File tidak ditulis di sini. Unggah lewat tombol di section Documents saat
  // `npm run dev`, atau taruh langsung di src/assets/documents/<folder>/.
  // Nama file menjadi judul. Kelompok yang kosong tidak tampil bagi pengunjung.
  // `hideTitles: true` menghilangkan tulisan di bawah gambar.
  // `notes` menambah keterangan kecil di bawah judul yang sama persis.
  documents: [
    { folder: 'surat-kerja', title: 'Surat pengalaman kerja', hideTitles: true },
    {
      folder: 'portofolio',
      title: 'Portofolio',
      notes: {
        'alatbortanah.com': 'Web development',
        'pompabw.com': 'Web development',
        'waterleveldipmeter.com': 'Web development',
        'rentalgeo.com': 'Web development',
        'alatsondir.com': 'Web development',
      },
    },
  ],
  uploader: {
    button: 'Unggah file',
    hint: 'JPG, PNG, atau WebP, maksimal 20 MB. PDF perlu diubah menjadi gambar dulu. Nama file akan menjadi judul. Tombol ini hanya terlihat di komputer Anda.',
    saving: 'Menyimpan…',
    saved: 'File tersimpan.',
  },

  // ---------- AJAKAN KONTAK ----------
  contact: {
    intro:
      'Perusahaan Anda butuh orang yang bisa memegang iklan, SEO, dan website sekaligus? Ceritakan kebutuhannya lewat email atau telepon.',
    actions: [
      {
        icon: 'email',
        label: 'Kirim email',
        href: 'mailto:muhamadyasiniskandar.id@gmail.com?subject=Pesan%20dari%20website%20CV',
      },
      { icon: 'phone', label: 'Telepon', href: 'tel:+6281398665959' },
    ],
  },

  // ---------- HOBI ----------
  hobbies: {
    title: 'Hobi',
    items: [
      { name: 'Main bola', icon: 'football' },
      { name: 'Membaca', icon: 'book' },
      { name: 'Mengutak-atik komputer', icon: 'computer' },
    ],
  },

  // ---------- LABEL ANTARMUKA ----------
  // Ubah hanya jika ingin mengganti bahasa. `id` jangan diubah.
  sections: [
    { id: 'about', label: 'About', icon: 'user' },
    { id: 'experience', label: 'Experience', icon: 'briefcase' },
    { id: 'education', label: 'Education', icon: 'book' },
    { id: 'skills', label: 'Skills', icon: 'tool' },
    { id: 'projects', label: 'Projects', icon: 'folder' },
    { id: 'contact', label: 'Contact', icon: 'email' },
    { id: 'documents', label: 'Documents', icon: 'document' },
  ],
  ui: {
    downloadCv: 'Download CV',
    contactMe: 'Contact Me',
    live: 'Live',
    github: 'GitHub',
    closePreview: 'Tutup pratinjau',
    skipToContent: 'Langsung ke konten',
    mainNav: 'Navigasi utama',
    backToTop: 'Kembali ke atas',
    copy: 'Salin',
    copied: 'Tersalin',
    copyFailed: 'Gagal menyalin',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    lightMode: 'Ganti ke mode terang',
    darkMode: 'Ganti ke mode gelap',
  },
};
