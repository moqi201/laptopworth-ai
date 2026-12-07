"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LaptopCard from "@/components/LaptopCard";
import AlgebraLab from "@/components/AlgebraLab";
import { laptops } from "@/data/laptops";
import { getRecommendations } from "@/lib/recommendation";
import { activityProfiles, type ActivityKey } from "@/lib/profiles";
import { formatRupiah } from "@/lib/format";
import { Calculator, Info } from "lucide-react";

const budgets = [0, 3_000_000, 5_000_000, 7_000_000, 10_000_000, 15_000_000, 20_000_000, 30_000_000, 50_000_000, 75_000_000, 100_000_000];

export default function RecommendationPage() {
  const [minBudget, setMinBudget] = useState(0);
  const [maxBudget, setMaxBudget] = useState(10_000_000);
  const [activity, setActivity] = useState<ActivityKey>("kuliah");
  const profile = activityProfiles[activity];

  const results = useMemo(
    () => getRecommendations(laptops, {
      minBudget,
      maxBudget,
      target: profile.target,
      weights: profile.weights,
    }),
    [minBudget, maxBudget, profile]
  );

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <p className="text-xs font-extrabold tracking-[0.18em] text-blue-600">SMART MATCHING</p>
        <h1 className="mt-2 text-3xl font-black text-[#10233f]">Rekomendasi Laptop</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Atur rentang anggaran dan aktivitas. Sistem mengurutkan laptop berdasarkan skor kecocokan.
        </p>

        <section className="mt-7 grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-3 md:p-6">
          <label className="text-sm font-bold text-slate-700">
            Budget minimum
            <select value={minBudget} onChange={(event) => setMinBudget(Number(event.target.value))} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-normal outline-none focus:border-blue-400">
              {budgets.slice(0, -1).map((amount) => <option key={amount} value={amount}>{amount === 0 ? "Tidak ada batas minimum" : formatRupiah(amount)}</option>)}
            </select>
          </label>
          <label className="text-sm font-bold text-slate-700">
            Budget maksimum
            <select value={maxBudget} onChange={(event) => setMaxBudget(Number(event.target.value))} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-normal outline-none focus:border-blue-400">
              {budgets.slice(1).map((amount) => <option key={amount} value={amount}>{formatRupiah(amount)}</option>)}
            </select>
          </label>
          <label className="text-sm font-bold text-slate-700">
            Aktivitas utama
            <select value={activity} onChange={(event) => setActivity(event.target.value as ActivityKey)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-normal outline-none focus:border-blue-400">
              {Object.entries(activityProfiles).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
            </select>
          </label>
          <div className="flex items-start gap-2 rounded-xl bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-800 md:col-span-3">
            <Info size={16} className="mt-0.5 shrink-0" />
            <p>{profile.description} Bobot: CPU {profile.weights[0]}%, RAM {profile.weights[1]}%, SSD {profile.weights[2]}%, baterai {profile.weights[3]}%, GPU {profile.weights[4]}%.</p>
          </div>
        </section>

        {minBudget > maxBudget ? (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
            Budget minimum tidak boleh lebih besar daripada budget maksimum.
          </div>
        ) : (
          <>
            <section className="mt-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-xl font-black text-[#10233f]">Hasil rekomendasi</h2>
                <p className="mt-1 text-sm text-slate-500">{results.length} laptop ditemukan pada budget {formatRupiah(minBudget)} – {formatRupiah(maxBudget)}.</p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700"><Calculator size={14} /> Skor gabungan 50% : 50%</span>
            </section>

            <div className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs leading-5 text-slate-500">
              Skor akhir merupakan gabungan Weighted Scoring dan Cosine Similarity. Ini adalah skor kecocokan relatif dalam dataset, bukan hasil benchmark independen.
            </div>

            {results.length > 0 ? (
              <>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {results.map((item, index) => <LaptopCard key={item.id} laptop={item} score={item.finalScore} rank={index + 1} />)}
                </div>
                <AlgebraLab candidates={results} userVector={profile.target} />
              </>
            ) : (
              <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-8 text-center">
                <h3 className="font-bold text-slate-800">Belum ada laptop dalam rentang ini</h3>
                <p className="mt-2 text-sm text-slate-500">Coba naikkan budget maksimum atau ubah budget minimum.</p>
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
