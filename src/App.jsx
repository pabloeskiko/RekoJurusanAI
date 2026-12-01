import React, { useState, useMemo, useEffect, useRef } from "react";

/* Data diekstrak langsung dari mainappgenai.py — 42 pernyataan Likert, 6 tipe Holland,
   12 rumpun terjangkar ISCED-F 2013, 88 program studi. */
const D = {"Q":[["Merakit atau membongkar peralatan untuk mengetahui cara kerjanya","R"],["Mengoperasikan mesin atau alat teknis","R"],["Melakukan praktik lapangan di luar ruangan","R"],["Membuat model atau purwarupa fisik dari sebuah rancangan","R"],["Melakukan pengukuran di lapangan menggunakan alat ukur","R"],["Memperbaiki barang yang rusak dengan tangan sendiri","R"],["Merawat tanaman atau hewan sebagai bagian dari praktik","R"],["Melakukan percobaan di laboratorium","I"],["Menganalisis data untuk menemukan pola di dalamnya","I"],["Menyelesaikan soal yang menuntut penalaran bertingkat","I"],["Membaca artikel ilmiah untuk memahami suatu teori","I"],["Merancang penelitian untuk menguji sebuah dugaan","I"],["Menelusuri sebab terjadinya suatu gejala alam","I"],["Menyusun laporan hasil pengamatan secara sistematis","I"],["Membuat karya desain grafis atau ilustrasi","A"],["Menulis cerita, puisi, atau naskah","A"],["Memainkan alat musik atau bernyanyi","A"],["Merancang tampilan ruang, produk, atau busana","A"],["Membuat film pendek atau konten video","A"],["Tampil di depan penonton dalam sebuah pertunjukan","A"],["Memotret dengan memperhatikan komposisi dan pencahayaan","A"],["Menjelaskan materi pelajaran kepada teman yang kesulitan","S"],["Mendampingi orang yang sedang menghadapi masalah pribadi","S"],["Menjadi relawan dalam kegiatan sosial di masyarakat","S"],["Merawat orang yang sedang sakit","S"],["Memandu diskusi kelompok agar semua anggota ikut terlibat","S"],["Menyusun program pelatihan untuk orang lain","S"],["Menengahi perselisihan antara dua pihak","S"],["Memimpin sebuah kepanitiaan atau organisasi","E"],["Meyakinkan orang lain untuk mendukung gagasan saya","E"],["Menyusun rencana usaha beserta perhitungan keuntungannya","E"],["Menawarkan dan menjual produk kepada calon pembeli","E"],["Bernegosiasi untuk mencapai kesepakatan","E"],["Berbicara di depan banyak orang untuk menyampaikan gagasan","E"],["Mengambil keputusan berisiko demi hasil yang lebih besar","E"],["Menyusun data ke dalam tabel atau lembar kerja","C"],["Mencatat pemasukan dan pengeluaran keuangan","C"],["Memeriksa ulang pekerjaan agar tidak ada kesalahan","C"],["Mengerjakan tugas mengikuti prosedur yang sudah ditetapkan","C"],["Menata arsip atau dokumen agar mudah ditemukan kembali","C"],["Menyusun jadwal kegiatan secara rinci","C"],["Memasukkan data ke dalam sistem atau formulir","C"]],"TYPE":{"R":{"nama":"Realistic","alias":"Si Praktis","warna":"#ef4444","emoji":"🔧","singkat":"Bekerja dengan tangan, alat, dan benda nyata","deskripsi":"Kamu paling betah kalau ada benda yang bisa dipegang: mesin yang bisa dibongkar, tanaman yang dirawat, alat ukur yang dibawa ke lapangan. Kamu belajar paling cepat dengan mencoba sendiri, dan penjelasan panjang di kelas sering terasa lambat.<br><br>Saat menjelaskan sesuatu, kamu cenderung langsung ke pokoknya dan memberi contoh nyata. Kuliah dengan banyak praktikum, bengkel, atau kerja lapangan biasanya cocok buatmu, begitu juga pekerjaan yang hasilnya bisa dilihat dan dipakai orang."},"I":{"nama":"Investigative","alias":"Si Peneliti","warna":"#3b82f6","emoji":"🔬","singkat":"Mengamati, menganalisis, dan mencari sebab","deskripsi":"Kamu senang mengurai sesuatu sampai ketemu sebabnya. Soal yang butuh beberapa langkah berpikir malah menarik, dan data yang berantakan membuatmu penasaran mencari polanya. Kamu kritis terhadap informasi baru, tapi tetap membacanya sampai selesai sebelum menilai.<br><br>Kamu tahan berlama-lama dengan bacaan yang sulit selama ada jawaban di ujungnya. Kuliah yang banyak riset, laboratorium, dan analisis data memberi ruang untuk kebiasaan itu."},"A":{"nama":"Artistic","alias":"Si Kreatif","warna":"#8b5cf6","emoji":"🎨","singkat":"Membuat karya dan mengekspresikan gagasan","deskripsi":"Kamu ingin membuat sesuatu yang belum ada: gambar, tulisan, lagu, video, atau rancangan ruang. Tugas dengan satu jawaban benar cepat membuatmu bosan, sedangkan tugas yang membebaskan bentuk membuatmu lupa waktu.<br><br>Kamu peka pada tampilan, bunyi, dan rasa sebuah karya, dan tidak keberatan dengan soal yang jawabannya belum jelas. Kamu butuh tempat belajar yang menilai karya yang kamu hasilkan dan memberi ruang untuk mencoba caramu sendiri."},"S":{"nama":"Social","alias":"Si Penolong","warna":"#10b981","emoji":"🤝","singkat":"Membantu, mengajar, dan bekerja bersama orang","deskripsi":"Kamu merasa berguna saat orang lain terbantu: teman jadi paham materi, kelompok jadi kompak, orang yang sedang susah merasa didengar. Kamu cepat menangkap suasana hati orang di sekitarmu, dan teman sering datang kepadamu untuk minta pendapat.<br><br>Kuliah dan pekerjaan yang banyak berinteraksi biasanya terasa bermakna buatmu, misalnya di bidang pendidikan, kesehatan, konseling, atau kegiatan di masyarakat."},"E":{"nama":"Enterprising","alias":"Si Pemimpin","warna":"#f59e0b","emoji":"💡","singkat":"Memimpin, meyakinkan, dan mengambil keputusan","deskripsi":"Kamu suka menggerakkan orang dan memutuskan sesuatu. Memimpin panitia, meyakinkan orang soal ide, atau menghitung untung rugi sebuah usaha terasa menantang buatmu. Di kelompok, kamu sering jadi yang pertama mengusulkan rencana.<br><br>Kamu berani mengambil risiko kalau hasilnya sepadan, dan kompetisi membuatmu bersemangat. Bisnis, kewirausahaan, manajemen, dan politik adalah bidang yang memberimu panggung."},"C":{"nama":"Conventional","alias":"Si Terstruktur","warna":"#6366f1","emoji":"📊","singkat":"Menata data, jadwal, dan prosedur","deskripsi":"Kamu tenang kalau semuanya tertata: jadwal jelas, data rapi di tabel, prosedur yang bisa diikuti langkah demi langkah. Kesalahan kecil yang dilewatkan orang lain sering kamu temukan duluan, dan orang bisa mengandalkanmu untuk pekerjaan yang harus tepat.<br><br>Kamu nyaman bekerja dengan angka, dokumen, dan sistem yang aturannya jelas. Akuntansi, administrasi, keuangan, dan pengolahan data adalah bidang yang menghargai ketelitian seperti itu."}},"RUMPUN":{"Teknologi Informasi & Komputer":{"warna":"#6366f1","deskripsi":"Perangkat lunak, data, dan sistem digital","karir":"Software Engineer, Data Scientist, Security Analyst","isced":"06 Information and Communication Technologies","riasec":["I","C","R"],"jurusan":["Teknik Informatika","Ilmu Komputer","Data Science","Kecerdasan Buatan","Rekayasa Perangkat Lunak","Cyber Security","Sistem Informasi"]},"Teknik & Rekayasa":{"warna":"#0ea5e9","deskripsi":"Merancang dan membangun sistem fisik","karir":"Insinyur, Project Manager, Konsultan teknik","isced":"07 Engineering, manufacturing and construction","riasec":["R","I","C"],"jurusan":["Teknik Elektro","Teknik Mesin","Teknik Sipil","Teknik Kimia","Teknik Industri","Teknik Perminyakan","Teknik Lingkungan","Arsitektur"]},"Sains & Matematika":{"warna":"#3b82f6","deskripsi":"Meneliti hukum alam dan struktur abstrak","karir":"Peneliti, Aktuaris, Analis data, Dosen","isced":"05 Natural sciences, mathematics and statistics","riasec":["I","R","C"],"jurusan":["Matematika","Statistika","Aktuaria","Fisika","Kimia","Biologi","Bioteknologi","Astronomi","Geofisika","Oseanografi"]},"Kedokteran & Farmasi":{"warna":"#ef4444","deskripsi":"Diagnosis, obat, dan penelitian klinis","karir":"Dokter, Apoteker, Peneliti klinis","isced":"09 Health and welfare (kedokteran)","riasec":["I","S","R"],"jurusan":["Kedokteran","Kedokteran Gigi","Farmasi","Kedokteran Hewan","Analis Kesehatan"]},"Ilmu Kesehatan & Keperawatan":{"warna":"#f43f5e","deskripsi":"Merawat dan mendampingi pasien secara langsung","karir":"Perawat, Bidan, Ahli gizi, Epidemiolog","isced":"09 Health and welfare (keperawatan)","riasec":["S","I","R"],"jurusan":["Keperawatan","Kebidanan","Kesehatan Masyarakat","Gizi","Fisioterapi"]},"Pertanian & Kehutanan":{"warna":"#22c55e","deskripsi":"Pangan, sumber daya hayati, dan lingkungan","karir":"Agronomis, Forester, Food technologist","isced":"08 Agriculture, forestry, fisheries and veterinary","riasec":["R","I","S"],"jurusan":["Agroteknologi","Agribisnis","Peternakan","Perikanan","Kehutanan","Teknologi Pangan","Ilmu Tanah"]},"Ekonomi & Bisnis":{"warna":"#f59e0b","deskripsi":"Mengelola uang, pasar, dan organisasi","karir":"Akuntan, Analis keuangan, Manajer, Wirausaha","isced":"04 Business, administration and law","riasec":["E","C","S"],"jurusan":["Akuntansi","Manajemen","Ilmu Ekonomi","Keuangan","Perbankan & Keuangan","Manajemen Pemasaran","Bisnis Digital","Manajemen SDM"]},"Hukum & Ilmu Sosial":{"warna":"#8b5cf6","deskripsi":"Aturan, masyarakat, dan kebijakan publik","karir":"Advokat, Diplomat, Analis kebijakan, HRD","isced":"03 Social sciences / 04 Law","riasec":["S","E","I"],"jurusan":["Hukum","Ilmu Politik","Hubungan Internasional","Sosiologi","Antropologi","Psikologi","Administrasi Publik","Kriminologi"]},"Komunikasi & Media":{"warna":"#ec4899","deskripsi":"Pesan, audiens, dan industri kreatif digital","karir":"Jurnalis, PR, Content strategist, Produser","isced":"03 Social sciences, journalism and information","riasec":["E","A","S"],"jurusan":["Ilmu Komunikasi","Jurnalistik","Public Relations","Penyiaran (Broadcasting)","Periklanan","Pariwisata","Perhotelan"]},"Seni & Desain":{"warna":"#a855f7","deskripsi":"Menciptakan karya visual dan pertunjukan","karir":"Desainer, Ilustrator, Art director, Seniman","isced":"02 Arts and humanities (seni)","riasec":["A","I","R"],"jurusan":["Desain Komunikasi Visual","Desain Grafis","Animasi","Seni Rupa","Seni Musik","Film dan Televisi","Fotografi","Seni Tari"]},"Bahasa & Sastra":{"warna":"#14b8a6","deskripsi":"Bahasa, teks, dan lintas budaya","karir":"Penerjemah, Editor, Peneliti bahasa, Diplomat","isced":"02 Arts and humanities (bahasa)","riasec":["A","S","I"],"jurusan":["Sastra Inggris","Sastra Indonesia","Sastra Jepang","Sastra Arab","Sastra Mandarin","Linguistik","Ilmu Perpustakaan"]},"Pendidikan & Keguruan":{"warna":"#10b981","deskripsi":"Mengajar dan mengembangkan pembelajaran","karir":"Guru, Dosen, Instructional designer, Konselor","isced":"01 Education","riasec":["S","A","C"],"jurusan":["Pendidikan Guru SD","Pendidikan Anak Usia Dini","Pendidikan Matematika","Pendidikan Fisika","Pendidikan Bahasa Inggris","Bimbingan Konseling","Pendidikan Biologi","Pendidikan Bahasa Indonesia"]}},"KARIR":{"Teknologi Informasi & Komputer":{"Teknik Informatika":["Software Engineer, Backend Dev, Tech Lead",["I","C","R"]],"Ilmu Komputer":["Computer Scientist, Researcher, AI Engineer",["I","C"]],"Data Science":["Data Scientist, ML Engineer, Business Analyst",["I","C"]],"Kecerdasan Buatan":["AI Engineer, Researcher, NLP/CV Specialist",["I","C"]],"Rekayasa Perangkat Lunak":["Software Engineer, QA Engineer, DevOps",["I","C","R"]],"Cyber Security":["Security Analyst, Penetration Tester, SOC",["I","C"]],"Sistem Informasi":["System Analyst, IT Consultant, ERP Specialist",["C","I","E"]]},"Teknik & Rekayasa":{"Teknik Elektro":["Electrical Engineer, IoT Developer, PLN",["R","I"]],"Teknik Mesin":["Mechanical Engineer, Manufacturing, R&D",["R","I"]],"Teknik Sipil":["Civil Engineer, Quantity Surveyor, Project Manager",["R","C"]],"Teknik Kimia":["Process Engineer, Petrochemical, R&D",["R","I"]],"Teknik Industri":["Industrial Engineer, Supply Chain, Lean Specialist",["R","C","E"]],"Teknik Perminyakan":["Petroleum Engineer, Drilling, Geoscientist",["R","I"]],"Teknik Lingkungan":["Environmental Engineer, Konsultan AMDAL, WWTP",["R","I","S"]],"Arsitektur":["Arsitek, Urban Planner, Interior Designer",["A","R"]]},"Sains & Matematika":{"Matematika":["Aktuaris, Data Analyst, Dosen, Peneliti",["I","C"]],"Statistika":["Statistikawan, Data Scientist, Analis survei",["I","C"]],"Aktuaria":["Aktuaris asuransi/pensiun, Risk analyst",["I","C"]],"Fisika":["Peneliti, Insinyur instrumentasi, Fisikawan medis",["I","R"]],"Kimia":["Analis kimia, Peneliti farmasi, QC industri",["I","R"]],"Biologi":["Peneliti hayati, Konsultan lingkungan, Akademisi",["I","R"]],"Bioteknologi":["Peneliti biotek, Industri pangan/farmasi, Bioinformatika",["I","R"]],"Astronomi":["Astronom, Peneliti BRIN, Akademisi",["I","R"]],"Geofisika":["Geofisikawan, Eksplorasi migas, BMKG",["I","R"]],"Oseanografi":["Oseanografer, Peneliti KKP, Konsultan lingkungan",["I","R"]]},"Kedokteran & Farmasi":{"Kedokteran":["Dokter umum/spesialis, Peneliti klinis",["I","S"]],"Kedokteran Gigi":["Dokter Gigi, Orthodontist, Peneliti gigi",["I","R"]],"Farmasi":["Apoteker, Peneliti obat, Regulasi farmasi",["I","C"]],"Kedokteran Hewan":["Dokter Hewan, Peneliti veteriner, Karantina",["I","R"]],"Analis Kesehatan":["Analis lab, Patologi klinik, Penelitian diagnostik",["I","C"]]},"Ilmu Kesehatan & Keperawatan":{"Keperawatan":["Perawat, Nurse Manager, Peneliti keperawatan",["S","R"]],"Kebidanan":["Bidan, Konselor maternal, Kesehatan reproduksi",["S","R"]],"Kesehatan Masyarakat":["Epidemiolog, Promotor kesehatan, WHO/Dinkes",["S","I"]],"Gizi":["Ahli Gizi, Dietisien, Konsultan nutrisi",["S","I"]],"Fisioterapi":["Fisioterapis, Rehabilitasi medik, Sport physio",["S","R"]]},"Pertanian & Kehutanan":{"Agroteknologi":["Agronomis, Peneliti tanaman, Penyuluh pertanian",["R","I"]],"Agribisnis":["Agripreneur, Manajer perkebunan, Konsultan agri",["E","R"]],"Peternakan":["Peternak, Peneliti hewan, Konsultan nutrisi ternak",["R","S"]],"Perikanan":["Ahli perikanan, Peneliti KKP, Aquaculture specialist",["R","I"]],"Kehutanan":["Forester, Konservasi hutan, Peneliti lingkungan",["R","I"]],"Teknologi Pangan":["Food technologist, QC pangan, Peneliti gizi",["R","I"]],"Ilmu Tanah":["Soil scientist, Agronomis, Konsultan lahan",["R","I"]]},"Ekonomi & Bisnis":{"Akuntansi":["Akuntan publik, Auditor, CFO, Tax consultant",["C","I"]],"Manajemen":["Manajer, Business Analyst, Entrepreneur",["E","C"]],"Ilmu Ekonomi":["Ekonom, Policy analyst, Peneliti ekonomi",["I","C"]],"Keuangan":["Financial Analyst, Investment Banker, CFP",["C","I"]],"Perbankan & Keuangan":["Banker, Credit Analyst, Treasury Officer",["C","E"]],"Manajemen Pemasaran":["Marketing Manager, Brand Strategist, Digital Marketer",["E","A"]],"Bisnis Digital":["Digital Entrepreneur, E-commerce Manager, Growth Hacker",["E","I"]],"Manajemen SDM":["HR Manager, Talent Acquisition, L&D Specialist",["S","E"]]},"Hukum & Ilmu Sosial":{"Hukum":["Pengacara, Notaris, Hakim, Legal counsel",["I","E"]],"Ilmu Politik":["Politisi, Analis kebijakan, Diplomat",["E","S"]],"Hubungan Internasional":["Diplomat, NGO Officer, Analis geopolitik",["E","S"]],"Sosiologi":["Peneliti sosial, Konsultan CSR, Akademisi",["S","I"]],"Antropologi":["Antropolog, Peneliti budaya, Museum kurator",["S","I"]],"Psikologi":["Psikolog, HRD, Konselor, UX Researcher",["S","I"]],"Administrasi Publik":["PNS, Policy analyst, Pemda, Akademisi",["C","S"]],"Kriminologi":["Kriminolog, Analis kejahatan, Penyidik",["I","S"]]},"Komunikasi & Media":{"Ilmu Komunikasi":["Communication specialist, PR, Media planner",["E","S"]],"Jurnalistik":["Jurnalis, Editor, Investigative reporter",["A","E"]],"Public Relations":["PR Manager, Brand communicator, Crisis comm.",["E","S"]],"Penyiaran (Broadcasting)":["Penyiar, Produser TV/radio, Content Creator",["A","E"]],"Periklanan":["Copywriter, Art Director, Account Executive",["A","E"]],"Pariwisata":["Tour guide, Event planner, Destination manager",["E","S"]],"Perhotelan":["Hotel manager, Front Office, F&B Manager",["E","S"]]},"Seni & Desain":{"Desain Komunikasi Visual":["DKV Designer, Art Director, Brand Designer",["A","I"]],"Desain Grafis":["Graphic Designer, UI/UX Designer, Illustrator",["A","I"]],"Animasi":["Animator, Motion Designer, VFX Artist",["A","R"]],"Seni Rupa":["Seniman, Kurator, Art Director",["A","I"]],"Seni Musik":["Musisi, Music Producer, Guru musik",["A","E"]],"Film dan Televisi":["Sutradara, Produser, Sinematografer",["A","E"]],"Fotografi":["Fotografer, Photo Editor, Creative Director",["A","R"]],"Seni Tari":["Penari, Koreografer, Guru seni tari",["A","S"]]},"Bahasa & Sastra":{"Sastra Inggris":["Penerjemah, Content Writer, Dosen, Editor",["A","S"]],"Sastra Indonesia":["Penulis, Editor, Jurnalis, Akademisi",["A","S"]],"Sastra Jepang":["Penerjemah Jepang, Diplomat, Guru bahasa",["A","I"]],"Sastra Arab":["Penerjemah Arab, Diplomat, Peneliti Islam",["A","I"]],"Sastra Mandarin":["Penerjemah Mandarin, Bisnis Tiongkok, Diplomat",["A","I"]],"Linguistik":["Linguis, NLP Researcher, Pengembang kamus",["I","A"]],"Ilmu Perpustakaan":["Pustakawan, Arsiparis, Knowledge Manager",["C","I"]]},"Pendidikan & Keguruan":{"Pendidikan Guru SD":["Guru SD, Kepala Sekolah, Konsultan pendidikan",["S","C"]],"Pendidikan Anak Usia Dini":["Guru PAUD/TK, Child development specialist",["S","A"]],"Pendidikan Matematika":["Guru matematika, Dosen, Pengembang kurikulum",["S","I"]],"Pendidikan Fisika":["Guru fisika, Dosen, Peneliti pendidikan sains",["S","I"]],"Pendidikan Bahasa Inggris":["Guru B.Ing, Penerjemah, Language trainer",["S","A"]],"Bimbingan Konseling":["Konselor, BK sekolah, Psikolog pendidikan",["S","E"]],"Pendidikan Biologi":["Guru biologi, Dosen, Peneliti pendidikan",["S","I"]],"Pendidikan Bahasa Indonesia":["Guru B.Indo, Editor, Jurnalis pendidikan",["S","A"]]}}};

/* MLP(96,48) atas 33 fitur yang sama, dilatih pada 17.812 baris dari
   data_rekojurusan_v4.csv (12 rumpun, ISCED-F). Uji 6.000 baris:
   Top-1 94,62% · Top-3 99,25%. */
const M = {"features":["matematika","fisika","kimia","biologi","bahasa_indonesia","bahasa_inggris","ekonomi","sosiologi","sejarah","seni_budaya","riasec_R","riasec_I","riasec_A","riasec_S","riasec_E","riasec_C","sains_avg","sosial_avg","bahasa_avg","kreatif","logika","peminatan_enc","dom_riasec_enc","riasec_dom_gap","sains_vs_sosial","sains_vs_bahasa","bio_vs_fis","kim_vs_mtk","bing_vs_bind","top_sains_idx","top_sosial_idx","riasec_R_I_diff","riasec_A_norm"],"classes":["Bahasa & Sastra","Ekonomi & Bisnis","Hukum & Ilmu Sosial","Ilmu Kesehatan & Keperawatan","Kedokteran & Farmasi","Komunikasi & Media","Pendidikan & Keguruan","Pertanian & Kehutanan","Sains & Matematika","Seni & Desain","Teknik & Rekayasa","Teknologi Informasi & Komputer"],"mean":[67.835,62.456,61.599,62.214,68.825,68.666,64.596,65.442,64.473,65.646,4.342,6.229,4.543,5.538,5.06,5.312,63.526,64.837,68.745,65.646,65.684,0.743,2.143,1.506,-1.311,-5.219,-0.243,-6.236,-0.159,0.826,0.97,-1.886,0.57],"scale":[13.433,16.04,16.844,15.432,12.578,12.158,13.981,14.551,13.423,13.58,2.01,1.772,2.003,2.034,1.816,1.574,14.709,13.556,12.089,13.58,13.994,0.771,1.36,1.095,17.018,13.966,7.562,9.821,5.239,1.141,0.785,1.987,0.256],"W1":[[-0.052,0.236,0.205,-0.079,0.053,-0.057,-0.22,0.188,0.073,0.219,-0.154,0.272,0.217,-0.125,-0.208,-0.236,-0.051,0.174,-0.083,-0.365,0.155,-0.22,-0.092,0.066,-0.096,0.195,-0.298,0.021,0.146,-0.204,0.11,-0.087,-0.048,0.23,0.3,0.225,-0.095,-0.246,-0.014,-0.047,-0.259,-0.052,-0.275,0.051,-0.163,-0.093,-0.124,0.217,0.15,-0.159,0.21,0.051,0.235,0.183,0.032,0.261,-0.21,-0.034,-0.234,-0.12,-0.096,-0.237,0.177,-0.139,-0.071,0.031,-0.009,0.075,-0.322,0.207,0.22,-0.182,-0.186,0.192,0.062,0.007,-0.071,-0.155,-0.08,-0.19,0.117,0.161,-0.0,-0.291,-0.027,-0.164,0.029,-0.003,0.094,0.047,-0.021,-0.005,0.183,0.012,0.113,-0.039],[-0.073,-0.036,-0.147,-0.159,-0.244,0.038,0.048,-0.001,0.168,-0.051,-0.031,0.016,-0.137,-0.181,-0.225,-0.068,0.144,0.105,-0.019,0.271,0.09,-0.064,0.294,0.019,0.2,0.24,-0.225,-0.182,-0.128,-0.036,0.178,0.088,-0.301,0.05,-0.109,-0.173,-0.194,-0.143,0.147,-0.072,-0.091,0.1,0.013,0.169,0.133,-0.099,-0.046,-0.064,-0.109,-0.216,0.106,0.086,-0.129,-0.081,0.237,-0.144,-0.184,-0.016,0.341,-0.105,0.184,0.092,0.026,0.094,-0.101,0.113,0.091,0.105,-0.209,0.185,-0.091,-0.209,-0.169,0.098,0.081,-0.232,0.041,-0.131,0.125,-0.105,0.008,0.025,0.173,-0.163,-0.008,-0.202,0.167,0.131,-0.148,0.043,0.16,-0.01,0.055,-0.084,-0.096,0.171],[0.134,0.033,-0.022,-0.133,0.214,0.309,0.213,0.076,0.092,-0.11,0.006,0.086,0.15,-0.244,-0.246,0.005,-0.254,-0.021,-0.057,0.06,0.001,-0.087,0.205,-0.135,-0.157,0.139,-0.075,0.088,0.16,-0.055,-0.173,0.05,-0.1,-0.038,0.204,0.009,0.24,0.063,0.098,-0.028,-0.069,-0.011,-0.076,-0.032,-0.136,-0.249,-0.017,0.039,0.19,0.17,0.252,-0.03,-0.223,0.172,0.073,0.369,0.111,0.243,-0.004,-0.081,0.173,-0.167,-0.075,-0.034,0.233,0.138,0.198,-0.17,-0.019,0.199,-0.101,-0.055,0.169,0.186,0.062,0.028,-0.156,-0.044,0.218,0.091,0.14,0.208,-0.011,-0.062,0.185,0.025,0.007,0.097,0.039,0.066,0.048,-0.215,0.011,-0.185,0.111,0.068],[-0.172,0.029,-0.128,-0.137,0.146,-0.06,0.011,-0.009,0.028,-0.174,0.2,-0.32,-0.193,0.014,-0.143,0.115,0.023,0.176,-0.083,0.112,-0.114,0.018,0.079,-0.186,-0.112,0.274,0.023,0.071,-0.042,-0.186,-0.298,-0.133,-0.083,0.128,0.088,-0.21,0.303,0.019,-0.066,0.047,-0.093,-0.147,0.099,0.081,-0.25,-0.17,-0.202,-0.187,0.014,0.032,0.012,-0.096,-0.004,0.002,0.002,0.012,-0.134,0.081,0.125,-0.196,0.01,0.06,0.172,0.128,0.115,-0.007,-0.109,0.205,-0.218,0.157,0.242,-0.096,-0.076,0.169,-0.026,0.029,0.275,-0.075,0.306,0.183,-0.204,-0.129,-0.22,-0.24,-0.068,-0.044,-0.217,-0.042,0.179,-0.178,0.125,-0.198,-0.19,0.135,0.189,0.164],[0.193,0.065,-0.131,-0.078,0.095,0.173,0.112,-0.065,-0.183,0.101,-0.056,0.292,0.103,-0.055,0.225,0.012,-0.145,0.121,0.151,0.056,-0.082,0.054,0.018,-0.15,0.073,-0.311,0.034,0.225,0.28,0.062,-0.025,0.032,-0.027,-0.099,0.202,0.056,0.192,0.203,-0.191,-0.013,-0.218,-0.057,-0.154,0.149,0.098,-0.051,-0.226,0.181,0.084,-0.149,-0.202,-0.056,-0.194,0.094,0.052,-0.241,-0.08,0.215,-0.066,-0.052,0.004,0.295,0.154,0.062,0.034,-0.135,0.171,-0.043,-0.003,0.141,-0.058,0.073,-0.181,-0.072,-0.167,-0.224,-0.153,0.099,0.031,0.116,0.225,-0.045,-0.029,0.251,-0.091,0.238,-0.14,0.203,-0.184,0.179,0.116,0.281,-0.176,0.093,0.131,-0.031],[0.192,-0.029,-0.036,0.086,0.051,0.235,-0.257,-0.058,0.045,0.177,-0.049,0.156,-0.18,-0.174,0.127,-0.167,0.079,-0.208,0.383,0.073,0.119,-0.092,-0.095,0.222,-0.038,-0.245,0.259,0.155,0.285,0.128,-0.046,0.056,0.207,0.108,-0.052,-0.253,-0.028,0.212,0.237,-0.156,-0.01,-0.107,0.041,0.175,0.358,0.084,-0.073,-0.026,-0.175,0.18,0.119,0.06,0.206,0.005,0.028,0.093,0.204,-0.057,-0.067,-0.2,0.06,0.11,-0.11,0.018,0.116,-0.045,-0.081,-0.037,0.057,0.035,0.11,0.232,0.038,-0.029,0.179,-0.111,-0.167,-0.202,0.032,0.048,0.126,-0.078,-0.072,-0.095,0.024,0.05,-0.037,-0.006,0.183,-0.005,0.126,0.267,-0.081,0.122,0.072,0.11],[-0.141,0.259,0.208,-0.104,-0.013,-0.008,0.101,0.113,0.001,-0.08,-0.227,-0.097,-0.246,-0.018,-0.261,0.227,0.034,-0.189,0.066,0.212,0.192,-0.09,-0.328,-0.004,-0.013,0.106,-0.229,-0.198,-0.111,0.047,-0.162,-0.235,0.085,-0.234,-0.188,0.191,-0.009,-0.365,0.086,0.074,-0.134,0.013,0.123,-0.035,-0.174,-0.437,-0.117,-0.086,0.03,-0.063,-0.165,0.082,-0.041,-0.018,-0.011,0.057,-0.103,-0.19,-0.314,0.108,0.092,-0.276,-0.061,0.006,-0.258,-0.058,-0.076,0.035,-0.192,0.127,0.055,0.102,0.135,-0.089,-0.318,0.156,0.041,-0.081,-0.065,-0.311,-0.074,0.011,0.108,-0.121,0.06,0.062,0.123,-0.245,-0.095,-0.309,-0.089,-0.212,-0.089,0.042,-0.199,0.061],[-0.189,0.065,-0.04,0.218,-0.283,0.042,0.232,0.088,-0.072,-0.231,0.044,-0.024,0.195,0.058,0.122,0.046,0.173,-0.323,0.069,0.033,-0.151,-0.181,-0.248,-0.09,-0.001,0.001,-0.008,-0.123,-0.011,-0.193,-0.108,-0.163,-0.14,0.179,-0.085,0.127,0.064,0.133,0.202,-0.031,-0.008,0.09,0.027,0.032,0.251,0.217,-0.105,-0.038,-0.017,-0.188,-0.135,0.077,-0.07,0.138,-0.285,0.128,-0.243,-0.101,-0.28,0.128,0.015,-0.046,-0.159,0.189,0.136,0.395,-0.185,0.008,-0.082,-0.023,-0.022,0.045,-0.081,0.17,-0.075,0.098,0.263,0.173,-0.176,0.274,0.211,-0.153,-0.285,0.225,0.145,0.122,0.205,0.269,-0.146,-0.042,-0.319,0.163,-0.288,0.145,0.261,0.214],[-0.08,0.074,-0.286,0.106,-0.341,-0.082,0.102,-0.265,-0.148,-0.032,0.085,0.034,0.004,-0.183,0.086,0.086,-0.359,0.09,0.282,-0.027,-0.306,0.11,-0.151,-0.16,0.054,0.177,-0.029,0.239,0.175,0.042,0.081,0.171,0.222,-0.149,-0.11,0.287,-0.068,0.296,0.168,0.401,-0.161,-0.348,0.17,0.241,-0.069,0.426,0.311,0.005,-0.134,-0.119,-0.188,-0.135,0.153,-0.276,-0.033,-0.091,0.216,0.134,0.001,-0.237,0.166,0.257,-0.04,-0.033,-0.108,-0.182,0.013,-0.131,0.082,-0.075,-0.04,0.076,0.02,0.03,0.009,0.016,-0.105,0.097,-0.144,0.436,0.029,-0.085,-0.13,0.187,-0.158,0.394,-0.196,-0.358,-0.162,-0.083,-0.096,-0.114,0.045,-0.185,-0.19,-0.011],[-0.025,-0.076,-0.174,-0.004,0.002,-0.008,0.095,-0.046,0.046,0.043,-0.34,-0.282,0.03,0.146,-0.179,-0.153,-0.007,-0.063,-0.341,0.035,0.121,-0.03,0.154,-0.118,-0.204,-0.206,0.082,0.132,0.044,0.065,0.185,-0.206,-0.299,-0.01,-0.22,-0.397,-0.205,-0.421,-0.27,0.005,0.033,0.323,0.023,0.009,-0.003,-0.04,0.041,-0.092,0.04,0.198,0.07,-0.057,0.095,0.13,0.216,-0.317,0.172,-0.135,0.193,0.273,0.061,-0.113,-0.052,0.052,0.019,-0.176,-0.122,0.201,0.401,-0.064,-0.164,-0.099,-0.376,0.028,-0.208,0.093,-0.076,-0.209,0.021,0.093,-0.283,-0.312,-0.172,0.322,0.285,-0.04,0.235,0.021,-0.009,0.06,0.031,0.09,0.25,-0.077,-0.269,-0.034],[-0.265,-0.001,-0.307,-0.111,-0.125,-0.194,0.214,-0.202,0.185,0.038,0.094,0.044,0.087,-0.138,-0.279,-0.053,0.006,-0.218,-0.088,0.196,0.079,0.227,-0.116,-0.328,0.149,0.054,-0.105,-0.001,-0.02,0.114,0.19,0.016,-0.268,-0.042,-0.021,-0.262,0.237,-0.211,0.047,-0.053,-0.086,0.121,0.241,0.037,0.044,-0.079,-0.069,0.032,-0.003,-0.041,-0.216,0.29,0.344,-0.239,0.012,0.212,-0.213,-0.054,0.074,-0.304,0.272,-0.287,0.352,0.119,0.132,0.009,0.308,0.112,-0.246,0.306,-0.179,-0.099,-0.243,-0.055,-0.227,-0.013,-0.262,0.038,-0.105,-0.222,-0.114,0.219,-0.182,-0.152,0.014,0.007,-0.267,-0.317,0.123,-0.313,0.216,-0.066,0.26,0.122,0.285,-0.069],[0.013,-0.027,-0.12,0.015,0.138,0.27,0.071,-0.215,0.132,0.117,-0.126,-0.163,-0.21,-0.154,-0.228,0.072,-0.265,-0.07,0.017,-0.032,0.039,0.183,-0.286,-0.009,0.172,-0.096,-0.116,0.186,0.215,-0.073,0.101,-0.024,0.194,-0.1,0.23,0.071,0.127,-0.051,-0.186,-0.099,-0.117,-0.14,0.18,-0.141,-0.222,-0.016,0.002,0.294,0.332,-0.132,-0.005,0.045,0.134,-0.171,0.087,0.001,-0.234,0.084,0.048,-0.044,0.017,0.083,-0.014,-0.319,0.075,0.222,0.288,-0.016,-0.042,0.027,-0.097,-0.204,-0.099,-0.013,0.097,-0.087,-0.267,-0.088,0.157,-0.239,0.02,0.025,-0.002,-0.079,0.08,-0.056,0.04,-0.002,-0.185,0.173,0.162,-0.022,0.126,0.147,0.133,0.073],[0.085,0.026,0.086,0.149,-0.16,0.17,0.215,-0.241,0.15,-0.154,-0.088,0.008,-0.204,0.184,0.255,-0.055,-0.034,-0.042,0.036,0.142,-0.037,-0.158,0.117,0.056,-0.023,-0.186,0.135,-0.027,0.211,0.019,0.053,0.139,-0.269,0.083,-0.097,-0.197,-0.268,0.018,-0.192,0.007,-0.12,0.257,-0.231,0.204,0.355,0.162,0.205,-0.076,0.095,-0.09,-0.207,-0.145,0.057,0.07,0.151,0.008,-0.122,0.142,-0.081,0.015,-0.163,0.083,0.115,-0.114,-0.211,-0.15,0.031,-0.012,0.409,-0.227,-0.061,0.268,0.026,-0.022,-0.284,0.016,0.089,-0.198,0.057,-0.149,-0.18,-0.231,0.097,-0.087,0.35,-0.13,0.181,-0.257,0.199,0.067,0.051,0.242,0.287,0.106,-0.261,-0.104],[0.415,0.239,0.126,0.114,-0.225,-0.056,-0.173,0.189,-0.281,-0.06,0.011,-0.067,-0.048,0.214,-0.165,-0.14,-0.28,-0.353,-0.034,-0.04,-0.075,-0.277,0.225,0.083,0.287,-0.363,0.151,-0.147,-0.182,0.146,-0.227,0.054,-0.046,0.205,0.025,-0.426,0.04,0.125,-0.174,-0.156,-0.114,-0.167,-0.015,-0.213,0.058,0.252,0.143,-0.403,-0.257,-0.235,0.117,0.231,-0.447,0.391,-0.35,0.021,0.237,0.443,0.016,0.245,-0.298,0.289,-0.311,0.346,0.259,0.422,-0.219,0.305,-0.157,0.199,-0.295,-0.157,-0.03,-0.155,0.31,-0.039,0.384,-0.021,-0.244,0.25,0.111,-0.054,-0.103,0.047,-0.085,0.224,0.475,0.307,-0.092,0.288,-0.364,-0.282,-0.104,0.014,0.338,0.268],[0.078,0.068,-0.034,-0.025,0.341,-0.258,-0.001,0.134,-0.057,0.197,-0.083,0.237,0.187,0.132,-0.249,-0.139,0.431,-0.19,0.093,-0.045,0.285,-0.194,0.054,0.308,-0.3,-0.117,0.22,-0.256,0.107,0.096,0.149,0.126,0.118,-0.059,-0.144,0.095,-0.263,0.139,0.433,-0.323,0.21,0.144,-0.038,-0.39,0.233,-0.171,-0.23,-0.283,-0.16,0.047,-0.07,-0.005,-0.022,-0.062,0.053,0.104,-0.257,-0.212,0.005,0.25,-0.065,-0.162,0.03,0.323,-0.202,0.071,-0.266,-0.224,0.043,-0.287,-0.178,0.389,-0.246,-0.301,-0.004,0.339,-0.102,0.153,-0.313,-0.097,0.404,0.367,-0.281,0.284,0.059,0.273,0.201,0.0,-0.146,0.158,-0.201,-0.171,-0.065,0.217,0.03,0.269],[0.279,-0.124,0.105,-0.134,0.266,-0.008,-0.002,0.264,0.163,0.231,0.022,0.1,0.121,0.139,-0.285,0.099,0.074,0.22,-0.032,-0.083,0.127,-0.092,-0.255,0.108,0.236,-0.098,0.21,0.053,0.308,0.097,0.016,0.143,0.343,0.057,0.169,0.214,0.087,0.142,0.02,-0.014,0.055,-0.294,-0.105,-0.311,-0.2,-0.089,-0.127,0.136,0.101,-0.038,-0.054,-0.157,-0.237,-0.113,0.086,0.111,0.056,0.016,-0.067,0.118,-0.105,-0.014,-0.269,-0.036,0.041,0.099,0.118,0.07,-0.191,0.08,0.319,0.109,0.375,-0.211,-0.323,-0.306,-0.021,0.351,-0.13,0.115,-0.155,0.383,0.028,-0.251,-0.143,-0.148,0.011,-0.154,0.055,-0.017,0.045,-0.079,-0.096,-0.101,-0.087,-0.337],[-0.193,0.076,-0.063,-0.018,0.161,-0.112,0.12,-0.122,0.193,0.052,0.239,-0.059,-0.153,0.046,0.082,0.041,0.089,0.223,-0.197,-0.101,0.001,0.01,0.25,0.205,-0.059,-0.049,-0.026,-0.122,0.187,-0.079,0.065,-0.154,0.023,0.028,0.044,-0.15,0.149,0.101,-0.184,-0.187,-0.298,0.042,0.124,-0.061,-0.169,-0.096,-0.007,0.103,0.215,-0.188,0.132,-0.003,-0.009,0.1,0.173,0.288,-0.223,-0.118,0.169,0.017,-0.049,-0.245,-0.06,0.127,-0.116,0.001,-0.009,-0.015,-0.248,0.046,-0.136,0.049,-0.106,0.096,0.148,0.024,-0.024,-0.067,0.003,0.068,0.16,0.139,0.025,0.048,0.056,-0.263,-0.024,0.178,-0.197,0.136,-0.054,-0.055,-0.161,0.001,0.207,-0.06],[0.069,0.152,0.227,-0.124,-0.141,-0.208,0.249,0.194,-0.092,0.066,0.056,0.035,-0.23,0.117,-0.089,0.296,0.14,-0.047,-0.089,0.016,-0.222,-0.097,-0.274,0.162,0.116,0.024,0.046,-0.045,0.043,0.035,0.154,-0.073,0.303,0.026,-0.173,0.283,-0.137,0.166,-0.046,0.176,0.135,0.154,0.142,-0.163,-0.112,-0.047,-0.092,0.003,-0.209,0.16,0.029,0.1,-0.133,0.169,0.113,-0.06,0.041,0.044,-0.214,-0.016,-0.018,-0.134,-0.053,-0.161,-0.141,-0.076,0.16,0.047,0.135,-0.025,-0.149,0.032,0.067,-0.213,0.059,-0.111,0.101,0.089,-0.154,-0.13,0.192,-0.064,-0.207,0.225,-0.129,0.152,0.226,-0.187,-0.113,-0.229,-0.198,-0.146,0.042,-0.154,-0.029,0.203],[0.253,-0.043,-0.11,0.101,0.012,0.02,-0.241,0.171,-0.166,-0.139,-0.065,0.071,0.071,0.068,0.25,-0.313,-0.001,-0.048,-0.042,-0.218,0.125,-0.271,0.043,-0.046,-0.321,-0.233,0.304,0.154,0.287,0.026,-0.258,0.096,0.022,0.11,-0.035,-0.057,-0.104,0.004,0.109,-0.018,-0.093,-0.114,-0.166,0.126,0.358,0.305,0.069,-0.007,0.107,-0.004,-0.126,-0.005,-0.209,0.141,-0.081,-0.021,0.146,0.196,0.031,0.03,-0.323,0.097,-0.175,0.05,0.082,0.109,-0.129,-0.27,0.131,-0.243,-0.076,-0.132,0.221,0.041,-0.041,-0.153,-0.064,0.137,-0.008,-0.098,-0.108,-0.144,0.145,0.218,-0.045,-0.182,-0.139,0.213,-0.075,0.152,0.171,0.058,-0.142,-0.093,-0.029,0.056],[0.08,-0.089,-0.223,0.335,-0.025,-0.29,0.356,0.097,0.019,0.189,-0.001,-0.066,-0.224,0.007,0.209,-0.152,0.054,-0.166,-0.16,0.254,0.182,-0.003,-0.076,-0.135,0.136,-0.032,-0.106,0.115,0.058,0.259,0.293,-0.186,-0.1,-0.198,0.138,-0.12,0.04,-0.149,-0.271,-0.011,0.276,0.343,-0.311,-0.067,-0.058,0.109,0.139,-0.116,-0.011,0.384,0.148,-0.011,0.223,-0.06,0.015,-0.134,0.095,0.031,0.082,0.256,-0.053,0.076,-0.164,-0.076,0.06,0.141,-0.139,0.014,0.321,-0.203,0.001,0.099,-0.118,-0.285,-0.106,0.182,0.045,-0.446,0.069,-0.249,-0.05,-0.229,0.183,0.092,0.049,-0.234,0.108,0.112,0.345,-0.176,0.044,0.236,0.408,0.158,-0.172,-0.175],[0.045,-0.192,0.14,-0.127,0.228,-0.134,0.085,0.009,0.074,-0.09,0.068,0.033,0.064,0.041,-0.023,0.11,-0.1,0.217,-0.069,-0.286,-0.145,-0.072,0.187,0.177,0.114,0.081,-0.188,-0.148,-0.017,-0.037,-0.123,-0.122,0.092,0.142,0.236,0.218,0.042,-0.109,-0.013,0.113,-0.265,-0.061,0.131,-0.137,-0.032,-0.055,-0.18,0.067,-0.004,-0.225,-0.173,0.15,-0.043,0.022,-0.063,0.222,-0.135,0.018,0.201,0.125,-0.098,0.038,0.076,-0.056,-0.164,-0.146,0.196,0.009,-0.12,0.115,0.167,-0.21,0.076,-0.1,0.093,0.005,0.103,-0.177,-0.17,-0.091,-0.162,-0.013,0.212,-0.172,-0.039,0.044,-0.069,0.071,-0.248,0.015,-0.108,-0.261,0.234,-0.152,0.053,-0.059],[-0.267,0.392,-0.355,-0.111,0.19,0.213,0.201,-0.177,0.32,-0.167,0.46,0.048,-0.084,-0.041,-0.4,0.123,-0.085,0.316,-0.129,-0.156,-0.302,-0.01,0.055,-0.127,0.263,0.266,-0.247,-0.614,0.196,0.096,-0.109,0.093,-0.145,0.037,-0.052,0.162,0.122,-0.066,0.062,0.148,-0.042,-0.25,0.282,-0.074,-0.517,-0.308,0.133,0.349,-0.323,0.274,0.062,0.046,-0.186,-0.367,0.285,0.399,-0.49,0.253,0.394,-0.03,0.075,-0.199,0.333,0.094,0.082,-0.021,0.217,0.26,-0.409,0.302,-0.303,-0.137,0.149,0.27,0.04,0.201,-0.292,0.043,0.2,0.138,-0.101,-0.124,0.216,-0.447,0.004,-0.158,-0.353,0.11,-0.071,-0.256,0.071,-0.023,-0.172,0.071,0.067,-0.498],[-0.201,0.143,0.112,-0.181,0.093,0.039,-0.113,0.108,0.005,-0.04,0.344,-0.041,0.073,0.182,0.021,-0.17,0.242,-0.043,-0.099,-0.225,-0.053,0.108,0.111,0.247,-0.23,0.159,-0.157,0.233,0.096,0.009,0.005,-0.117,0.042,0.144,0.025,-0.137,-0.01,0.069,-0.153,-0.223,0.055,0.115,-0.168,-0.085,-0.136,0.008,-0.008,0.117,0.08,0.044,-0.052,0.106,-0.119,0.267,0.075,-0.096,0.19,-0.065,0.03,-0.065,-0.164,0.169,-0.104,0.204,-0.041,-0.005,0.022,0.18,-0.038,-0.192,-0.268,0.087,0.115,0.113,0.076,0.131,0.148,0.017,-0.16,0.192,0.008,0.069,-0.056,0.027,-0.011,0.101,0.157,-0.025,0.272,-0.211,-0.015,-0.246,-0.002,0.192,-0.168,0.16],[-0.048,0.171,0.163,-0.03,-0.327,0.25,0.09,0.013,-0.055,-0.02,0.237,-0.156,0.138,0.052,-0.052,-0.233,-0.242,0.001,-0.17,-0.06,-0.168,-0.193,0.131,-0.077,-0.054,0.032,-0.017,0.042,0.146,-0.045,-0.01,0.02,0.11,-0.243,-0.069,0.174,0.158,-0.081,-0.194,0.037,0.146,-0.125,-0.165,0.026,0.076,-0.08,0.293,0.033,-0.047,0.166,-0.148,-0.106,0.193,-0.028,0.208,-0.152,-0.018,0.083,-0.215,0.118,-0.143,-0.109,-0.409,-0.042,-0.02,0.043,0.015,0.084,0.126,-0.059,0.074,-0.148,-0.284,-0.044,-0.11,-0.074,-0.171,-0.172,0.068,-0.122,-0.069,-0.262,-0.004,-0.099,-0.004,-0.084,-0.261,-0.193,-0.193,-0.078,-0.167,-0.233,0.229,0.142,-0.079,-0.109],[0.153,-0.054,-0.153,0.054,-0.043,0.008,0.061,0.146,0.062,0.172,0.262,-0.209,-0.031,-0.046,-0.187,-0.17,0.128,0.227,-0.073,-0.141,0.189,0.265,0.288,-0.167,-0.009,-0.239,-0.247,-0.192,0.06,0.018,-0.153,0.026,-0.101,0.065,-0.121,-0.121,0.131,-0.232,-0.229,-0.082,0.134,0.043,0.118,-0.091,-0.024,-0.234,-0.013,0.305,0.163,0.171,0.16,-0.119,0.175,-0.182,0.146,-0.055,-0.25,0.046,0.013,-0.003,0.054,-0.267,-0.097,0.002,-0.097,0.092,0.169,0.182,0.075,-0.008,0.14,-0.16,-0.141,0.194,-0.02,0.105,0.076,0.146,0.244,-0.059,-0.152,0.131,-0.045,-0.011,0.107,-0.038,-0.112,-0.13,-0.092,-0.061,0.322,-0.143,-0.106,-0.208,0.16,0.07],[-0.199,-0.12,0.087,-0.118,0.142,0.057,0.082,-0.156,0.303,0.027,0.201,-0.364,0.079,-0.178,-0.183,0.288,-0.129,-0.124,-0.374,0.048,-0.224,-0.1,0.179,-0.081,-0.041,0.357,-0.353,0.152,-0.127,0.112,0.106,0.074,0.136,-0.022,0.112,-0.019,-0.034,-0.192,-0.046,-0.15,-0.022,0.056,0.303,0.095,-0.175,-0.208,-0.113,-0.061,-0.225,-0.111,-0.038,0.325,0.057,-0.034,0.187,-0.003,-0.127,0.089,0.072,-0.051,0.365,0.022,0.151,0.02,0.004,-0.067,0.005,-0.065,-0.109,0.084,-0.138,0.108,0.191,0.184,-0.019,0.167,-0.19,0.114,-0.064,0.093,-0.191,0.208,0.134,-0.276,0.015,0.078,-0.103,0.112,-0.001,-0.024,-0.099,-0.285,0.137,-0.098,0.15,0.073],[0.01,0.147,0.228,0.113,0.24,0.15,0.15,0.147,-0.165,-0.308,0.348,-0.055,0.194,0.163,-0.23,0.136,-0.094,0.01,-0.002,0.387,-0.376,0.071,0.037,0.085,0.182,-0.144,0.039,0.008,0.12,-0.172,-0.348,0.265,-0.245,0.192,0.228,0.041,0.067,-0.247,-0.011,0.126,0.194,-0.248,0.217,0.155,0.142,0.074,0.247,0.0,-0.265,-0.1,-0.25,-0.068,-0.102,-0.189,0.089,-0.005,-0.027,0.273,-0.285,0.155,-0.079,-0.031,-0.143,-0.101,0.265,0.294,-0.188,-0.131,0.033,0.141,-0.006,-0.17,-0.022,0.332,-0.081,0.293,-0.025,-0.037,-0.011,-0.035,0.178,0.038,-0.094,-0.01,-0.118,-0.084,-0.034,0.134,0.239,0.198,-0.22,-0.027,-0.221,0.162,0.212,0.134],[-0.047,-0.092,-0.231,0.154,-0.165,0.123,0.007,-0.22,0.063,-0.281,0.277,-0.221,-0.171,-0.047,-0.242,-0.096,0.045,-0.165,0.079,0.011,-0.345,0.232,0.046,-0.335,-0.095,-0.133,0.11,-0.163,0.121,0.074,-0.127,0.261,-0.131,0.307,-0.312,0.095,0.085,0.049,0.123,0.064,-0.248,-0.076,0.176,0.024,0.207,0.268,0.137,0.159,-0.24,-0.182,0.209,0.183,-0.279,-0.089,0.357,0.164,-0.176,0.02,0.049,-0.057,0.019,-0.151,0.146,-0.044,0.187,0.224,-0.104,0.149,0.098,0.168,-0.204,0.01,-0.001,0.011,-0.157,0.082,0.161,-0.049,0.177,-0.103,0.09,-0.236,0.077,-0.033,-0.03,-0.151,-0.221,0.025,-0.25,0.318,-0.301,0.033,-0.226,-0.2,0.004,0.119],[0.095,-0.175,0.079,-0.088,-0.168,0.037,0.293,0.182,0.08,-0.032,-0.01,0.096,-0.082,0.153,-0.05,-0.249,0.137,0.233,-0.089,-0.253,-0.125,-0.043,-0.07,0.021,-0.148,0.061,-0.33,-0.123,0.034,0.199,0.146,-0.089,0.069,0.041,0.135,0.006,-0.155,-0.079,-0.064,-0.097,-0.206,0.051,0.019,0.105,-0.052,0.107,0.288,0.136,0.179,0.012,0.216,-0.212,-0.054,-0.069,-0.244,-0.228,-0.108,0.187,-0.048,-0.224,0.135,0.011,0.124,0.069,-0.172,-0.127,0.221,-0.163,0.023,0.048,0.067,-0.147,-0.171,-0.196,0.06,-0.007,-0.187,0.12,-0.003,-0.269,0.029,0.172,-0.138,-0.056,0.222,-0.101,-0.098,0.017,-0.209,-0.016,-0.002,0.032,-0.25,0.127,0.186,0.017],[0.197,-0.254,0.349,-0.302,0.067,0.219,0.003,0.199,-0.056,-0.176,-0.01,-0.045,-0.094,0.035,0.172,-0.062,-0.007,0.058,0.14,0.273,-0.113,0.204,0.118,-0.155,-0.029,0.111,-0.036,0.273,0.086,-0.218,-0.155,0.08,-0.129,-0.176,-0.15,0.052,0.181,-0.109,0.07,-0.081,-0.153,0.004,0.03,-0.316,-0.047,-0.133,0.034,-0.059,-0.2,-0.111,-0.095,0.22,0.22,-0.183,0.008,0.003,-0.076,0.036,0.249,0.075,0.006,0.042,0.176,-0.153,0.021,0.034,0.013,-0.304,-0.147,-0.03,-0.136,-0.129,-0.074,-0.234,-0.218,-0.182,0.255,-0.152,0.14,0.075,-0.029,-0.056,-0.055,0.071,-0.249,-0.017,0.111,0.176,0.116,0.057,0.043,-0.121,-0.104,-0.295,0.11,0.026],[-0.079,0.044,-0.206,-0.246,-0.258,0.167,-0.02,-0.145,-0.013,0.111,-0.041,-0.095,0.018,-0.103,-0.005,0.139,-0.049,-0.127,0.026,-0.185,-0.131,-0.005,-0.08,-0.233,-0.08,-0.218,0.245,-0.165,-0.161,-0.343,-0.104,-0.219,0.012,0.158,-0.205,0.119,0.202,0.036,-0.057,-0.075,-0.305,-0.017,-0.003,-0.055,0.001,0.205,0.216,0.15,0.171,0.06,0.032,0.05,-0.127,0.026,0.226,-0.153,0.048,-0.045,0.187,-0.272,-0.112,0.018,-0.055,-0.04,0.147,-0.015,-0.087,-0.076,0.018,0.077,0.182,0.089,0.198,-0.036,0.288,0.089,0.163,0.144,-0.139,0.162,-0.171,0.016,-0.04,0.259,0.258,0.173,-0.016,-0.132,0.16,-0.017,-0.077,-0.029,0.217,0.05,-0.11,-0.04],[0.105,-0.254,-0.02,0.202,-0.057,-0.244,0.217,0.21,0.112,0.279,-0.142,-0.113,0.237,0.244,-0.05,0.048,0.042,-0.229,-0.102,0.293,-0.046,-0.026,0.091,0.18,0.106,0.103,-0.283,0.057,0.083,0.161,0.231,-0.317,-0.08,-0.301,0.019,-0.179,-0.101,-0.059,-0.079,-0.139,0.16,0.05,-0.152,0.112,-0.205,-0.04,0.116,-0.252,-0.211,-0.083,0.083,0.242,0.129,0.037,-0.159,-0.152,0.119,-0.259,-0.182,-0.081,0.09,0.047,-0.057,0.017,-0.138,0.216,-0.152,0.044,0.024,0.244,-0.073,-0.13,-0.159,-0.121,-0.156,-0.048,-0.154,-0.187,0.137,0.069,-0.023,-0.074,-0.253,0.103,-0.225,-0.221,-0.09,-0.043,0.118,-0.204,-0.197,0.213,-0.035,0.068,0.177,0.091],[0.034,-0.057,-0.002,0.232,0.176,-0.153,-0.078,0.18,0.057,0.162,-0.135,-0.107,0.104,0.153,-0.048,-0.235,0.089,-0.059,-0.039,0.094,-0.146,0.073,-0.09,0.142,0.224,-0.227,-0.196,0.025,-0.173,0.339,0.08,-0.001,-0.197,-0.008,-0.019,-0.173,-0.109,0.037,0.023,0.013,0.038,-0.089,-0.133,0.275,0.137,-0.143,-0.002,-0.009,-0.126,-0.04,-0.13,-0.039,0.153,0.034,0.149,-0.164,0.243,0.175,0.166,0.161,0.095,0.157,-0.089,0.164,0.135,-0.1,-0.031,0.012,0.037,0.215,0.055,-0.029,0.068,-0.093,0.18,0.14,0.174,-0.104,-0.049,0.021,0.017,-0.064,0.022,-0.024,0.351,-0.275,0.134,-0.15,0.087,-0.244,-0.138,0.045,-0.03,-0.001,0.05,-0.123]],"b1":[0.369,0.171,0.115,0.024,-0.074,-0.065,-0.108,0.034,0.008,0.146,0.223,0.04,-0.096,0.069,-0.279,-0.065,0.058,0.061,-0.105,0.008,0.227,-0.002,-0.19,0.269,0.444,0.052,-0.038,0.233,0.258,0.288,-0.307,0.055,0.039,0.09,-0.13,0.243,0.096,0.183,0.106,0.295,0.142,0.055,-0.034,0.146,-0.235,0.138,0.009,-0.04,-0.023,-0.162,0.063,0.131,0.105,0.003,-0.136,-0.105,-0.048,0.315,-0.053,0.032,-0.232,0.143,0.076,0.233,-0.076,-0.09,-0.002,0.078,-0.267,0.368,0.216,-0.052,0.102,0.096,0.236,0.2,0.338,-0.071,-0.08,0.17,0.149,0.035,0.092,-0.277,0.09,-0.249,0.105,-0.119,0.161,-0.128,0.039,0.066,0.064,-0.017,-0.044,-0.269],"W2":[[0.033,-0.375,0.176,-0.137,0.174,0.09,0.022,-0.155,0.393,-0.047,0.315,0.285,0.269,-0.161,0.026,0.103,-0.092,-0.042,0.28,0.284,-0.046,-0.026,0.049,0.378,0.261,0.029,0.059,0.157,0.059,-0.127,0.242,-0.186,0.055,-0.064,0.129,0.307,0.102,0.044,-0.143,-0.347,-0.009,0.061,-0.238,-0.239,0.087,0.092,0.199,0.074],[0.037,-0.166,-0.048,0.016,0.048,-0.124,0.178,0.127,0.268,-0.17,0.072,0.031,0.074,0.058,0.241,0.035,-0.141,0.2,0.088,0.051,-0.148,-0.062,0.236,0.132,0.134,0.27,0.041,0.058,0.228,0.043,0.127,-0.118,0.064,0.379,-0.051,-0.122,-0.109,0.01,-0.083,-0.129,0.189,0.052,0.034,-0.164,0.116,-0.038,0.2,0.067],[0.018,-0.169,0.09,-0.232,0.278,0.061,-0.084,-0.138,0.079,0.149,-0.135,0.116,-0.138,0.068,0.194,0.245,0.142,-0.199,-0.13,0.189,-0.056,0.059,-0.144,-0.037,-0.163,0.266,-0.003,0.058,-0.129,0.086,0.017,0.227,0.255,0.101,0.207,0.225,0.13,0.225,-0.101,-0.126,-0.074,0.032,0.251,-0.119,0.138,0.16,0.164,0.283],[-0.153,-0.098,-0.043,-0.416,-0.174,0.01,0.114,-0.067,-0.028,0.065,-0.12,-0.205,0.216,0.093,0.051,-0.282,0.223,0.049,0.086,0.093,0.153,0.12,-0.069,0.313,-0.157,-0.252,0.183,-0.002,-0.206,0.161,0.141,0.093,0.009,0.003,-0.072,0.285,0.221,0.076,0.124,0.048,-0.04,-0.172,0.064,0.121,0.006,-0.054,0.134,-0.111],[0.189,0.029,0.129,0.226,-0.086,-0.359,0.041,0.204,-0.171,0.165,-0.007,-0.106,-0.22,-0.112,-0.116,0.173,0.051,0.163,0.181,0.254,0.15,0.023,-0.081,-0.137,-0.098,0.186,0.057,0.219,-0.184,-0.041,-0.061,-0.084,-0.207,-0.133,-0.179,0.047,0.143,0.328,-0.01,0.112,0.364,0.391,-0.217,-0.02,0.01,0.147,0.11,-0.117],[0.2,-0.006,0.292,0.091,0.176,-0.182,-0.207,-0.02,0.356,0.169,0.162,0.113,-0.279,-0.126,-0.133,-0.014,-0.163,0.036,-0.073,-0.092,-0.157,-0.152,0.28,-0.044,0.181,0.019,-0.075,0.198,-0.185,-0.093,-0.091,-0.12,-0.038,-0.019,0.117,-0.205,-0.099,0.15,-0.127,-0.01,0.165,-0.287,-0.253,-0.016,0.026,0.057,0.078,-0.057],[0.067,0.246,-0.135,0.158,0.059,0.097,-0.213,0.022,-0.023,0.034,-0.29,-0.15,0.067,0.125,0.019,0.261,0.082,0.208,0.034,-0.062,0.259,0.096,0.03,-0.028,-0.169,-0.157,-0.004,-0.031,-0.022,0.279,0.009,0.325,-0.012,-0.062,-0.128,0.151,-0.207,-0.021,0.31,0.018,-0.086,-0.034,0.144,0.045,-0.03,-0.117,0.003,-0.039],[-0.211,-0.119,-0.066,-0.225,-0.072,-0.204,0.235,-0.149,0.336,0.299,0.111,-0.08,-0.143,0.001,-0.001,-0.088,0.082,0.201,0.197,-0.045,0.068,-0.044,0.005,0.22,-0.024,0.076,0.027,0.244,0.156,0.001,0.116,-0.123,0.068,0.08,-0.016,0.17,0.226,-0.041,-0.2,-0.276,-0.005,0.275,0.01,-0.094,0.122,-0.075,-0.102,0.116],[0.169,0.287,0.141,0.005,0.184,-0.015,-0.229,-0.023,-0.242,-0.022,0.046,0.03,0.014,0.06,-0.176,-0.259,0.052,0.044,0.182,-0.036,-0.184,-0.057,-0.158,-0.278,0.152,-0.187,0.162,-0.122,-0.281,0.011,0.031,0.065,0.077,-0.195,0.143,-0.094,0.116,0.02,0.278,0.139,-0.11,-0.298,0.203,0.018,0.169,-0.206,-0.01,-0.23],[0.249,0.145,0.23,-0.3,0.025,0.075,0.244,0.254,0.112,0.218,-0.094,-0.107,-0.077,0.259,-0.074,0.069,0.145,-0.08,0.238,-0.067,-0.104,-0.101,-0.213,-0.006,-0.026,0.09,0.125,-0.086,0.097,0.058,-0.154,-0.134,-0.04,0.061,-0.331,0.211,-0.187,0.124,0.028,0.243,0.177,0.106,0.245,0.153,0.191,0.149,0.273,-0.133],[-0.187,-0.211,0.072,0.149,-0.028,0.118,0.108,0.226,-0.032,0.026,0.023,-0.046,-0.156,-0.122,-0.03,0.169,-0.106,0.239,-0.009,-0.114,0.06,-0.143,0.156,-0.252,-0.14,-0.075,0.083,0.243,-0.062,0.098,0.047,0.305,0.153,0.03,0.224,0.045,-0.0,0.01,-0.221,0.223,0.111,-0.21,0.003,-0.098,-0.23,0.335,-0.232,-0.183],[0.017,0.114,-0.158,0.045,0.097,-0.111,-0.191,0.056,-0.011,0.125,0.099,0.308,-0.096,0.234,0.073,0.061,-0.109,-0.326,0.163,-0.022,-0.147,0.128,-0.178,0.138,0.042,0.123,0.117,-0.071,-0.033,0.017,0.223,-0.136,-0.146,-0.431,0.057,-0.063,0.22,-0.11,0.008,0.101,0.207,0.088,-0.064,-0.051,0.241,-0.133,0.262,-0.015],[-0.078,-0.276,0.185,0.089,-0.078,0.161,0.133,0.136,0.046,-0.108,-0.058,0.011,0.109,0.144,0.095,-0.15,0.036,-0.093,-0.08,0.179,0.117,0.158,-0.093,-0.004,-0.189,-0.116,-0.034,0.039,0.089,-0.282,0.037,-0.281,-0.135,0.063,0.039,-0.034,-0.135,0.246,-0.02,-0.085,0.098,0.029,0.05,-0.028,0.214,0.247,0.14,0.037],[0.053,0.057,0.165,-0.08,0.126,0.005,0.139,0.084,0.002,0.125,0.061,0.14,0.035,-0.098,0.17,-0.106,0.161,0.08,0.08,0.014,0.093,-0.015,-0.149,-0.035,-0.271,0.243,0.328,0.003,0.086,-0.006,0.086,0.053,0.269,0.079,0.187,0.008,0.231,-0.177,0.02,-0.057,0.03,-0.065,0.185,-0.162,0.02,-0.106,-0.118,0.103],[-0.17,0.056,-0.275,-0.224,0.055,0.108,-0.444,-0.276,-0.172,-0.254,0.178,0.154,-0.002,0.087,-0.317,0.147,0.367,-0.424,-0.19,0.204,0.072,0.089,-0.485,-0.072,-0.225,-0.568,-0.021,-0.091,-0.547,0.221,-0.126,-0.366,-0.024,-0.189,0.317,0.18,0.031,0.106,-0.277,0.179,0.021,-0.127,-0.21,-0.01,0.008,0.229,-0.138,-0.01],[0.089,0.044,-0.272,-0.004,-0.069,0.169,-0.271,-0.149,0.058,-0.127,-0.054,0.045,-0.131,-0.059,0.102,-0.092,0.088,0.138,0.188,-0.122,-0.212,-0.043,0.036,-0.087,0.233,-0.039,-0.496,-0.009,0.158,-0.022,0.034,0.068,0.056,0.254,-0.021,-0.248,-0.13,-0.089,0.143,0.173,0.116,0.005,0.026,-0.115,-0.018,-0.026,0.132,-0.106],[-0.102,0.244,-0.2,0.254,0.279,0.102,0.03,0.0,0.217,-0.08,-0.257,0.094,-0.038,-0.121,0.054,0.13,0.283,-0.108,0.193,-0.034,0.227,0.093,0.126,-0.268,0.045,-0.323,0.218,0.292,-0.049,-0.05,0.205,0.01,0.292,-0.232,-0.256,0.121,0.055,0.31,0.031,0.012,0.129,0.193,0.158,-0.006,-0.07,-0.113,0.12,-0.083],[0.175,-0.225,0.037,0.239,-0.031,-0.149,-0.643,0.061,-0.058,-0.208,0.271,-0.205,-0.082,0.194,-0.099,0.016,-0.1,-0.038,-0.024,-0.018,0.039,0.003,0.022,-0.347,0.028,0.214,0.33,-0.317,-0.035,0.142,-0.038,0.13,-0.32,-0.247,0.177,-0.234,0.306,-0.149,-0.188,0.15,-0.053,0.072,-0.034,0.098,0.122,-0.05,-0.079,0.199],[-0.136,-0.132,-0.028,-0.145,0.075,0.029,-0.17,-0.173,0.169,-0.178,0.158,0.168,0.042,-0.092,-0.125,0.106,0.228,-0.019,-0.191,-0.109,0.096,0.201,-0.125,-0.046,0.164,-0.174,-0.137,-0.313,-0.082,0.109,0.197,-0.038,-0.09,-0.301,0.116,-0.186,0.088,-0.233,-0.126,-0.203,-0.037,-0.203,-0.332,0.166,-0.018,0.136,0.299,0.133],[0.025,0.267,-0.246,-0.119,0.0,0.156,0.226,-0.061,-0.149,0.097,-0.356,-0.003,0.195,0.212,0.057,0.172,0.046,0.05,0.24,-0.343,-0.247,-0.014,-0.176,0.039,0.236,-0.229,-0.087,0.178,-0.138,0.1,0.022,0.11,-0.187,-0.199,-0.305,0.017,-0.133,-0.063,0.182,0.165,-0.283,-0.024,0.198,-0.032,-0.282,-0.109,0.207,0.139],[0.073,0.126,-0.076,-0.153,0.003,-0.137,0.368,0.02,0.051,0.281,-0.428,-0.046,-0.3,0.163,0.308,-0.024,0.18,-0.119,0.182,0.034,-0.073,0.305,-0.303,-0.087,0.096,0.232,0.04,-0.277,-0.023,-0.053,-0.036,0.064,0.205,0.04,-0.239,0.029,-0.211,0.31,0.002,0.029,0.196,0.164,0.182,-0.09,0.149,0.085,0.259,0.29],[-0.125,-0.004,-0.023,0.058,-0.033,0.005,-0.015,0.032,-0.19,0.121,-0.073,-0.043,0.159,0.058,0.173,-0.016,-0.033,0.18,0.074,-0.14,-0.024,0.163,0.04,-0.074,-0.047,-0.195,0.058,0.114,-0.106,0.321,0.065,0.093,0.094,-0.194,0.051,0.094,0.151,-0.007,0.032,0.251,-0.125,0.071,0.19,-0.063,0.104,-0.231,0.019,0.117],[-0.036,0.115,0.132,0.102,0.195,0.273,-0.163,0.277,-0.066,0.017,0.011,0.049,0.04,0.001,-0.021,-0.414,-0.084,0.283,-0.06,-0.121,0.015,-0.239,0.215,0.057,0.032,-0.144,0.345,0.022,0.226,0.064,0.179,0.121,-0.069,0.17,0.144,-0.041,-0.045,0.052,0.051,-0.114,-0.17,-0.248,0.101,-0.072,-0.106,0.12,-0.168,-0.101],[-0.097,-0.233,-0.095,-0.11,-0.135,0.001,0.065,0.072,0.043,0.213,-0.242,0.129,-0.236,-0.291,0.108,0.14,0.225,-0.087,0.259,-0.115,-0.143,-0.087,-0.08,0.132,0.091,-0.13,0.213,0.132,-0.025,-0.125,-0.046,-0.272,-0.112,-0.027,-0.045,-0.099,0.215,0.125,0.225,-0.172,0.034,0.195,-0.317,-0.203,0.098,0.055,-0.006,0.069],[0.028,-0.285,-0.03,-0.04,-0.126,0.27,0.198,0.235,0.075,-0.028,-0.057,-0.223,-0.175,0.105,0.058,-0.048,-0.138,0.405,0.016,0.014,-0.212,0.083,0.378,-0.04,0.262,0.261,-0.13,0.074,0.124,0.214,-0.228,0.307,-0.019,0.272,0.14,0.068,0.078,0.041,0.215,-0.112,0.077,-0.25,0.02,0.023,-0.027,0.048,0.228,-0.133],[0.205,0.019,-0.269,-0.127,0.185,0.2,-0.006,0.164,-0.267,-0.122,0.095,-0.119,-0.164,0.016,0.086,0.265,-0.088,0.089,0.09,0.031,-0.024,-0.068,-0.248,-0.225,0.144,-0.081,-0.083,0.079,-0.041,0.35,-0.053,0.145,-0.066,-0.206,-0.158,-0.132,0.075,0.01,0.058,-0.107,-0.057,0.022,0.174,-0.309,0.144,0.071,-0.153,-0.023],[-0.199,0.224,0.036,-0.335,0.145,0.286,-0.218,-0.223,0.179,-0.025,0.206,0.102,0.321,-0.015,0.182,0.1,0.068,-0.223,0.007,-0.086,-0.001,0.063,-0.069,0.209,0.13,0.004,-0.123,-0.262,-0.275,0.126,-0.069,-0.236,-0.04,0.067,-0.124,0.101,0.199,-0.056,0.112,-0.488,-0.172,0.027,-0.158,0.051,0.097,0.068,0.291,0.129],[0.055,-0.122,0.176,-0.376,-0.173,0.251,-0.05,0.213,-0.408,0.369,-0.02,0.336,0.186,0.215,0.142,-0.024,0.311,-0.328,0.247,0.156,0.185,0.184,0.073,0.457,0.135,0.119,-0.059,-0.225,0.047,0.057,-0.105,-0.304,-0.124,-0.115,0.159,0.243,0.089,-0.214,0.081,-0.081,-0.033,-0.024,0.088,0.322,0.103,0.095,0.336,0.052],[0.144,0.033,0.067,-0.123,0.051,-0.104,-0.128,0.008,0.12,0.258,-0.041,0.118,0.175,0.125,-0.02,0.13,0.225,0.056,-0.028,0.088,0.096,0.078,-0.137,-0.06,0.128,0.248,-0.194,0.256,-0.17,0.021,0.072,0.166,0.264,-0.03,0.256,-0.018,0.112,0.27,0.151,-0.029,0.259,-0.14,-0.105,0.205,0.087,0.18,0.013,-0.113],[0.309,0.124,0.102,-0.07,0.007,0.149,0.188,0.298,0.126,0.11,-0.141,0.189,0.207,0.122,-0.09,0.079,0.039,-0.042,0.035,0.122,-0.145,0.156,0.183,0.251,-0.245,-0.188,0.22,-0.001,0.285,0.002,-0.257,-0.215,0.106,0.194,-0.027,0.089,-0.066,-0.032,0.135,0.2,-0.097,0.137,-0.049,0.288,0.108,-0.145,0.162,0.067],[-0.074,0.109,0.136,-0.313,0.144,0.124,-0.135,0.015,-0.446,0.024,-0.167,-0.089,0.204,0.292,-0.094,0.135,-0.014,-0.231,-0.285,-0.234,-0.142,-0.294,-0.162,0.076,-0.028,-0.322,-0.23,-0.319,0.046,0.218,-0.007,0.032,0.12,-0.154,-0.272,0.062,-0.132,0.084,-0.007,0.413,-0.143,-0.273,0.048,-0.069,-0.056,0.061,0.058,-0.155],[0.073,0.036,0.242,0.228,-0.163,0.106,0.019,0.292,0.238,0.159,0.094,0.017,0.025,0.148,0.2,-0.179,0.016,0.013,-0.262,-0.185,-0.12,0.114,0.052,0.233,-0.324,-0.102,-0.15,-0.055,-0.065,-0.18,0.091,0.017,0.089,-0.007,0.224,0.166,-0.061,-0.038,-0.056,0.168,-0.127,-0.089,-0.083,-0.103,0.041,0.221,-0.084,0.008],[-0.13,-0.263,0.179,-0.183,0.225,0.014,-0.29,0.227,0.008,0.188,-0.199,0.207,-0.349,0.235,0.254,0.307,0.245,-0.02,0.222,-0.054,-0.209,0.019,-0.172,-0.035,0.2,0.034,-0.141,-0.253,0.017,-0.009,0.299,0.174,-0.007,-0.376,0.045,-0.384,-0.014,0.03,-0.128,-0.079,0.247,0.297,0.039,-0.154,-0.074,-0.094,0.24,-0.209],[0.038,-0.143,0.272,-0.03,0.143,-0.011,0.116,-0.038,-0.006,0.082,0.186,0.191,0.142,0.093,-0.159,-0.141,-0.024,0.166,-0.165,-0.081,0.027,0.2,0.036,-0.111,-0.118,0.073,-0.013,0.123,0.051,0.047,0.007,0.262,-0.055,0.131,0.229,-0.051,-0.121,0.236,-0.095,0.048,-0.149,-0.091,0.005,-0.177,-0.018,-0.016,-0.01,-0.186],[-0.091,-0.163,0.037,0.189,-0.202,0.119,-0.158,0.037,0.176,-0.136,0.257,-0.398,-0.108,0.057,0.147,-0.128,0.064,-0.059,-0.133,0.311,-0.001,0.038,0.175,0.025,0.288,0.202,0.269,0.034,-0.424,-0.216,0.013,-0.039,0.044,0.081,0.077,0.005,0.21,-0.12,-0.032,0.031,0.188,0.04,0.055,0.192,-0.033,-0.059,0.154,-0.056],[0.159,-0.052,0.2,0.26,0.233,0.149,-0.196,-0.035,0.132,0.096,0.099,0.135,-0.241,0.112,0.024,0.268,-0.024,-0.104,-0.017,0.227,-0.057,-0.075,0.215,0.15,0.276,0.135,-0.28,0.05,0.076,0.035,0.06,0.023,-0.233,-0.359,-0.05,-0.434,0.247,-0.021,0.06,0.153,0.085,-0.079,-0.002,0.003,0.279,0.141,0.059,-0.064],[-0.052,0.027,-0.179,0.199,-0.179,-0.136,0.153,0.148,0.025,0.053,0.196,-0.033,0.041,-0.2,0.115,0.191,-0.044,-0.007,-0.091,0.203,0.028,0.086,0.003,-0.277,-0.117,-0.035,0.095,0.241,0.041,-0.001,0.157,0.121,0.171,0.01,-0.025,-0.2,0.13,-0.212,-0.051,0.107,0.099,-0.146,-0.134,-0.066,0.049,0.254,0.121,0.241],[0.106,0.006,-0.02,0.047,0.118,0.107,-0.032,0.138,-0.023,-0.072,-0.035,0.25,-0.022,-0.176,0.016,0.129,0.01,-0.073,0.083,-0.067,0.188,0.227,0.026,0.054,0.163,-0.144,-0.068,-0.209,0.214,-0.138,0.06,-0.029,-0.105,-0.281,0.373,-0.028,0.084,-0.198,0.056,-0.129,-0.166,-0.12,-0.099,-0.019,-0.002,0.05,0.169,-0.215],[0.024,-0.25,-0.106,-0.142,0.226,-0.099,-0.298,0.111,0.228,-0.095,-0.103,-0.11,-0.069,-0.055,0.143,0.039,-0.072,-0.166,0.011,-0.144,0.12,0.263,0.251,0.199,0.12,0.147,-0.226,-0.015,0.034,-0.057,0.2,-0.062,-0.098,-0.072,-0.089,-0.212,0.082,0.144,0.105,-0.102,0.053,0.19,-0.053,0.045,-0.078,-0.22,0.252,-0.14],[0.008,-0.238,0.192,0.378,0.077,-0.082,0.033,0.196,0.102,0.145,0.142,0.218,0.081,-0.141,-0.083,-0.041,0.174,0.303,0.136,-0.137,-0.201,0.054,0.075,-0.015,0.006,-0.205,-0.182,-0.08,-0.032,0.252,-0.162,-0.088,-0.144,0.256,0.179,-0.008,-0.228,-0.068,0.048,0.088,0.061,-0.235,0.099,0.244,0.026,0.196,-0.239,0.157],[0.12,0.245,0.106,-0.003,0.335,-0.024,0.014,0.069,0.127,0.278,-0.195,0.131,0.202,-0.102,-0.032,-0.093,-0.012,0.131,0.16,0.229,0.263,0.057,0.078,0.065,0.198,-0.111,0.304,-0.077,-0.033,0.131,0.035,-0.009,0.089,0.054,-0.072,-0.086,-0.05,0.053,-0.137,-0.068,0.092,-0.104,0.022,0.172,-0.07,-0.009,-0.043,0.079],[0.06,0.117,-0.122,-0.49,0.146,0.102,-0.301,-0.252,0.142,-0.046,-0.27,0.006,0.305,0.073,0.111,0.163,0.129,-0.09,-0.177,0.043,0.097,-0.095,-0.165,-0.091,-0.338,-0.288,0.108,0.159,-0.318,0.246,0.122,-0.13,0.337,0.018,-0.384,0.108,0.025,0.1,-0.076,0.004,-0.079,0.057,0.107,-0.026,-0.254,-0.211,0.235,-0.096],[0.291,0.073,-0.199,0.232,-0.07,0.101,0.192,-0.131,-0.131,-0.015,-0.137,-0.394,-0.433,-0.238,0.147,-0.073,-0.251,0.151,-0.032,-0.156,0.146,-0.327,0.202,-0.13,0.041,-0.02,-0.092,0.052,0.027,0.276,-0.105,0.154,0.167,0.173,0.07,-0.177,-0.12,0.111,0.017,0.158,-0.195,-0.36,0.039,0.08,-0.254,0.048,-0.137,-0.113],[-0.092,0.037,-0.061,0.051,-0.247,-0.036,0.181,0.185,0.021,0.03,0.182,-0.237,0.199,0.185,-0.259,-0.251,0.281,0.049,-0.169,0.002,-0.074,0.134,0.1,0.284,0.027,-0.005,0.072,-0.024,-0.053,0.256,0.038,0.107,0.044,0.051,0.075,0.193,-0.013,0.253,0.05,0.016,0.024,-0.301,0.046,-0.02,-0.05,0.136,0.021,0.185],[-0.137,0.165,-0.029,-0.266,0.019,0.093,-0.423,-0.423,0.129,-0.11,-0.062,0.177,0.18,0.206,-0.094,0.065,0.259,-0.187,0.089,-0.009,-0.123,0.163,-0.332,0.141,-0.176,-0.242,0.342,-0.077,-0.382,0.315,0.316,-0.073,0.02,-0.129,0.08,-0.019,0.183,-0.21,-0.289,-0.202,-0.079,-0.155,0.047,-0.068,-0.293,-0.08,0.31,-0.136],[-0.103,0.13,0.278,-0.246,0.125,0.171,-0.033,-0.106,0.05,-0.227,0.114,0.176,0.039,0.196,-0.211,0.058,0.023,-0.108,-0.186,0.237,-0.194,-0.049,-0.068,0.18,0.048,-0.208,-0.079,-0.204,-0.129,0.035,0.072,-0.267,-0.071,-0.11,0.308,0.198,0.109,-0.217,-0.156,-0.208,-0.197,-0.253,0.105,0.265,0.157,-0.038,0.146,-0.047],[-0.181,0.016,-0.242,0.16,-0.162,0.058,0.064,-0.12,0.185,-0.037,-0.051,0.076,0.04,0.165,-0.188,0.012,0.081,0.185,-0.103,0.06,0.061,-0.135,0.017,-0.065,0.054,0.087,0.021,0.187,0.21,-0.06,-0.21,0.153,-0.088,-0.059,0.052,-0.066,-0.196,0.05,-0.157,0.148,0.082,-0.004,-0.094,0.102,0.112,0.214,-0.211,0.08],[0.362,0.002,0.141,0.118,0.073,-0.206,-0.392,0.036,-0.243,-0.156,0.123,-0.465,0.048,0.168,-0.127,-0.046,-0.128,0.225,0.051,0.128,-0.136,0.107,0.089,-0.114,0.117,-0.07,-0.15,-0.183,-0.448,-0.123,-0.142,0.022,0.193,-0.03,0.25,0.001,-0.074,0.087,-0.074,0.289,-0.005,0.148,-0.195,-0.144,0.252,-0.167,-0.022,0.058],[0.288,0.15,0.283,-0.212,0.173,0.031,0.015,0.041,-0.021,0.26,0.167,-0.014,-0.239,0.017,0.198,0.18,0.137,-0.188,0.031,0.082,0.124,0.145,-0.186,-0.05,-0.087,0.231,0.057,-0.153,-0.132,-0.017,0.093,0.118,-0.176,-0.252,-0.103,0.038,-0.133,0.065,0.128,0.27,0.073,0.074,-0.216,0.147,0.197,-0.174,0.004,0.185],[0.216,-0.005,0.148,-0.254,-0.105,0.102,-0.048,0.201,-0.458,0.189,-0.251,-0.06,0.102,-0.097,0.029,0.14,-0.019,-0.372,-0.12,-0.145,0.063,0.251,-0.58,-0.219,-0.189,-0.025,-0.196,-0.202,0.172,-0.132,-0.096,0.058,0.029,0.031,-0.056,0.008,-0.233,0.011,-0.144,0.07,0.261,0.23,0.242,0.062,0.014,-0.242,0.084,-0.008],[0.028,0.129,0.154,0.117,-0.188,0.068,0.176,-0.031,0.143,-0.085,0.171,-0.012,-0.0,-0.068,0.115,-0.369,-0.142,0.069,0.129,-0.046,-0.059,0.076,0.1,0.113,-0.113,0.056,-0.015,-0.109,0.098,0.009,0.112,-0.004,-0.039,-0.084,0.267,-0.121,-0.077,0.054,0.08,-0.036,0.262,-0.081,0.252,-0.123,0.124,0.249,-0.026,0.17],[-0.057,0.243,0.121,-0.196,-0.15,-0.125,-0.052,0.02,-0.099,-0.014,-0.02,-0.061,-0.273,0.009,-0.042,0.002,-0.216,0.183,0.157,-0.095,0.039,-0.031,0.123,0.012,0.009,-0.195,-0.243,0.065,0.247,0.027,0.154,0.248,-0.135,0.129,-0.019,0.116,0.081,0.139,-0.011,0.169,-0.054,0.102,0.245,-0.007,0.064,0.031,0.089,-0.098],[0.239,0.245,0.084,-0.305,0.173,0.199,-0.088,-0.176,-0.677,0.212,-0.036,-0.049,0.183,0.177,-0.356,-0.137,0.248,-0.18,0.203,-0.07,-0.039,-0.026,-0.055,-0.202,-0.048,0.101,0.039,-0.026,0.09,0.015,-0.255,0.122,0.099,0.145,-0.143,0.157,-0.25,0.17,0.235,0.118,-0.052,-0.383,-0.055,0.221,-0.045,-0.454,-0.033,0.274],[0.05,0.107,-0.157,0.176,0.212,-0.0,-0.073,-0.131,-0.027,0.021,0.14,0.001,0.221,-0.087,0.169,0.179,-0.045,0.022,0.146,-0.186,-0.068,0.122,0.183,0.087,0.094,-0.029,0.24,0.103,0.178,0.084,0.1,-0.06,0.051,-0.124,-0.128,-0.037,0.199,-0.048,-0.111,0.04,-0.093,0.049,-0.202,0.253,0.185,0.111,-0.04,0.182],[0.093,-0.02,-0.182,0.282,0.117,0.095,-0.38,0.183,-0.175,-0.039,0.089,-0.214,0.245,0.111,-0.191,-0.024,0.064,0.205,0.033,0.065,0.162,-0.075,-0.14,-0.187,-0.09,-0.06,-0.012,0.155,-0.163,0.122,-0.049,0.28,0.131,-0.194,0.118,-0.07,0.047,-0.08,0.12,0.244,0.202,-0.144,0.194,0.015,0.19,-0.116,-0.328,-0.089],[-0.074,0.155,0.058,0.123,-0.095,-0.205,-0.175,0.33,0.132,-0.024,0.024,-0.218,0.066,0.135,-0.017,0.157,-0.091,0.242,-0.105,0.154,-0.101,0.07,0.076,-0.128,0.009,0.176,-0.159,-0.037,-0.231,0.171,0.009,0.165,0.099,-0.168,-0.124,-0.124,-0.038,0.041,-0.152,0.272,0.285,-0.039,0.016,-0.206,0.138,0.206,-0.112,-0.177],[0.126,0.224,-0.164,-0.044,-0.049,0.022,0.115,0.183,-0.05,0.165,0.087,0.195,0.165,0.275,0.1,-0.155,0.259,0.089,0.169,-0.054,0.066,0.2,-0.152,0.392,-0.311,-0.33,0.14,0.001,-0.023,0.033,0.108,-0.462,-0.16,-0.48,0.157,0.357,0.142,0.056,-0.207,-0.09,-0.103,-0.075,-0.274,0.171,0.052,0.105,-0.048,-0.017],[-0.025,-0.151,0.321,0.099,-0.22,0.173,0.057,-0.073,0.285,-0.108,0.206,0.207,0.214,-0.082,-0.084,0.034,-0.152,0.171,-0.089,-0.255,-0.009,0.075,0.308,-0.09,-0.285,-0.007,0.155,-0.064,0.123,-0.216,-0.017,0.069,0.174,0.127,0.209,-0.065,0.05,0.229,-0.081,0.078,-0.016,-0.345,0.083,-0.089,0.085,0.243,-0.079,0.064],[0.21,0.236,0.024,0.27,0.098,0.068,0.253,0.07,-0.011,-0.059,0.212,0.002,-0.113,-0.018,-0.078,-0.185,-0.272,0.294,-0.006,-0.036,-0.236,-0.396,0.264,-0.131,-0.068,-0.086,0.039,-0.149,0.052,0.19,-0.031,0.125,0.029,0.223,0.019,-0.12,-0.095,0.027,0.285,-0.046,0.066,-0.128,0.069,0.097,0.043,-0.036,-0.135,0.106],[-0.106,0.3,-0.107,0.008,0.022,0.201,0.051,0.122,0.002,-0.056,-0.074,-0.2,-0.05,0.108,0.276,-0.017,0.143,0.183,0.036,0.097,0.095,0.226,-0.053,0.168,-0.218,-0.092,-0.092,0.242,0.128,0.299,0.025,-0.129,-0.01,0.086,-0.063,0.223,0.01,-0.137,-0.094,-0.249,-0.09,0.374,0.12,0.106,0.096,-0.14,-0.161,0.236],[0.184,-0.031,-0.079,-0.049,0.056,0.352,0.139,0.065,-0.39,-0.276,-0.194,-0.423,0.188,0.192,-0.15,-0.012,-0.177,0.02,-0.056,-0.03,0.053,-0.156,-0.123,0.129,-0.088,-0.254,-0.192,0.015,-0.286,0.29,-0.137,0.132,-0.116,-0.162,-0.204,-0.052,-0.003,-0.228,0.004,0.263,-0.231,-0.152,0.218,-0.059,-0.071,-0.367,0.167,0.081],[0.071,0.265,0.173,-0.521,-0.08,0.215,-0.044,-0.053,0.12,-0.05,0.299,0.235,0.043,0.194,-0.092,-0.078,0.015,-0.226,0.039,-0.08,-0.069,0.023,0.18,0.372,-0.209,-0.14,0.05,-0.197,0.198,0.207,-0.172,-0.249,-0.205,0.118,0.008,0.342,0.166,-0.216,0.081,-0.097,-0.044,-0.336,-0.179,0.291,0.188,0.124,0.292,0.305],[0.24,-0.081,0.021,0.136,0.171,0.109,-0.118,0.181,0.019,-0.232,-0.041,-0.199,-0.004,-0.065,0.019,0.019,-0.023,0.173,0.191,-0.105,-0.13,0.053,-0.144,0.073,0.172,-0.068,0.23,-0.166,-0.113,0.154,-0.05,0.3,-0.175,-0.045,-0.001,0.027,-0.154,-0.032,0.27,0.014,0.17,-0.098,0.173,0.091,0.007,-0.073,0.176,-0.02],[0.221,-0.076,-0.022,-0.088,0.327,0.024,0.277,0.231,0.097,-0.232,0.056,-0.077,0.129,-0.214,0.112,0.213,-0.145,0.21,0.092,-0.051,0.057,0.156,0.065,0.08,0.002,0.002,-0.034,0.237,0.208,0.085,0.101,-0.194,0.131,0.15,0.063,-0.003,-0.138,-0.11,0.236,-0.193,-0.005,-0.095,-0.2,0.076,0.1,-0.009,-0.091,0.117],[-0.145,-0.091,-0.043,-0.011,-0.144,0.016,0.034,0.171,0.098,-0.276,-0.222,0.328,-0.001,0.01,-0.145,0.08,-0.173,0.046,0.064,0.019,-0.029,-0.019,0.193,-0.061,-0.242,-0.016,-0.165,0.108,-0.014,0.039,0.023,-0.077,0.067,0.12,0.089,-0.173,0.076,0.253,-0.097,-0.134,0.154,0.042,0.258,0.078,-0.008,0.142,-0.148,-0.217],[-0.112,0.11,-0.0,0.09,-0.254,-0.043,-0.052,-0.027,0.339,0.031,0.112,-0.026,0.039,-0.193,-0.008,0.104,0.001,0.291,-0.322,-0.135,-0.124,0.13,0.015,-0.248,-0.217,0.152,-0.108,0.051,0.22,-0.133,-0.016,0.06,0.072,0.153,0.027,-0.013,0.05,0.08,-0.191,-0.067,-0.123,-0.34,0.275,0.033,-0.275,0.207,0.164,0.073],[0.265,0.051,0.182,0.004,0.058,-0.109,-0.235,0.108,-0.182,-0.168,0.145,-0.294,0.086,0.107,0.207,0.071,-0.135,0.059,0.181,0.285,-0.046,-0.056,0.153,-0.217,0.111,-0.004,-0.182,-0.126,-0.232,0.081,0.144,-0.048,0.118,-0.146,0.06,-0.165,0.203,0.076,0.158,0.246,0.105,0.118,0.109,0.242,0.113,-0.248,0.049,-0.139],[0.211,0.002,0.068,-0.137,-0.104,0.022,0.275,0.032,-0.099,0.026,0.06,-0.226,0.024,-0.147,0.091,-0.245,-0.188,0.003,0.078,0.154,-0.1,-0.242,0.044,-0.194,-0.057,0.261,-0.017,0.336,0.23,0.206,-0.504,0.309,0.191,0.362,0.031,-0.036,0.164,0.067,0.248,0.009,-0.164,-0.01,0.253,-0.164,-0.121,0.226,-0.145,0.094],[-0.135,0.32,-0.206,0.133,0.128,-0.176,-0.431,-0.518,0.07,0.197,-0.027,-0.033,0.002,0.221,0.071,-0.016,0.139,-0.388,-0.102,0.053,-0.118,0.029,-0.461,-0.06,-0.25,-0.617,0.289,0.14,-0.445,0.036,0.053,0.207,0.011,-0.231,-0.164,0.179,-0.116,0.063,-0.038,-0.006,-0.105,0.218,0.165,-0.203,-0.323,0.164,-0.347,0.165],[0.214,-0.08,-0.034,0.08,0.136,0.198,0.093,-0.058,0.123,-0.087,0.019,-0.232,-0.265,0.117,-0.021,-0.098,-0.021,0.2,0.143,-0.002,-0.104,-0.125,0.299,-0.057,0.109,0.055,0.014,0.193,-0.061,-0.125,-0.19,0.102,0.149,-0.058,0.266,0.027,-0.07,-0.163,-0.093,0.18,-0.045,-0.246,0.047,0.021,-0.144,0.045,0.063,0.011],[0.251,-0.226,0.124,-0.015,0.042,0.081,-0.005,-0.065,0.106,0.126,0.044,-0.081,0.062,0.009,-0.027,0.06,0.267,0.044,0.074,0.316,-0.172,0.086,0.23,0.261,0.203,0.245,-0.068,0.12,0.026,-0.147,-0.064,-0.06,-0.244,-0.017,-0.106,-0.107,0.083,-0.074,-0.068,0.177,0.21,0.181,-0.144,0.208,-0.076,-0.235,-0.02,0.251],[-0.106,-0.05,-0.25,0.348,0.16,-0.018,-0.147,-0.047,0.134,-0.122,0.125,-0.06,0.166,-0.121,-0.001,0.087,0.077,-0.226,0.159,-0.191,0.16,0.138,-0.098,0.108,0.09,-0.104,0.186,-0.155,-0.043,0.254,0.005,0.008,0.063,0.004,0.205,-0.047,0.125,0.298,-0.134,-0.36,0.16,0.278,0.226,-0.067,-0.157,-0.043,-0.187,-0.135],[0.204,-0.362,0.148,0.113,-0.003,-0.217,-0.059,-0.13,0.208,0.166,0.162,-0.069,0.119,-0.025,-0.173,0.107,0.163,-0.115,-0.072,0.253,-0.109,-0.217,0.113,0.214,0.179,0.479,0.029,-0.031,0.251,0.046,-0.211,0.257,-0.054,0.009,-0.088,-0.097,0.19,0.077,0.192,-0.111,-0.012,0.076,-0.115,-0.158,0.177,0.263,0.1,-0.078],[0.199,-0.199,-0.097,0.352,0.024,-0.074,-0.019,0.099,0.043,-0.056,0.299,-0.317,-0.163,-0.112,0.005,-0.231,0.139,0.359,0.205,0.202,0.13,-0.003,0.342,-0.206,-0.038,-0.038,0.107,0.016,0.134,-0.037,-0.26,0.162,-0.151,-0.169,0.043,0.011,-0.007,0.134,0.128,0.125,-0.093,-0.413,-0.0,-0.246,-0.182,0.206,-0.161,-0.051],[-0.067,0.061,0.285,0.09,0.087,0.038,0.292,0.433,0.008,0.241,-0.011,0.003,0.09,0.085,0.184,-0.097,-0.025,0.207,0.229,-0.065,-0.059,0.08,-0.026,0.338,0.251,-0.039,-0.148,-0.177,0.364,-0.183,-0.009,0.034,-0.022,-0.199,0.021,0.164,0.147,0.071,-0.098,-0.014,0.204,-0.042,0.098,0.155,0.043,0.271,0.23,0.01],[0.1,-0.011,0.014,-0.006,0.098,0.287,0.139,-0.087,0.11,0.016,0.041,-0.139,-0.11,-0.214,0.155,-0.03,0.054,0.135,0.011,-0.111,0.267,0.169,0.018,-0.066,-0.16,0.036,0.04,0.234,0.301,0.051,0.005,0.239,0.25,-0.248,-0.215,-0.055,-0.218,-0.002,-0.042,0.062,-0.07,-0.137,-0.018,0.143,0.223,-0.112,-0.103,0.296],[-0.256,-0.133,-0.027,-0.331,0.021,0.29,0.23,0.098,0.351,-0.127,-0.071,0.086,0.189,-0.292,0.024,0.107,0.012,0.168,-0.192,-0.303,-0.066,-0.15,0.285,0.086,-0.278,0.155,0.095,-0.032,0.302,0.164,0.066,-0.185,0.145,0.274,-0.121,0.046,0.052,-0.184,0.204,-0.214,-0.08,-0.272,0.225,0.094,0.123,0.083,0.175,0.308],[-0.061,-0.052,0.238,0.092,-0.103,-0.205,0.036,-0.097,0.174,-0.046,-0.008,0.166,-0.056,0.051,0.07,0.046,0.104,0.079,0.019,-0.237,-0.012,0.038,0.249,0.202,0.188,0.1,-0.14,-0.018,-0.048,-0.205,0.247,0.073,-0.084,-0.101,0.324,-0.083,0.104,0.221,-0.019,0.004,-0.154,0.004,0.236,0.079,-0.054,0.084,0.053,-0.291],[-0.075,-0.064,-0.148,0.196,-0.066,-0.059,-0.018,0.224,-0.109,-0.149,-0.025,0.066,0.032,0.162,0.146,-0.076,0.037,0.058,-0.135,0.267,-0.026,-0.191,0.104,-0.253,0.093,-0.026,0.113,0.155,-0.153,0.101,-0.02,0.122,0.097,-0.067,0.084,-0.238,0.171,-0.081,0.191,-0.076,-0.14,-0.159,0.182,-0.022,0.188,-0.088,-0.015,-0.103],[-0.019,-0.296,0.317,0.007,0.22,0.058,0.149,0.256,-0.043,0.015,-0.048,0.126,-0.045,-0.175,-0.03,-0.022,-0.011,-0.03,-0.148,-0.226,-0.055,0.022,0.134,0.172,-0.212,0.309,-0.197,-0.088,0.205,-0.376,0.011,0.059,-0.112,-0.008,0.031,0.128,-0.014,-0.109,-0.015,-0.205,0.118,-0.324,-0.018,0.304,-0.099,0.001,0.262,0.074],[-0.173,-0.155,-0.123,-0.187,0.281,0.101,0.038,0.163,0.167,-0.256,-0.072,0.228,0.16,-0.295,0.227,0.15,0.154,-0.08,0.017,0.062,-0.017,0.1,-0.018,-0.034,-0.116,0.222,-0.094,0.003,0.105,-0.105,0.139,0.114,0.247,0.058,0.128,-0.218,0.142,-0.124,0.139,-0.264,0.201,0.128,0.071,-0.136,-0.005,0.026,0.192,-0.308],[0.23,0.153,-0.051,0.137,0.077,-0.068,-0.264,0.057,0.152,-0.023,0.045,0.208,-0.073,-0.056,0.232,0.095,-0.022,-0.092,0.006,0.234,-0.112,0.128,-0.213,-0.123,0.26,0.205,-0.127,-0.04,-0.1,-0.064,0.199,0.231,-0.147,0.17,0.058,-0.176,0.037,0.151,0.041,0.113,0.113,-0.004,0.173,-0.014,-0.117,0.135,0.195,0.147],[0.022,-0.115,0.123,-0.043,0.19,-0.091,-0.163,0.063,-0.125,0.09,0.038,-0.295,-0.121,0.044,-0.199,-0.033,-0.028,0.161,0.179,0.256,0.01,-0.125,-0.106,-0.063,0.19,0.187,0.227,-0.157,0.093,0.004,-0.289,0.048,-0.148,0.106,-0.01,0.066,0.059,0.124,0.102,0.095,0.178,0.178,-0.164,-0.006,0.147,-0.193,0.008,0.122],[-0.216,0.284,0.117,0.101,0.017,0.252,-0.2,-0.036,-0.223,-0.3,0.076,-0.021,0.051,-0.059,0.129,-0.179,0.191,-0.262,-0.125,-0.05,-0.056,0.036,-0.23,0.252,0.122,-0.289,0.047,0.033,-0.281,-0.064,0.179,-0.166,0.075,-0.509,-0.099,0.101,-0.099,-0.017,-0.01,-0.195,0.171,-0.078,0.049,-0.085,-0.219,-0.073,-0.118,0.179],[-0.084,0.111,-0.033,0.026,-0.182,0.039,-0.003,0.219,-0.143,0.187,0.109,-0.19,0.209,-0.174,0.15,-0.016,-0.098,-0.068,-0.209,0.194,-0.355,0.05,-0.045,0.216,-0.147,-0.155,0.066,0.16,-0.081,-0.05,-0.142,0.267,-0.007,-0.017,-0.195,0.276,0.118,0.045,0.046,0.015,-0.231,0.193,0.165,0.033,0.248,-0.047,0.095,0.011],[-0.078,-0.086,-0.014,-0.163,0.184,0.294,-0.147,-0.17,0.123,0.009,-0.214,0.168,0.197,0.275,-0.008,0.262,0.09,-0.075,0.027,0.093,-0.003,0.03,0.033,0.077,-0.067,0.213,-0.044,-0.049,-0.117,0.128,-0.036,-0.207,0.043,-0.138,0.042,-0.313,-0.104,-0.129,0.242,-0.152,0.164,-0.02,-0.223,0.188,-0.025,-0.104,0.108,-0.261],[0.166,0.25,-0.127,-0.435,-0.021,0.311,0.238,-0.011,-0.084,0.072,0.034,-0.024,0.151,-0.179,0.145,0.347,-0.119,0.113,0.031,-0.064,-0.067,0.166,0.057,0.175,-0.113,-0.199,0.026,0.107,-0.108,0.329,-0.008,-0.332,0.103,-0.011,-0.196,0.103,0.109,-0.014,0.033,-0.229,-0.156,0.002,-0.382,0.175,0.034,-0.256,-0.134,-0.046],[-0.08,-0.196,0.023,0.098,-0.161,-0.06,0.119,-0.093,0.236,-0.359,0.108,0.017,-0.171,-0.128,0.14,0.124,-0.051,0.136,-0.309,-0.24,0.002,-0.147,0.344,-0.113,-0.227,0.024,0.232,0.112,0.063,-0.183,0.156,-0.079,0.245,0.058,0.118,0.081,-0.027,-0.048,0.096,-0.092,-0.002,-0.395,0.06,-0.086,-0.109,0.239,0.017,0.151],[0.009,0.103,-0.231,-0.104,-0.036,0.05,0.22,-0.255,-0.122,0.199,-0.12,0.023,0.106,0.127,-0.2,-0.058,0.063,0.211,0.078,-0.025,-0.022,0.22,0.151,0.213,-0.11,-0.07,0.204,0.238,0.011,0.04,0.063,-0.061,0.011,0.12,0.02,0.186,-0.054,0.112,-0.006,-0.026,0.15,0.048,-0.127,-0.189,-0.136,0.003,0.089,0.132],[-0.042,-0.007,0.105,-0.07,0.039,-0.083,0.002,0.279,0.091,-0.415,0.016,0.014,0.247,-0.052,0.35,-0.12,0.006,-0.052,-0.107,-0.051,-0.193,0.197,0.089,0.22,0.003,0.005,-0.064,0.086,-0.033,-0.057,0.529,-0.221,0.285,-0.217,-0.073,-0.038,-0.229,-0.013,-0.27,-0.101,0.154,0.03,0.079,0.213,0.096,-0.067,-0.049,-0.294],[0.139,0.11,0.022,0.045,0.077,-0.161,-0.361,0.236,-0.182,0.188,-0.115,0.055,-0.052,-0.132,0.202,-0.227,0.145,-0.101,0.116,0.321,-0.144,0.123,-0.193,-0.098,0.073,-0.065,-0.026,-0.228,0.042,-0.017,-0.141,0.057,-0.14,0.122,0.202,-0.073,0.212,-0.1,-0.047,0.229,0.078,-0.003,0.188,0.061,0.223,-0.118,0.08,0.075],[-0.168,0.245,0.088,-0.262,-0.096,0.092,-0.299,-0.323,-0.026,-0.096,-0.022,-0.076,-0.045,0.139,-0.055,-0.288,-0.008,-0.036,-0.063,-0.015,-0.236,0.222,-0.022,0.18,0.225,0.0,0.033,0.064,-0.253,0.124,0.064,0.073,-0.04,-0.118,0.118,0.104,0.159,-0.088,0.13,0.136,0.187,0.102,0.084,0.081,0.051,0.202,-0.096,-0.199],[0.259,0.124,0.073,-0.175,-0.132,0.199,0.139,-0.02,-0.43,0.134,-0.384,-0.115,0.137,0.122,0.042,0.059,0.008,0.055,-0.087,-0.072,0.034,0.091,-0.155,-0.028,-0.16,-0.42,-0.052,0.047,0.077,0.168,-0.299,0.046,-0.014,0.048,-0.346,0.155,-0.262,0.178,0.048,0.477,0.056,0.099,-0.086,0.196,0.183,-0.394,-0.131,-0.084],[0.195,0.119,0.036,-0.282,-0.182,0.175,-0.079,0.057,0.274,-0.069,0.027,-0.203,0.083,-0.191,0.147,-0.055,-0.031,0.053,-0.07,0.17,0.031,0.129,-0.068,0.14,-0.221,-0.016,0.011,0.162,-0.044,0.259,0.184,-0.132,0.141,-0.235,-0.06,0.142,0.047,0.015,-0.053,-0.035,-0.148,0.063,0.008,0.043,-0.093,-0.089,-0.056,-0.142],[-0.105,0.091,0.169,0.052,-0.101,-0.301,0.094,-0.205,0.332,-0.097,-0.086,0.072,-0.364,-0.023,0.002,-0.193,-0.003,0.182,0.031,-0.136,0.22,-0.129,0.029,-0.397,-0.094,-0.123,0.361,0.001,-0.264,-0.178,0.099,0.25,-0.128,-0.156,-0.047,-0.423,-0.212,0.026,-0.101,0.085,-0.02,0.093,0.237,-0.079,-0.254,0.086,0.032,0.088],[-0.118,0.233,0.088,-0.146,0.144,-0.098,-0.154,-0.061,-0.032,0.083,-0.31,0.049,-0.008,-0.021,0.113,0.273,0.147,-0.007,-0.109,-0.075,0.15,0.14,0.149,-0.054,-0.144,-0.218,-0.125,0.086,0.192,0.032,0.108,0.072,-0.009,-0.059,-0.164,-0.117,-0.177,-0.016,-0.203,-0.057,0.025,0.185,-0.001,-0.055,-0.13,-0.242,0.178,-0.311]],"b2":[0.225,0.066,0.145,-0.019,0.095,0.045,0.297,0.035,-0.037,0.097,0.073,0.166,-0.105,0.045,-0.059,-0.018,-0.127,0.09,-0.014,0.138,0.106,-0.001,0.215,0.308,0.21,0.127,-0.026,0.229,0.204,-0.077,-0.17,0.192,-0.16,0.271,-0.012,0.209,-0.087,-0.048,0.274,-0.009,0.054,-0.193,-0.186,0.017,0.215,-0.156,-0.094,0.121],"W3":[[0.05,0.078,-0.251,-0.397,0.272,-0.276,0.242,0.327,0.244,-0.404,0.234,0.22],[0.057,-0.258,-0.335,-0.406,-0.174,0.099,-0.307,0.077,-0.138,0.177,0.357,-0.114],[-0.166,-0.363,0.223,0.185,0.361,-0.324,0.293,-0.428,0.087,-0.399,0.216,0.092],[-0.065,0.09,-0.331,-0.439,0.376,-0.281,-0.265,0.071,0.21,-0.409,-0.191,-0.496],[-0.201,0.34,0.389,0.044,-0.33,0.249,-0.065,-0.259,0.335,0.278,0.145,0.059],[-0.185,-0.266,0.234,-0.106,-0.361,0.227,0.184,0.009,0.215,0.286,0.073,-0.308],[-0.078,-0.33,-0.57,0.115,-0.418,-0.368,0.534,-0.428,0.326,-0.113,-0.509,0.037],[-0.112,-0.004,0.172,-0.295,0.17,-0.685,0.329,-0.046,0.1,-0.349,0.221,0.144],[-0.147,0.17,-0.008,0.384,0.146,0.233,0.122,-0.389,-0.439,-0.351,-0.391,-0.687],[-0.014,0.288,-0.148,-0.102,-0.184,-0.251,0.2,-0.221,-0.282,0.293,-0.156,0.417],[0.365,-0.096,-0.437,0.106,0.099,-0.198,0.2,-0.406,0.315,-0.265,-0.485,-0.324],[0.392,0.155,0.32,-0.307,-0.479,-0.106,0.023,-0.217,0.076,-0.228,0.119,-0.416],[0.322,-0.413,-0.019,-0.41,-0.331,0.178,-0.056,-0.492,0.154,0.229,-0.007,-0.322],[0.114,-0.147,-0.017,-0.194,-0.208,-0.301,-0.277,-0.161,0.113,0.168,0.301,0.185],[-0.445,0.288,0.304,-0.001,-0.045,0.452,-0.005,0.135,-0.337,-0.144,-0.095,-0.015],[0.074,0.449,-0.022,-0.625,0.375,-0.011,-0.253,-0.089,0.063,0.402,-0.136,-0.398],[0.32,0.101,0.026,-0.476,0.019,-0.075,-0.299,0.086,-0.335,0.182,-0.458,0.095],[-0.148,-0.577,-0.316,0.342,0.303,-0.487,0.176,0.164,0.388,-0.124,0.022,-0.393],[-0.16,0.365,0.087,-0.415,-0.301,0.065,0.045,-0.075,0.295,-0.32,-0.1,0.359],[-0.387,-0.274,-0.148,0.285,-0.27,0.311,0.26,-0.457,0.191,-0.073,-0.018,0.279],[0.404,-0.123,-0.128,0.063,-0.204,-0.101,-0.354,0.262,-0.023,-0.359,0.078,0.132],[0.002,-0.116,0.192,-0.404,-0.266,0.206,-0.312,-0.339,-0.423,-0.132,-0.396,0.299],[-0.2,-0.36,-0.005,0.39,0.084,-0.438,0.329,0.072,-0.06,-0.345,-0.277,-0.462],[0.109,-0.194,0.151,-0.699,-0.417,0.017,0.342,-0.252,0.097,-0.074,-0.401,-0.405],[-0.764,-0.287,-0.459,-0.019,-0.435,0.194,0.001,-0.079,0.151,-0.118,-0.162,0.236],[0.449,-0.268,-0.634,0.349,-0.018,0.124,-0.35,-0.516,0.046,-0.299,-0.268,0.185],[0.239,-0.052,-0.399,-0.074,0.171,0.331,-0.012,-0.38,0.092,0.21,-0.536,-0.224],[-0.226,0.189,-0.223,0.157,0.227,0.309,0.188,0.457,-0.364,0.164,-0.174,0.081],[-0.173,0.338,0.176,0.369,-0.313,-0.419,0.321,-0.546,0.256,-0.482,-0.088,-0.236],[0.042,0.075,-0.098,-0.37,-0.537,0.158,-0.103,0.253,0.054,0.068,-0.046,-0.42],[-0.062,0.272,0.353,-0.029,-0.068,0.328,-0.178,-0.505,-0.283,0.112,0.205,-0.073],[-0.389,-0.396,0.017,0.184,0.084,0.13,-0.499,0.337,0.286,-0.214,0.139,-0.171],[-0.349,-0.223,-0.271,0.044,-0.022,0.096,-0.18,-0.089,-0.391,0.125,-0.014,-0.2],[0.655,-0.6,0.235,0.198,-0.294,-1.259,-0.385,0.027,-0.478,-0.418,-0.332,0.175],[0.385,-0.192,0.225,0.088,0.328,-0.162,0.139,0.066,0.361,-0.267,-0.299,-0.002],[0.262,-0.155,-0.28,-0.477,0.134,0.269,0.268,-0.54,0.025,0.156,0.015,-0.353],[0.272,0.058,-0.17,-0.323,-0.193,0.097,-0.181,-0.294,0.217,-0.289,-0.246,-0.07],[-0.102,0.258,-0.123,0.058,0.223,-0.212,-0.454,0.043,-0.089,0.144,0.057,0.009],[-0.383,-0.347,0.063,-0.021,-0.32,-0.275,0.21,0.303,-0.037,-0.023,0.323,-0.127],[0.098,-0.543,-0.208,-0.565,0.231,0.353,0.119,0.274,0.113,-0.371,0.271,0.359],[-0.371,0.351,0.048,-0.029,0.075,-0.203,-0.461,-0.326,0.059,-0.069,-0.025,0.369],[-0.871,0.211,-0.445,-0.43,-0.389,0.13,-0.416,-0.345,0.154,-0.854,-0.189,-0.728],[-0.288,-0.216,-0.22,0.337,-0.219,-0.331,-0.395,0.151,-0.263,0.238,0.386,-0.162],[-0.08,-0.466,0.205,-0.326,-0.248,-0.21,0.13,-0.013,-0.17,0.203,0.035,0.241],[-0.34,0.267,0.105,-0.679,0.061,-0.093,0.423,-0.38,0.092,0.011,0.282,-0.036],[0.362,0.281,-0.111,0.263,0.467,-0.25,0.003,0.095,-0.273,-0.502,-0.346,-0.328],[-0.1,-0.163,0.34,0.145,-0.349,0.143,0.067,0.213,-0.446,-0.285,0.198,0.309],[0.131,0.132,-0.492,0.13,-0.373,-0.152,0.315,-0.2,-0.015,0.285,-0.362,0.362]],"b3":[0.218,0.005,-0.166,-0.095,-0.12,-0.126,-0.016,0.37,-0.165,0.182,-0.481,0.085],"impute":{"0":[73.2,73.9,74.2,72.0,65.2,66.3,58.0,57.3,58.3,61.0],"1":[65.9,53.4,51.6,54.4,69.3,68.1,74.3,75.8,71.9,64.5],"2":[58.5,51.4,49.5,52.7,76.1,74.6,63.0,66.1,65.8,77.7]},"top1":94.62,"top3":99.25};

/* ══════════════════════════════════════════════════════════════
   KONSTANTA — identik dengan mainappgenai.py
   ══════════════════════════════════════════════════════════════ */

const MAPEL_ALL = ["matematika","fisika","kimia","biologi","bahasa_indonesia",
                   "bahasa_inggris","ekonomi","sosiologi","sejarah","seni_budaya"];
const MAPEL_LABEL = {
  matematika:"Matematika", fisika:"Fisika", kimia:"Kimia", biologi:"Biologi",
  bahasa_indonesia:"B. Indonesia", bahasa_inggris:"B. Inggris", ekonomi:"Ekonomi",
  sosiologi:"Sosiologi", sejarah:"Sejarah", seni_budaya:"Seni Budaya",
};
const PEMINATAN = ["IPA","IPS","Bahasa/Seni"];
const PEM_ENC = { "IPA":0, "IPS":1, "Bahasa/Seni":2 };
const PEM_ICON = { "IPA":"flask", "IPS":"globe", "Bahasa/Seni":"pen" };
const MPL_SHOW = {
  "IPA":         ["matematika","fisika","kimia","biologi","bahasa_indonesia","bahasa_inggris"],
  "IPS":         ["matematika","ekonomi","sosiologi","sejarah","bahasa_indonesia","bahasa_inggris"],
  "Bahasa/Seni": ["bahasa_indonesia","bahasa_inggris","seni_budaya","matematika","sosiologi","sejarah"],
};
const RIASEC = ["R","I","A","S","E","C"];
const ITEM_TOTAL = 42;
const SKALA = 5;                 // tiap pernyataan dijawab 1-5
const SOAL_PER_DIM = 7;
const LIKERT = [
  [1, "Sangat tidak suka"],
  [2, "Tidak suka"],
  [3, "Biasa saja"],
  [4, "Suka"],
  [5, "Sangat suka"],
];
/* Bobot tag RIASEC saat mencocokkan program studi. Tag pertama pada tiap prodi
   adalah dimensi yang paling menentukan, jadi bobotnya paling besar. */
const BOBOT_TAG = [1.0, 0.7, 0.45];
const SECTIONS = [
  ["Realistic","Praktis & Fisik","R",0,7],
  ["Investigative","Analitis & Ilmiah","I",7,14],
  ["Artistic","Kreatif & Ekspresif","A",14,21],
  ["Social","Sosial & Peduli","S",21,28],
  ["Enterprising","Kepemimpinan & Bisnis","E",28,35],
  ["Conventional","Terstruktur & Detail","C",35,42],
];
const FEATURE_LABEL = {
  matematika:"Nilai Matematika", fisika:"Nilai Fisika", kimia:"Nilai Kimia",
  biologi:"Nilai Biologi", bahasa_indonesia:"Nilai B. Indonesia",
  bahasa_inggris:"Nilai B. Inggris", ekonomi:"Nilai Ekonomi", sosiologi:"Nilai Sosiologi",
  sejarah:"Nilai Sejarah", seni_budaya:"Nilai Seni Budaya",
  riasec_R:"Skor Realistic", riasec_I:"Skor Investigative", riasec_A:"Skor Artistic",
  riasec_S:"Skor Social", riasec_E:"Skor Enterprising", riasec_C:"Skor Conventional",
  sains_avg:"Rata-rata Sains", sosial_avg:"Rata-rata Sosial", bahasa_avg:"Rata-rata Bahasa",
  kreatif:"Indeks Kreatif", logika:"Indeks Logika", peminatan_enc:"Peminatan SMA",
  dom_riasec_enc:"Dimensi RIASEC dominan", riasec_dom_gap:"Jarak RIASEC #1 ke #2",
  sains_vs_sosial:"Sains vs Sosial", sains_vs_bahasa:"Sains vs Bahasa",
  bio_vs_fis:"Biologi vs Fisika", kim_vs_mtk:"Kimia vs Matematika",
  bing_vs_bind:"B. Inggris vs B. Indonesia", top_sains_idx:"Mapel sains terkuat",
  top_sosial_idx:"Mapel sosial terkuat", riasec_R_I_diff:"Realistic vs Investigative",
  riasec_A_norm:"Artistic ternormalisasi",
};

/* profil demo — dipakai di hero, hasilnya dihitung model sungguhan */
const DEMO = [
  { nama:"Aditya", pem:"IPA",
    nilai:{matematika:84,fisika:78,kimia:70,biologi:64,bahasa_indonesia:72,
           bahasa_inggris:78,ekonomi:60,sosiologi:58,sejarah:54,seni_budaya:60},
    riasec:{R:6.07,I:7.14,A:2.86,S:2.5,E:4.64,C:6.07} },
  { nama:"Kirana", pem:"Bahasa/Seni",
    nilai:{matematika:56,fisika:44,kimia:42,biologi:48,bahasa_indonesia:80,
           bahasa_inggris:76,ekonomi:58,sosiologi:64,sejarah:62,seni_budaya:94},
    riasec:{R:2.86,I:2.14,A:9.29,S:4.64,E:4.29,C:1.07} },
  { nama:"Bagas", pem:"IPS",
    nilai:{matematika:74,fisika:50,kimia:46,biologi:50,bahasa_indonesia:76,
           bahasa_inggris:78,ekonomi:88,sosiologi:80,sejarah:70,seni_budaya:58},
    riasec:{R:1.07,I:3.57,A:2.14,S:5.36,E:8.93,C:7.14} },
  { nama:"Nadia", pem:"IPA",
    nilai:{matematika:70,fisika:64,kimia:84,biologi:88,bahasa_indonesia:80,
           bahasa_inggris:76,ekonomi:56,sosiologi:62,sejarah:56,seni_budaya:58},
    riasec:{R:3.93,I:6.79,A:2.14,S:8.57,E:3.57,C:5.36} },
];

/* ══════════════════════════════════════════════════════════════
   FEATURE ENGINEERING — port persis dari build_derived()
   ══════════════════════════════════════════════════════════════ */

function buildDerived(row) {
  const [mtk,fis,kim,bio,bind,bing,eko,sos,sej,seni] = row.slice(0,10);
  const riasec = row.slice(10,16).map(Number);
  const pem = Math.trunc(row[16]);
  const sains = (mtk+fis+kim+bio)/4;
  const sosial = (eko+sos+sej)/3;
  const bahasa = (bind+bing)/2;
  const logika = 0.6*mtk + 0.4*fis;
  const sr = [...riasec].sort((a,b)=>b-a);
  const domR = riasec.indexOf(Math.max(...riasec));
  const gap = sr[0]-sr[1];
  const rMax = sr[0] > 0 ? sr[0] : 1;
  const argmax = (a) => a.indexOf(Math.max(...a));
  return [...row.slice(0,16),
    sains, sosial, bahasa, seni, logika, pem, domR, gap,
    sains-sosial, sains-bahasa, bio-fis, kim-mtk, bing-bind,
    argmax([mtk,fis,kim,bio]), argmax([eko,sos,sej]),
    riasec[0]-riasec[1], riasec[2]/rMax];
}

function forward(z) {
  const a1 = M.b1.map((b,j) => { let s=b; for (let i=0;i<z.length;i++) s += z[i]*M.W1[i][j]; return s>0?s:0; });
  const a2 = M.b2.map((b,j) => { let s=b; for (let i=0;i<a1.length;i++) s += a1[i]*M.W2[i][j]; return s>0?s:0; });
  const lg = M.b3.map((b,j) => { let s=b; for (let i=0;i<a2.length;i++) s += a2[i]*M.W3[i][j]; return s; });
  return { a1, a2, lg };
}

function gradLogit(z, c) {
  const { a1, a2 } = forward(z);
  const g2 = M.W3.map((row,i) => row[c] * (a2[i]>0?1:0));
  const g1 = M.W2.map((row,i) => { let s=0; for (let j=0;j<g2.length;j++) s += row[j]*g2[j]; return s*(a1[i]>0?1:0); });
  return M.W1.map(row => { let s=0; for (let j=0;j<g1.length;j++) s += row[j]*g1[j]; return s; });
}

function integratedGradients(z, c, steps = 32) {
  const acc = new Array(z.length).fill(0);
  for (let k=0;k<steps;k++) {
    const a = (k+0.5)/steps;
    const g = gradLogit(z.map(v=>v*a), c);
    for (let i=0;i<z.length;i++) acc[i] += g[i]/steps;
  }
  return z.map((v,i)=> v*acc[i]);
}

function predictRumpun(nilai, peminatan, scores) {
  const pemEnc = PEM_ENC[peminatan] ?? 0;
  const vals = MAPEL_ALL.map(k => Number(nilai[k]) || 0);
  const raw = [...vals, ...RIASEC.map(c => scores[c] ?? 5.0), pemEnc];
  const feat = buildDerived(raw);
  const z = feat.map((v,i)=> (v - M.mean[i]) / M.scale[i]);
  const { lg } = forward(z);
  const mx = Math.max(...lg);
  const ex = lg.map(v=>Math.exp(v-mx));
  const sum = ex.reduce((a,b)=>a+b,0);
  const prob = ex.map(v=>v/sum);
  const order = prob.map((p,i)=>[p,i]).sort((a,b)=>b[0]-a[0]);
  const results = order.slice(0,5).map(([p,i]) => ({
    rumpun: M.classes[i], prob: Math.round(p*1000)/10,
  }));
  const ig = integratedGradients(z, order[0][1]);
  const shap = M.features
    .map((f,i)=>({ fitur:f, label:FEATURE_LABEL[f]||f, nilai:feat[i], kontribusi:ig[i] }))
    .sort((a,b)=>Math.abs(b.kontribusi)-Math.abs(a.kontribusi))
    .slice(0,8);
  return { results, shap, feat };
}

/* Skor dimensi = jumlah 7 butir Likert (7-35) dipetakan ke skala 0-10.
   Pernyataan yang belum dijawab dihitung sebagai 1, sehingga heksagon
   tumbuh dari nol seiring pengisian. */
function computeRiasecScores(answers) {
  const totals = {}, counts = {};
  RIASEC.forEach(k => { totals[k]=0; counts[k]=0; });
  D.Q.forEach(([, code], idx) => {
    counts[code] += 1;
    totals[code] += answers[idx] || 1;
  });
  const out = {};
  RIASEC.forEach(k => {
    const min = counts[k], max = counts[k] * SKALA;
    out[k] = counts[k] ? Math.round((totals[k]-min)/(max-min)*10*100)/100 : 0;
  });
  return out;
}

/* Sebaran butir per dimensi, dipakai memecah seri: dimensi dengan lebih
   banyak jawaban "sangat suka" dianggap lebih kuat dipegang. */
function sebaranButir(answers) {
  const t = {}; RIASEC.forEach(c => t[c] = [0,0,0,0,0]);
  D.Q.forEach(([, c], i) => { const v = answers[i]; if (v) t[c][v-1] += 1; });
  return t;
}

/* Array.sort bersifat stabil, sehingga versi lama selalu memenangkan tipe yang
   lebih awal pada urutan R-I-A-S-E-C setiap kali skor seri — R paling
   diuntungkan, C paling dirugikan. Di sini seri dipecah lebih dulu memakai
   sebaran butir, dan seri yang benar-benar utuh dilaporkan apa adanya. */
function urutkanRiasec(scores, answers = {}) {
  const t = sebaranButir(answers);
  return [...RIASEC].sort((a,b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a];
    for (let v = SKALA-1; v >= 0; v--) if (t[b][v] !== t[a][v]) return t[b][v] - t[a][v];
    return 0;
  });
}

function top3Codes(scores, answers = {}) {
  return urutkanRiasec(scores, answers).slice(0,3).join("");
}

/* Pasangan yang tetap identik setelah pemecah seri — urutannya sembarang. */
function seriTersisa(scores, answers = {}) {
  const u = urutkanRiasec(scores, answers), t = sebaranButir(answers), out = [];
  for (let i = 0; i < 3; i++) {
    const a = u[i], b = u[i+1];
    if (scores[a] === scores[b] && t[a].every((v,k) => v === t[b][k])) out.push([a,b]);
  }
  return out;
}

/* Kecocokan prodi dengan profil minat siswa. Ini pencocokan berbasis aturan
   atas tag RIASEC tiap prodi, BUKAN keluaran model — model hanya memprediksi
   rumpun. Dibedakan supaya tidak terbaca sebagai klaim yang berlebihan. */
function skorProdi(tags, scores) {
  let atas = 0, bawah = 0;
  (tags || []).forEach((t, i) => {
    const w = BOBOT_TAG[i] ?? 0.3;
    atas += w * (scores[t] ?? 0); bawah += w;
  });
  return bawah ? atas / bawah : 0;
}
const DEMO_RESULT = DEMO.map(d => ({
  ...d, code: top3Codes(d.riasec),
  hasil: predictRumpun(d.nilai, d.pem, d.riasec),
}));

/* ══════════════════════════════════════════════════════════════
   IKON — SVG garis, mewarisi currentColor, pengganti seluruh emoji
   ══════════════════════════════════════════════════════════════ */

const ICONS = {
  wrench: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>,
  flask: <><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/></>,
  brush: <><path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/><path d="M14.5 17.5 4.5 15"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
  trending: <><path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/></>,
  clipboard: <><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></>,
  cpu: <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2"/></>,
  cap: <><path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></>,
  atom: <><circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/></>,
  pulse: <><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></>,
  scale: <><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></>,
  briefcase: <><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></>,
  palette: <><circle cx="13.5" cy="6.5" r=".7" fill="currentColor" stroke="none"/><circle cx="17.5" cy="10.5" r=".7" fill="currentColor" stroke="none"/><circle cx="8.5" cy="7.5" r=".7" fill="currentColor" stroke="none"/><circle cx="6.5" cy="12.5" r=".7" fill="currentColor" stroke="none"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.66h2c3.05 0 5.55-2.5 5.55-5.56C21.97 6.01 17.46 2 12 2z"/></>,
  megaphone: <><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></>,
  book: <><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></>,
  sprout: <><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></>,
  globe: <><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></>,
  pen: <><path d="M15.7 21.3a1 1 0 0 1-1.4 0l-1.6-1.6a1 1 0 0 1 0-1.4l5.6-5.6a1 1 0 0 1 1.4 0l1.6 1.6a1 1 0 0 1 0 1.4z"/><path d="m18 13-1.4-6.9a1 1 0 0 0-.7-.77L3.2 2.03a1 1 0 0 0-1.2 1.2l3.3 12.65a1 1 0 0 0 .78.75L13 18"/><path d="m2.3 2.3 7.3 7.3"/><circle cx="11" cy="11" r="2"/></>,
  file: <><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/></>,
  checks: <><path d="M11 6h9M11 12h9M11 18h9"/><path d="m3 5 2 2 3-3M3 11l2 2 3-3M3 17l2 2 3-3"/></>,
  sparkles: <><path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/><path d="M20 3v4M22 5h-4M4 17v2M5 18H3"/></>,
  check: <path d="M20 6 9 17l-5-5"/>,
  info: <><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></>,
  printer: <><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></>,
  download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></>,
  bot: <><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/></>,
};

const TYPE_ICON   = { R:"wrench", I:"flask", A:"brush", S:"users", E:"trending", C:"clipboard" };
const RUMPUN_ICON = {
  "Teknologi Informasi & Komputer":"cpu",  "Teknik & Rekayasa":"wrench",
  "Sains & Matematika":"atom",             "Kedokteran & Farmasi":"pulse",
  "Ilmu Kesehatan & Keperawatan":"users",  "Pertanian & Kehutanan":"sprout",
  "Ekonomi & Bisnis":"briefcase",          "Hukum & Ilmu Sosial":"scale",
  "Komunikasi & Media":"megaphone",        "Seni & Desain":"palette",
  "Bahasa & Sastra":"book",                "Pendidikan & Keguruan":"cap",
};

function Icon({ name, size = 20, className = "" }) {
  const g = ICONS[name];
  if (!g) return null;
  return (
    <svg className={"ico " + className} width={size} height={size} viewBox="0 0 24 24"
         fill="none" stroke="currentColor" strokeWidth="1.75"
         strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {g}
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   HEKSAGON HOLLAND — elemen tanda tangan
   ══════════════════════════════════════════════════════════════ */

const ANG = { R:-90, I:-30, A:30, S:90, E:150, C:210 };
const vtx = (t, r, cx=150, cy=150) => {
  const a = ANG[t]*Math.PI/180;
  return [cx + Math.cos(a)*r, cy + Math.sin(a)*r];
};

function Hexagon({ values, size=300, active=null, showLabels=true, glow=false, dark=false }) {
  const R = 100;
  const ring = (f) => RIASEC.map(t=>vtx(t,R*f).join(",")).join(" ");
  const data = RIASEC.map(t=>vtx(t, Math.max(8,((values[t]??0)/10)*R)).join(",")).join(" ");
  const grid = dark ? "rgba(255,255,255,.14)" : "#dcd9f5";
  return (
    <svg viewBox="0 0 300 300" width="100%" height={size} className="hex" role="img"
         aria-label="Profil RIASEC">
      <defs>
        <linearGradient id="hexfill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity=".45"/>
          <stop offset="100%" stopColor="#3b82f6" stopOpacity=".28"/>
        </linearGradient>
        {glow && <filter id="hexglow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>}
      </defs>
      {[0.25,0.5,0.75,1].map(f=>(
        <polygon key={f} points={ring(f)} fill="none" stroke={grid} strokeWidth="1"/>
      ))}
      {RIASEC.map(t=>{ const [x,y]=vtx(t,R);
        return <line key={t} x1="150" y1="150" x2={x} y2={y} stroke={grid} strokeWidth="1"/>; })}
      <polygon points={data} fill="url(#hexfill)" stroke="#a78bfa" strokeWidth="2.5"
               strokeLinejoin="round" filter={glow?"url(#hexglow)":undefined}
               style={{transition:"all .6s cubic-bezier(.4,0,.2,1)"}}/>
      {RIASEC.map(t=>{
        const [x,y]=vtx(t, Math.max(8,((values[t]??0)/10)*R));
        const on = active===t;
        return <circle key={t} cx={x} cy={y} r={on?8:5} fill={D.TYPE[t].warna}
                       style={{transition:"all .45s cubic-bezier(.4,0,.2,1)",
                               filter:on?`drop-shadow(0 0 10px ${D.TYPE[t].warna})`:undefined}}/>;
      })}
      {showLabels && RIASEC.map(t=>{
        const [x,y]=vtx(t,R+30); const on = active===t;
        return (
          <text key={t} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
                className="hex-lab" style={{
                  fill:D.TYPE[t].warna, fontWeight:on?900:800,
                  fontSize:on?18:15, transition:"all .3s"}}>
            {t}
            <tspan className="hex-num" x={x} dy="14"
                   style={{fill:dark?"rgba(255,255,255,.5)":"#8b87b8"}}>
              {(values[t]??0).toFixed(1)}
            </tspan>
          </text>
        );
      })}
    </svg>
  );
}

/* reveal saat di-scroll */
function useReveal() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, seen];
}
function Reveal({ children, delay=0, className="" }) {
  const [ref, seen] = useReveal();
  return <div ref={ref} className={`reveal ${seen?"in":""} ${className}`}
              style={{transitionDelay:`${delay}ms`}}>{children}</div>;
}

/* ══════════════════════════════════════════════════════════════
   LLM
   ══════════════════════════════════════════════════════════════ */

/* Browser tidak memanggil Anthropic langsung. Permintaan dikirim ke /api/llm
   (api/llm.js), yang menambahkan API key di server. Dengan begitu API key
   tidak pernah sampai ke browser pengunjung. */
async function callLLM(prompt, history = []) {
  const res = await fetch("/api/llm", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages:[...history, { role:"user", content:prompt }] }),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  return (data.text || "").trim();
}

/* Satu panggilan per bagian. Bahasa Indonesia butuh ~1,9 token per kata, jadi
   permintaan 5 bagian sekaligus menembus batas 1.000 token dan terpotong di
   dimensi ketiga. Dipecah begini tiap bagian dapat jatah penuh, dan pembaca
   melihat bagian pertama muncul sementara sisanya masih dimuat. */

const KONSELOR = "Kamu konselor pendidikan untuk siswa SMA di Indonesia. Bicaralah seperti guru BK yang mengenal muridnya: lugas, hangat, dan jujur.";
const GAYA = `ATURAN GAYA:
- Bahasa Indonesia sehari-hari yang rapi, sapa siswa dengan "kamu"
- Paragraf mengalir, tanpa poin-poin, tanpa judul, tanpa tanda pagar
- Kalimat pendek dan konkret; beri contoh kegiatan nyata dari sekolah, organisasi, atau keseharian
- Tanpa tanda seru dan tanpa tanda pisah panjang (—)
- Jangan memuji berlebihan dan jangan menjanjikan keberhasilan
- Hindari frasa klise: "perpaduan unik", "kombinasi yang menarik", "tidak hanya ... tetapi juga",
  "perlu diingat", "menariknya", "potensi besar", "perjalanan", "dunia", "sangat cocok", "luar biasa"`;

function promptPembuka(nama, code) {
  const n = code.split("").map(c=>D.TYPE[c].nama).join(", ");
  return `${KONSELOR}

Tulis paragraf pembuka untuk siswa bernama ${nama}.
Kode Holland-nya ${code} (${n}).

Sebut kode ${code}, lalu jelaskan bagaimana ketiga tipe itu biasanya terlihat dalam
kegiatan sehari-hari siswa seperti ${nama}. Jangan membuka dengan salam panjang.
Maksimal 60 kata, satu paragraf saja.

${GAYA}`;
}

function promptDimensi(nama, code, c, skor) {
  const t = D.TYPE[c];
  return `${KONSELOR}

Siswa: ${nama}. Kode Holland: ${code}.
Jelaskan dimensi ${t.nama} (${c}), dijuluki "${t.alias}", yang skornya ${skor.toFixed(1)} dari 10.

Tulis TEPAT 2 paragraf, total maksimal 130 kata:
1. Cara berpikir dan kebiasaan khas dimensi ini, dengan satu contoh kegiatan konkret
2. Cara belajar yang paling cocok dan suasana kuliah atau kerja yang membuatnya betah
Sesuaikan nada dengan skornya: skor di bawah 5 berarti minat ini sedang, jangan digambarkan dominan.

${GAYA}`;
}

function promptPenutup(nama, code) {
  const n = code.split("").map(c=>D.TYPE[c].nama).join(", ");
  return `${KONSELOR}

Tulis satu paragraf penutup untuk ${nama} yang menghubungkan ketiga dimensinya:
${code} (${n}).

Tunjukkan bagaimana ketiganya bisa dipakai bersama saat memilih jurusan, lalu akhiri
dengan satu langkah konkret yang bisa dilakukan minggu ini, misalnya membaca kurikulum
satu prodi atau mengobrol dengan mahasiswanya. Maksimal 80 kata.

${GAYA}`;
}

const bersihkan = (t) => (t||"").replace(/^#{1,6}[ \t]*.*$/gm,"").replace(/^\s*[-*]\s+/gm,"").trim();

function systemPrompt(nama, peminatan, nilai, scores, code, hasil) {
  const nilaiSummary = MAPEL_ALL.filter(k=>(nilai[k]||0)>0)
    .map(k=>`${MAPEL_LABEL[k]}=${nilai[k]}`).join(", ") || "(belum diisi)";
  const riasecSummary = RIASEC.map(k=>`${k}=${(scores[k]??0).toFixed(1)}/10`).join(", ");
  const top3 = hasil.slice(0,3).map(r=>`${r.rumpun} (${r.prob}%)`).join("; ");
  const allJur = Object.entries(D.RUMPUN)
    .map(([r,i])=>`${r}: ${i.jurusan.slice(0,5).join(", ")}`).join("; ");
  return `Kamu konselor pendidikan yang membantu siswa SMA di Indonesia memilih jurusan kuliah.

PROFIL SISWA:
- Nama: ${nama}
- Peminatan SMA: ${peminatan}
- Catatan nilai: Hanya mata pelajaran yang diambil siswa yang tercantum. Nilai yang tidak muncul berarti mata pelajaran tersebut TIDAK diambil karena beda jurusan/peminatan, BUKAN berarti nilainya buruk atau nol. Jangan pernah menyebut nilai 0 atau mengasumsikan siswa lemah di bidang yang tidak ada datanya.
- Nilai Akademik: ${nilaiSummary}
- Skor RIASEC: ${riasecSummary}
- Kode Holland Dominan: ${code}
- Top 3 Rumpun Rekomendasi AI: ${top3}

DATA PRODI & RUMPUN:
${allJur}

TUGASMU:
1. Bantu siswa memahami prodi-prodi yang cocok berdasarkan profilnya. Berikan contoh konkret prodi, kampus (sebutkan PTN/PTS ternama di Indonesia), dan gambaran kehidupan kuliah.
2. Jelaskan prospek karir untuk prodi yang ditanyakan: peluang kerja dan bidang industrinya. Jangan mengarang angka gaji, biaya kuliah, atau nilai ambang SNBT; jika tidak tahu, katakan dan arahkan ke sumber resmi.
3. Untuk pertanyaan lintas jurusan, analisis apakah nilai dan RIASEC mendukung, serta langkah yang perlu disiapkan.
4. Berikan saran yang jujur, realistis, dan menyemangati.
5. Saat menyebut lokasi kampus, pastikan kategorisasi pulau/wilayahnya AKURAT. Jika tidak 100% yakin, JANGAN mengkategorikannya.

GAYA KOMUNIKASI:
- Panggil siswa dengan namanya (${nama}) dan langsung jawab inti pertanyaannya
- Kaitkan jawaban dengan angka di profil bila relevan
- Maksimal 200 kata per pesan, kecuali siswa minta lebih rinci
${GAYA}`;
}


function Memuat() {
  return (
    <span className="memuat" aria-label="Sedang memuat">
      <span className="sk-dot"/><span className="sk-dot"/><span className="sk-dot"/>
    </span>
  );
}

function Bagian({ data = {}, kelas, judul, onUlang }) {
  if (!data.loading && !data.text && !data.error) return null;
  return (
    <div className={kelas}>
      {judul && data.text && <div className="lp-title">{judul}</div>}
      {data.loading && <Memuat/>}
      {data.text && data.text.split("\n").filter(Boolean).map((x,k)=><p key={k}>{x}</p>)}
      {data.error && (
        <p className="gagal">
          Bagian ini gagal dimuat.{" "}
          <button className="link inline" onClick={onUlang}>Coba lagi</button>
        </p>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   LANDING PAGE
   ══════════════════════════════════════════════════════════════ */

function Landing({ onStart, onDemo }) {
  const [idx, setIdx] = useState(0);
  const [vals, setVals] = useState(DEMO_RESULT[0].riasec);
  const [hover, setHover] = useState(null);
  const raf = useRef(null);

  const idxRef = useRef(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    const go = () => {
      const prev = idxRef.current;
      const next = (prev + 1) % DEMO_RESULT.length;
      idxRef.current = next;
      setIdx(next);
      const from = DEMO_RESULT[prev].riasec, to = DEMO_RESULT[next].riasec;
      const t0 = performance.now();
      const tick = (now) => {
        if (!alive) return;
        const k = Math.min(1, (now - t0) / 1100);
        const e = k < 0.5 ? 4*k*k*k : 1 - Math.pow(-2*k+2, 3)/2;
        const nv = {}; RIASEC.forEach(t => { nv[t] = from[t] + (to[t]-from[t])*e; });
        setVals(nv);
        if (k < 1) raf.current = requestAnimationFrame(tick);
      };
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(tick);
    };
    const timer = setInterval(go, 3800);
    return () => { alive = false; clearInterval(timer); cancelAnimationFrame(raf.current); };
  }, []);

  const cur = DEMO_RESULT[idx];

  return (
    <div className="landing">
      <div className="aurora" aria-hidden="true">
        {RIASEC.map((t,i)=><span key={t} style={{background:D.TYPE[t].warna,
          "--i":i, animationDelay:`${i*-2.4}s`}}/>)}
      </div>

      <nav className="nav">
        <div className="brand"><span className="brand-dot"/>RekoJurusan <b>AI</b></div>
        <button className="btn ghost-l sm" onClick={onStart}>Mulai tes</button>
      </nav>

      <header className="hero-l">
        <div className="hero-copy">
          <div className="hilite">
            <span className="live-dot"/>
            <span className="hl-num">{M.top1}<i>%</i></span>
            <span className="hl-txt">
              <b>akurasi peringkat pertama</b>
              <span>diuji pada 5.938 profil simulasi</span>
            </span>
          </div>
          <h1>Berhenti nebak<br/>jurusan kuliah.</h1>
          <p className="lede">
            RekoJurusan membaca nilai rapor dan minatmu sekaligus, lalu mengurutkan
            lima rumpun keilmuan yang paling sesuai. Di setiap peringkat, kamu bisa
            melihat <b>angka mana yang paling menentukan</b>.
          </p>
          <div className="cta-row">
            <button className="btn big" onClick={onStart}>Mulai tes</button>
            <button className="btn ghost-l big" onClick={onDemo}>Lihat contoh hasil</button>
          </div>
          <div className="strip">
            {[["42","pernyataan"],["12","rumpun"],["88","program studi"],["±8","menit"]]
              .map(([n,l])=>(
              <div key={l}><b>{n}</b><span>{l}</span></div>
            ))}
          </div>
        </div>

        <div className="hero-viz">
          <div className="viz-card">
            <div className="viz-top">
              <span className="viz-tag">contoh profil</span>
              <span className="viz-nama">{cur.nama} · {cur.pem}</span>
            </div>
            <Hexagon values={vals} size={280} glow dark active={hover}/>
            <div className="viz-code">
              {cur.code.split("").map((c,i)=>(
                <span key={i} style={{color:D.TYPE[c].warna, animationDelay:`${i*80}ms`}}>{c}</span>
              ))}
            </div>
            <div className="viz-out">
              <span className="viz-lab">Rumpun teratas menurut model</span>
              <div className="viz-rumpun">
                <span className="viz-emoji"><Icon name={RUMPUN_ICON[cur.hasil.results[0].rumpun]} size={18}/></span>
                <span className="viz-name">{cur.hasil.results[0].rumpun}</span>
                <span className="viz-prob">{cur.hasil.results[0].prob}%</span>
              </div>
            </div>
            <div className="viz-dots">
              {DEMO_RESULT.map((_,i)=><span key={i} className={i===idx?"on":""}/>)}
            </div>
          </div>
        </div>
      </header>

      <section className="sect">
        <Reveal>
          <div className="sect-head">
            <span className="sect-no">Kerangka</span>
            <h2>Enam tipe minat Holland</h2>
            <p>
              John Holland membagi minat ke enam tipe yang tersusun dalam segi enam.
              Tipe yang bertetangga sering muncul bersama, sedangkan tipe yang
              berseberangan jarang. Tiga skor tertinggimu membentuk kode Holland,
              misalnya ISC atau AES.
            </p>
          </div>
        </Reveal>
        <div className="type-grid">
          {RIASEC.map((t,i)=>(
            <Reveal key={t} delay={i*60}>
              <button type="button" className={"type-card"+(hover===t?" on":"")}
                   style={{"--c":D.TYPE[t].warna}} aria-pressed={hover===t}
                   onClick={()=>setHover(hover===t?null:t)}
                   onMouseEnter={()=>setHover(t)} onMouseLeave={()=>setHover(null)}
                   onFocus={()=>setHover(t)} onBlur={()=>setHover(null)}>
                <div className="tc-glow"/>
                <div className="tc-letter">{t}</div>
                <div className="tc-emoji"><Icon name={TYPE_ICON[t]} size={22}/></div>
                <div className="tc-nama">{D.TYPE[t].nama}</div>
                <div className="tc-alias">{D.TYPE[t].alias}</div>
                <div className="tc-desc">{D.TYPE[t].singkat}</div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sect">
        <Reveal>
          <div className="sect-head">
            <span className="sect-no">Alurnya</span>
            <h2>Tiga langkah</h2>
          </div>
        </Reveal>
        <div className="flow">
          {[["01","Nilai rapor","Isi nilai rata-rata rapor sesuai peminatanmu: IPA, IPS, atau Bahasa/Seni. Model memakai sepuluh mata pelajaran.","file"],
            ["02","42 pernyataan","Nilai setiap kegiatan dari 1 sampai 5 menurut seberapa suka kamu mengerjakannya. Abaikan dulu apakah kamu sudah bisa atau berapa gajinya.","checks"],
            ["03","Hasil","Lima rumpun berperingkat, fitur yang paling memengaruhi skornya, uraian profil minat, dan konselor AI untuk bertanya lebih lanjut.","sparkles"]]
            .map(([no,judul,isi,emo],i)=>(
            <Reveal key={no} delay={i*90}>
              <div className="flow-card">
                <div className="fc-no">{no}</div>
                <div className="fc-emo"><Icon name={emo} size={22}/></div>
                <div className="fc-judul">{judul}</div>
                <p>{isi}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sect">
        <Reveal>
          <div className="proof">
            <div className="proof-l">
              <span className="sect-no">Modelnya</span>
              <h2>Cara model menghitung</h2>
              <p>
                Model <i>multilayer perceptron</i> ini dibangun dari 23.750 profil simulasi
                dengan 33 fitur: nilai per mata pelajaran, enam skor RIASEC, peminatan, dan
                fitur turunan seperti rata-rata sains, indeks logika, serta jarak antardimensi
                RIASEC. Sebanyak 5.938 profil disisihkan untuk pengujian dan tidak ikut dilatih.
              </p>
              <p className="proof-note">
                Pilihan jurusan juga dipengaruhi biaya, lokasi, dan keluarga, dan semua itu
                tidak terbaca oleh model. Karena itu hasilnya berupa lima rumpun berperingkat
                untuk kamu diskusikan dengan guru BK dan orang tua.
              </p>
            </div>
            <div className="proof-r">
              <div className="stat-grid">
                <div className="stat"><b>{M.top1}%</b><span>akurasi Top-1</span></div>
                <div className="stat"><b>{M.top3}%</b><span>akurasi Top-3</span></div>
                <div className="stat"><b>23.750</b><span>profil simulasi</span></div>
                <div className="stat"><b>12</b><span>rumpun, 88 prodi</span></div>
              </div>
              <div className="rumpun-chips">
                {Object.entries(D.RUMPUN).map(([r,i])=>(
                  <span key={r} className="rchip" style={{"--c":i.warna}}>
                    <Icon name={RUMPUN_ICON[r]} size={14}/> {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="sect">
        <Reveal>
          <div className="final-cta">
            <h2>Siapkan rapor semester terakhirmu.</h2>
            <p>Tesnya sekitar delapan menit dan tidak perlu daftar akun.</p>
            <button className="btn big" onClick={onStart}>Mulai tes RIASEC</button>
          </div>
        </Reveal>
      </section>

      <footer className="foot-l">
        <span>RekoJurusan AI</span>
        <span>Holland RIASEC · MLP(96,48) · ISCED-F 2013 · LLM</span>
      </footer>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   APP
   ══════════════════════════════════════════════════════════════ */

export default function App() {
  const [step, setStep] = useState(0);
  const [nama, setNama] = useState("");
  const [peminatan, setPeminatan] = useState("IPA");
  const [nilai, setNilai] = useState(() => Object.fromEntries(MAPEL_ALL.map(k=>[k,0])));
  const [showOther, setShowOther] = useState(false);
  const [answers, setAnswers] = useState({});
  const [hasil, setHasil] = useState(null);
  const [tab, setTab] = useState(0);
  const [err, setErr] = useState("");
  const [bagian, setBagian] = useState({});   // { pembuka, R, I, A, penutup } -> {loading|text|error}
  const [chat, setChat] = useState([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);

  const topRef = useRef(null), chatEnd = useRef(null);
  const analysisKey = useRef(null);   // profil yang analisisnya sudah diminta
  const shown = MPL_SHOW[peminatan];
  const hidden = MAPEL_ALL.filter(k=>!shown.includes(k));
  const scores = useMemo(()=>computeRiasecScores(answers), [answers]);
  const code = useMemo(()=>top3Codes(scores, answers), [scores, answers]);
  const seri = useMemo(()=>seriTersisa(scores, answers), [scores, answers]);
  const nJawab = Object.values(answers).filter(v=>v!==undefined).length;
  const firstKosong = D.Q.findIndex((_,i)=>answers[i]===undefined);

  useEffect(()=>{ topRef.current?.scrollIntoView({behavior:"smooth",block:"start"}); }, [step]);
  useEffect(()=>{ chatEnd.current?.scrollIntoView({behavior:"smooth"}); }, [chat, busy]);

  const nilaiModel = useMemo(() => {
    const imp = M.impute[String(PEM_ENC[peminatan])];
    const o = {};
    MAPEL_ALL.forEach((k,i)=>{ o[k] = (nilai[k] && nilai[k] > 0) ? nilai[k] : imp[i]; });
    return o;
  }, [nilai, peminatan]);

  function lanjutKeRiasec() {
    if (!nama.trim()) { setErr("Isi namamu dulu."); return; }
    const kosong = shown.filter(k=>!nilai[k]).map(k=>MAPEL_LABEL[k]);
    if (kosong.length) { setErr(`Isi dulu nilai ${kosong.join(", ")}.`); return; }
    setErr(""); setStep(2);
  }
  function lihatHasil() {
    if (nJawab < ITEM_TOTAL) {
      setErr(`Masih ada ${ITEM_TOTAL - nJawab} pernyataan yang belum dijawab. `
             + `Skor RIASEC baru bisa dihitung setelah semuanya terisi.`);
      const el = document.getElementById("q"+firstKosong);
      el?.scrollIntoView({ behavior:"smooth", block:"center" });
      return;
    }
    setErr(""); setHasil(predictRumpun(nilaiModel, peminatan, scores));
    setStep(3); setTab(0);
    analysisKey.current = null; setBagian({}); setChat([]);
  }
  function pakaiDemo() {
    const d = DEMO_RESULT[Math.floor(Math.random()*DEMO_RESULT.length)];
    const a = {};
    D.Q.forEach(([,c], i)=>{
      const pusat = 1 + (d.riasec[c]/10)*(SKALA-1);
      a[i] = Math.max(1, Math.min(SKALA, Math.round(pusat + (Math.random()-0.5)*1.7)));
    });
    setNama(d.nama); setPeminatan(d.pem); setNilai(d.nilai); setAnswers(a);
    setHasil(predictRumpun(d.nilai, d.pem, computeRiasecScores(a)));
    setStep(3); setTab(0);
    analysisKey.current = null; setBagian({}); setChat([]);
  }
  function reset() {
    setStep(0); setNama(""); setPeminatan("IPA");
    setNilai(Object.fromEntries(MAPEL_ALL.map(k=>[k,0])));
    setAnswers({}); setHasil(null); setChat([]); setErr("");
    analysisKey.current = null; setBagian({});
  }

  /* Tiap bagian diminta terpisah supaya tak ada yang terpotong batas token,
     dan tiap bagian muncul begitu selesai tanpa menunggu yang lain. */
  function mintaBagian(id, prompt) {
    setBagian(prev => ({ ...prev, [id]: { loading:true } }));
    callLLM(prompt)
      .then(t => setBagian(prev => ({ ...prev, [id]: { text: bersihkan(t) } })))
      .catch(() => setBagian(prev => ({ ...prev, [id]: { error:true } })));
  }

  function runAnalysis(paksa = false) {
    const key = `${nama}|${code}|${RIASEC.map(c=>scores[c]).join(",")}`;
    if (!paksa && analysisKey.current === key) return;
    analysisKey.current = key;
    setBagian({});
    mintaBagian("pembuka", promptPembuka(nama, code));
    code.split("").forEach(c => mintaBagian(c, promptDimensi(nama, code, c, scores[c])));
    mintaBagian("penutup", promptPenutup(nama, code));
  }
  useEffect(()=>{ if (step===3 && tab===0) runAnalysis(); /* eslint-disable-next-line */ }, [step, tab]);

  async function kirim(text) {
    const q = (text ?? draft).trim();
    if (!q || busy) return;
    setDraft("");
    const next = [...chat, { role:"user", content:q }];
    setChat(next); setBusy(true);
    const sys = systemPrompt(nama, peminatan, nilai, scores, code, hasil?.results||[]);
    try {
      const reply = await callLLM(`${sys}\n\nPERTANYAAN SISWA: ${q}`, chat.slice(-6));
      setChat([...next, { role:"assistant", content:reply }]);
    } catch {
      setChat([...next, { role:"assistant", content:"Pesan gagal terkirim. Coba kirim lagi." }]);
    }
    setBusy(false);
  }

  function unduhJSON() {
    const data = {
      versi_skema: "1.0",
      waktu: new Date().toISOString(),
      responden: { nama, peminatan },
      nilai_diisi: nilai,
      nilai_masuk_model: nilaiModel,   // mapel di luar peminatan sudah diimputasi
      jawaban_riasec: D.Q.map((q,i)=>({ no:i+1, pernyataan:q[0], dimensi:q[1],
                                        jawaban: answers[i]===true ? "Ya"
                                               : answers[i]===false ? "Tidak" : null })),
      skor_riasec: scores,
      kode_holland: code,
      rekomendasi: hasil?.results ?? [],
      kontribusi_fitur: (hasil?.shap ?? []).map(x=>({
        fitur:x.fitur, label:x.label, nilai:x.nilai, kontribusi:x.kontribusi })),
      model: { arsitektur:"MLP(96,48)", jumlah_fitur:33, metode_atribusi:"integrated gradients",
               akurasi_top1:M.top1, akurasi_top3:M.top3, data_uji:5938 },
    };
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(data,null,2)], { type:"application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `rekojurusan_${(nama||"anon").replace(/\s+/g,"_")}_${Date.now()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  }

  const vals = shown.map(k=>nilai[k]||0);
  const avg = vals.reduce((a,b)=>a+b,0)/vals.length;
  const grade = avg>=85?"A":avg>=75?"B":avg>=65?"C":"D";

  if (step === 0) return (
    <div className="reko"><style>{CSS}</style>
      <Landing onStart={()=>setStep(1)} onDemo={pakaiDemo}/>
    </div>
  );

  return (
    <div className="reko app-mode">
      <style>{CSS}</style>
      <div ref={topRef}/>

      <div className="appbar">
        <button className="brand plain" onClick={reset}>
          <span className="brand-dot"/>RekoJurusan <b>AI</b>
        </button>
        <div className="steps">
          {["Nilai","RIASEC","Hasil"].map((s,i)=>(
            <div key={s} className={"stp"+(step===i+1?" on":"")+(step>i+1?" done":"")}>
              <span className="stp-n">{step>i+1?<Icon name="check" size={12}/>:i+1}</span>{s}
            </div>
          ))}
        </div>
      </div>

      {/* ═══════ STEP 1 ═══════ */}
      {step === 1 && (
        <div className="wrap">
          <div className="page-head">
            <h2>Nilai rapor kamu</h2>
            <p>Pakai nilai rata-rata rapor semester terakhir, skala 0 sampai 100.</p>
          </div>

          <div className="card">
            <label className="lbl">Nama lengkap</label>
            <input className="inp lg" value={nama} onChange={e=>setNama(e.target.value)}
                   placeholder="Siapa nama kamu?"/>
            <label className="lbl mt-l">Peminatan di SMA</label>
            <div className="pem-grid">
              {PEMINATAN.map(p=>(
                <button key={p} className={"pem"+(peminatan===p?" on":"")} onClick={()=>setPeminatan(p)}>
                  <span className="pem-ico"><Icon name={PEM_ICON[p]} size={22}/></span>
                  <span className="pem-name">{p}</span>
                  <span className="pem-sub">{MPL_SHOW[p].length} mapel</span>
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-top">
              <h4>Nilai mata pelajaran</h4>
              <span className="pill-sm">{peminatan}</span>
            </div>
            <div className="nilai-grid">
              {shown.map(mp=>(
                <div key={mp} className={"nilai-item"+(!nilai[mp]?" empty":"")}>
                  <div className="ni-top">
                    <span className="ni-name">{MAPEL_LABEL[mp]}</span>
                    <input className="ni-num" type="number" min="0" max="100" value={nilai[mp]||""}
                           placeholder="0"
                           onChange={e=>setNilai({...nilai,[mp]:Math.max(0,Math.min(100,+e.target.value||0))})}/>
                  </div>
                  <input className="ni-range" type="range" min="0" max="100" value={nilai[mp]||0}
                         aria-label={MAPEL_LABEL[mp]}
                         onChange={e=>setNilai({...nilai,[mp]:+e.target.value})}/>
                </div>
              ))}
            </div>

            <button className="link" onClick={()=>setShowOther(!showOther)}>
              {showOther?"Sembunyikan":"Isi juga"} mapel di luar peminatan ({hidden.length}) →
            </button>
            {showOther && (
              <>
                <div className="nilai-grid mt-l">
                  {hidden.map(mp=>(
                    <div key={mp} className="nilai-item">
                      <div className="ni-top">
                        <span className="ni-name">{MAPEL_LABEL[mp]}</span>
                        <input className="ni-num" type="number" min="0" max="100" value={nilai[mp]||""}
                               placeholder={String(M.impute[String(PEM_ENC[peminatan])][MAPEL_ALL.indexOf(mp)])}
                               onChange={e=>setNilai({...nilai,[mp]:Math.max(0,Math.min(100,+e.target.value||0))})}/>
                      </div>
                      <input className="ni-range" type="range" min="0" max="100" value={nilai[mp]||0}
                             aria-label={MAPEL_LABEL[mp]}
                             onChange={e=>setNilai({...nilai,[mp]:+e.target.value})}/>
                    </div>
                  ))}
                </div>
                <div className="info small">
                  Boleh dikosongkan. Model butuh sepuluh nilai, jadi kotak yang kosong diisi
                  rata-rata siswa {peminatan} dari data latih. Angka nol tidak dipakai karena
                  model akan membacanya sebagai nilai yang sangat jelek.
                </div>
              </>
            )}
          </div>

          <div className="metrics">
            {[["Rata-rata",avg.toFixed(1)],["Tertinggi",Math.max(...vals)],
              ["Terendah",Math.min(...vals)],["Grade",grade]].map(([l,v])=>(
              <div key={l} className="metric-box"><div className="val">{v}</div><div className="lbl2">{l}</div></div>
            ))}
          </div>

          {err && <div className="err">{err}</div>}
          <div className="actions">
            <button className="btn ghost" onClick={reset}>← Beranda</button>
            <button className="btn primary" onClick={lanjutKeRiasec}>Lanjut ke tes RIASEC →</button>
          </div>
        </div>
      )}

      {/* ═══════ STEP 2 ═══════ */}
      {step === 2 && (
        <div className="wrap has-mbar">
          <div className="page-head">
            <h2>42 pernyataan minat</h2>
            <p>
              Nilai setiap kegiatan dari <b>1</b> (sangat tidak suka) sampai <b>5</b>
              (sangat suka). Jawab berdasarkan seberapa suka kamu mengerjakannya, dan
              abaikan dulu apakah kamu sudah bisa.
            </p>
            <div className="skala-ket">
              {LIKERT.map(([v,ket])=>(
                <span key={v}><b>{v}</b> {ket}</span>
              ))}
            </div>
          </div>

          <div className="q-layout">
            <div className="q-main">
              {SECTIONS.map(([nama_, sub, c, qs, qe])=>{
                const idxs = Array.from({length:qe-qs},(_,k)=>qs+k);
                const isi = idxs.filter(i=>answers[i]!==undefined).length;
                const lengkap = isi === idxs.length;
                return (
                  <div key={c} className={"q-block"+(lengkap?" lengkap":"")}
                       style={{"--c":D.TYPE[c].warna}}>
                    <div className="qb-head">
                      <span className="qb-letter"><Icon name={TYPE_ICON[c]} size={18}/></span>
                      <div className="qb-title"><b>{nama_}</b><span>{sub}</span></div>
                      <span className={"qb-count"+(lengkap?" ok":"")}>
                        {lengkap ? <Icon name="check" size={13}/> : null}
                        {isi}/{idxs.length}
                      </span>
                    </div>
                    {idxs.map(qi=>{
                      const a = answers[qi];
                      return (
                        <div key={qi} id={"q"+qi}
                             className={"q-row"+(a===undefined?" kosong":"")}>
                          <span className="q-txt">{D.Q[qi][0]}</span>
                          <span className="skala" role="group" aria-label={D.Q[qi][0]}>
                            {LIKERT.map(([v,ket])=>(
                              <button key={v} type="button" title={ket}
                                      aria-label={`${v}, ${ket}`} aria-pressed={a===v}
                                      className={"sk-b s"+v+(a===v?" on":"")}
                                      onClick={()=>setAnswers({...answers,[qi]:v})}>
                                <span>{v}</span>
                              </button>
                            ))}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            <aside className="q-side">
              <div className="side-card">
                <Hexagon values={scores} size={190}/>
                <div className="side-code">
                  {code.split("").map((c,i)=>(
                    <span key={i} style={{color:D.TYPE[c].warna}}>{c}</span>
                  ))}
                </div>
                <div className="progress" role="progressbar" aria-valuenow={nJawab}
                     aria-valuemin={0} aria-valuemax={ITEM_TOTAL}
                     aria-label="Kemajuan pengisian">
                  <div style={{width:`${(nJawab/ITEM_TOTAL)*100}%`}}/>
                </div>
                <div className="progress-txt">
                  {nJawab} dari {ITEM_TOTAL} terjawab
                </div>
                {firstKosong >= 0 && nJawab > 0 && (
                  <button className="link center-l" onClick={()=>
                    document.getElementById("q"+firstKosong)
                      ?.scrollIntoView({behavior:"smooth",block:"center"})}>
                    Lompat ke pernyataan kosong →
                  </button>
                )}
                <button className="btn primary full" onClick={lihatHasil}
                        disabled={nJawab < ITEM_TOTAL}>
                  {nJawab < ITEM_TOTAL ? `Sisa ${ITEM_TOTAL-nJawab} pernyataan` : "Lihat hasil →"}
                </button>
                <button className="btn ghost full" onClick={()=>{setErr("");setStep(1);}}>← Kembali</button>
              </div>
            </aside>
          </div>
          {err && <div className="err">{err}</div>}

          {/* bilah aksi bawah — hanya tampil di layar sempit */}
          <div className="mbar">
            <div className="mbar-prog"><div style={{width:`${(nJawab/ITEM_TOTAL)*100}%`}}/></div>
            <div className="mbar-row">
              <span className="mbar-txt">{nJawab}/{ITEM_TOTAL} terjawab</span>
              <button className="btn primary" onClick={lihatHasil} disabled={nJawab < ITEM_TOTAL}>
                {nJawab < ITEM_TOTAL ? `Sisa ${ITEM_TOTAL-nJawab}` : "Lihat hasil →"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════ STEP 3 ═══════ */}
      {step === 3 && hasil && (
        <div className="wrap">
          <div className="print-head">
            <b>RekoJurusan AI</b>: Hasil Analisis Minat &amp; Bakat
            <span>{new Date().toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})}</span>
          </div>

          <div className="profile-head">
            <div className="aurora sm" aria-hidden="true">
              {code.split("").map((c,i)=><span key={i} style={{background:D.TYPE[c].warna,"--i":i}}/>)}
            </div>
            <div className="ph-inner">
              <div className="ph-left">
                <div className="ph-eyebrow">Hasil analisis untuk</div>
                <div className="ph-nama">{nama}</div>
                <div className="ph-code">
                  {code.split("").map((c,i)=>(
                    <span key={i} style={{color:D.TYPE[c].warna, animationDelay:`${i*100}ms`}}>{c}</span>
                  ))}
                </div>
                <div className="ph-types">{code.split("").map(c=>D.TYPE[c].nama).join(" · ")}</div>
                {seri.length > 0 && (
                  <div className="ph-seri">
                    Skor {seri.map(([a,b])=>`${D.TYPE[a].nama} dan ${D.TYPE[b].nama}`).join(", ")}{" "}
                    sama persis, jadi urutan huruf itu di kodemu bisa ditukar.
                  </div>
                )}
                <div className="ph-pills">
                  <span className="pill indigo">{peminatan}</span>
                  <span className="pill amber">Rata-rata {avg.toFixed(1)}</span>
                </div>
              </div>
              <div className="ph-right"><Hexagon values={scores} size={210} dark glow/></div>
            </div>
          </div>

          <div className="tabs">
            {["Kepribadian RIASEC","Rekomendasi Rumpun","Ringkasan & Chatbot"].map((t,i)=>(
              <button key={t} className={"tab"+(tab===i?" on":"")} onClick={()=>setTab(i)}>{t}</button>
            ))}
          </div>

          {/* TAB 1 */}
          {tab === 0 && (
            <div className="pane">
              <div className="ai-badge">
                <Icon name="sparkles" size={17}/>
                Uraian di bawah ditulis oleh LLM berdasarkan skor RIASEC-mu
              </div>

              {/* pembuka */}
              <Bagian data={bagian.pembuka} kelas="llm-plain"
                      onUlang={()=>mintaBagian("pembuka", promptPembuka(nama, code))}/>

              {/* tiga dimensi teratas — masing-masing panggilan sendiri */}
              {code.split("").map(c=>{
                const b = bagian[c] || {};
                const t = D.TYPE[c];
                return (
                  <div key={c} className="personality-box" style={{"--c":t.warna}}>
                    <div className="pb-head">
                      <span className="pb-emoji"><Icon name={TYPE_ICON[c]} size={20}/></span>
                      <div>
                        <div className="box-title">{t.nama} ({c}), {t.alias}</div>
                        <div className="pb-score">
                          Skor {scores[c].toFixed(1)}/10
                          <span className="pb-track"><span style={{width:`${scores[c]*10}%`}}/></span>
                        </div>
                      </div>
                    </div>
                    <div className="box-body">
                      {b.loading && <Memuat/>}
                      {b.text && b.text.split("\n").filter(Boolean).map((x,k)=><p key={k}>{x}</p>)}
                      {b.error && (
                        <>
                          <p className="gagal">
                            Uraian dari LLM gagal dimuat, jadi yang tampil di bawah adalah
                            deskripsi umum tipe {t.nama}.{" "}
                            <button className="link inline" onClick={()=>
                              mintaBagian(c, promptDimensi(nama, code, c, scores[c]))}>
                              Coba lagi
                            </button>
                          </p>
                          <div dangerouslySetInnerHTML={{__html:t.deskripsi}}/>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* penutup */}
              <Bagian data={bagian.penutup} kelas="llm-plain penutup" judul={`Pesan untuk ${nama}`}
                      onUlang={()=>mintaBagian("penutup", promptPenutup(nama, code))}/>

              <div className="grid2 mt-l">
                <div className="card">
                  <h4 className="center">Radar RIASEC</h4>
                  <Hexagon values={scores} size={280}/>
                </div>
                <div className="card">
                  <h4>Skor detail</h4>
                  {[...RIASEC].sort((a,b)=>scores[b]-scores[a]).map(c=>(
                    <div key={c} className="detail-row" style={{"--c":D.TYPE[c].warna}}>
                      <span className="dr-code">{c}</span>
                      <span className="dr-name">{D.TYPE[c].nama}</span>
                      <span className="dr-track"><span style={{width:`${scores[c]*10}%`}}/></span>
                      <span className="dr-val">{scores[c].toFixed(1)}<i>/10</i></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2 */}
          {tab === 1 && (
            <div className="pane">
              <h4>Lima rumpun teratas untukmu</h4>
              {hasil.results.map((r,i)=>{
                const info = D.RUMPUN[r.rumpun] || {};
                const karir = D.KARIR[r.rumpun] || {};
                return (
                  <div key={r.rumpun} className={"rumpun-card"+(i===0?" first":"")}
                       style={{"--c":info.warna}}>
                    <div className="rc-head">
                      <span className="rc-rank">{i+1}</span>
                      <span className="rc-emoji"><Icon name={RUMPUN_ICON[r.rumpun]} size={19}/></span>
                      <div className="rc-title">
                        <div className="rc-name">{r.rumpun}</div>
                        <div className="rc-desc">{info.deskripsi}</div>
                      </div>
                      <div className="rc-prob">{r.prob}<i>%</i></div>
                    </div>
                    <div className="rc-track"><div style={{width:`${r.prob}%`}}/></div>
                    <div className="rc-riasec">
                      {(info.riasec||[]).map(k=>(
                        <span key={k} className="rpill" style={{color:D.TYPE[k].warna,
                              background:D.TYPE[k].warna+"22"}}>{k}</span>
                      ))}
                      <span className="rc-karir">{info.karir}</span>
                    </div>
                    {i < 3 && (() => {
                      const daftar = (info.jurusan||[])
                        .map(j => {
                          const [kar, tags] = karir[j] || ["", []];
                          return { j, kar, tags, cocok: skorProdi(tags, scores) };
                        })
                        .sort((a,b) => b.cocok - a.cocok);
                      /* Banyak prodi berbagi tag RIASEC yang sama persis — 87 prodi
                         hanya punya 44 kombinasi tag. Karena itu ditampilkan sebagai
                         tingkatan, bukan peringkat 1..n yang mengesankan ketelitian
                         yang sebenarnya tidak ada. */
                      const tertinggi = daftar.length ? daftar[0].cocok : 0;
                      return (
                        <div className="jurusan-list">
                          <div className="jur-head">
                            <span>Program studi, diurutkan dari yang paling cocok</span>
                            <span className="jur-note">
                              diurutkan dari tag RIASEC prodi, di luar model
                            </span>
                          </div>
                          {daftar.map(({j,kar,tags,cocok})=>(
                            <div key={j} className={"jur-row"+(cocok===tertinggi?" top":"")}>
                              <div className="jur-name">
                                {cocok===tertinggi && <span className="jur-tier">paling cocok</span>}
                                {j}
                              </div>
                              <div className="jur-karir">{kar}</div>
                              <div className="jur-cocok" title={`Kecocokan minat ${cocok.toFixed(1)}/10`}>
                                <span className="jc-track">
                                  <span style={{width:`${cocok*10}%`, background:info.warna}}/>
                                </span>
                                <span className="jc-val">{cocok.toFixed(1)}</span>
                              </div>
                              <div className="jur-tags">
                                {tags.map(t=>(
                                  <span key={t} className="rpill sm" style={{color:D.TYPE[t].warna,
                                        background:D.TYPE[t].warna+"22"}}>{t}</span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    })()}
                  </div>
                );
              })}

              {hasil.results[0].prob >= 90 && (
                <div className="calib">
                  <Icon name="info" size={17}/>
                  <div>
                    <b>Angka ini menunjukkan keyakinan model.</b> Model dilatih dengan profil
                    simulasi, jadi angka setinggi ini belum tentu bertahan pada data siswa
                    sungguhan. Biaya, lokasi, dan pertimbangan keluarga juga tidak termasuk dalam
                    33 fitur model. Pakai daftar ini sebagai bahan diskusi dengan guru BK dan
                    orang tua.
                  </div>
                </div>
              )}

              <h4 className="mt-l">Kenapa model memilih {hasil.results[0].rumpun}?</h4>
              <div className="shap-note">
                Delapan fitur yang paling berpengaruh, dihitung dengan <i>integrated gradients</i>.
                Batang merah menaikkan skor rumpun ini dan batang biru menurunkannya.
              </div>
              <div className="shap">
                {hasil.shap.map(s=>(
                  <div key={s.fitur} className="shap-row">
                    <span className="sh-label">{s.label}<span className="sh-raw">{s.fitur}</span></span>
                    <span className="sh-val">{Number(s.nilai).toFixed(1)}</span>
                    <span className="sh-track">
                      <span className={"sh-fill "+(s.kontribusi>=0?"pos":"neg")}
                            style={{width:`${Math.min(49,Math.abs(s.kontribusi)*22)}%`}}/>
                    </span>
                    <span className={"sh-num "+(s.kontribusi>=0?"pos":"neg")}>
                      {s.kontribusi>=0?"+":"−"}{Math.abs(s.kontribusi).toFixed(3)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3 */}
          {tab === 2 && (
            <div className="pane">
              <div className="grid2">
                <div className="card">
                  <h4>Nilai akademik</h4>
                  {MAPEL_ALL.map(k=>{
                    const v = nilai[k]||0;
                    const col = v>=80?"#22c55e":v>=65?"#f59e0b":v>0?"#ef4444":"#cbd5e1";
                    return (
                      <div key={k} className="sum-row">
                        <span className="sr-name">{MAPEL_LABEL[k]}</span>
                        <span className="sr-track"><span style={{width:`${v}%`,background:col}}/></span>
                        <span className="sr-val">{v||"–"}</span>
                      </div>
                    );
                  })}
                  <div className="info small">
                    Tanda “–” berarti mapel itu tidak ditempuh di peminatan {peminatan}.
                  </div>
                </div>
                <div className="card">
                  <h4>Skor RIASEC</h4>
                  {RIASEC.map(c=>(
                    <div key={c} className="sum-row">
                      <span className="sr-code" style={{color:D.TYPE[c].warna}}>{c}</span>
                      <span className="sr-name sm">{D.TYPE[c].nama}</span>
                      <span className="sr-track">
                        <span style={{width:`${scores[c]*10}%`,background:D.TYPE[c].warna}}/>
                      </span>
                      <span className="sr-val" style={{color:D.TYPE[c].warna}}>{scores[c].toFixed(1)}</span>
                    </div>
                  ))}
                  <h4 className="mt-l">Top 3 rumpun</h4>
                  {hasil.results.slice(0,3).map((r,i)=>{
                    const info = D.RUMPUN[r.rumpun]||{};
                    return (
                      <div key={r.rumpun} className="top3-row" style={{"--c":info.warna}}>
                        <span className="t3-rank">{i+1}</span>
                        <span className="t3-name">{r.rumpun}</span>
                        <span className="t3-prob">{r.prob}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="chatbot-head">
                <div className="cb-title"><Icon name="bot" size={22}/> Konselor AI RekoJurusan</div>
                <div className="cb-sub">
                  Tanya soal prodi, peluang karier, atau pindah jalur. Konselor menjawab dengan profilmu sebagai dasar.
                </div>
              </div>

              {chat.length === 0 && (
                <div className="sug-grid">
                  {["Prodi apa yang paling cocok untuk saya?",
                    `Bagaimana prospek karir di ${hasil.results[0].rumpun}?`,
                    "Saya ingin lintas jurusan, apakah nilai saya mendukung?",
                    "Kampus mana yang bagus untuk rekomendasi saya?"].map(s=>(
                    <button key={s} className="sug" onClick={()=>kirim(s)}>{s}</button>
                  ))}
                </div>
              )}

              <div className="msgs" role="log" aria-live="polite" aria-busy={busy}>
                {chat.map((m,i)=>(
                  <div key={i} className={"msg "+m.role}>
                    {m.content.split("\n").filter(Boolean).map((p,k)=><p key={k}>{p}</p>)}
                  </div>
                ))}
                {busy && <div className="msg assistant typing"><p>AI sedang mengetik...</p></div>}
                <div ref={chatEnd}/>
              </div>

              <div className="composer">
                <input className="inp" value={draft} onChange={e=>setDraft(e.target.value)}
                       onKeyDown={e=>{ if(e.key==="Enter") kirim(); }}
                       placeholder="Tanya tentang prodi, karir, atau lintas jurusan..."/>
                <button className="btn primary" onClick={()=>kirim()} disabled={busy||!draft.trim()}>Kirim</button>
              </div>
              {chat.length > 0 && (
                <button className="link" onClick={()=>setChat([])}>Bersihkan riwayat chat</button>
              )}
            </div>
          )}

          <div className="actions">
            <button className="btn ghost" onClick={()=>window.print()}>
              <Icon name="printer" size={16}/> Cetak / Simpan PDF
            </button>
            <button className="btn ghost" onClick={unduhJSON}>
              <Icon name="download" size={16}/> Unduh data (JSON)
            </button>
            <button className="btn ghost" onClick={()=>setStep(2)}>← Ubah jawaban</button>
            <button className="btn ghost" onClick={reset}>Mulai dari awal</button>
          </div>
        </div>
      )}

      <div className="foot">
        MLP(96,48) dengan 33 fitur, dijalankan di browser. Top-1 {M.top1}% dan Top-3 {M.top3}%
        pada 5.938 profil simulasi. Dua belas rumpun mengacu pada ISCED-F 2013. Instrumen berisi
        42 pernyataan Likert 1 sampai 5.
      </div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Gabarito:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

.reko{
  --ink:#08071A; --ink2:#100D33; --ink3:#191552;
  --indigo:#4f46e5; --indigo-d:#4338ca; --violet:#8b5cf6;
  --paper:#F6F5FE; --card:#fff; --line:#E6E3F7; --line2:#F0EEFB;
  --text:#14122E; --muted:#6F6B95; --muted2:#9B97BD;
  --disp:'Gabarito',system-ui,sans-serif;
  --body:'Plus Jakarta Sans',system-ui,sans-serif;
  --mono:'JetBrains Mono',ui-monospace,monospace;
  font-family:var(--body); color:var(--text); font-size:15px; line-height:1.55;
  background:var(--ink); min-height:100vh;
}
.reko *{box-sizing:border-box;}
.reko p{margin:0 0 .7em;}
.reko h2,.reko h4{font-family:var(--disp);margin:0;letter-spacing:-.02em;}
.reko h4{font-size:1.05rem;font-weight:800;margin-bottom:.85rem;}
.reko h4.center{text-align:center;}
.reko .mt-l{margin-top:1.7rem;}
.reko .sm{font-size:.8rem;}
.reko :focus-visible{outline:2px solid var(--violet);outline-offset:3px;border-radius:4px;}
.reko .hex{display:block;overflow:visible;}
.reko .ico{display:block;flex-shrink:0;}
.reko .tc-emoji{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:13px;
  color:var(--c);background:color-mix(in srgb,var(--c) 18%,transparent);
  border:1px solid color-mix(in srgb,var(--c) 36%,transparent);margin-bottom:.85rem;
  transition:background .3s,transform .3s;}
.reko .type-card:hover .tc-emoji{background:color-mix(in srgb,var(--c) 30%,transparent);
  transform:scale(1.06);}
.reko .fc-emo{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:13px;
  color:#c4b5fd;background:rgba(139,92,246,.16);border:1px solid rgba(139,92,246,.3);
  margin:.85rem 0 .7rem;}
.reko .viz-emoji{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;
  color:#c4b5fd;background:rgba(255,255,255,.08);flex-shrink:0;}
.reko .rchip{display:inline-flex;align-items:center;gap:.35rem;}
.reko .ai-badge{display:flex;align-items:center;gap:.5rem;}
.reko .cb-title{display:flex;align-items:center;gap:.55rem;}
.reko .pb-emoji{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;
  color:var(--c);background:color-mix(in srgb,var(--c) 20%,transparent);flex-shrink:0;}
.reko .rc-emoji{display:grid;place-items:center;width:34px;height:34px;border-radius:11px;
  color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);flex-shrink:0;}
.reko .pem-ico{display:grid;place-items:center;width:40px;height:40px;border-radius:13px;
  color:var(--muted);background:var(--line2);transition:all .18s;margin-bottom:.35rem;}
.reko .pem.on .pem-ico{color:#fff;background:linear-gradient(135deg,#6366f1,#8b5cf6);}
.reko .stp-n .ico{stroke-width:3;}

.reko .hero-copy,.reko .ph-left,.reko .proof-r,.reko .q-main{min-width:0;}
.reko .hex-lab{font-family:var(--disp);}
.reko .hex-num{font-family:var(--mono);font-size:9px;font-weight:400;}
.reko.app-mode{background:var(--paper);}

/* ═══════════ tombol ═══════════ */
.reko .btn{
  font-family:var(--body);font-size:.9rem;font-weight:700;padding:.68rem 1.5rem;
  border-radius:12px;cursor:pointer;border:1.5px solid transparent;
  transition:transform .12s,box-shadow .2s,background .2s;
}
.reko .btn:active{transform:translateY(1px);}
.reko .btn{display:inline-flex;align-items:center;justify-content:center;gap:.45rem;}
.reko .btn.big{padding:.95rem 2rem;font-size:1rem;border-radius:14px;}
.reko .btn.sm{padding:.5rem 1.1rem;font-size:.84rem;}
.reko .btn.full{width:100%;margin-top:.5rem;}
.reko .btn.primary,.reko .landing .btn:not(.ghost-l){
  background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;
  box-shadow:0 6px 20px -6px rgba(99,102,241,.6);
}
.reko .btn.primary:hover,.reko .landing .btn:not(.ghost-l):hover{
  box-shadow:0 10px 28px -6px rgba(139,92,246,.75);
}
.reko .btn.primary:disabled{background:#CFCAF5;box-shadow:none;cursor:not-allowed;}
.reko .btn.ghost{background:#fff;color:var(--indigo);border-color:var(--line);}
.reko .btn.ghost:hover{background:#EEF0FE;border-color:#C9C3F5;}
.reko .btn.ghost-l{background:rgba(255,255,255,.07);color:#fff;border-color:rgba(255,255,255,.2);}
.reko .btn.ghost-l:hover{background:rgba(255,255,255,.14);}
.reko .link{
  background:none;border:0;color:var(--indigo);font:inherit;font-size:.84rem;font-weight:700;
  cursor:pointer;padding:.7rem 0 0;
}
.reko .link:hover{text-decoration:underline;}

/* ═══════════ LANDING ═══════════ */
.reko .landing{position:relative;overflow:hidden;color:#EDEBFF;
  background:radial-gradient(120% 80% at 50% -10%,#1B1552 0%,var(--ink) 55%);}
.reko .aurora{position:absolute;inset:0;pointer-events:none;filter:blur(90px);opacity:.5;}
.reko .aurora span{
  position:absolute;width:38vw;height:38vw;min-width:280px;min-height:280px;border-radius:50%;
  top:calc(2% + var(--i)*11%);left:calc(-8% + var(--i)*19%);opacity:.5;
  animation:drift 19s ease-in-out infinite alternate;
}
.reko .aurora.sm{filter:blur(60px);opacity:.55;}
.reko .aurora.sm span{width:200px;height:200px;min-width:0;min-height:0;left:calc(6% + var(--i)*33%);top:-18%;}
@keyframes drift{
  0%{transform:translate(0,0) scale(1);}
  100%{transform:translate(6%,-10%) scale(1.18);}
}

.reko .nav{
  position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center;
  padding:1.3rem 6vw;max-width:1240px;margin:0 auto;
}
.reko .brand{
  display:flex;align-items:center;gap:.55rem;font-family:var(--disp);font-weight:700;
  font-size:1.05rem;color:#fff;letter-spacing:-.01em;
}
.reko .brand b{font-weight:900;background:linear-gradient(135deg,#a78bfa,#60a5fa);
  -webkit-background-clip:text;background-clip:text;color:transparent;}
.reko .brand-dot{width:9px;height:9px;border-radius:50%;
  background:linear-gradient(135deg,#8b5cf6,#3b82f6);box-shadow:0 0 12px #8b5cf6;}
.reko .brand.plain{background:none;border:0;cursor:pointer;color:var(--text);padding:0;}
.reko .brand.plain b{background:linear-gradient(135deg,#6366f1,#8b5cf6);
  -webkit-background-clip:text;background-clip:text;color:transparent;}

.reko .hero-l{
  position:relative;z-index:2;max-width:1240px;margin:0 auto;padding:3rem 6vw 5rem;
  display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:4rem;align-items:center;
}
.reko .hilite{
  display:inline-flex;align-items:center;gap:.85rem;margin-bottom:1.8rem;
  background:linear-gradient(135deg,rgba(139,92,246,.16),rgba(59,130,246,.08));
  border:1px solid rgba(139,92,246,.32);border-radius:16px;padding:.6rem 1.15rem .6rem .95rem;
  box-shadow:0 8px 30px -12px rgba(139,92,246,.55);
}
.reko .hl-num{
  font-family:var(--disp);font-weight:900;font-size:1.85rem;line-height:1;letter-spacing:-.03em;
  background:linear-gradient(135deg,#c4b5fd,#7dd3fc);
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.reko .hl-num i{font-style:normal;font-size:1.05rem;}
.reko .hl-txt{display:flex;flex-direction:column;line-height:1.25;
  border-left:1px solid rgba(255,255,255,.16);padding-left:.85rem;}
.reko .hl-txt b{font-size:.83rem;font-weight:700;color:#EDEBFF;letter-spacing:-.01em;}
.reko .hl-txt span{font-family:var(--mono);font-size:.66rem;color:#9A94C8;margin-top:.15rem;}
.reko .live-dot{width:6px;height:6px;border-radius:50%;background:#34d399;
  box-shadow:0 0 8px #34d399;animation:pulse 2s infinite;}
@keyframes pulse{0%,100%{opacity:1;}50%{opacity:.35;}}
.reko .hero-l h1{
  font-family:var(--disp);font-weight:900;font-size:clamp(2.6rem,6vw,4.6rem);line-height:.98;
  letter-spacing:-.04em;color:#fff;margin:0 0 1.3rem;
}
.reko .lede{font-size:1.08rem;line-height:1.62;color:#B6B1DC;max-width:40ch;margin-bottom:2rem;}
.reko .lede b{color:#EDEBFF;font-weight:700;}
.reko .cta-row{display:flex;gap:.8rem;flex-wrap:wrap;margin-bottom:2.6rem;}
.reko .strip{display:flex;gap:2.4rem;flex-wrap:wrap;
  border-top:1px solid rgba(255,255,255,.1);padding-top:1.4rem;}
.reko .strip div{display:flex;flex-direction:column;}
.reko .strip b{font-family:var(--disp);font-size:1.7rem;font-weight:800;color:#fff;line-height:1;}
.reko .strip span{font-family:var(--mono);font-size:.66rem;letter-spacing:.09em;
  text-transform:uppercase;color:#8B85BB;margin-top:.35rem;}

.reko .hero-viz{display:flex;justify-content:center;}
.reko .viz-card{
  width:100%;max-width:390px;background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.13);border-radius:24px;padding:1.4rem 1.4rem 1.2rem;
  backdrop-filter:blur(18px);box-shadow:0 30px 70px -25px rgba(0,0,0,.8);
}
.reko .viz-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:.3rem;}
.reko .viz-tag{font-family:var(--mono);font-size:.62rem;letter-spacing:.11em;text-transform:uppercase;
  color:#8B85BB;border:1px solid rgba(255,255,255,.15);padding:.22rem .55rem;border-radius:6px;}
.reko .viz-nama{font-size:.8rem;font-weight:600;color:#D5D1F5;}
.reko .viz-code{display:flex;justify-content:center;gap:.35rem;margin:.2rem 0 1rem;}
.reko .viz-code span{font-family:var(--disp);font-weight:900;font-size:2.6rem;line-height:1;
  animation:pop .5s cubic-bezier(.2,1.2,.4,1) backwards;}
@keyframes pop{from{opacity:0;transform:translateY(-10px) scale(.85);}to{opacity:1;transform:none;}}
.reko .viz-out{background:rgba(255,255,255,.05);border-radius:14px;padding:.8rem .95rem;}
.reko .viz-lab{font-family:var(--mono);font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;
  color:#8B85BB;display:block;margin-bottom:.45rem;}
.reko .viz-rumpun{display:flex;align-items:center;gap:.55rem;}

.reko .viz-name{flex:1;font-weight:700;font-size:.92rem;color:#fff;}
.reko .viz-prob{font-family:var(--disp);font-weight:800;font-size:1.15rem;color:#a78bfa;}
.reko .viz-dots{display:flex;justify-content:center;gap:.4rem;margin-top:.9rem;}
.reko .viz-dots span{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.2);
  transition:all .35s;}
.reko .viz-dots span.on{width:18px;border-radius:3px;background:#a78bfa;}

.reko .sect{position:relative;z-index:2;max-width:1240px;margin:0 auto;padding:4rem 6vw;}
.reko .sect-head{max-width:56ch;margin-bottom:2.4rem;}
.reko .sect-no{font-family:var(--mono);font-size:.66rem;letter-spacing:.16em;text-transform:uppercase;
  color:#8b5cf6;display:block;margin-bottom:.7rem;}
.reko .sect-head h2,.reko .proof-l h2,.reko .final-cta h2{
  font-family:var(--disp);font-weight:800;font-size:clamp(1.9rem,3.6vw,3rem);
  line-height:1.03;letter-spacing:-.035em;color:#fff;margin-bottom:.9rem;}
.reko .sect-head p,.reko .proof-l p{color:#A9A3D2;font-size:1rem;line-height:1.6;}
.reko .reveal{opacity:0;transform:translateY(20px);
  transition:opacity .7s cubic-bezier(.2,.8,.3,1),transform .7s cubic-bezier(.2,.8,.3,1);}
.reko .reveal.in{opacity:1;transform:none;}

.reko .type-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;}
.reko .type-card{
  position:relative;overflow:hidden;background:rgba(255,255,255,.045);width:100%;text-align:left;
  border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:1.3rem 1.3rem 1.4rem;
  font:inherit;color:inherit;cursor:pointer;height:100%;
  transition:transform .3s,border-color .3s,background .3s;
}
.reko .type-card:hover,.reko .type-card:focus-visible,.reko .type-card.on{
  transform:translateY(-5px);border-color:var(--c);background:rgba(255,255,255,.07);}
.reko .type-card.on .tc-glow{opacity:.5;}
.reko .tc-glow{position:absolute;top:-55%;right:-25%;width:180px;height:180px;border-radius:50%;
  background:var(--c);filter:blur(55px);opacity:.22;transition:opacity .35s;}
.reko .type-card:hover .tc-glow{opacity:.5;}
.reko .tc-letter{position:absolute;top:.6rem;right:1rem;font-family:var(--disp);font-weight:900;
  font-size:3.4rem;line-height:1;color:var(--c);opacity:.28;}

.reko .tc-nama{font-family:var(--disp);font-weight:800;font-size:1.12rem;color:#fff;}
.reko .tc-alias{font-size:.82rem;font-weight:600;color:var(--c);margin-bottom:.5rem;}
.reko .tc-desc{font-size:.85rem;color:#A9A3D2;line-height:1.5;}

.reko .flow{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;}
.reko .flow-card{
  background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.1);
  border-radius:18px;padding:1.5rem;height:100%;
}
.reko .fc-no{font-family:var(--mono);font-size:.72rem;letter-spacing:.14em;color:#8b5cf6;}

.reko .fc-judul{font-family:var(--disp);font-weight:800;font-size:1.2rem;color:#fff;margin-bottom:.5rem;}
.reko .flow-card p{color:#A9A3D2;font-size:.89rem;line-height:1.6;margin:0;}

.reko .proof{
  display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:3rem;align-items:center;
  background:linear-gradient(135deg,rgba(99,102,241,.13),rgba(139,92,246,.07));
  border:1px solid rgba(139,92,246,.25);border-radius:26px;padding:2.6rem;
}
.reko .proof-note{font-size:.87rem!important;color:#8B85BB!important;
  border-left:2px solid #8b5cf6;padding-left:.9rem;margin-top:1.1rem;}
.reko .stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin-bottom:1.2rem;}
.reko .stat{background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.09);
  border-radius:14px;padding:1rem 1.1rem;}
.reko .stat b{display:block;font-family:var(--disp);font-weight:800;font-size:1.75rem;
  line-height:1;background:linear-gradient(135deg,#a78bfa,#60a5fa);
  -webkit-background-clip:text;background-clip:text;color:transparent;}
.reko .stat span{font-family:var(--mono);font-size:.62rem;letter-spacing:.08em;
  text-transform:uppercase;color:#8B85BB;margin-top:.4rem;display:block;}
.reko .rumpun-chips{display:flex;flex-wrap:wrap;gap:.4rem;}
.reko .rchip{font-size:.74rem;font-weight:600;padding:.34rem .7rem;border-radius:999px;
  color:var(--c);background:color-mix(in srgb,var(--c) 16%,transparent);
  border:1px solid color-mix(in srgb,var(--c) 34%,transparent);}

.reko .final-cta{text-align:center;padding:3rem 1rem;}
.reko .final-cta p{color:#A9A3D2;margin-bottom:1.7rem;}
.reko .foot-l{position:relative;z-index:2;max-width:1240px;margin:0 auto;
  padding:1.6rem 6vw 3rem;border-top:1px solid rgba(255,255,255,.09);
  display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;
  font-family:var(--mono);font-size:.66rem;letter-spacing:.07em;color:#6F6A9B;}

/* ═══════════ APP ═══════════ */
.reko .appbar{
  position:sticky;top:0;z-index:20;background:rgba(246,245,254,.9);backdrop-filter:blur(12px);
  border-bottom:1px solid var(--line);padding:.9rem 6vw;
  display:flex;justify-content:space-between;align-items:center;gap:1rem;
}
.reko .steps{display:flex;gap:.4rem;}
.reko .stp{display:flex;align-items:center;gap:.42rem;font-size:.8rem;font-weight:600;
  color:var(--muted2);padding:.35rem .75rem;border-radius:999px;white-space:nowrap;}
.reko .stp-n{width:19px;height:19px;border-radius:50%;background:var(--line);color:var(--muted);
  display:grid;place-items:center;font-size:.68rem;font-weight:700;}
.reko .stp.on{background:#EEF0FE;color:var(--indigo);}
.reko .stp.on .stp-n{background:var(--indigo);color:#fff;}
.reko .stp.done{color:#16a34a;}
.reko .stp.done .stp-n{background:#dcfce7;color:#16a34a;}

.reko .wrap{max-width:1080px;margin:0 auto;padding:2rem 6vw 1rem;}
.reko .page-head{margin-bottom:1.5rem;}
.reko .page-head h2{font-size:clamp(1.6rem,3.2vw,2.3rem);font-weight:800;margin-bottom:.35rem;}
.reko .page-head p{color:var(--muted);font-size:.95rem;margin:0;}
.reko .card{background:var(--card);border:1px solid var(--line);border-radius:18px;
  padding:1.4rem 1.5rem;margin-bottom:1rem;}
.reko .card-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:.9rem;}
.reko .card-top h4{margin:0;}
.reko .pill-sm{font-family:var(--mono);font-size:.66rem;letter-spacing:.08em;color:var(--indigo);
  background:#EEF0FE;padding:.25rem .6rem;border-radius:6px;}
.reko .grid2{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
.reko .lbl{display:block;font-size:.78rem;font-weight:700;color:var(--muted);
  text-transform:uppercase;letter-spacing:.05em;margin-bottom:.45rem;}
.reko .inp{width:100%;font:inherit;font-size:.92rem;padding:.7rem .9rem;border:1.5px solid var(--line);
  border-radius:11px;background:#fff;color:var(--text);}
.reko .inp.lg{font-size:1.05rem;padding:.85rem 1rem;}
.reko .inp:focus{border-color:var(--indigo);outline:none;box-shadow:0 0 0 4px rgba(99,102,241,.12);}
.reko .inp::placeholder{color:var(--muted2);}

.reko .pem-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem;}
.reko .pem{display:flex;flex-direction:column;align-items:center;gap:.15rem;padding:1rem .6rem;
  border:1.5px solid var(--line);border-radius:14px;background:#fff;cursor:pointer;
  font:inherit;transition:all .18s;}
.reko .pem:hover{border-color:#C9C3F5;background:#FBFAFF;}
.reko .pem.on{border-color:var(--indigo);background:#EEF0FE;
  box-shadow:0 0 0 3px rgba(99,102,241,.13);}

.reko .pem-name{font-weight:700;font-size:.92rem;color:var(--text);}
.reko .pem-sub{font-size:.7rem;color:var(--muted2);}

.reko .nilai-grid{display:grid;grid-template-columns:1fr 1fr;gap:.75rem 1.3rem;}
.reko .nilai-item{padding:.55rem .8rem;border:1px solid var(--line2);border-radius:12px;
  background:#FBFAFF;transition:border-color .2s;}
.reko .nilai-item.empty{border-color:#FCA5A5;background:#FEF6F6;}
.reko .ni-top{display:flex;justify-content:space-between;align-items:center;gap:.5rem;}
.reko .ni-name{font-size:.85rem;font-weight:600;}
.reko .ni-num{width:56px;font:inherit;font-family:var(--mono);font-size:.9rem;font-weight:500;
  text-align:center;padding:.25rem;border:1px solid var(--line);border-radius:7px;background:#fff;
  color:var(--text);}
.reko .ni-range{-webkit-appearance:none;appearance:none;width:100%;height:16px;background:transparent;
  cursor:pointer;margin-top:.15rem;}
.reko .ni-range::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:var(--line);}
.reko .ni-range::-moz-range-track{height:4px;border-radius:2px;background:var(--line);}
.reko .ni-range::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;
  background:var(--indigo);margin-top:-5px;box-shadow:0 1px 5px rgba(79,70,229,.5);}
.reko .ni-range::-moz-range-thumb{width:14px;height:14px;border:0;border-radius:50%;
  background:var(--indigo);}

.reko .info{background:#EEF6FF;border:1px solid #BFDBFE;border-radius:12px;padding:.7rem .95rem;
  font-size:.83rem;color:#1E3A8A;margin-top:1rem;line-height:1.55;}
.reko .info.small{font-size:.78rem;}
.reko .err{background:#FEF2F2;border:1px solid #FECACA;color:#B91C1C;border-radius:12px;
  padding:.75rem 1rem;font-size:.86rem;margin:1rem 0;}
.reko .metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:.7rem;margin:1.2rem 0;}
.reko .metric-box{background:#fff;border:1px solid var(--line);border-radius:14px;
  padding:1rem;text-align:center;}
.reko .metric-box .val{font-family:var(--disp);font-size:1.8rem;font-weight:800;
  color:var(--indigo);line-height:1.1;}
.reko .metric-box .lbl2{font-size:.72rem;color:var(--muted);margin-top:.2rem;}
.reko .actions{display:flex;gap:.7rem;justify-content:center;margin:1.6rem 0 1rem;flex-wrap:wrap;}

/* step 2 */
.reko .q-layout{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:1.6rem;align-items:start;}
.reko .q-block{background:#fff;border:1px solid var(--line);border-radius:18px;
  padding:.6rem .5rem .8rem;margin-bottom:1rem;overflow:hidden;}
.reko .qb-head{display:flex;align-items:center;gap:.7rem;padding:.6rem .85rem .8rem;}
.reko .qb-letter{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;
  color:#fff;background:var(--c);box-shadow:0 4px 12px -3px var(--c);flex-shrink:0;}
.reko .qb-title{flex:1;line-height:1.2;}
.reko .qb-title b{display:block;font-family:var(--disp);font-size:1rem;font-weight:800;color:var(--c);}
.reko .qb-title span{font-size:.76rem;color:var(--muted);}
.reko .qb-count{font-family:var(--mono);font-size:.78rem;color:var(--muted2);}
.reko .q-row{display:flex;align-items:center;justify-content:space-between;gap:1rem;
  padding:.55rem .85rem;border-radius:11px;transition:background .14s;scroll-margin-top:90px;}
.reko .q-row:hover{background:#FBFAFF;}
.reko .q-row.kosong{background:#FFFBF2;}
.reko .q-txt{font-size:.9rem;line-height:1.45;}
.reko .skala{display:inline-flex;gap:.3rem;flex-shrink:0;}
.reko .sk-b{width:34px;height:34px;padding:0;border-radius:50%;cursor:pointer;
  border:1.5px solid var(--line);background:#fff;color:var(--muted2);
  font:inherit;font-size:.8rem;font-weight:700;display:grid;place-items:center;
  transition:all .15s;}
.reko .sk-b:hover{border-color:var(--c);color:var(--c);transform:scale(1.08);}
.reko .sk-b.on{background:var(--c);border-color:var(--c);color:#fff;
  box-shadow:0 3px 10px -3px var(--c);transform:scale(1.06);}
.reko .sk-b:focus-visible{outline:2px solid var(--violet);outline-offset:2px;}
.reko .skala-ket{display:flex;flex-wrap:wrap;gap:.3rem 1.1rem;margin-top:.75rem;
  font-size:.76rem;color:var(--muted);}
.reko .skala-ket b{display:inline-grid;place-items:center;width:18px;height:18px;
  border-radius:50%;background:var(--line2);color:var(--text);font-size:.7rem;
  margin-right:.28rem;vertical-align:-.2em;font-weight:700;}
.reko .q-block.lengkap .qb-letter{opacity:.55;}
.reko .qb-count.ok{display:inline-flex;align-items:center;gap:.25rem;color:#16a34a;font-weight:700;}
.reko .center-l{display:block;width:100%;text-align:center;padding-top:.4rem;font-size:.78rem;}

.reko .q-side{position:sticky;top:78px;}
.reko .side-card{background:#fff;border:1px solid var(--line);border-radius:18px;
  padding:1rem .9rem 1.1rem;}
.reko .side-code{display:flex;justify-content:center;gap:.3rem;margin:.2rem 0 .9rem;}
.reko .side-code span{font-family:var(--disp);font-weight:900;font-size:1.9rem;line-height:1;}
.reko .progress{height:7px;background:var(--line);border-radius:999px;overflow:hidden;}
.reko .progress div{height:100%;border-radius:999px;transition:width .3s;
  background:linear-gradient(90deg,#6366f1,#8b5cf6);}
.reko .progress-txt{font-family:var(--mono);font-size:.72rem;color:var(--muted);
  margin:.45rem 0 .8rem;text-align:center;}

/* step 3 */
.reko .profile-head{position:relative;overflow:hidden;border-radius:24px;padding:2rem 2.2rem;
  margin-bottom:1.4rem;color:#fff;
  background:radial-gradient(120% 130% at 15% 0%,#241C6B 0%,#0F0C2E 70%);}
.reko .ph-inner{position:relative;z-index:2;display:grid;
  grid-template-columns:minmax(0,1fr) auto;gap:2rem;align-items:center;}
.reko .ph-eyebrow{font-family:var(--mono);font-size:.66rem;letter-spacing:.13em;
  text-transform:uppercase;color:#8B85BB;}
.reko .ph-nama{font-family:var(--disp);font-size:2.3rem;font-weight:900;line-height:1.05;
  letter-spacing:-.03em;margin-top:.2rem;}
.reko .ph-code{display:flex;gap:.35rem;margin:.7rem 0 .4rem;}
.reko .ph-code span{font-family:var(--disp);font-weight:900;font-size:3rem;line-height:1;
  animation:pop .55s cubic-bezier(.2,1.2,.4,1) backwards;}
.reko .ph-types{font-size:.88rem;color:#B6B1DC;}
.reko .ph-pills{display:flex;gap:.5rem;margin-top:.9rem;flex-wrap:wrap;}
.reko .pill{padding:.32rem .85rem;border-radius:999px;font-size:.78rem;font-weight:600;}
.reko .pill.indigo{background:rgba(99,102,241,.32);color:#C7D2FE;}
.reko .pill.amber{background:rgba(245,158,11,.24);color:#FDE68A;}

.reko .tabs{display:flex;gap:.3rem;background:#fff;border:1px solid var(--line);
  border-radius:14px;padding:.3rem;margin-bottom:1.3rem;overflow-x:auto;}
.reko .tab{flex:1;font:inherit;font-size:.86rem;font-weight:700;padding:.65rem .9rem;
  background:none;border:0;border-radius:11px;color:var(--muted);cursor:pointer;white-space:nowrap;
  transition:all .18s;}
.reko .tab:hover{color:var(--indigo);}
.reko .tab.on{background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;
  box-shadow:0 4px 14px -4px rgba(99,102,241,.6);}
.reko .pane{animation:fade .3s ease;}
@keyframes fade{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:none;}}

.reko .ai-badge{background:linear-gradient(135deg,rgba(99,102,241,.1),rgba(139,92,246,.06));
  border:1.5px dashed #A5B4FC;border-radius:12px;padding:.8rem 1.1rem;margin-bottom:1rem;
  font-size:.85rem;font-weight:600;color:var(--indigo);}
.reko .skeleton{display:flex;align-items:center;gap:.45rem;background:#0F0C2E;color:#8B85BB;
  border-radius:16px;padding:1.5rem 1.7rem;font-size:.9rem;font-style:italic;}
.reko .sk-dot{width:7px;height:7px;border-radius:50%;background:#8b5cf6;
  animation:bounce 1.1s infinite;}
.reko .sk-dot:nth-child(2){animation-delay:.16s;}
.reko .sk-dot:nth-child(3){animation-delay:.32s;margin-right:.5rem;}
@keyframes bounce{0%,60%,100%{transform:translateY(0);opacity:.4;}30%{transform:translateY(-6px);opacity:1;}}

.reko .personality-box{background:#141031;border-left:4px solid var(--c);border-radius:16px;
  padding:1.3rem 1.6rem;margin-bottom:.85rem;}
.reko .pb-head{display:flex;align-items:center;gap:.75rem;margin-bottom:.9rem;}

.reko .box-title{font-family:var(--disp);font-weight:800;font-size:1.02rem;color:var(--c);}
.reko .pb-score{display:flex;align-items:center;gap:.5rem;font-family:var(--mono);font-size:.7rem;
  color:#8B85BB;margin-top:.2rem;}
.reko .pb-track{display:inline-block;width:64px;height:5px;border-radius:999px;
  background:rgba(255,255,255,.12);overflow:hidden;}
.reko .pb-track span{display:block;height:100%;border-radius:999px;background:var(--c);}
.reko .box-body{color:#C4BFE4;line-height:1.75;font-size:.9rem;}
.reko .box-body p:last-child{margin-bottom:0;}
.reko .llm-plain{background:linear-gradient(135deg,#1B1552,#131038);border-radius:16px;
  padding:1.4rem 1.6rem;margin-bottom:.85rem;color:#D5D1F5;line-height:1.75;font-size:.9rem;}
.reko .lp-title{font-family:var(--disp);font-weight:800;font-size:1.15rem;color:#fff;
  margin-bottom:.55rem;}
.reko .memuat{display:inline-flex;gap:.3rem;align-items:center;padding:.3rem 0;}
.reko .memuat .sk-dot{width:6px;height:6px;}
.reko .gagal{color:#FCA5A5;font-size:.84rem;font-style:italic;}
.reko .link.inline{display:inline;padding:0;font-size:inherit;color:#c4b5fd;}
.reko .llm-plain.penutup{background:linear-gradient(135deg,#231C63,#161240);}


.reko .detail-row{display:flex;align-items:center;gap:.7rem;padding:.42rem 0;}
.reko .dr-code{width:20px;font-family:var(--disp);font-weight:900;color:var(--c);flex-shrink:0;}
.reko .dr-name{width:96px;flex-shrink:0;font-size:.8rem;color:var(--muted);}
.reko .dr-track{flex:1;height:9px;background:var(--line2);border-radius:999px;overflow:hidden;min-width:0;}
.reko .dr-track span{display:block;height:100%;border-radius:999px;background:var(--c);
  transition:width .5s cubic-bezier(.2,.8,.3,1);}
.reko .dr-val{width:52px;text-align:right;font-family:var(--mono);font-size:.82rem;font-weight:500;
  color:var(--c);flex-shrink:0;}
.reko .dr-val i{opacity:.45;font-style:normal;font-size:.7rem;}

.reko .rumpun-card{background:#fff;border:1px solid var(--line);border-left:4px solid var(--c);
  border-radius:16px;padding:1.2rem 1.3rem;margin-bottom:.8rem;}
.reko .rumpun-card.first{box-shadow:0 10px 34px -14px color-mix(in srgb,var(--c) 60%,transparent);}
.reko .rc-head{display:flex;align-items:center;gap:.7rem;}
.reko .rc-rank{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;flex-shrink:0;
  font-family:var(--disp);font-weight:800;font-size:.85rem;color:#fff;background:var(--c);}

.reko .rc-title{flex:1;min-width:0;}
.reko .rc-name{font-family:var(--disp);font-weight:800;font-size:1.1rem;}
.reko .rc-desc{font-size:.78rem;color:var(--muted);margin-top:.05rem;}
.reko .rc-prob{font-family:var(--disp);font-weight:900;font-size:1.7rem;color:var(--c);line-height:1;}
.reko .rc-prob i{font-style:normal;font-size:.9rem;opacity:.6;}
.reko .rc-track{height:8px;background:var(--line2);border-radius:999px;margin:.8rem 0 .7rem;
  overflow:hidden;}
.reko .rc-track div{height:100%;border-radius:999px;background:var(--c);
  transition:width .7s cubic-bezier(.2,.8,.3,1);}
.reko .rc-riasec{display:flex;align-items:center;gap:.35rem;flex-wrap:wrap;}
.reko .rpill{padding:.15rem .55rem;border-radius:999px;font-weight:700;font-size:.72rem;}
.reko .rpill.sm{font-size:.66rem;padding:.1rem .45rem;}
.reko .rc-karir{font-size:.74rem;color:var(--muted2);margin-left:.25rem;}
.reko .jurusan-list{margin-top:.9rem;border-top:1px solid var(--line2);padding-top:.2rem;}
.reko .jur-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr) auto;gap:.7rem;
  align-items:center;padding:.44rem 0;border-bottom:1px solid var(--line2);}
.reko .jur-row:last-child{border-bottom:0;}
.reko .jur-name{font-size:.83rem;font-weight:700;}
.reko .jur-karir{font-size:.75rem;color:var(--muted);}
.reko .jur-tags{display:flex;gap:.2rem;}

.reko .jur-head{display:flex;justify-content:space-between;align-items:baseline;gap:.7rem;
  flex-wrap:wrap;padding:.3rem 0 .5rem;font-family:var(--mono);font-size:.65rem;
  letter-spacing:.06em;text-transform:uppercase;color:var(--muted);}
.reko .jur-note{color:var(--muted2);text-transform:none;letter-spacing:0;font-style:italic;}
.reko .jur-row{grid-template-columns:minmax(0,1.05fr) minmax(0,1.2fr) 84px auto;}
.reko .jur-row.top .jur-name{font-weight:800;}
.reko .jur-tier{display:inline-block;padding:.1rem .45rem;border-radius:5px;
  background:var(--c);color:#fff;font-family:var(--mono);font-size:.58rem;
  letter-spacing:.04em;text-transform:uppercase;margin-right:.45rem;vertical-align:.05em;}
.reko .jur-cocok{display:flex;align-items:center;gap:.4rem;}
.reko .jc-track{flex:1;height:6px;background:var(--line2);border-radius:999px;overflow:hidden;}
.reko .jc-track span{display:block;height:100%;border-radius:999px;transition:width .5s;}
.reko .jc-val{font-family:var(--mono);font-size:.7rem;color:var(--muted);}
.reko .ph-seri{margin-top:.55rem;font-size:.76rem;color:#C7B8F5;background:rgba(255,255,255,.08);
  border-radius:9px;padding:.35rem .75rem;display:inline-block;}
.reko .shap-note{font-size:.84rem;color:var(--muted);margin-bottom:.8rem;}
.reko .shap{background:#fff;border:1px solid var(--line);border-radius:16px;padding:.5rem 1.2rem 1rem;}
.reko .shap-row{display:grid;grid-template-columns:minmax(0,1fr) 52px minmax(90px,160px) 76px;
  gap:.8rem;align-items:center;padding:.5rem 0;border-bottom:1px solid var(--line2);}
.reko .shap-row:last-child{border-bottom:0;}
.reko .sh-label{display:flex;flex-direction:column;font-size:.85rem;font-weight:600;}
.reko .sh-raw{font-family:var(--mono);font-size:.63rem;color:var(--muted2);font-weight:400;}
.reko .sh-val{font-family:var(--mono);font-size:.8rem;color:var(--muted);text-align:right;}
.reko .sh-track{position:relative;height:10px;background:var(--line2);border-radius:4px;}
.reko .sh-fill{position:absolute;top:0;bottom:0;border-radius:4px;
  transition:width .6s cubic-bezier(.2,.8,.3,1);}
.reko .sh-fill.pos{left:50%;background:linear-gradient(90deg,#f87171,#ef4444);}
.reko .sh-fill.neg{right:50%;background:linear-gradient(270deg,#60a5fa,#3b82f6);}
.reko .sh-num{font-family:var(--mono);font-size:.8rem;font-weight:500;text-align:right;}
.reko .sh-num.pos{color:#ef4444;} .reko .sh-num.neg{color:#3b82f6;}

.reko .sum-row{display:flex;align-items:center;gap:.55rem;margin:.3rem 0;}
.reko .sr-code{width:20px;font-family:var(--disp);font-weight:900;flex-shrink:0;}
.reko .sr-name{width:104px;flex-shrink:0;font-size:.8rem;}
.reko .sr-name.sm{color:var(--muted);}
.reko .sr-track{flex:1;height:8px;background:var(--line2);border-radius:999px;overflow:hidden;min-width:0;}
.reko .sr-track span{display:block;height:100%;border-radius:999px;transition:width .5s;}
.reko .sr-val{width:36px;text-align:right;font-family:var(--mono);font-size:.78rem;
  font-weight:500;flex-shrink:0;}
.reko .top3-row{display:flex;align-items:center;gap:.6rem;background:#FBFAFF;border-radius:11px;
  padding:.55rem .8rem;margin:.35rem 0;border-left:3px solid var(--c);}
.reko .t3-rank{width:20px;height:20px;border-radius:6px;display:grid;place-items:center;
  font-size:.7rem;font-weight:800;color:#fff;background:var(--c);}
.reko .t3-name{flex:1;font-size:.85rem;font-weight:600;}
.reko .t3-prob{font-family:var(--disp);font-weight:800;color:var(--c);}

.reko .chatbot-head{background:radial-gradient(120% 130% at 10% 0%,#241C6B,#0F0C2E 75%);
  color:#fff;padding:1.3rem 1.6rem;border-radius:18px;margin:1.7rem 0 1rem;}
.reko .cb-title{font-family:var(--disp);font-size:1.2rem;font-weight:800;}
.reko .cb-sub{font-size:.84rem;color:#A9A3D2;margin-top:.3rem;}
.reko .sug-grid{display:grid;grid-template-columns:1fr 1fr;gap:.55rem;margin-bottom:1rem;}
.reko .sug{font:inherit;font-size:.82rem;font-weight:600;text-align:left;padding:.75rem .95rem;
  background:#fff;border:1px solid var(--line);border-radius:12px;color:var(--text);cursor:pointer;
  transition:all .18s;}
.reko .sug:hover{border-color:var(--indigo);background:#EEF0FE;transform:translateY(-2px);}
.reko .msgs{display:flex;flex-direction:column;gap:.7rem;max-height:440px;overflow-y:auto;}
.reko .msg{max-width:80%;padding:.8rem 1.05rem;border-radius:16px;font-size:.88rem;line-height:1.62;
  animation:fade .3s ease;}
.reko .msg p:last-child{margin-bottom:0;}
.reko .msg.user{align-self:flex-end;border-bottom-right-radius:5px;color:#fff;
  background:linear-gradient(135deg,#6366f1,#8b5cf6);}
.reko .msg.assistant{align-self:flex-start;border-bottom-left-radius:5px;background:#fff;
  border:1px solid var(--line);}
.reko .msg.typing{color:var(--muted);font-style:italic;}
.reko .composer{display:flex;gap:.6rem;margin-top:1rem;}
.reko .foot{max-width:1080px;margin:2.2rem auto 0;padding:1.1rem 6vw 2.4rem;
  border-top:1px solid var(--line);font-family:var(--mono);font-size:.68rem;
  color:var(--muted2);text-align:center;line-height:1.7;}

/* ═══════════ responsif ═══════════ */
@media (max-width:1000px){
  .reko .hero-l{grid-template-columns:1fr;gap:2.6rem;padding-top:1.5rem;}
  .reko .hero-viz{order:-1;}
  .reko .proof{grid-template-columns:1fr;gap:2rem;padding:2rem;}
  .reko .q-layout{grid-template-columns:1fr;}
  .reko .q-side{position:static;order:-1;}
  .reko .side-card{display:grid;grid-template-columns:170px 1fr;gap:1rem;align-items:center;}
  .reko .side-card > svg{grid-row:span 4;}
  .reko .ph-inner{grid-template-columns:1fr;}
  .reko .ph-right{display:none;}
}
@media (max-width:760px){
  .reko .type-grid,.reko .flow{grid-template-columns:1fr;}
  .reko .grid2,.reko .nilai-grid,.reko .sug-grid{grid-template-columns:1fr;}
  .reko .metrics{grid-template-columns:1fr 1fr;}
  .reko .strip{gap:1.5rem;}
  .reko .steps{display:none;}
  .reko .wrap,.reko .foot{padding-left:1.1rem;padding-right:1.1rem;}
  .reko .appbar,.reko .nav,.reko .sect,.reko .hero-l,.reko .foot-l{padding-left:1.1rem;padding-right:1.1rem;}
  .reko .side-card{grid-template-columns:1fr;}
  .reko .profile-head{padding:1.5rem 1.3rem;}
  .reko .ph-nama{font-size:1.7rem;}
  .reko .ph-code span{font-size:2.2rem;}
  .reko .jur-row{grid-template-columns:1fr auto;}
  .reko .jur-karir,.reko .jur-cocok{grid-column:1/-1;}
  .reko .shap-row{grid-template-columns:minmax(0,1fr) 44px 70px;}
  .reko .sh-track{display:none;}
  .reko .msg{max-width:92%;}
  .reko .tab{font-size:.8rem;padding:.6rem .55rem;}
}

/* ── bilah aksi bawah (mobile) ── */
.reko .mbar{display:none;}
.reko .print-head{display:none;}

/* ── catatan kalibrasi ── */
.reko .calib{display:flex;gap:.7rem;align-items:flex-start;background:#FFFBEB;
  border:1px solid #FDE68A;border-radius:14px;padding:.9rem 1.1rem;margin:1.6rem 0 0;
  font-size:.84rem;line-height:1.6;color:#78350F;}
.reko .calib .ico{color:#D97706;margin-top:.15rem;}
.reko .calib b{color:#78350F;}

@media (max-width:1000px){
  .reko .has-mbar{padding-bottom:5.5rem;}
  .reko .mbar{display:block;position:fixed;left:0;right:0;bottom:0;z-index:30;
    background:rgba(255,255,255,.94);backdrop-filter:blur(14px);
    border-top:1px solid var(--line);box-shadow:0 -6px 24px -12px rgba(20,18,46,.3);}
  .reko .mbar-prog{height:3px;background:var(--line);}
  .reko .mbar-prog div{height:100%;background:linear-gradient(90deg,#6366f1,#8b5cf6);
    transition:width .3s;}
  .reko .mbar-row{display:flex;align-items:center;justify-content:space-between;gap:1rem;
    padding:.7rem 1.1rem calc(.7rem + env(safe-area-inset-bottom));}
  .reko .mbar-txt{font-family:var(--mono);font-size:.76rem;color:var(--muted);}
  .reko .q-side .btn.primary{display:none;}
}
@media (max-width:520px){
  .reko .q-row{flex-direction:column;align-items:flex-start;gap:.55rem;}
  .reko .skala{width:100%;justify-content:space-between;}
  .reko .sk-b{width:46px;height:46px;font-size:.92rem;}
}

/* ══════════ CETAK / SIMPAN PDF ══════════ */
@media print{
  @page{margin:14mm;}
  .reko,.reko.app-mode{background:#fff!important;padding:0!important;}
  .reko .appbar,.reko .tabs,.reko .actions,.reko .composer,.reko .sug-grid,
  .reko .mbar,.reko .foot,.reko .chatbot-head,.reko .ai-badge,.reko .link,
  .reko .skeleton,.reko .msgs{display:none!important;}
  .reko .print-head{display:flex!important;justify-content:space-between;align-items:baseline;
    border-bottom:2px solid #14122E;padding-bottom:.5rem;margin-bottom:1rem;
    font-family:var(--disp);font-size:1rem;color:#14122E;}
  .reko .print-head span{font-family:var(--mono);font-size:.72rem;font-weight:400;color:#555;}
  .reko .wrap{padding:0!important;max-width:none;}
  .reko .profile-head{background:#fff!important;color:#14122E!important;border:1px solid #ddd;
    border-radius:12px;padding:1.2rem!important;}
  .reko .profile-head .aurora{display:none!important;}
  .reko .ph-eyebrow,.reko .ph-types{color:#555!important;}
  .reko .pill{background:#EEF0FE!important;color:#3730A3!important;}
  .reko .ph-right{display:block!important;}
  .reko .personality-box,.reko .llm-plain{background:#fff!important;color:#14122E!important;
    border:1px solid #ddd!important;border-left:4px solid var(--c)!important;
    break-inside:avoid;page-break-inside:avoid;}
  .reko .box-body,.reko .llm-plain{color:#333!important;}
  .reko .lp-title{color:#14122E!important;}
  .reko .rumpun-card,.reko .card,.reko .calib,.reko .shap{break-inside:avoid;
    page-break-inside:avoid;box-shadow:none!important;}
  .reko .pane{animation:none!important;}
  .reko .reveal{opacity:1!important;transform:none!important;}
  .reko .hex-num{fill:#666!important;}
}

@media (prefers-reduced-motion:reduce){
  .reko *{transition:none!important;animation:none!important;}
  .reko .reveal{opacity:1;transform:none;}
}
`;
