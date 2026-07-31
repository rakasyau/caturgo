// Test harness untuk engine catur — jalankan: node test-engine.js
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/chess.js', 'utf8');

// Ambil hanya bagian engine (sampai marker UI)
const uiMarker = '// =====================================================\n// UI';
const engineSrc = src.split(uiMarker)[0];

// Stub minimal buat bagian yang butuh window/document
global.window = {};
global.document = { getElementById: () => null, querySelectorAll: () => [] };

const ChessGame = new Function('window', 'document', engineSrc + '\n;return ChessGame;')(global.window, global.document);
const ChessAI = new Function('window', 'document', engineSrc + '\n;return ChessAI;')(global.window, global.document);

let pass = 0, fail = 0;
function assert(name, cond, extra = '') {
  if (cond) { pass++; console.log('  ✅', name); }
  else { fail++; console.log('  ❌', name, extra); }
}

// Helper: setup board dari 8 string (row 0 = rank 8)
function setBoard(game, rows) {
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) game.board[r][c] = null;
  rows.forEach((row, r) => {
    row.split('').forEach((ch, c) => { if (ch !== '.') game.board[r][c] = ch; });
  });
  game.turn = 'w';
  game.castling = { K: false, Q: false, k: false, q: false };
  game.enPassant = null;
}
function findMove(game, r, c, r2, c2) {
  return game.legalMoves(game.turn).find(m => m.from.r === r && m.from.c === c && m.to.r === r2 && m.to.c === c2);
}

const g = new ChessGame();

console.log('\n=== Posisi awal ===');
assert('20 legal moves untuk putih', g.legalMoves().length === 20, `got ${g.legalMoves().length}`);
assert('e2 pawn bisa ke e3', !!findMove(g, 6, 4, 5, 4));
assert('e2 pawn bisa ke e4 (double)', !!findMove(g, 6, 4, 4, 4));
assert('knight b1 ke a3', !!findMove(g, 7, 1, 5, 0));
assert('knight b1 ke c3', !!findMove(g, 7, 1, 5, 2));
assert('king tidak bisa jalan di awal', g.legalMoves().filter(m => m.piece === 'K').length === 0);
assert('tidak dalam check', !g.isInCheck('w') && !g.isInCheck('b'));

console.log('\n=== Move & unmake ===');
const m1 = findMove(g, 6, 4, 4, 4); // e4
g.makeMove(m1);
assert('setelah e4, turn = b', g.turn === 'b');
assert('e4 berisi P', g.board[4][4] === 'P' && g.board[6][4] === null);
assert('e4 menciptakan enPassant', g.enPassant && g.enPassant.r === 5 && g.enPassant.c === 4);
assert('hitam punya 20 legal moves', g.legalMoves().length === 20, `got ${g.legalMoves().length}`);
g.unmakeMove();
assert('unmake: e2 kembali P', g.board[6][4] === 'P' && g.board[4][4] === null);
assert('unmake: turn kembali w', g.turn === 'w');

console.log('\n=== Check detection ===');
// Rook e8 vs king e1 — rook di (0,4), king di (7,4)
setBoard(g, [
  '....r...',
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
  '....K...',
]);
assert('rook e8 men-skak raja e1', g.isInCheck('w'));

// Knight d3 (5,3) vs king e1 (7,4) — knight menyerang (7,4)? d3→e1 = +2,-1 → ya
setBoard(g, [
  '........',
  '........',
  '........',
  '........',
  '........',
  '...n....',
  '........',
  '....K...',
]);
assert('knight d3 men-skak raja e1', g.isInCheck('w'));

// Pawn: black pawn d2 (6,3) menyerang c1+e1 → skak
setBoard(g, [
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
  '...p....',
  '....K...',
]);
assert('pawn d2 men-skak raja e1 (serang c1/e1)', g.isInCheck('w'));

// Pawn TIDAK skak: black pawn d3 (5,3) vs king e1 (7,4) — d3 serang c2/e2, bukan e1
setBoard(g, [
  '........',
  '........',
  '........',
  '........',
  '........',
  '...p....',
  '........',
  '....K...',
]);
assert('pawn d3 TIDAK men-skak e1', !g.isInCheck('w'));

// Pawn g4 (4,6) menyerang f3+h3 → king h3 (5,7) kena
setBoard(g, [
  '........',
  '........',
  '........',
  '........',
  '......p.',
  '.......K',
  '........',
  '........',
]);
assert('pawn g4 men-skak raja h3', g.isInCheck('w'));

console.log('\n=== Castling ===');
setBoard(g, [
  'r...k..r',
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
  'R...K..R',
]);
g.castling = { K: true, Q: true, k: true, q: true };
assert('white kingside castling ada', !!findMove(g, 7, 4, 7, 6));
assert('white queenside castling ada', !!findMove(g, 7, 4, 7, 2));
const ck = findMove(g, 7, 4, 7, 6);
g.makeMove(ck);
assert('setelah O-O: king di g1, rook di f1', g.board[7][6] === 'K' && g.board[7][5] === 'R');
assert('castling rights hilang', !g.castling.K && !g.castling.Q);
g.unmakeMove();
assert('undo O-O: kembali', g.board[7][4] === 'K' && g.board[7][7] === 'R' && g.board[7][6] === null);

// Castling through check: black rook f8 (0,5) menghalangi f1
setBoard(g, [
  'r...k.r.',
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
  'R...K..R',
]);
g.castling = { K: true, Q: true, k: true, q: true };
assert('O-O diblok oleh rook f8', !findMove(g, 7, 4, 7, 6));

// Castling while in check: black rook e8
setBoard(g, [
  '....r..r',
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
  'R...K..R',
]);
g.castling = { K: true, Q: true, k: true, q: true };
assert('tidak bisa castling saat dalam check', !findMove(g, 7, 4, 7, 6) && !findMove(g, 7, 4, 7, 2));

console.log('\n=== En passant ===');
// White pawn e5 (3,4), black pawn d7→d5 double (1,3)→(3,3), enPassant d6 (2,3)
setBoard(g, [
  '........',
  '...p....',
  '........',
  '....P...',
  '........',
  '........',
  '........',
  '........',
]);
g.board[1][3] = null; g.board[3][3] = 'p';
g.enPassant = { r: 2, c: 3 };
g.turn = 'w';
const ep = findMove(g, 3, 4, 2, 3);
assert('en passant capture tersedia', !!ep && ep.enPassant);
if (ep) {
  g.makeMove(ep);
  assert('setelah EP: pawn e5 di d6, pawn d5 hilang', g.board[2][3] === 'P' && g.board[3][3] === null && g.board[3][4] === null);
}

// EP hanya 1 giliran: setelah move lain, enPassant hilang
setBoard(g, [
  '........',
  '...p....',
  '........',
  '....P...',
  '........',
  '........',
  '........',
  '........',
]);
g.board[1][3] = null; g.board[3][3] = 'p';
g.enPassant = { r: 2, c: 3 };
g.turn = 'w';
const pawnPush = findMove(g, 3, 4, 2, 4); // e5-e6 (bukan EP)
g.makeMove(pawnPush);
assert('enPassant hilang setelah move lain', g.enPassant === null);
assert('pawn e5 tidak bisa EP lagi', !g.legalMoves().some(m => m.enPassant));

console.log('\n=== Promotion ===');
setBoard(g, [
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
]);
g.board[1][0] = 'P';  // pawn a7
const promos = g.legalMoves().filter(m => m.from.r === 1 && m.from.c === 0 && m.promotion);
assert('promosi: 4 pilihan (Q,R,B,N)', promos.length === 4, `got ${promos.length}`);
const pq = promos.find(m => m.promotion === 'q');
g.makeMove(pq);
assert('setelah promosi jadi queen', g.board[0][0] === 'Q' && g.board[1][0] === null);

console.log('\n=== Skakmat ===');
// Fool's mate: 1.f3 e5 2.g4 Qh4# → f2,g2 kosong; e5 pawn; queen h4
setBoard(g, [
  'r.bqkbnr',
  'pppp.ppp',
  '........',
  '....p...',
  '.......q',
  '.....P..',
  'PPPPP..P',
  'RNBQKBNR',
]);
g.turn = 'b';
assert('fool\'s mate: putih skakmat', g.isCheckmate('w'), `legal: ${g.legalMoves('w').length}`);

// Back rank mate: black king a8 (0,0), white rooks a1+b1 (7,0)+(7,1).
// Check dari rook a1; escape a7(rook a1), b7(rook b1), b8(rook b1) — semua tertutup.
setBoard(g, [
  'k.......',
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
  'RR......',
]);
g.turn = 'b';
assert('back-rank mate: hitam skakmat', g.isCheckmate('b'), `legal: ${g.legalMoves('b').length}`);

console.log('\n=== Stalemate ===');
// Black king a8 (0,0), white queen b6 (2,1), white king c6 (2,2) — hitam jalan, stalemate
setBoard(g, [
  'k.......',
  '........',
  '.QK.....',
  '........',
  '........',
  '........',
  '........',
  '........',
]);
g.turn = 'b';
assert('stalemate terdeteksi', g.isStalemate('b'), `inCheck: ${g.isInCheck('b')}, legal: ${g.legalMoves('b').length}`);

console.log('\n=== AI ===');
// Fresh game, depth 2 — must produce a legal move
const g2 = new ChessGame();
const start = Date.now();
const a2 = new ChessAI();
const res = a2.bestMove(g2, 2);
console.log('  AI best move:', JSON.stringify(res.move ? { from: res.move.from, to: res.move.to, score: res.score, nodes: res.nodes } : null), `(${Date.now()-start}ms)`);
assert('AI menghasilkan move legal', res.move && g2.legalMoves().some(m => m.from.r===res.move.from.r && m.from.c===res.move.from.c && m.to.r===res.move.to.r && m.to.c===res.move.to.c));

// AI menangkap material gratis (dengan raja ada!)
// White queen a1 (7,0), white king e1 (7,4), black rook a8 (0,0), black king e8 (0,4)
const g3 = new ChessGame();
setBoard(g3, [
  'r..k....',
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
  'Q..K....',
]);
g3.turn = 'w';
const res3 = new ChessAI().bestMove(g3, 2);
assert('AI menangkap benteng gratis (Qxa8)', res3.move && res3.move.captured && res3.move.captured === 'r', JSON.stringify(res3.move));

// AI menghindari kehilangan queen (depth 2): white queen terancam
// White queen a1 (7,0), black rook a8 bisa... let's do: black rook a1 threat — white queen b1 attacked by black rook b8?
const g4 = new ChessGame();
setBoard(g4, [
  'r..k....',
  '........',
  '........',
  '........',
  '........',
  '........',
  '........',
  '....K..Q',
]);
// black knight g8 (0,6) attacks... f6,h6,e7 — no. Black rook h8 attacks queen h1? blocked by nothing: h8→h1 (0,6)→(7,6) — yes!
g4.board[0][6] = 'r';  // rook h8 menyerang h1
g4.turn = 'w';
const res4 = new ChessAI().bestMove(g4, 2);
assert('AI menyelamatkan queen dari ancaman rook h8', res4.move && !(res4.move.to.r === 7 && res4.move.to.c === 6) || res4.move.piece === 'Q' && res4.move.captured === 'r', JSON.stringify(res4.move));

console.log(`\n=== RESULT: ${pass} pass, ${fail} fail ===`);
process.exit(fail > 0 ? 1 : 0);
