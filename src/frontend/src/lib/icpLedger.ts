import type { Principal } from "@icp-sdk/core/principal";

/**
 * SHA-224 implementation for ICP Account Identifier generation
 * Based on SHA-256 with different initial hash values and truncated output
 */
function sha224(data: Uint8Array): Uint8Array {
  // SHA-224 initial hash values (different from SHA-256)
  const H = new Uint32Array([
    0xc1059ed8, 0x367cd507, 0x3070dd17, 0xf70e5939, 0xffc00b31, 0x68581511,
    0x64f98fa7, 0xbefa4fa4,
  ]);

  // SHA-256 constants
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
    0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
    0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
    0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
    0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
    0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
    0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
    0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);

  // Padding
  const msgLen = data.length;
  const bitLen = msgLen * 8;
  const paddingLen =
    msgLen % 64 < 56 ? 56 - (msgLen % 64) : 120 - (msgLen % 64);
  const totalLen = msgLen + paddingLen + 8;
  const padded = new Uint8Array(totalLen);
  padded.set(data);
  padded[msgLen] = 0x80;

  // Append length as 64-bit big-endian
  const view = new DataView(padded.buffer);
  view.setUint32(totalLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(totalLen - 4, bitLen >>> 0, false);

  // Process blocks
  for (let i = 0; i < totalLen; i += 64) {
    const W = new Uint32Array(64);

    // Prepare message schedule
    for (let t = 0; t < 16; t++) {
      W[t] = view.getUint32(i + t * 4, false);
    }

    for (let t = 16; t < 64; t++) {
      const s0 = rotr(W[t - 15], 7) ^ rotr(W[t - 15], 18) ^ (W[t - 15] >>> 3);
      const s1 = rotr(W[t - 2], 17) ^ rotr(W[t - 2], 19) ^ (W[t - 2] >>> 10);
      W[t] = (W[t - 16] + s0 + W[t - 7] + s1) >>> 0;
    }

    // Working variables
    let a = H[0];
    let b = H[1];
    let c = H[2];
    let d = H[3];
    let e = H[4];
    let f = H[5];
    let g = H[6];
    let h = H[7];

    // Main loop
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[t] + W[t]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    // Update hash values
    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  // Return only first 224 bits (28 bytes) for SHA-224
  const result = new Uint8Array(28);
  const resultView = new DataView(result.buffer);
  for (let i = 0; i < 7; i++) {
    resultView.setUint32(i * 4, H[i], false);
  }

  return result;
}

function rotr(n: number, b: number): number {
  return (n >>> b) | (n << (32 - b));
}

/**
 * CRC32 implementation for ICP Account Identifier checksum
 */
function crc32(data: Uint8Array): number {
  // CRC32 lookup table
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c;
  }

  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    crc = table[(crc ^ data[i]) & 0xff] ^ (crc >>> 8);
  }

  return (crc ^ 0xffffffff) >>> 0;
}

/**
 * Generate ICP Ledger Account Identifier from Principal
 * Implements the standard ICP account derivation logic:
 * 1. Compute SHA-224 hash of: domain separator (0x0A) + "account-id" + principal bytes + subaccount (32 zeros)
 * 2. Compute CRC32 checksum of the hash
 * 3. Prepend checksum to hash
 * 4. Encode as 64-character hexadecimal string
 */
export function generateAccountIdentifier(
  principal: Principal,
  subAccount?: Uint8Array,
): string {
  // Domain separator
  const domainSeparator = new Uint8Array([0x0a]);

  // ASCII "account-id"
  const accountIdText = new TextEncoder().encode("account-id");

  // Principal bytes
  const principalBytes = principal.toUint8Array();

  // Subaccount (32 bytes of zeros if not provided)
  const subAccountBytes = subAccount || new Uint8Array(32);

  // Concatenate all parts
  const data = new Uint8Array(
    domainSeparator.length +
      accountIdText.length +
      principalBytes.length +
      subAccountBytes.length,
  );

  let offset = 0;
  data.set(domainSeparator, offset);
  offset += domainSeparator.length;
  data.set(accountIdText, offset);
  offset += accountIdText.length;
  data.set(principalBytes, offset);
  offset += principalBytes.length;
  data.set(subAccountBytes, offset);

  // Compute SHA-224 hash
  const hash = sha224(data);

  // Compute CRC32 checksum of the hash
  const checksumValue = crc32(hash);

  // Convert checksum to 4 bytes (big-endian)
  const checksumBytes = new Uint8Array(4);
  checksumBytes[0] = (checksumValue >>> 24) & 0xff;
  checksumBytes[1] = (checksumValue >>> 16) & 0xff;
  checksumBytes[2] = (checksumValue >>> 8) & 0xff;
  checksumBytes[3] = checksumValue & 0xff;

  // Prepend checksum to hash (4 + 28 = 32 bytes total)
  const accountIdentifier = new Uint8Array(32);
  accountIdentifier.set(checksumBytes, 0);
  accountIdentifier.set(hash, 4);

  // Convert to hexadecimal string (64 characters)
  return Array.from(accountIdentifier)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Validate ICP Account Identifier format
 * Must be exactly 64 hexadecimal characters
 */
export function isValidAccountIdentifier(accountId: string): boolean {
  return /^[0-9a-fA-F]{64}$/.test(accountId);
}

/**
 * Format ICP amount from e8s (smallest unit) to ICP
 */
export function formatIcpAmount(e8s: bigint | number): string {
  const amount = typeof e8s === "bigint" ? Number(e8s) : e8s;
  return (amount / 100000000).toFixed(8);
}

/**
 * Parse ICP amount from string to e8s
 */
export function parseIcpAmount(icp: string): bigint {
  const amount = Number.parseFloat(icp);
  if (Number.isNaN(amount) || amount < 0) {
    throw new Error("Invalid ICP amount");
  }
  return BigInt(Math.floor(amount * 100000000));
}
