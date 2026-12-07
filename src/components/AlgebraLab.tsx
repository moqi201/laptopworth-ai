"use client";

import { useMemo, useState } from "react";
import {
  Calculator,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  FlaskConical,
  Info,
  Sigma,
} from "lucide-react";
import type { LaptopVector, Recommendation } from "@/types/laptop";
import {
  buildAlgebraReport,
  buildMatlabScript,
  formatMatrix,
  formatNumber,
} from "@/lib/algebra";

const featureLabels = ["CPU", "RAM", "SSD", "Battery", "GPU"];

function VectorText({ values, digits = 3 }: { values: number[]; digits?: number }) {
  return <code className="break-words font-mono text-[12px] leading-6 text-slate-100">[{values.map((value) => formatNumber(value, digits)).join(", ")}]</code>;
}

function MatrixBlock({ title, matrix, digits = 3 }: { title: string; matrix: number[][]; digits?: number }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3">
      <p className="mb-2 text-xs font-bold text-slate-600">{title}</p>
      <pre className="overflow-x-auto rounded-lg bg-[#101c2e] p-3 font-mono text-xs leading-6 text-cyan-100">{formatMatrix(matrix, digits)}</pre>
    </div>
  );
}

function SectionHeading({ number, title, description }: { number: string; title: string; description?: string }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-xs font-black text-white">{number}</span>
      <div>
        <h3 className="font-bold text-[#10233f]">{title}</h3>
        {description && <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>}
      </div>
    </div>
  );
}

export default function AlgebraLab({ candidates, userVector }: { candidates: Recommendation[]; userVector: LaptopVector }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const report = useMemo(() => buildAlgebraReport(candidates, userVector), [candidates, userVector]);
  const matlabScript = useMemo(() => report ? buildMatlabScript(report) : "", [report]);

  async function copyMatlab() {
    try {
      await navigator.clipboard.writeText(matlabScript);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  }

  if (!report) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-500">
        Laboratorium Aljabar Linear membutuhkan minimal tiga kandidat laptop dalam hasil rekomendasi.
      </div>
    );
  }

  const statusText = report.systemStatus === "unique"
    ? "Solusi tunggal"
    : report.systemStatus === "infinite"
      ? "Solusi tidak tunggal"
      : "Tidak konsisten / tidak ada solusi";

  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-slate-50 md:px-6"
      >
        <span className="flex min-w-0 items-center gap-3">
          <span className="rounded-xl bg-[#10233f] p-3 text-cyan-300"><FlaskConical size={22} /></span>
          <span className="min-w-0">
            <span className="block font-extrabold text-[#10233f]">Lihat perhitungan Aljabar Linear</span>
            <span className="mt-1 block text-xs leading-5 text-slate-500">Buka laboratorium untuk memeriksa proses hitung tiga kandidat teratas.</span>
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-3.5 py-2.5 text-xs font-bold text-white">
          {isOpen ? "Tutup" : "Inspect"}
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </button>

      {isOpen && (
        <div className="border-t border-slate-200 bg-slate-50/80 p-4 md:p-6">
          <div className="mb-6 rounded-xl bg-[#10233f] p-4 text-white md:p-5">
            <div className="flex items-center gap-2 text-cyan-300"><Sigma size={18} /><span className="text-xs font-extrabold uppercase tracking-[0.16em]">Laboratorium Komputasi Aljabar Linear</span></div>
            <p className="mt-2 text-sm text-slate-300">Kandidat yang dianalisis berdasarkan urutan hasil rekomendasi aktif:</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {report.candidates.map((candidate, index) => (
                <span key={candidate.id} className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                  L{index + 1}: {candidate.brand} {candidate.model}
                </span>
              ))}
            </div>
            <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-slate-300"><Info size={14} className="mt-0.5 shrink-0 text-cyan-300" />Vektor lengkap memakai urutan [CPU, RAM, SSD, Battery, GPU]. Untuk matriks 3×3, SSD diubah menjadi satuan 64 GB (SSD ÷ 64), sedangkan harga B memakai harga tengah dalam juta rupiah.</p>
          </div>

          <div className="space-y-7">
            <section>
              <SectionHeading number="1" title="Vektor dari Dua Titik (Selisih terhadap User)" description="Selisih dihitung dengan mengurangkan vektor kebutuhan pengguna dari vektor setiap kandidat: Li − U." />
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold text-slate-500">Vektor User (U)</p>
                <div className="mt-1 rounded-lg bg-[#101c2e] px-3 py-2"><VectorText values={report.userVector} /></div>
                <div className="mt-4 space-y-3">
                  {report.candidates.map((candidate, index) => (
                    <div key={candidate.id} className="rounded-lg border border-slate-100 p-3">
                      <p className="text-xs font-bold text-slate-700">Vektor L{index + 1} · {candidate.brand} {candidate.model}</p>
                      <p className="mt-2 text-[11px] text-slate-500">L{index + 1}</p>
                      <div className="mt-1 rounded-lg bg-[#101c2e] px-3 py-2"><VectorText values={candidate.vector} /></div>
                      <p className="mt-2 text-[11px] text-slate-500">UL{index + 1} = L{index + 1} − U</p>
                      <div className="mt-1 rounded-lg bg-[#101c2e] px-3 py-2"><VectorText values={report.differences[index]} /></div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-slate-400">Urutan komponen: {featureLabels.join(" · ")}. Nilai negatif berarti spesifikasi kandidat berada di bawah target pada komponen tersebut.</p>
              </div>
            </section>

            <section>
              <SectionHeading number="2" title="Ruang Vektor: Uji Kebebasan Linear (L1 vs L2)" description="Dua vektor bebas linear jika salah satunya bukan kelipatan skalar dari yang lain." />
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${report.independence.independent ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>
                  {report.independence.independent ? "Bebas Linear" : "Bergantung Linear"}
                </div>
                {report.independence.witness ? (
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Bukti: minor 2×2 dari komponen {featureLabels[report.independence.witness.firstIndex]} dan {featureLabels[report.independence.witness.secondIndex]} bernilai
                    <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-800">{formatNumber(report.independence.witness.determinant, 4)}</code>
                    (tidak sama dengan 0). Jadi L1 dan L2 bukan kelipatan skalar.
                  </p>
                ) : (
                  <p className="mt-3 text-sm leading-6 text-slate-600">Seluruh minor 2×2 bernilai 0. Kedua vektor merupakan kelipatan skalar atau salah satunya vektor nol.</p>
                )}
              </div>
            </section>

            <section>
              <SectionHeading number="3" title="Determinan, Minor, Kofaktor, Adjoin & Invers Matriks (3×3)" description="A berisi CPU, RAM, dan SSD/64 dari tiga kandidat. B berisi harga tengah (juta rupiah)." />
              <div className="grid gap-3 lg:grid-cols-2">
                <MatrixBlock title="Matriks spesifikasi A" matrix={report.matrixA} />
                <MatrixBlock title="Vektor harga B (juta rupiah)" matrix={report.vectorB.map((value) => [value])} />
                <MatrixBlock title="Matriks Minor" matrix={report.minorMatrix} />
                <MatrixBlock title="Matriks Kofaktor" matrix={report.cofactorMatrix} />
                <MatrixBlock title="Matriks Adjoin (transpose kofaktor)" matrix={report.adjugateMatrix} />
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <p className="mb-2 text-xs font-bold text-slate-600">Determinan dan invers</p>
                  <div className="rounded-lg bg-[#101c2e] p-3 font-mono text-sm leading-7 text-cyan-100">det(A) = {formatNumber(report.determinant, 6)}</div>
                  {report.inverseMatrix ? (
                    <div className="mt-3"><p className="mb-2 text-xs font-bold text-slate-600">Matriks Invers (A⁻¹)</p><pre className="overflow-x-auto rounded-lg bg-[#101c2e] p-3 font-mono text-xs leading-6 text-cyan-100">{formatMatrix(report.inverseMatrix, 4)}</pre></div>
                  ) : (
                    <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">A tidak memiliki invers karena determinannya 0 (matriks singular).</p>
                  )}
                </div>
              </div>
            </section>

            <section>
              <SectionHeading number="4" title="Eliminasi Gauss–Jordan (Matriks Eselon Tereduksi)" description="Operasi baris elementer dilakukan pada matriks augmented [A | B], dengan pertukaran pivot bila diperlukan." />
              <div className="space-y-3">
                {report.gaussJordanSteps.length > 0 ? report.gaussJordanSteps.map((step, index) => (
                  <div key={`${index}-${step.operation}`} className="rounded-xl border border-slate-200 bg-white p-3">
                    <p className="mb-2 text-xs font-bold text-blue-700">Langkah {index + 1}: {step.operation}</p>
                    <pre className="overflow-x-auto rounded-lg bg-[#101c2e] p-3 font-mono text-xs leading-6 text-cyan-100">{formatMatrix(step.matrix, 4)}</pre>
                  </div>
                )) : <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500">Tidak ada operasi pivot yang dapat dilakukan.</div>}
                <div className="rounded-xl border border-blue-200 bg-white p-3">
                  <p className="mb-2 text-xs font-bold text-blue-800">Matriks hasil RREF [A | B]</p>
                  <pre className="overflow-x-auto rounded-lg bg-[#101c2e] p-3 font-mono text-xs leading-6 text-cyan-100">{formatMatrix(report.reducedMatrix, 4)}</pre>
                  <p className="mt-3 text-xs leading-5 text-slate-600">rank(A) = {report.rankA} · rank([A|B]) = {report.rankAugmented} · Status: <strong>{statusText}</strong>.</p>
                </div>
              </div>
            </section>

            <section>
              <SectionHeading number="5" title="Penyelesaian SPL dengan Aturan Cramer" description="Dx, Dy, dan Dz dihitung dengan mengganti kolom A menggunakan B." />
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ["D", report.determinant],
                    ["Dx", report.determinantX],
                    ["Dy", report.determinantY],
                    ["Dz", report.determinantZ],
                  ].map(([label, value]) => <div key={String(label)} className="rounded-lg bg-[#101c2e] p-3"><p className="text-[11px] font-bold text-slate-400">{label}</p><p className="mt-1 break-all font-mono text-sm text-cyan-100">{formatNumber(Number(value), 6)}</p></div>)}
                </div>
                {report.cramerSolution ? (
                  <p className="mt-4 text-sm leading-6 text-slate-600">Solusi tunggal: x = <strong>{formatNumber(report.cramerSolution[0], 6)}</strong>, y = <strong>{formatNumber(report.cramerSolution[1], 6)}</strong>, z = <strong>{formatNumber(report.cramerSolution[2], 6)}</strong>.</p>
                ) : (
                  <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">Karena D = 0, pembagian Dx/D, Dy/D, dan Dz/D tidak dapat dilakukan. Sistem tidak memiliki solusi tunggal; periksa status rank dari hasil Gauss–Jordan.</p>
                )}
              </div>
            </section>

            <section>
              <SectionHeading number="6" title="Implementasi Komputasi MATLAB (Siap Salin)" description="Script dibuat otomatis dari tiga kandidat teratas dan preferensi yang sedang dipilih." />
              <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#101c2e]">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                  <span className="flex items-center gap-2 text-xs font-bold text-slate-200"><Code2 size={15} className="text-cyan-300" /> LAPTOPFIT_ALJABAR.m</span>
                  <button type="button" onClick={copyMatlab} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-500">
                    {copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Tersalin" : "Salin kode"}
                  </button>
                </div>
                <pre className="max-h-[480px] overflow-auto p-4 font-mono text-[11px] leading-6 text-cyan-100">{matlabScript}</pre>
              </div>
              {copyError && <p className="mt-2 text-xs text-rose-600">Browser tidak mengizinkan salin otomatis. Blok kode di atas lalu salin manual.</p>}
              <p className="mt-2 text-[11px] text-slate-400">Catatan: skrip ini memerlukan MATLAB atau GNU Octave. Nilai koefisien diturunkan dari vektor dataset LAPTOPFIT.</p>
            </section>
          </div>

          <div className="mt-7 flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-4 text-[11px] leading-5 text-slate-500"><Info size={14} className="mt-0.5 shrink-0 text-blue-600" /><p>Laboratorium ini menghitung ulang semua operasi berdasarkan hasil rekomendasi aktif. Apabila tiga laptop memiliki pola CPU/RAM/SSD yang sama atau saling bergantung, determinan dapat bernilai 0. Dalam kondisi tersebut invers dan solusi Cramer tunggal memang tidak tersedia; aplikasi akan menampilkan kondisi matematisnya, bukan membuat angka pengganti.</p></div>
        </div>
      )}
    </section>
  );
}
