/**
 * @file hash.ts
 * @description Provides absolutely pure, native NodeJS cryptographic functions to salt and hash passwords without external package reliance.
 */

// Import the native hardware-level NodeJS C++ crypto library
import crypto from 'crypto';

/**
 * Hashes a plaintext raw password using the PBKDF2 mathematical algorithm with a securely randomized 16-byte salt payload.
 * @param {string} password - The raw, human-readable user password structure
 * @returns {string} - A perfectly concatenated structural string containing the salt and the deeply hashed secret payload representation
 */
export const hashPassword = (password: string) => {
  // Generate 16 bytes worth of utterly random cryptographic data mathematically and encode as raw hex equivalents
  const salt = crypto.randomBytes(16).toString('hex');
  // Employ the intense PBKDF2 function utilizing precisely 1000 iteration cycles over SHA-512 architecture limiting brute-force speed mathematically
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  // Return the deeply encoded concatenated colon-separated salt configuration so future verifications don't lose context
  return `${salt}:${hash}`;
};

/**
 * Validates arbitrary plaintext inputs against our secure database hash arrays.
 * @param {string} password - The current unvalidated plaintext attempting access
 * @param {string} storedHash - The absolutely exact known-good generic hash layout fetched out of our secure User documents
 * @returns {boolean} - Validates whether the regenerated hash is intrinsically mathematically equivalent to the known database truth
 */
export const verifyPassword = (password: string, storedHash: string) => {
  // Divide the stored DB string structurally using our colon delimiter into explicitly its original `salt` and resultant mathematical `key` components
  const [salt, key] = storedHash.split(':');
  // Immediate graceful rejection logic: Ensure our stored hash string definitively provided both critical mathematical values successfully
  if (!salt || !key) return false;
  // Rigorously subject the newly inputted raw password string to the exact identical PBKDF2 algorithm structure utilizing the retrieved database historic salt properties
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  // Ensure the explicitly generated immediate hash natively maps identically to the historical database generated key logic
  return hash === key;
};
