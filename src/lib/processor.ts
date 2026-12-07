/**
 * Mengambil nama prosesor dari deskripsi model laptop.
 *
 * Fungsi ini hanya dipakai untuk tampilan. Nilai vector[0] tetap dipakai
 * sebagai skor CPU numerik internal pada perhitungan rekomendasi dan aljabar.
 */
export function getProcessorName(model: string): string {
  // Apple Silicon
  const apple = model.match(/\b(M[1-9](?:\s+(?:Pro|Max|Ultra))?)\b/i);
  if (/MacBook/i.test(model) && apple) {
    return `Apple ${apple[1].replace(/\s+/g, " ")}`;
  }

  // AMD Ryzen AI
  const ryzenAI = model.match(/\bRyzen\s+AI\s+[579](?:\s+[A-Za-z0-9-]+)?/i);
  if (ryzenAI) {
    return `AMD ${ryzenAI[0].replace(/\s+/g, " ")}`;
  }

  // AMD Ryzen 3 / 5 / 7 / 9
  const ryzen = model.match(/\bRyzen\s+[3579](?:\s+[A-Za-z0-9-]+)?/i);
  if (ryzen) {
    return `AMD ${ryzen[0].replace(/\s+/g, " ")}`;
  }

  // Intel Celeron
  const celeron = model.match(/\bCeleron\s+[A-Z]\d+[A-Z0-9-]*/i);
  if (celeron) {
    return `Intel ${celeron[0].replace(/\s+/g, " ")}`;
  }

  // Intel Core Ultra
  const coreUltra = model.match(/\bCore\s+Ultra\s+[3579](?:\s+[A-Za-z0-9-]+)?/i);
  if (coreUltra) {
    return `Intel ${coreUltra[0].replace(/\s+/g, " ")}`;
  }

  // Intel Core i3 / i5 / i7 / i9
  const coreI = model.match(/\bCore\s+i[3579]-[A-Za-z0-9]+/i);
  if (coreI) {
    return `Intel ${coreI[0].replace(/\s+/g, " ")}`;
  }

  // Intel Core 3 / 5 / 7 naming terbaru
  const coreSeries = model.match(/\bCore\s+[3579](?:\s+[A-Za-z0-9-]+)?/i);
  if (coreSeries) {
    return `Intel ${coreSeries[0].replace(/\s+/g, " ")}`;
  }

  // Beberapa deskripsi hanya menuliskan "Ultra 7 ..." tanpa kata "Core".
  const ultra = model.match(/\bUltra\s+[579](?:\s+[A-Za-z0-9-]+)?/i);
  if (ultra) {
    return `Intel Core ${ultra[0].replace(/\s+/g, " ")}`;
  }

  return "Detail prosesor belum dicantumkan";
}
