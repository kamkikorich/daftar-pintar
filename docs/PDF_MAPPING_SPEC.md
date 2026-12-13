# Pemetaan PDF · subset prototaip

Koordinat pada render 300 DPI, asal kiri atas selepas putaran. Rect [x,y,kanan,bawah] dalam baseline.json diikuti teks sintetik dan saiz pt. Setiap sel grid mempunyai ruang dalaman 9 px mendatar dan 8 px menegak pada setiap sisi. Ukuran berikut ialah parameter ujian, bukan had sah data.

Borang dan medan | Asal atau julat piksel | Kaedah
---|---|---
B1/S1 H1 | 1423,397 | 20 sel langkah 46.4 × 56. Had bersama konservatif
B1/S1 A1 | 566,644 | 25 × 2 sel langkah 54.55 × 54
B1/S1 A2 | x169, y836/893/950 | 38 sel teruji setiap baris, langkah 56.55. Tiga baris disediakan berasingan
B1/S1 A4 | 582,1540 | 14 sel langkah 56.65, langkau sel keempat untuk sengkang bercetak
B1 A8.1 | 398,1820 atau 1150,1815 dan 1213,1940 | Sdn Bhd atau tunggal dan agensi lain
S1 A8.1 | 398,1990 atau 1207,1955 dan 1207,2069 | Pilihan sama dengan lokasi khusus S1
B2 H1 | 2067,310 | 20 sel, 10 aksara diuji. Kod sahaja dalam contoh
B2 A2/A3 | x328 dan x656 | 14 sel ID, 12 digit ujian. Tarikh lahir 8 digit pada y+54
B2 A4/A5 | x1104 dan x1855 | Nama dan jantina dalam ruang bebas
B2 A7/A8 | x2120 dan x2565 | Tarikh mula 8 digit dan pekerjaan
B2 B4 | 500,2144 hingga 1900,2192 | Nama perusahaan 7 pt pada setiap helaian

B2 menggunakan y 708,816,925,1034,1142,1250,1358,1466,1574,1682. Grid tarikh DDMMYYYY. Semua teks lain Courier 8 pt ASCII. Titik tengah dalam px × 0.24 memberikan pt paparan. Selepas pelarasan lebar dan baseline, tukar (u,v) kepada (u,792−v) bagi potret dan (v,u) dengan putaran teks 90° bagi B2.

Tiada tindihan pada label gaji, tandatangan, cap, pejabat atau mana-mana medan lain. Had grid B1/S1 mengutamakan subset bersama. Liputan sel terakhir, medan lain dan aksara Unicode belum disahkan. Jangan guna semula koordinat pada hash lain.
