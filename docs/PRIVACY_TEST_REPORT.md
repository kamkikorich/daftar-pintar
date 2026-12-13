# Laporan privasi

Pemeriksaan | Status | Had bukti
---|---|---
Tiada rujukan storan web atau API penghantaran lazim dalam kod aplikasi sendiri | PASS | Pemeriksaan statik terhad tests/dom.mjs
Reset mengosongkan pekerja dan pratonton | PASS | Simulasi DOM
Operasi skrip terbenam tanpa pemuatan pustaka luar | PASS | tests/isolate.mjs dan binaan setempat
Permintaan sebenar dalam pelayar | NOT VERIFIED | Playwright tidak dapat bermula
Storan pelayar, cache navigasi dan muat turun peranti | NOT VERIFIED | Perlu HAT

CSP menyekat connect-src. Ujian rangkaian sebenar masih diperlukan. Jangan gunakan nombor identiti atau dokumen pelanggan. Semak permintaan dalam profil bersih sepanjang import, jana, pratonton, muat turun dan reset. Asingkan permintaan sistem atau extension daripada aplikasi. Hentikan ujian jika ada data meninggalkan peranti. Jangan lampirkan maklumat sensitif dalam bukti.
