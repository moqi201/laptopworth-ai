"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { laptops } from "@/data/laptops";
import { formatPriceRange } from "@/lib/format";
import { getProcessorName } from "@/lib/processor";
import { GitCompareArrows } from "lucide-react";

const comparisonFields = [
  {
    label: "Merek",
    getValue: (laptop: (typeof laptops)[number]) => laptop.brand,
  },
  {
    label: "Harga",
    getValue: (laptop: (typeof laptops)[number]) =>
      formatPriceRange(laptop.minPrice, laptop.maxPrice),
  },
  {
    label: "Referensi toko",
    getValue: (laptop: (typeof laptops)[number]) => laptop.store,
  },
  {
    label: "Prosesor",
    getValue: (laptop: (typeof laptops)[number]) =>
      getProcessorName(laptop.model),
  },
  {
    label: "RAM",
    getValue: (laptop: (typeof laptops)[number]) =>
      `${laptop.vector[1]} GB`,
  },
  {
    label: "Storage",
    getValue: (laptop: (typeof laptops)[number]) =>
      `${laptop.vector[2]} GB`,
  },
  {
    label: "Battery score",
    getValue: (laptop: (typeof laptops)[number]) =>
      String(laptop.vector[3]),
  },
  {
    label: "GPU score",
    getValue: (laptop: (typeof laptops)[number]) =>
      String(laptop.vector[4]),
  },
];

export default function ComparePage() {
  const [selected, setSelected] = useState<string[]>([
    laptops[0].id,
    laptops[1].id,
  ]);

  const chosenLaptops = useMemo(
    () =>
      selected
        .map((id) => laptops.find((laptop) => laptop.id === id))
        .filter(
          (laptop): laptop is (typeof laptops)[number] => Boolean(laptop),
        ),
    [selected],
  );

  function updateSelection(index: number, value: string) {
    setSelected((current) =>
      current.map((id, currentIndex) =>
        currentIndex === index ? value : id,
      ),
    );
  }

  function addLaptop() {
    const unusedLaptop = laptops.find(
      (laptop) => !selected.includes(laptop.id),
    );

    if (unusedLaptop) {
      setSelected((current) => [...current, unusedLaptop.id]);
    }
  }

  return (
    <>
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <p className="text-xs font-extrabold tracking-[0.18em] text-blue-600">
          COMPARE LAPTOP
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#10233f]">
          Perbandingan Laptop
        </h1> <p className="mt-2 text-sm text-slate-500">
          Pilih dua atau tiga laptop untuk membandingkan spesifikasinya.
        </p>

        <section className="mt-7 grid gap-4 md:grid-cols-3">
          {selected.map((id, index) => (
            <div
              key={`laptop-${index}`}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500">
                Laptop {index + 1}
              </label>

              <select
                value={id}
                onChange={(event) =>
                  updateSelection(index, event.target.value)
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm"
              >
                {laptops.map((laptop) => (
                  <option key={laptop.id} value={laptop.id}>
                    {laptop.brand} — {laptop.model}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </section>

        {selected.length < 3 && (
          <button
            type="button"
            onClick={addLaptop}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-100"
          >
            <GitCompareArrows size={16} />
            Tambah laptop
          </button>
        )}

        {selected.length > 2 && (
          <button
            type="button"
            onClick={() => setSelected((current) => current.slice(0, 2))}
            className="ml-2 mt-4 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600"
          >
            Hapus laptop ketiga
          </button>
        )}

        <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4 font-bold text-[#10233f]">
            Tabel perbandingan
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-slate-50">
                  <th className="w-40 px-5 py-4 text-xs font-bold uppercase text-slate-500">
                    Kriteria
                  </th>
                  {chosenLaptops.map((laptop) => (
                    <th
                      key={laptop.id}
                      className="px-5 py-4 font-bold text-slate-800"
                    >
                      {laptop.brand}
                      <span className="mt-1 block max-w-[240px] text-xs font-normal leading-5 text-slate-500">
                        {laptop.model}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {comparisonFields.map((field) => (
                  <tr key={field.label} className="border-t border-slate-100">
                    <th className="bg-slate-50/70 px-5 py-4 text-xs font-semibold text-slate-500">
                      {field.label}
                    </th>
                    {chosenLaptops.map((laptop) => (
                      <td key={laptop.id} className="px-5 py-4 text-slate-700">
                        {field.getValue(laptop)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <p className="mt-4 text-xs leading-5 text-slate-400">
          Nama prosesor ditampilkan sesuai informasi model pada dataset. Nilai
          numerik vektor CPU, baterai, dan GPU tetap digunakan secara internal
          oleh algoritma rekomendasi dan laboratorium aljabar.
        </p>
      </main>

      <Footer />
    </>
  );
}
