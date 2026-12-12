/**
 * Lightweight zero-dependency ISO/IEC 18004 QR Code matrix generator (Versions 1-6, ECC Level L, Byte mode).
 * Used cleanly for commercial café table QR menu access without bloating the static bundle.
 */

interface VersionSpec {
  version: number;
  size: number;
  dataCodewords: number;
  eccCodewords: number;
  alignCenters: number[];
}

const VERSION_SPECS: VersionSpec[] = [
  { version: 1, size: 21, dataCodewords: 19, eccCodewords: 7, alignCenters: [] },
  { version: 2, size: 25, dataCodewords: 34, eccCodewords: 10, alignCenters: [6, 18] },
  { version: 3, size: 29, dataCodewords: 55, eccCodewords: 15, alignCenters: [6, 22] },
  { version: 4, size: 33, dataCodewords: 80, eccCodewords: 20, alignCenters: [6, 26] },
  { version: 5, size: 37, dataCodewords: 108, eccCodewords: 26, alignCenters: [6, 30] },
  { version: 6, size: 41, dataCodewords: 136, eccCodewords: 36, alignCenters: [6, 34] },
];

// Format info bits (ECC Level L = 01, Mask 0..7) pre-masked with 0x5412 per ISO/IEC 18004 Table C.1
const FORMAT_INFO_L: number[] = [
  0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976,
];

function gfMultiply(a: number, b: number): number {
  let res = 0;
  let aa = a;
  let bb = b;
  for (let i = 0; i < 8; i += 1) {
    if ((bb & 1) !== 0) res ^= aa;
    const carry = (aa & 0x80) !== 0;
    aa = (aa << 1) & 0xff;
    if (carry) aa ^= 0x1d; // x^8 + x^4 + x^3 + x^2 + 1 mod 2
    bb >>>= 1;
  }
  return res;
}

function buildReedSolomonDivisor(degree: number): number[] {
  const result = new Array<number>(degree).fill(0);
  result[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i += 1) {
    for (let j = 0; j < degree; j += 1) {
      result[j] = gfMultiply(result[j], root);
      if (j + 1 < degree) result[j] ^= result[j + 1];
    }
    root = gfMultiply(root, 0x02);
  }
  return result;
}

function computeEcc(data: number[], eccCount: number): number[] {
  const divisor = buildReedSolomonDivisor(eccCount);
  const rem = new Array<number>(eccCount).fill(0);
  for (const byte of data) {
    const factor = byte ^ rem[0];
    rem.shift();
    rem.push(0);
    for (let i = 0; i < eccCount; i += 1) {
      rem[i] ^= gfMultiply(divisor[i], factor);
    }
  }
  return rem;
}

function interleaveVersion6TwoBlocks(data: number[]): number[] {
  // Version 6-L uses 2 blocks of 68 data + 18 ECC codewords
  const b1 = data.slice(0, 68);
  const b2 = data.slice(68, 136);
  const e1 = computeEcc(b1, 18);
  const e2 = computeEcc(b2, 18);
  const out: number[] = [];
  for (let i = 0; i < 68; i += 1) out.push(b1[i], b2[i]);
  for (let i = 0; i < 18; i += 1) out.push(e1[i], e2[i]);
  return out;
}

function encodeDataBytes(bytes: number[], spec: VersionSpec): number[] {
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i -= 1) bits.push((val >>> i) & 1);
  };

  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);

  const capacityBits = spec.dataCodewords * 8;
  const terminatorLen = Math.min(4, capacityBits - bits.length);
  pushBits(0, terminatorLen);

  while (bits.length % 8 !== 0) bits.push(0);

  const codewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let cw = 0;
    for (let b = 0; b < 8; b += 1) cw = (cw << 1) | bits[i + b];
    codewords.push(cw);
  }

  let padToggle = true;
  while (codewords.length < spec.dataCodewords) {
    codewords.push(padToggle ? 0xec : 0x11);
    padToggle = !padToggle;
  }

  if (spec.version === 6) {
    return interleaveVersion6TwoBlocks(codewords);
  }
  return [...codewords, ...computeEcc(codewords, spec.eccCodewords)];
}

function drawFunctionPatterns(size: number, alignCenters: number[]): {
  modules: boolean[][];
  isFunction: boolean[][];
} {
  const modules = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const isFunction = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));

  const setFunc = (r: number, c: number, dark: boolean) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    modules[r][c] = dark;
    isFunction[r][c] = true;
  };

  const drawFinder = (row: number, col: number) => {
    for (let dy = -1; dy <= 7; dy += 1) {
      for (let dx = -1; dx <= 7; dx += 1) {
        const dist = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
        const dark = dist !== 2 && dist !== 4;
        setFunc(row + dy, col + dx, dark);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing strips
  for (let i = 8; i < size - 8; i += 1) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  // Dark module
  setFunc(size - 8, 8, true);

  // Format information reservations (actual bits written after masking)
  for (let i = 0; i <= 8; i += 1) {
    if (i !== 6) {
      setFunc(8, i, false);
      setFunc(i, 8, false);
    }
  }
  for (let i = size - 8; i < size; i += 1) setFunc(8, i, false);
  for (let i = size - 7; i < size; i += 1) setFunc(i, 8, false);

  // Alignment pattern for Versions 2-6
  if (alignCenters.length === 2) {
    const cr = alignCenters[1];
    const cc = alignCenters[1];
    for (let dy = -2; dy <= 2; dy += 1) {
      for (let dx = -2; dx <= 2; dx += 1) {
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        setFunc(cr + dy, cc + dx, dist === 0 || dist === 2);
      }
    }
  }

  return { modules, isFunction };
}

function writeCodewords(
  modules: boolean[][],
  isFunction: boolean[][],
  codewords: number[],
): void {
  const size = modules.length;
  const totalBits = codewords.length * 8;
  let bitIndex = 0;

  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert += 1) {
      const upward = (((right + 1) & 2) === 0);
      const y = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j += 1) {
        const x = right - j;
        if (isFunction[y][x]) continue;
        let bit = false;
        if (bitIndex < totalBits) {
          bit = ((codewords[bitIndex >>> 3] >>> (7 - (bitIndex & 7))) & 1) !== 0;
          bitIndex += 1;
        }
        modules[y][x] = bit;
      }
    }
  }
}

function applyBestMaskAndFormat(
  modules: boolean[][],
  isFunction: boolean[][],
): void {
  const size = modules.length;
  // Use mask pattern 2 ((x % 3) === 0) or pick lowest penalty among masks 0..7
  const maskPredicate = (mask: number, r: number, c: number): boolean => {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  };

  let bestMask = 0;
  let bestScore = Infinity;

  for (let mask = 0; mask < 8; mask += 1) {
    let darkCount = 0;
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        const val = isFunction[r][c] ? modules[r][c] : modules[r][c] !== maskPredicate(mask, r, c);
        if (val) darkCount += 1;
      }
    }
    const ratioPenalty = Math.abs((darkCount * 100) / (size * size) - 50);
    if (ratioPenalty < bestScore) {
      bestScore = ratioPenalty;
      bestMask = mask;
    }
  }

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (!isFunction[r][c] && maskPredicate(bestMask, r, c)) {
        modules[r][c] = !modules[r][c];
      }
    }
  }

  const bits = FORMAT_INFO_L[bestMask];
  // ISO/IEC 18004 format placement: bit 14 (MSB) at (8,0) & (size-1,8) -> bit 0 (LSB) at (0,8) & (8,size-1)
  for (let i = 0; i <= 5; i += 1) modules[8][i] = ((bits >>> (14 - i)) & 1) !== 0;
  modules[8][7] = ((bits >>> 8) & 1) !== 0;
  modules[8][8] = ((bits >>> 7) & 1) !== 0;
  modules[7][8] = ((bits >>> 6) & 1) !== 0;
  for (let i = 9; i < 15; i += 1) modules[14 - i][8] = ((bits >>> (14 - i)) & 1) !== 0;

  for (let i = 0; i < 7; i += 1) modules[size - 1 - i][8] = ((bits >>> (14 - i)) & 1) !== 0;
  for (let i = 7; i < 15; i += 1) modules[8][size - 15 + i] = ((bits >>> (14 - i)) & 1) !== 0;
}

export function generateQrMatrix(text: string): boolean[][] {
  const bytes = Array.from(new TextEncoder().encode(text));
  const spec =
    VERSION_SPECS.find((v) => bytes.length + 2 <= v.dataCodewords) ??
    VERSION_SPECS[VERSION_SPECS.length - 1];
  const clamped = bytes.slice(0, spec.dataCodewords - 2);
  const codewords = encodeDataBytes(clamped, spec);
  const { modules, isFunction } = drawFunctionPatterns(spec.size, spec.alignCenters);
  writeCodewords(modules, isFunction, codewords);
  applyBestMaskAndFormat(modules, isFunction);
  return modules;
}
