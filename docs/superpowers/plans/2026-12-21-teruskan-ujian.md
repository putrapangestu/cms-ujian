# Teruskan Ujian Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Admin bisa meneruskan ujian siswa yang sudah di-"Keluar Ujian"-kan, tanpa kehilangan jawaban dan dengan sisa waktu yang sama, selama ujian masih berlangsung.

**Architecture:** Keluar Ujian (`forceSubmit`) meng-flush jawaban Redis ke `finishExam` sebelum Redis dibersihkan. Endpoint baru `POST /exam-monitoring/resume` membuka kembali `UserExam` yang `completed` dengan menggeser `start_time` sebesar lama keluar. Monitoring CMS dapat tombol "Teruskan Ujian".

**Tech Stack:** Laravel (Pest 3, Redis facade), React + TanStack Router + SWR (`useMutationAction`), SweetAlert2.

**Spec:** `cms-ujian/docs/superpowers/specs/2026-12-21-teruskan-ujian-design.md`

## Global Constraints

- Timer siswa = `user_exam.start_time + exam.duration` menit (`_exam/exam/$examId/index.tsx:310`). Jadi sisa waktu dijaga hanya dengan menggeser `start_time`.
- Resume hanya jika `now <= exam.end_date` dan sisa waktu (`duration*60 - (end_time - start_time)` detik) > 0.
- Status `UserExam`: `STATUS_IN_PROGRESS = 'in_progress'`, `STATUS_COMPLETED = 'completed'`.
- Format hash Redis: `exam:{examId}:answers:{userExamId}`, field = `question_id`, value = JSON `{question_option_id, answer, time_spent, ...}`.
- Repo bukan git: lewati langkah commit.

## Deviasi dari spec (sengaja)

- **Tanpa event socket ke siswa.** Siswa sudah diarahkan ke `/user/exam` setelah Keluar Ujian, halaman itu tidak punya socket, dan tombol "Mulai Ujian" di sana sudah masuk ke `/exam/{id}` untuk ujian yang tidak pending. Event hanya ditambah jika diminta.
- **Tanpa hitung ulang skor di resume.** `finishExam` sudah menghitung skor dari jawaban DB+Redis, dan `finishExam` berikutnya menghitung ulang.

## Review Focus

- Resume setelah `exam.end_date` lewat: ditolak 4xx, status tidak berubah.
- Resume user_exam yang belum `completed` (pending/in_progress): ditolak, `start_time` tidak berubah.
- Resume dua kali beruntun: kedua kalinya ditolak (sudah in_progress), `start_time` tidak bergeser dua kali.
- Force submit saat jawaban hanya ada di Redis: jawaban tetap ada di `user_answers` setelah Keluar Ujian.
- Sisa waktu sudah habis saat resume: ditolak.

---

### Task 1: Keluar Ujian tidak menghilangkan jawaban Redis

**Files:**
- Modify: `api-ujian/app/Services/ExamService.php` (tambah method dekat `finishExam`, ~line 900)
- Modify: `api-ujian/app/Http/Controllers/Api/ExamMonitoringController.php:274`
- Test: `api-ujian/tests/Feature/ExamResumeTest.php` (dibuat di sini, dipakai Task 2)

**Interfaces:**
- Produces: `ExamService::collectAnswersForFinish(\App\Models\UserExam $userExam): array` mengembalikan list item `['question_id', 'question_option_id'?, 'answer'?, 'time_spent'?]`, gabungan `user_answers` DB lalu hash Redis (Redis menimpa DB per `question_id`). Tidak menghapus Redis.

- [ ] **Step 1: Tulis test gagal** `it('force submit keeps answers that only exist in redis')`: buat exam + user_exam `in_progress` + soal/opsi, `Redis::hset("exam:{$examId}:answers:{$ueId}", $questionId, json_encode(['question_option_id' => $optionId, 'time_spent' => 5]))`, POST `/api/exam-monitoring/force-submit` sebagai admin. Assert `UserAnswer` untuk `question_id` itu ada dengan `question_option_id = $optionId`. Data dibuat langsung via model (tidak ada factory); kolom wajib ditentukan implementer dari migrasi.
- [ ] **Step 2: Jalankan** `php artisan test --filter=ExamResumeTest` → FAIL (jawaban tidak ada).
- [ ] **Step 3: Implement `collectAnswersForFinish`** dengan logika yang sama dengan `AutoSubmitExams.php:88-129` (DB dulu, lalu `Redis::hgetall`), tanpa `Redis::del`. Di `forceSubmit`, panggil `$examService->finishExam($userExam->exam_id, $userExam->user_id, $examService->collectAnswersForFinish($userExam))`. Jangan ubah `AutoSubmitExams`.
- [ ] **Step 4: Jalankan** `php artisan test --filter=ExamResumeTest` → PASS.

### Task 2: Endpoint resume

**Files:**
- Modify: `api-ujian/app/Services/ExamService.php`
- Modify: `api-ujian/app/Http/Controllers/Api/ExamMonitoringController.php` (method baru + atribut OA seperti `forceSubmit`)
- Modify: `api-ujian/routes/api.php:125-127` (di grup `exam-monitoring`)
- Test: `api-ujian/tests/Feature/ExamResumeTest.php`

**Interfaces:**
- Consumes: Task 1 (jawaban sudah aman di DB setelah force submit).
- Produces: `ExamService::resumeExam(string $userExamId): array` memakai `successResponse`/`errorResponse`, error 400 untuk semua penolakan. Route `POST /exam-monitoring/resume` body `{user_exam_id}` (`exists:user_exams,id`), name `exam-monitoring.resume`, memanggil `resumeExam`.

- [ ] **Step 1: Tulis test gagal** (satu `it` per baris, setiap kasus Review Focus + happy path):
  - `resumes a completed exam and shifts start_time by the paused duration`: `start_time = now-30m`, `end_time = now-10m`, duration 90 → setelah resume `status = in_progress`, `end_time = null`, `start_time` ≈ `now-10m` (toleransi 2 detik), sehingga `duration*60 - start_time.diffInSeconds(now)` ≈ sisa semula (60 menit).
  - `rejects resume after exam end_date`, `rejects resume when status is not completed`, `rejects second resume`, `rejects resume when remaining time is zero`: assert response 400 dan `start_time`/`status` tidak berubah.
- [ ] **Step 2: Jalankan** `php artisan test --filter=ExamResumeTest` → FAIL (route tidak ada).
- [ ] **Step 3: Implement `resumeExam`** di transaksi dengan `lockForUpdate()` pada `UserExam`. Urutan guard: status completed → `now <= exam->end_date` → sisa waktu > 0. Update: `start_time = start_time + (now - end_time)` detik, `end_time = null`, `status = in_progress`. Tambah controller + route.
- [ ] **Step 4: Jalankan** `php artisan test --filter=ExamResumeTest` → semua PASS.

### Task 3: Tombol Teruskan Ujian di monitoring

**Files:**
- Modify: `cms-ujian/src/data/const/api_url.ts:108-114` (tambah `RESUME: '/exam-monitoring/resume'` di `EXAM_MONITORING`)
- Modify: `cms-ujian/src/routes/admin/exam/exam-monitoring.$examId.tsx` (`MonitoringRow`, ~line 474-576)

**Interfaces:**
- Consumes: Task 2 route `POST /exam-monitoring/resume {user_exam_id}`.

- [ ] **Step 1: Tambah `RESUME`** ke `EXAM_MONITORING`.
- [ ] **Step 2: Di `MonitoringRow`** tambah `useMutationAction(EXAM_MONITORING.RESUME, 'post', { refreshKey: EXAM_MONITORING.DETAIL.replace('{id}', examId) })` dan `handleResume` dengan konfirmasi Swal (pola sama `handleForceSubmit`), memanggil `resume({ user_exam_id: participant.user_exam_id })`.
- [ ] **Step 3: Tambah tombol** "Teruskan Ujian" (`btn btn-sm btn-primary`) di sel Aksi, `disabled={participant.status !== 'finished'}`.
- [ ] **Step 4: Verifikasi manual** (tidak ada test frontend di proyek): jalankan `npm run dev` di `cms-ujian`, dengan satu siswa sedang ujian: jawab 2 soal, admin klik Keluar Ujian → siswa keluar; admin klik Teruskan Ujian → siswa klik "Mulai Ujian" di `/user/exam` → 2 jawaban masih terpilih, timer sisa waktu sama dengan saat keluar (selisih beberapa detik). Coba Teruskan setelah `end_date` → toast error dari server.
