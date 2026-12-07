import type { LaptopVector, Recommendation } from "@/types/laptop";

export type Vector3 = [number, number, number];
export type Matrix3 = [Vector3, Vector3, Vector3];
export type Matrix4 = [number[], number[], number[]];

export interface RowOperationStep {
  operation: string;
  matrix: Matrix4;
}

export interface AlgebraReport {
  candidates: [Recommendation, Recommendation, Recommendation];
  userVector: LaptopVector;
  differences: LaptopVector[];
  independence: {
    independent: boolean;
    witness: { firstIndex: number; secondIndex: number; determinant: number } | null;
  };
  matrixA: Matrix3;
  vectorB: Vector3;
  minorMatrix: Matrix3;
  cofactorMatrix: Matrix3;
  adjugateMatrix: Matrix3;
  determinant: number;
  inverseMatrix: Matrix3 | null;
  determinantX: number;
  determinantY: number;
  determinantZ: number;
  cramerSolution: Vector3 | null;
  gaussJordanSteps: RowOperationStep[];
  reducedMatrix: Matrix4;
  rankA: number;
  rankAugmented: number;
  systemStatus: "unique" | "infinite" | "inconsistent";
}

const EPSILON = 1e-9;

export function determinant3(matrix: Matrix3): number {
  const [[a, b, c], [d, e, f], [g, h, i]] = matrix;
  return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
}

function replaceColumn(matrix: Matrix3, column: number, values: Vector3): Matrix3 {
  return matrix.map((row, rowIndex) => {
    const next = [...row] as Vector3;
    next[column] = values[rowIndex];
    return next;
  }) as Matrix3;
}

function transpose(matrix: Matrix3): Matrix3 {
  return [
    [matrix[0][0], matrix[1][0], matrix[2][0]],
    [matrix[0][1], matrix[1][1], matrix[2][1]],
    [matrix[0][2], matrix[1][2], matrix[2][2]],
  ];
}

function getMinorMatrix(matrix: Matrix3): Matrix3 {
  return matrix.map((row, rowIndex) =>
    row.map((_, columnIndex) => {
      const remainingRows = matrix.filter((__, index) => index !== rowIndex);
      const remainingValues = remainingRows.map((remainingRow) =>
        remainingRow.filter((___, index) => index !== columnIndex)
      );
      return remainingValues[0][0] * remainingValues[1][1] - remainingValues[0][1] * remainingValues[1][0];
    }) as Vector3
  ) as Matrix3;
}

function getCofactorMatrix(minors: Matrix3): Matrix3 {
  return minors.map((row, rowIndex) =>
    row.map((value, columnIndex) => ((rowIndex + columnIndex) % 2 === 0 ? value : -value)) as Vector3
  ) as Matrix3;
}

function getInverse(adjugate: Matrix3, determinant: number): Matrix3 | null {
  if (Math.abs(determinant) < EPSILON) return null;
  return adjugate.map((row) => row.map((value) => value / determinant) as Vector3) as Matrix3;
}

function cloneMatrix(matrix: number[][]): Matrix4 {
  return matrix.map((row) => [...row]) as Matrix4;
}

function gaussJordan(matrixA: Matrix3, vectorB: Vector3) {
  const matrix = matrixA.map((row, index) => [...row, vectorB[index]]);
  const steps: RowOperationStep[] = [];
  let pivotRow = 0;

  for (let column = 0; column < 3 && pivotRow < 3; column += 1) {
    let selectedRow = pivotRow;
    for (let row = pivotRow + 1; row < 3; row += 1) {
      if (Math.abs(matrix[row][column]) > Math.abs(matrix[selectedRow][column])) selectedRow = row;
    }

    if (Math.abs(matrix[selectedRow][column]) < EPSILON) continue;

    if (selectedRow !== pivotRow) {
      [matrix[pivotRow], matrix[selectedRow]] = [matrix[selectedRow], matrix[pivotRow]];
      steps.push({ operation: `Tukar R${pivotRow + 1} ↔ R${selectedRow + 1}`, matrix: cloneMatrix(matrix) });
    }

    const pivot = matrix[pivotRow][column];
    if (Math.abs(pivot - 1) > EPSILON) {
      matrix[pivotRow] = matrix[pivotRow].map((value) => value / pivot);
      steps.push({ operation: `R${pivotRow + 1} = R${pivotRow + 1} / ${formatNumber(pivot, 4)}`, matrix: cloneMatrix(matrix) });
    }

    for (let row = 0; row < 3; row += 1) {
      if (row === pivotRow) continue;
      const factor = matrix[row][column];
      if (Math.abs(factor) < EPSILON) continue;
      matrix[row] = matrix[row].map((value, index) => value - factor * matrix[pivotRow][index]);
      steps.push({ operation: `R${row + 1} = R${row + 1} − (${formatNumber(factor, 4)}) × R${pivotRow + 1}`, matrix: cloneMatrix(matrix) });
    }

    pivotRow += 1;
  }

  const rankA = matrix.filter((row) => row.slice(0, 3).some((value) => Math.abs(value) > EPSILON)).length;
  const rankAugmented = matrix.filter((row) => row.some((value) => Math.abs(value) > EPSILON)).length;
  const systemStatus: "unique" | "infinite" | "inconsistent" = rankA < rankAugmented ? "inconsistent" : rankA < 3 ? "infinite" : "unique";

  return {
    steps,
    reducedMatrix: cloneMatrix(matrix),
    rankA,
    rankAugmented,
    systemStatus,
  };
}

export function formatNumber(value: number, digits = 4): string {
  if (Math.abs(value) < EPSILON) return "0";
  return Number(value.toFixed(digits)).toString();
}

export function formatMatrix(matrix: number[][], digits = 4): string {
  return matrix.map((row) => `[${row.map((value) => formatNumber(value, digits)).join(", ")}]`).join("\n");
}

export function buildAlgebraReport(
  candidates: Recommendation[],
  userVector: LaptopVector
): AlgebraReport | null {
  if (candidates.length < 3) return null;

  const topThree = candidates.slice(0, 3) as [Recommendation, Recommendation, Recommendation];
  const differences = topThree.map((candidate) =>
    candidate.vector.map((value, index) => value - userVector[index]) as LaptopVector
  );

  // Uji dua vektor: independen jika ada setidaknya satu minor 2x2 yang tidak nol.
  const first = topThree[0].vector;
  const second = topThree[1].vector;
  let witness: AlgebraReport["independence"]["witness"] = null;
  for (let i = 0; i < first.length && !witness; i += 1) {
    for (let j = i + 1; j < first.length; j += 1) {
      const minorDeterminant = first[i] * second[j] - first[j] * second[i];
      if (Math.abs(minorDeterminant) > EPSILON) {
        witness = { firstIndex: i, secondIndex: j, determinant: minorDeterminant };
        break;
      }
    }
  }

  // A dibangun dari CPU, RAM, dan SSD dalam satuan 64 GB; B adalah harga tengah dalam juta rupiah.
  const matrixA = topThree.map((candidate) => [
    candidate.vector[0],
    candidate.vector[1],
    candidate.vector[2] / 64,
  ]) as Matrix3;
  const vectorB = topThree.map((candidate) => (candidate.minPrice + candidate.maxPrice) / 2 / 1_000_000) as Vector3;

  const minorMatrix = getMinorMatrix(matrixA);
  const cofactorMatrix = getCofactorMatrix(minorMatrix);
  const adjugateMatrix = transpose(cofactorMatrix);
  const determinant = determinant3(matrixA);
  const inverseMatrix = getInverse(adjugateMatrix, determinant);

  const determinantX = determinant3(replaceColumn(matrixA, 0, vectorB));
  const determinantY = determinant3(replaceColumn(matrixA, 1, vectorB));
  const determinantZ = determinant3(replaceColumn(matrixA, 2, vectorB));
  const cramerSolution: Vector3 | null = Math.abs(determinant) < EPSILON
    ? null
    : [determinantX / determinant, determinantY / determinant, determinantZ / determinant];

  const elimination = gaussJordan(matrixA, vectorB);

  return {
    candidates: topThree,
    userVector,
    differences,
    independence: { independent: Boolean(witness), witness },
    matrixA,
    vectorB,
    minorMatrix,
    cofactorMatrix,
    adjugateMatrix,
    determinant,
    inverseMatrix,
    determinantX,
    determinantY,
    determinantZ,
    cramerSolution,
    gaussJordanSteps: elimination.steps,
    reducedMatrix: elimination.reducedMatrix,
    rankA: elimination.rankA,
    rankAugmented: elimination.rankAugmented,
    systemStatus: elimination.systemStatus,
  };
}

export function buildMatlabScript(report: AlgebraReport): string {
  const matrixRows = report.matrixA.map((row) => `    ${row.map((value) => formatNumber(value, 6)).join(" ")}`).join(";\n");
  const priceRows = report.vectorB.map((value) => `    ${formatNumber(value, 6)}`).join(";\n");
  const user = report.userVector.map((value) => formatNumber(value, 4)).join(" ");
  const candidateVectors = report.candidates.map((candidate, index) =>
    `L${index + 1} = [${candidate.vector.map((value) => formatNumber(value, 4)).join(" ")}]; % ${candidate.brand} ${candidate.model}`
  ).join("\n");

  return `% === LABORATORIUM ALJABAR LINEAR: LAPTOPFIT ===\n% Vektor: [CPU, RAM, SSD_GB, Battery, GPU]\nU = [${user}];\n\n% 1. Selisih vektor user terhadap setiap kandidat\n${candidateVectors}\nUL1 = L1 - U;\nUL2 = L2 - U;\nUL3 = L3 - U;\n\n% 2. Uji kebebasan linear L1 dan L2 (rank dua vektor)\nrank_L1_L2 = rank([L1(:), L2(:)]);\n\n% 3. Matriks spesifikasi: CPU, RAM, dan SSD dalam satuan 64 GB\nA = [\n${matrixRows}\n];\nB = [\n${priceRows}\n]; % harga tengah dalam juta rupiah\n\n% Determinan, minor, kofaktor, adjoin, dan invers\ndet_A = det(A);\nminor_A = zeros(3);\nfor i = 1:3\n    for j = 1:3\n        rows = setdiff(1:3, i); cols = setdiff(1:3, j);\n        minor_A(i,j) = det(A(rows, cols));\n    end\nend\ncofactor_A = minor_A .* [1 -1 1; -1 1 -1; 1 -1 1];\nadjugate_A = cofactor_A';\nif abs(det_A) > 1e-9\n    inverse_A = inv(A);\nelse\n    inverse_A = NaN(3);\n    disp('Matriks singular: invers tidak tersedia.');\nend\n\n% 4. Eliminasi Gauss-Jordan\nrref_AB = rref([A B]);\n\n% 5. Aturan Cramer\nDx = det([B A(:,2:3)]);\nDy = det([A(:,1) B A(:,3)]);\nDz = det([A(:,1:2) B]);\nif abs(det_A) > 1e-9\n    x = Dx / det_A; y = Dy / det_A; z = Dz / det_A;\n    solusi = [x; y; z]\nelse\n    disp('Aturan Cramer tidak dapat memberi solusi tunggal karena det(A) = 0.');\nend\n`;
}
