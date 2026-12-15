# Pelaksanaan lokal · semakan 2

Mandat baharu meliputi aplikasi statik, empat laluan, pilihan manual tujuh borang, kategori pekerja setiap rekod, pautan identiti, import XLSX, amaran, PDF dan ZIP. Hanya HAT sintetik dibenarkan. Tiada akaun, pelayan data, penghantaran ASSIST atau pengesahan rasmi.

Kriteria penerimaan tambahan ialah perubahan nilai membatalkan semua pratonton lama, satu sumber bait bagi pratonton dan muat turun, import hanya diterima secara sedar serta tiada hubungan luar. Rujuk PILOT_ACCEPTANCE_CHECKLIST untuk penerimaan sebenar. Skop prototaip dalam rekod lama tidak lagi mengehadkan pembangunan tempatan.

---

# Daftar Pintar PERKESO · Draf PRD 1

13 Disember 2026 · Semakan pemilik diperlukan. Skop mandat semasa hanya prototaip PDF.

## Tujuan dan pengguna

Majikan atau wakil menyediakan draf beberapa borang daripada satu set maklumat. Pegawai boleh menyemak hasil cetak. Permohonan, muat naik, kelulusan dan pengesahan akaun kekal di luar produk. Tiada integrasi ASSIST atau pengiraan caruman.

Kemas kini 15 Disember 2026: pilihan tandatangan elektronik (imej) ditambah untuk draf tempatan atas keputusan pemilik. Ia bukan tandatangan digital bertauliah dan belum disahkan untuk penerimaan PERKESO. Lihat docs/DIGITAL_SIGNATURE.md.

## Aliran yang dicadangkan

1. Pilih urusan majikan baru atau tambahan pekerja, jenis entiti, pendaftar, negeri dan jenis pengenalan. Asingkan status pemilik dan status setiap pekerja.
2. Papar set borang calon bersama sumber dan perkara yang belum pasti. Benarkan pemilihan manual. Jangan anggap contoh POC sebagai set rasmi.
3. Isi syarikat dan alamat sekali. Pautkan pemohon atau wakil hanya selepas pengguna mengesahkan orang yang sama. Benarkan hubungan berlainan.
4. Tambah, ubah atau keluarkan pekerja mengikut ID sesi. Paparkan senarai pekerja bagi setiap borang dan jumlah halaman. Tiada campuran waris atau permit antara pekerja.
5. Papar semakan mengikut borang. Bezakan data kosong, amaran rasmi belum disahkan dan teks melimpah. Benarkan draf separa tanpa mencipta nilai.
6. Jana semula daripada versi data terkini, pratonton, muat turun dan cetak. Sediakan padam sesi. Jangan tandakan pendaftaran berjaya.

## Dasar medan untuk keputusan berkumpulan

CSV mempunyai 189 rekod logik, termasuk 30 medan B1. Printed_Required_Marker kekal berasingan. Draft_Blocking ialah NO untuk semua medan data. Submission_Status menunggu pengesahan kecuali ruang pejabat. Tiada jaminan draf diterima ASSIST.

Kumpulan | Bilangan | Tingkah laku cadangan
---|---:|---
Guna semula jika sepadan | 104 | Salin hanya sumber sah bagi peranan, jenis dan tujuan sama. Jika kosong tiada isian
Pilihan | 19 | Faks, telefon rumah, peti surat, beg berkunci dan WDT boleh kosong
Kod belum diperoleh | 5 | Beri peringatan tanpa menyekat draf atau mengganti dengan BRN
Bersyarat | 9 | Semak konteks seperti alamat berlainan atau kontrak lisan
Bintang untuk semakan | 10 | Tiada klasifikasi lain yang lebih khusus. Bintang dalam kumpulan lain juga mesti dipaparkan
Semak jika berkaitan | 19 | PENDING_VERIFICATION, termasuk tanda gaji yang perlu keputusan tersendiri
Selepas cetak | 15 | Simpan ruang tandatangan, cap dan cadangan tarikh manual
Pejabat | 8 | Kecualikan daripada input dan output tindihan

## Penerimaan dan sempadan

- R1. Ubah nama sekali, semua destinasi berkaitan berubah selepas penjanaan semula. Jangan tukar e-mel pemohon apabila e-mel perusahaan berubah.
- R2. Draf tanpa nilai pilihan tidak mengandungi nilai gantian. Semua peringatan berada di luar borang. Jika nilai melebihi ruang, kenal pasti medan dan kekalkan data asal untuk suntingan. Pengguna mesti maklum sebelum nilai dikecualikan.
- R3. Kekalkan semua elemen rasmi. Banding piksel 300 DPI dan geometri setiap halaman. Uji 1, 10, 11 dan 21 pekerja dengan hasil 1, 1, 2 dan 3 halaman B2. Sahkan semula S2 secara berasingan.
- R4. Sasaran web ialah pemprosesan dalam memori pelayar, tanpa pangkalan data, analitik atau pemindahan data keluar. Sebelum rintis uji rangkaian, storan, reset dan pemulihan tab mengikut SECURITY_AND_PRIVACY.
- R5. Sebelum pelepasan sahkan templat, liputan aksara, penjajaran, kaedah lanjutan dan cetakan fizikal. Tiada autoisi kawasan PERKESO walaupun kod diketahui.

Skop terbukti terhad kepada medan dalam PDF_MAPPING_SPEC. Keputusan baki dalam OPEN_QUESTIONS. Kelulusan PRD dan pembangunan web berasingan.
