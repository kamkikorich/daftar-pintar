# Daftar Pintar PERKESO · aplikasi luar talian

Buka **Daftar-Pintar.html** dalam pelayar moden pada komputer sendiri. Tiada pelayan atau pemasangan diperlukan untuk aplikasi. Gunakan data rekaan sahaja. web/index.html ialah rangka binaan dan tidak boleh dibuka sebagai aplikasi. Panduan di docs/USER_GUIDE.md. Status semasa dalam docs/RELEASE_GATE.md.

## Bina dan semak

Jalankan dalam akar projek. Kebergantungan audit terdahulu masih digunakan. build.py mengambil koordinat daripada project() dalam artifacts/pdf-quality-audit/engine.py tanpa mengubah sumber atau kawalan. web/vendor/bundle.js siap dibundel dengan Bun, pdf-lib 1.17.1, JSZip 3.10.1 dan Lucide 1.8.0. Lihat web/deps.js dan fail lesen setempat. Tidak perlu mendapatkan semula pakej semasa membuka aplikasi.

```bash
bash artifacts/pdf-quality-audit/run.sh
```

Periksa log sebelum meneruskan. Kod 2 khusus bagi persilangan B1 yang diketahui dijangka, kegagalan lain mesti disiasat. Perintah berikut memerlukan Node, LinkeDOM 0.18.13 dan Python dengan kebergantungan audit. Tetapkan LINKEDOM ke laluan mutlak worker.js jika cache pembangunan tiada.

```bash
python build.py
python tests/xlsx.py
node tests/unit.mjs
node tests/isolate.mjs
node tests/dom.mjs
node tests/signature.mjs
python tests/signature.py
node tests/sectionc.mjs
python tests/sectionc.py
python tests/slots.py
python tests/pdf.py
```

Dalam persekitaran ujian dengan Playwright, JSZip dan Chromium dibenarkan, jalankan ujian tambahan ini. CHROME boleh ditetapkan kepada fail boleh laksana Chrome. Pastikan skrip pertama berjaya sebelum membandingkan muat turun.

```bash
node tests/e2e.cjs
python tests/pdf.py desktop
python tests/pdf.py mobile
```

Jangan gantikan keputusan skrip tersebut dengan hasil simulasi DOM. Rekod lama di bawah kekal sebagai sejarah.

---

# Daftar Pintar PERKESO

**Isi Sekali, Jana Pelbagai Borang.** Fasa 1 · [Draf PRD](docs/PRD.md), [prototaip](docs/PDF_PROOF_OF_CONCEPT.md) dan [laporan visual](docs/PDF_VISUAL_TEST_REPORT.md). Mulakan dengan [serahan](HANDOVER.md) dan [penemuan](docs/PROJECT_DISCOVERY.md).

- [Sumber](docs/SOURCE_REGISTER.md) dan [keperluan pendaftaran](docs/REGISTRATION_REQUIREMENTS_MATRIX.md)
- [Inventori](docs/FORM_INVENTORY.md), [forensik](docs/PDF_FORENSIC_ANALYSIS.md) dan [lokasi medan](docs/FORM_FIELD_ANALYSIS.md)
- [Pemetaan](docs/MASTER_FIELD_MAPPING.md), [CSV Excel](docs/FIELD_VALIDATION_MATRIX.csv) dan [keputusan terbuka](docs/OPEN_QUESTIONS.md)
- [Kesetiaan PDF](docs/PDF_FIDELITY_STANDARD.md) dan [ujian cetakan](docs/PRINT_ACCEPTANCE_TEST.md)
- [Privasi](docs/SECURITY_AND_PRIVACY.md), [seni bina](docs/PROPOSED_ARCHITECTURE.md) dan [arahan projek](AGENTS.md)
