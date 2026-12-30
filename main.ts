// Reverse the lines of the one input file, byte for byte.
//
// The grader starts this program with no argument: the input is the only
// file in /input (named <id>.in) and the answer goes to /output/<id>.out.
// Only the LF byte (0x0A) ends a line. Every other byte -- CR, NUL, a
// byte-order mark, the bytes of any UTF-8 character -- is line content
// and is copied back exactly, so the work is done on the raw Buffer and
// the text is never decoded. That also keeps a multi-byte character
// whole wherever it stands, and keeps U+FEFF where its line puts it.
//
// A trailing LF ends the last line; it does not start another empty one.
// A last line with no LF after it is still a line and gains one in the
// answer. An empty file gives an empty answer file, which is still
// written.
//
// Speed: Buffer.indexOf finds each LF in C, the line starts live in one
// Int32Array, and the answer is assembled in a single pre-sized Buffer
// with one copy per line. Nothing is quadratic in the number of lines,
// so a million lines stay far inside the time caps.
const fs = require("node:fs");
const path = require("node:path");

const LF = 0x0a;

function main() {
  const names = fs.readdirSync("/input").filter((n) => n.endsWith(".in"));
  if (names.length !== 1) {
    throw new Error("expected exactly one .in file in /input, got " + names.length);
  }
  const id = names[0].slice(0, -3);
  const data = fs.readFileSync(path.join("/input", names[0]));
  const len = data.length;

  if (len === 0) {
    fs.mkdirSync("/output", { recursive: true });
    fs.writeFileSync(path.join("/output", id + ".out"), data);
    return;
  }

  // starts[k] is where line k begins; a sentinel start after the last
  // line makes every line's end starts[k + 1] - 1. The sentinel is len
  // when the file ends in an LF (so the last line ends at len - 1, just
  // before that LF) and len + 1 when it does not (the last line runs to
  // len, and the answer is one byte longer than the input).
  const starts = new Int32Array(len + 2);
  let lines = 0;
  let at = 0;
  for (;;) {
    starts[lines++] = at;
    const nl = data.indexOf(LF, at);
    if (nl === -1) break;
    at = nl + 1;
    if (at === len) break; // trailing LF: no further line follows it
  }
  const endsWithLf = data[len - 1] === LF;
  starts[lines] = endsWithLf ? len : len + 1;

  const outLen = endsWithLf ? len : len + 1;
  const out = Buffer.allocUnsafe(outLen);
  let pos = 0;
  for (let k = lines - 1; k >= 0; k--) {
    const begin = starts[k];
    const end = starts[k + 1] - 1;
    if (end > begin) pos += data.copy(out, pos, begin, end);
    out[pos++] = LF;
  }

  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(path.join("/output", id + ".out"), out.subarray(0, pos));
}

main();
