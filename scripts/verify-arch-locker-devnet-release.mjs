import { verifyRelease } from "./verify-release.mjs";

if (process.argv.length !== 2) {
  throw new Error("usage: node scripts/verify-arch-locker-devnet-release.mjs");
}

const result = verifyRelease();
console.log(`Verified immutable ArchLocker devnet release ${result.programId}.`);
console.log(`Executable SHA-256: ${result.executableSha256}`);
