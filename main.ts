// Wi-Fi Password Punchline Sprint, built 9 Dec 2026.
//
// The brief: one line, at most 140 characters, really about Wi-Fi
// passwords — the network, the router or the login has to be the
// thing the punchline turns on. Economical, one breath, repeatable
// to a friend, and it must not explain itself.
//
// Angles considered and dropped:
// - "password123 / admin / guest123" guest-network guesses: the
//   obvious first try everyone writes, so the turn is dead on
//   arrival.
// - A wedding-anniversary password that is secretly the only
//   backup copy: warm and repeatable, but the router is just
//   scenery; the joke is really about forgetting anniversaries.
// - A parent setting the password to cleanYourRoom so logging on
//   means getting parented by the router: tight, but the password
//   itself does all the work and there is no second turn.
// - The factory serial number nobody can read off the sticker:
//   visual, but it needs a flashlight and a magnifying glass of
//   setup before it lands.
//
// The line kept turns twice. First the fake password sounds like
// a brush-off — the host who will not just say the password. Then
// "It isn't" admits the lie, and the sticky note under the router
// (where the real password lives in half the homes on earth)
// quietly finishes the job: the guest was sent to the one place
// the truth was taped all along. Router, login and password are
// all load-bearing, nothing is explained twice, and it retells
// cleanly without any setup beyond the line itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I tell guests the Wi-Fi password is lookundertherouter. " +
  "It isn't \u2014 but by then they've found the sticky note.";

// Gate: UTF-8 text, 1 to 140 characters, not only white space,
// and a single line (the judge reads one-liners).
const chars = [...line].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry line is ${chars} chars, gate is 1-140`);
}
if (line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error("entry line must be one non-blank line");
}
// The punchline must turn on the password and the router, not on
// generic tech trouble: both words stay load-bearing in the line.
if (!line.includes("Wi-Fi password") || !line.includes("router")) {
  throw new Error("entry line lost its Wi-Fi password / router turn");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`${chars} characters`);
