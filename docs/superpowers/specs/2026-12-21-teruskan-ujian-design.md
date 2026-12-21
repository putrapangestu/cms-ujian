# Teruskan Ujian (Resume Exam) — Design

## Intent
Admin menekan "Keluar Ujian" di monitoring, siswa otomatis keluar. Client ingin siswa bisa melanjutkan ujiannya tanpa kehilangan jawaban dan dengan sisa waktu yang sama, selama ujian masih berlangsung.

## Goals
- Tombol "Teruskan Ujian" di baris peserta (monitoring) untuk peserta yang di-force-submit.
- Jawaban yang sudah dikerjakan tidak hilang.
- Sisa waktu siswa sama persis dengan saat dikeluarkan (waktu selama keluar tidak terhitung).
- Hanya bisa selama ujian masih berlangsung (`now <= exam.end_date`).

## Non-goals
- Tidak ada status "paused" baru, tidak mengubah arti Keluar Ujian untuk alur lain.
- Tidak menangani siswa yang terputus sendiri (tetap in_progress).

## Constraints
- Sisa waktu dihitung dari `start_time` s/d `end_time` (atau now). Maka jeda dikompensasi dengan menggeser `start_time` maju sebesar `now - end_time`.
- Jawaban di Redis (`exam:{examId}:answers:{userExamId}`) dihapus `cleanupRedisState` saat force submit.

## Approaches
- A. Jeda (status PAUSED + `paused_at`): ditolak, ubah arti Keluar Ujian & perlu skema baru.
- **B. Buka kembali ujian COMPLETED (dipilih)**: perubahan kecil, perilaku Keluar Ujian tetap.
- C. Hanya kirim event ke siswa: ditolak, status COMPLETED tetap menolak siswa.

## Design (B)
1. **Keluar Ujian**: sebelum `cleanupRedisState`, flush jawaban Redis user_exam itu ke `user_answers` (agar tidak hilang).
2. **Endpoint baru** `POST /exam-monitoring/resume` `{user_exam_id}`:
   - Tolak jika status bukan COMPLETED, atau `now > exam.end_date`, atau sisa waktu (`duration` − (end_time − start_time)) <= 0.
   - Transaksi: `status = IN_PROGRESS`, `start_time += (now - end_time)`, `end_time = null`, skor dihitung ulang dari `user_answers`.
   - Emit event `unblock`/`resume` ke `student:{student_id}` ("Silakan lanjutkan ujian").
3. **Monitoring UI**: tombol "Teruskan Ujian" (hijau) di `exam-monitoring.$examId.tsx`, aktif hanya saat `participant.status === 'finished'`, dengan konfirmasi Swal, refresh data setelah sukses.

## Left to the builder
- Cara client siswa masuk kembali setelah event (halaman ujian siswa belum dibaca; perlu dicek apakah `start`/`resume` ujian menerima user_exam IN_PROGRESS).
- Nama event socket persisnya, dan penghitungan ulang skor (reuse logika `finishExam`).
- Test: Pest untuk endpoint resume (ditolak setelah end_date, waktu tergeser benar, jawaban tidak hilang).
