# Regresi dua enjin

Poppler 26.12.0 dan MuPDF 1.27.2.3. Setiap render dipadankan dengan rujukan daripada enjin sama. Fail reports/summary.json mengandungi tiga kiraan pertama di bawah. reports/*-qa.json menyediakan dua rekod setiap ujian halaman. Angka tidak termasuk load/save atau keluaran lama.

Borang | PDF | Halaman 300 per enjin | Halaman 600 per enjin | Kesetiaan tindihan
---|---:|---:|---:|---
B1 | 11 | 11 | 7 | PASS
S1 | 11 | 11 | 7 | PASS
B2 | 15 | 19 | 7 | PASS
S2 | 15 | 19 | 7 | PASS
ID | 9 | 9 | 5 | PASS
PA | 9 | 9 | 5 | PASS
DOM | 11 | 11 | 7 | PASS
Jumlah | 81 | 89 | 45 | PASS

268 perbandingan, sifar piksel luar topeng bagi sampel baharu. B1 masih FAIL pada semakan intrinsik tajuk. Tujuh fail reload dan 31 halaman terdahulu turut dibandingkan pada 300 DPI dalam setiap enjin. Untuk PDF lama topeng ialah baseline.json Fasa 1. Kesemua enam salinan Semakan gagal di luar topeng pada tajuk. Tiada perubahan luar bagi 25 halaman contoh terdahulu dan tujuh reload.

## Liputan

- Semua borang menjalani empty, minimum, full, long, address, special, reg, optional dan nocode. full menggunakan medan aktif satu profil. Cabang alternatif diuji berasingan. optional mengekalkan pilihan yang dinyatakan kosong. empty tiada glif langsung.
- B1/S1 menggunakan 20 aksara pendaftaran dan ID 12. PA/DOM tiada medan pendaftaran perusahaan yang sama. B2/S2 mempunyai kepala kod/MyCoID, bukan alamat majikan. Senario yang tiada destinasi berkaitan tidak membuktikan medan itu diuji. Nama panjang ialah 50 aksara. Tarikh dan telefon termasuk dalam profil apabila tersedia.
- B1/S1 menguji Sdn Bhd, Sabah dan lain-lain. DOM menguji profil pasport, kad tempatan dan kontrak lisan. B2/S2 menguji penanda gaji secara sintetik dan 1/10/11/20/21 pekerja dengan 1/1/2/2/3 halaman masing-masing.
- Pada 600 DPI diperiksa halaman pertama full, long, address, special, reg, serta cabang berkaitan sabah, other, local, oral, mark atau row21. Perbandingan meliputi seluruh halaman tersebut. Simpanan 600 DPI terhad kepada crop kritikal. Semua halaman lain turut diuji 300 DPI.

reports/negative.json merekod 12 penolakan mutasi PASS. Antara kawalan ialah perubahan geometri, putaran, pemotongan, koordinat salah, kandungan rasmi, data hilang, tindihan dan bilangan halaman. Pelaksanaan gelung ujian bukan pengganti semakan bebas ke atas baseline.
