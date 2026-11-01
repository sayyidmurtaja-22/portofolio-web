# Visual proyek portofolio

Pembaruan 14 Oktober 2026, dipublikasikan ke `https://murtaja-portofolio.vercel.app`.
Deployment: `dpl_4HArR7upTTzUXgktYxkmxyWQe7An` (READY production).

| Proyek | Gambar | Sumber |
| --- | --- | --- |
| Intelligent Academic Assistant | Home, chat akademik, formulir transkrip kosong | `E:/Kerja/porto/PORTOFOLIO PROYEK WEB DEVELOPMEN(Chatbot).docx` |
| AI Object Detection | Home/riwayat, pengaturan model, pemindaian, hasil hitung | `E:/Kerja/porto/PORTOFOLIO PROYEK WEB DEVELOPMEN2.docx` |
| Desa Wisata Panembangan | Home, destinasi, profil desa, detail dan peta | `E:/Kerja/porto/PORTOFOLIO PROYEK WEB DEVELOPMEN1.docx` |
| Biosfer Saintek | Home, layanan, sejarah perusahaan | `E:/Kerja/porto/PORTOFOLIO PROYEK WEB DEVELOPMENT.docx` |
| Kesatria LMS | Home publik Kesatria Academy, halaman program publik | `https://kesatria.wiratek.id/dashboard` dan `/category/program/Intensive%20Bootcamp`; run `5687f99b-6315-4a6a-944e-aaba6bd464b4` |
| Personal Portfolio | Home, pilihan bahasa dan preview CV | Run produksi `dcb0e8de-556e-4d03-90c5-97251023390e` |
| 3D WebGIS | Peta dan kontrol bangunan, pengaturan ilustrasi banjir | `https://murtaja-webgis3d.vercel.app/`; run `81f701f9-5f7c-46e8-824c-98a61ee579e6` |

20 gambar galeri berada di `frontend/public/projects/`. Gambar dokumen diekstrak
tanpa mengubah pikselnya. Screenshot admin/database chatbot tidak dipublikasikan.
Kesatria memakai halaman publik atas arahan terbaru pengguna; aplikasi/source
perusahaan tidak diubah atau di-deploy. Tautan demo pada kartunya tetap null.
Marine Tech dan AWS Weather mempertahankan gambar sebelumnya. Task Management
dan Mangrove Density mempertahankan kartu sebelumnya karena screenshot yang sesuai
belum tersedia dalam bahan yang diperiksa.

Galeri memakai dialog native, tombol Previous/Next, Escape, navigasi tombol panah,
dan tautan Open full image. Gambar portrait ditampilkan utuh dengan object-contain.
Tema dan tipografi existing dipertahankan; ukuran kontrol minimal 44px untuk sentuhan.

## Verifikasi yang dijalankan

- PASS: build lokal dan Vercel; `git diff --check`.
- PASS: E2E galeri lokal 44 langkah, run `ef726b48-638b-4cae-a182-dda7107e8704`.
- PASS: E2E galeri produksi 44 langkah, run `2f9c8a8f-101b-4650-821d-a4eb5fc941ff`.
- PASS: 22 gambar yang dirujuk kartu/galeri HTTP 200, tipe image, SHA256 sama dengan lokal.
- PASS: JS dan CSS produksi sama dengan hasil build lokal.
- PASS: navigasi mobile dan perubahan bahasa CV produksi 33 langkah pada deployment mobile sebelumnya, run `dcb0e8de-556e-4d03-90c5-97251023390e`.
- Screenshot yang ditinjau memiliki lebar 319px dan 854px; belum ada pengujian menyeluruh seluruh breakpoint/perangkat.
- LSP menolak path proyek di luar workspace E:/Sokudo; build digunakan untuk validasi kompilasi.
- Build melaporkan 12 kerentanan dependency existing (5 moderate, 7 high); tidak ditangani dalam pekerjaan visual ini.

Flow tersimpan di `e2e/portfolio-responsive.yaml` dan `e2e/portfolio-gallery.yaml`.
Salinan runner ada di `E:/Sokudo/e2e/` karena runner tidak menerima path di luar workspace.
Tidak ada commit atau push Git. Claude-mem tidak tersedia; catatan disimpan di memori Sokudo.
