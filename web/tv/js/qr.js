/**
 * Partydea Offline Pure-JS QR Code Generator (ISO/IEC 18004, Byte Mode, ECC-M)
 * Supports Versions 1–8 (up to 152 UTF-8 bytes) — covers all LAN URLs cleanly with zero internet!
 */
(function () {
  // GF(256) with primitive polynomial 0x11d
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const out = new Uint8Array(data.length + ecCount);
    out.set(data, 0);
    for (let i = 0; i < data.length; i++) {
      const coef = out[i];
      if (coef !== 0) {
        for (let j = 1; j < gen.length; j++) {
          out[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return out.slice(data.length);
  }

  // Version tables for ECC Level M (index 1..8)
  // [totalCodewords, ecPerBlock, numBlocksGroup1, dataPerBlockG1, numBlocksGroup2, dataPerBlockG2, alignmentCenters]
  const VERSIONS_M = {
    1: [26, 10, 1, 16, 0, 0, []],
    2: [44, 16, 1, 28, 0, 0, [6, 18]],
    3: [70, 26, 1, 44, 0, 0, [6, 22]],
    4: [100, 18, 2, 32, 0, 0, [6, 26]],
    5: [134, 24, 2, 43, 0, 0, [6, 30]],
    6: [172, 16, 4, 27, 0, 0, [6, 34]],
    7: [196, 18, 4, 31, 0, 0, [6, 22, 38]],
    8: [242, 22, 2, 38, 2, 39, [6, 24, 42]],
  };

  function encodeUTF8(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(str));
    }
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return bytes;
  }

  function pickVersion(byteLen) {
    for (let v = 1; v <= 8; v++) {
      const info = VERSIONS_M[v];
      const totalDataBytes = info[2] * info[3] + info[4] * info[5];
      // 4 bits mode + 8 bits length + byteLen*8
      const requiredBits = 12 + byteLen * 8;
      if (requiredBits <= totalDataBytes * 8) return v;
    }
    return 8;
  }

  function makeDataCodewords(bytes, version) {
    const info = VERSIONS_M[version];
    const totalDataBytes = info[2] * info[3] + info[4] * info[5];
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, 8); // Char count (versions 1-9 use 8 bits)
    for (const b of bytes) pushBits(b, 8);

    const maxBits = totalDataBytes * 8;
    const terminator = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < terminator; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let val = 0;
      for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
      data.push(val);
    }
    const pads = [0xec, 0x11];
    let p = 0;
    while (data.length < totalDataBytes) {
      data.push(pads[p++ & 1]);
    }
    return data;
  }

  function interleaveBlocks(data, version) {
    const [, ecPerBlock, g1Count, g1Len, g2Count, g2Len] = VERSIONS_M[version];
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < g1Count; i++) {
      const blk = data.slice(offset, offset + g1Len);
      offset += g1Len;
      dataBlocks.push(blk);
      ecBlocks.push(Array.from(rsEncode(blk, ecPerBlock)));
    }
    for (let i = 0; i < g2Count; i++) {
      const blk = data.slice(offset, offset + g2Len);
      offset += g2Len;
      dataBlocks.push(blk);
      ecBlocks.push(Array.from(rsEncode(blk, ecPerBlock)));
    }

    const out = [];
    const maxDataLen = Math.max(g1Len, g2Len);
    for (let i = 0; i < maxDataLen; i++) {
      for (const blk of dataBlocks) {
        if (i < blk.length) out.push(blk[i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (const ec of ecBlocks) out.push(ec[i]);
    }
    return out;
  }

  function buildMatrix(version) {
    const size = version * 4 + 17;
    const mod = Array.from({ length: size }, () => new Int8Array(size)); // 0 empty, 1 dark, -1 light
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, dark) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      mod[r][c] = dark ? 1 : -1;
      isFunc[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr, c = c0 + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inSep = dr === -1 || dr === 7 || dc === -1 || dc === 7;
          const dark =
            !inSep &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFunc(r, c, dark);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    const centers = VERSIONS_M[version][6];
    for (const r of centers) {
      for (const c of centers) {
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(r + dr, c + dc, dark);
          }
        }
      }
    }

    // Dark module & reserve format info areas
    setFunc(size - 8, 8, true);
    for (let i = 0; i < 9; i++) {
      if (!isFunc[8][i]) setFunc(8, i, false);
      if (!isFunc[i][8]) setFunc(i, 8, false);
    }
    for (let i = 0; i < 8; i++) {
      if (!isFunc[8][size - 1 - i]) setFunc(8, size - 1 - i, false);
      if (!isFunc[size - 1 - i][8]) setFunc(size - 1 - i, 8, false);
    }

    // Version info for v >= 7
    if (version >= 7) {
      let rem = version;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
      const bits = (version << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const dark = ((bits >> i) & 1) === 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, dark);
        setFunc(b, a, dark);
      }
    }

    return { size, mod, isFunc };
  }

  function placeData(matrix, codewords) {
    const { size, mod, isFunc } = matrix;
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const r = upward ? size - 1 - vert : vert;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (!isFunc[r][c]) {
            let dark = false;
            if (bitIdx < totalBits) {
              dark = ((codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) === 1;
              bitIdx++;
            }
            mod[r][c] = dark ? 1 : -1;
          }
        }
      }
      upward = !upward;
    }
  }

  function applyFormatInfo(matrix, mask) {
    const { size, mod } = matrix;
    // ECC Level M = 00
    const data = (0b00 << 3) | mask;
    let rem = data;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
    const bits = ((data << 10) | rem) ^ 0x5412;

    const getBit = (i) => ((bits >> i) & 1) === 1 ? 1 : -1;
    // Around top-left
    for (let i = 0; i <= 5; i++) mod[8][i] = getBit(14 - i);
    mod[8][7] = getBit(8);
    mod[8][8] = getBit(7);
    mod[7][8] = getBit(6);
    for (let i = 9; i < 15; i++) mod[14 - i][8] = getBit(14 - i);
    // Split bottom-left & top-right
    for (let i = 0; i < 8; i++) mod[8][size - 1 - i] = getBit(i);
    for (let i = 0; i < 7; i++) mod[size - 1 - i][8] = getBit(14 - i);
  }

  function maskBit(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function penaltyScore(mod) {
    const n = mod.length;
    let score = 0;
    // Rule 1: runs in rows/cols
    for (let r = 0; r < n; r++) {
      let run = 1;
      for (let c = 1; c < n; c++) {
        if (mod[r][c] === mod[r][c - 1]) run++;
        else { if (run >= 5) score += 3 + (run - 5); run = 1; }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (let c = 0; c < n; c++) {
      let run = 1;
      for (let r = 1; r < n; r++) {
        if (mod[r][c] === mod[r - 1][c]) run++;
        else { if (run >= 5) score += 3 + (run - 5); run = 1; }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    // Rule 2: 2x2 blocks
    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = mod[r][c];
        if (v === mod[r][c + 1] && v === mod[r + 1][c] && v === mod[r + 1][c + 1]) score += 3;
      }
    }
    // Rule 4: dark ratio
    let dark = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (mod[r][c] === 1) dark++;
    const pct = Math.abs((dark * 100) / (n * n) - 50);
    score += Math.floor(pct / 5) * 10;
    return score;
  }

  function generateMatrix(text) {
    const bytes = encodeUTF8(String(text || ""));
    const version = pickVersion(bytes.length);
    const data = makeDataCodewords(bytes, version);
    const codewords = interleaveBlocks(data, version);

    let bestMod = null;
    let bestScore = Infinity;

    for (let mask = 0; mask < 8; mask++) {
      const m = buildMatrix(version);
      placeData(m, codewords);
      for (let r = 0; r < m.size; r++) {
        for (let c = 0; c < m.size; c++) {
          if (!m.isFunc[r][c] && maskBit(mask, r, c)) {
            m.mod[r][c] = -m.mod[r][c];
          }
        }
      }
      applyFormatInfo(m, mask);
      const s = penaltyScore(m.mod);
      if (s < bestScore) {
        bestScore = s;
        bestMod = m.mod;
      }
    }
    return bestMod;
  }

  function renderToCanvas(canvas, text, options = {}) {
    if (!canvas) return;
    const mod = generateMatrix(text);
    const n = mod.length;
    const quiet = options.quiet ?? 4;
    const sizePx = options.size ?? 260;
    const darkColor = options.darkColor || "#0b0d1a";
    const lightColor = options.lightColor || "#ffffff";

    const totalModules = n + quiet * 2;
    const scale = Math.max(2, Math.floor(sizePx / totalModules));
    const dim = totalModules * scale;
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = lightColor;
    ctx.fillRect(0, 0, dim, dim);
    ctx.fillStyle = darkColor;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (mod[r][c] === 1) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
  }

  window.PartyQR = { generateMatrix, renderToCanvas };
})();
