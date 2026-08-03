// =====================================================
// ♟️ CHESS ENGINE + AI + UI  (single-file, vanilla JS)
// =====================================================

// ---------- SVG Pieces (detailed, hand-crafted) ----------
const SVG_PIECES = {
  // White pieces — cream + dark outline
  K: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#1a1208" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#fff" stroke-linecap="butt"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#fff"/><path d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0"/></g></svg>`,
  Q: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="#fff" stroke="#1a1208" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><circle cx="6" cy="12" r="2"/><circle cx="14" cy="9" r="2"/><circle cx="22.5" cy="8" r="2"/><circle cx="31" cy="9" r="2"/><circle cx="39" cy="12" r="2"/></g></svg>`,
  R: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="#fff" fill-rule="evenodd" stroke="#1a1208" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zm3-3v-4h21v4H12zm-1-22V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke-linejoin="miter"/></g></svg>`,
  B: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke="#1a1208" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#fff" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2zM15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 11-5 0 2.5 2.5 0 115 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke-linejoin="miter"/></g></svg>`,
  N: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke="#1a1208" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#fff"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#fff"/><path d="M9.5 25.5a.5.5 0 11-1 0 .5.5 0 111 0zm5.433-9.75a.5 1.5 30 11-.866-.5.5 1.5 30 11.866.5z" fill="#1a1208" stroke="#1a1208"/></g></svg>`,
  P: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#1a1208" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  // Black pieces — same shapes, dark fill
  k: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#1a1208" stroke-linecap="butt"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#1a1208"/><path d="M20 8h5" stroke-linejoin="miter"/><path d="M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="#fff"/></g></svg>`,
  q: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="#1a1208" stroke="#1a1208" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g stroke="none"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/></g></svg>`,
  r: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="#1a1208" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zm3-3v-4h21v4H12zm-1-22V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke="#fff" stroke-linejoin="miter"/></g></svg>`,
  b: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#1a1208" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2zM15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 11-5 0 2.5 2.5 0 115 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke="#fff" stroke-linejoin="miter"/></g></svg>`,
  n: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#1a1208"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#1a1208"/><path d="M9.5 25.5a.5.5 0 11-1 0 .5.5 0 111 0zm5.433-9.75a.5 1.5 30 11-.866-.5.5 1.5 30 11.866.5z" fill="#fff" stroke="#fff"/></g></svg>`,
  p: `<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#1a1208" stroke="#000" stroke-width="1.5" stroke-linecap="round"/></svg>`,
};

const PIECE_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const LETTER_TO_FILE = { a: 0, b: 1, c: 2, d: 3, e: 4, f: 5, g: 6, h: 7 };
const FILE_TO_LETTER = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

// =====================================================
// CHESS GAME STATE & RULES
// =====================================================
class ChessGame {
  constructor() {
    this.reset();
  }

  reset() {
    // 8x8 board, [0][0] = a8 (top-left, black's back rank)
    this.board = [
      ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
      ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
      ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'],
    ];
    this.turn = 'w';
    this.castling = { K: true, Q: true, k: true, q: true };
    this.enPassant = null;          // {r, c} square that was jumped over
    this.halfmoveClock = 0;
    this.fullmoveNumber = 1;
    this.history = [];              // [{move, captured, castling, enPassant, halfmoveClock, promotion}]
    this.moveNotation = [];         // for display
  }

  pieceColor(p) { return p === p.toUpperCase() ? 'w' : 'b'; }
  inBounds(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }

  // ---- Pseudo-legal move generation ----
  generateMoves(color = this.turn, includeCastling = true) {
    const moves = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (!p || this.pieceColor(p) !== color) continue;
        const type = p.toLowerCase();
        if (type === 'p') this._pawnMoves(r, c, p, color, moves);
        else if (type === 'n') this._knightMoves(r, c, p, color, moves);
        else if (type === 'b' || type === 'r' || type === 'q') this._sliderMoves(r, c, p, color, type, moves);
        else if (type === 'k') this._kingMoves(r, c, p, color, moves, includeCastling);
      }
    }
    return moves;
  }

  _addMove(r, c, nr, nc, piece, moves, opts = {}) {
    const target = this.board[nr][nc];
    if (target && this.pieceColor(target) === this.pieceColor(piece)) return false;
    moves.push({ from: { r, c }, to: { r: nr, c: nc }, piece, captured: target || null, ...opts });
    return target === null;
  }

  _pawnMoves(r, c, p, color, moves) {
    // White pawns live at high rows (rank 2 = row 6) and move toward row 0.
    const dir = color === 'w' ? -1 : 1;
    const startRow = color === 'w' ? 6 : 1;
    const promoRow = color === 'w' ? 0 : 7;
    // forward 1
    if (this.inBounds(r + dir, c) && !this.board[r + dir][c]) {
      if (r + dir === promoRow) {
        for (const pr of ['q', 'r', 'b', 'n']) moves.push({ from: { r, c }, to: { r: r + dir, c }, piece: p, promotion: pr });
      } else {
        moves.push({ from: { r, c }, to: { r: r + dir, c }, piece: p });
        // forward 2
        if (r === startRow && !this.board[r + 2 * dir][c]) {
          moves.push({ from: { r, c }, to: { r: r + 2 * dir, c }, piece: p, double: true });
        }
      }
    }
    // captures + en passant
    for (const dc of [-1, 1]) {
      const nr = r + dir, nc = c + dc;
      if (!this.inBounds(nr, nc)) continue;
      const t = this.board[nr][nc];
      if (t && this.pieceColor(t) !== color) {
        if (nr === promoRow) {
          for (const pr of ['q', 'r', 'b', 'n']) moves.push({ from: { r, c }, to: { r: nr, c: nc }, piece: p, captured: t, promotion: pr });
        } else {
          moves.push({ from: { r, c }, to: { r: nr, c: nc }, piece: p, captured: t });
        }
      } else if (!t && this.enPassant && this.enPassant.r === nr && this.enPassant.c === nc) {
        const capturedPawn = this.board[r][nc];
        moves.push({ from: { r, c }, to: { r: nr, c: nc }, piece: p, captured: capturedPawn, enPassant: true });
      }
    }
  }

  _knightMoves(r, c, p, color, moves) {
    for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
      const nr = r + dr, nc = c + dc;
      if (this.inBounds(nr, nc)) this._addMove(r, c, nr, nc, p, moves);
    }
  }

  _sliderMoves(r, c, p, color, type, moves) {
    const dirs = [];
    if (type === 'b' || type === 'q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
    if (type === 'r' || type === 'q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
    for (const [dr, dc] of dirs) {
      let nr = r + dr, nc = c + dc;
      while (this.inBounds(nr, nc)) {
        const t = this.board[nr][nc];
        if (!t) {
          moves.push({ from: { r, c }, to: { r: nr, c: nc }, piece: p });
        } else {
          if (this.pieceColor(t) !== color) moves.push({ from: { r, c }, to: { r: nr, c: nc }, piece: p, captured: t });
          break;
        }
        nr += dr; nc += dc;
      }
    }
  }

  _kingMoves(r, c, p, color, moves, includeCastling) {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr, nc = c + dc;
        if (this.inBounds(nr, nc)) this._addMove(r, c, nr, nc, p, moves);
      }
    }
    if (includeCastling) this._castlingMoves(r, c, p, color, moves);
  }

  _castlingMoves(r, c, p, color, moves) {
    if (color === 'w' && r === 7 && c === 4) {
      if (this.castling.K && !this.board[7][5] && !this.board[7][6] && this.board[7][7] === 'R' &&
          !this.isSquareAttacked(7, 4, 'b') && !this.isSquareAttacked(7, 5, 'b') && !this.isSquareAttacked(7, 6, 'b')) {
        moves.push({ from: { r, c }, to: { r: 7, c: 6 }, piece: p, castling: 'K' });
      }
      if (this.castling.Q && !this.board[7][3] && !this.board[7][2] && !this.board[7][1] && this.board[7][0] === 'R' &&
          !this.isSquareAttacked(7, 4, 'b') && !this.isSquareAttacked(7, 3, 'b') && !this.isSquareAttacked(7, 2, 'b')) {
        moves.push({ from: { r, c }, to: { r: 7, c: 2 }, piece: p, castling: 'Q' });
      }
    }
    if (color === 'b' && r === 0 && c === 4) {
      if (this.castling.k && !this.board[0][5] && !this.board[0][6] && this.board[0][7] === 'r' &&
          !this.isSquareAttacked(0, 4, 'w') && !this.isSquareAttacked(0, 5, 'w') && !this.isSquareAttacked(0, 6, 'w')) {
        moves.push({ from: { r, c }, to: { r: 0, c: 6 }, piece: p, castling: 'k' });
      }
      if (this.castling.q && !this.board[0][3] && !this.board[0][2] && !this.board[0][1] && this.board[0][0] === 'r' &&
          !this.isSquareAttacked(0, 4, 'w') && !this.isSquareAttacked(0, 3, 'w') && !this.isSquareAttacked(0, 2, 'w')) {
        moves.push({ from: { r, c }, to: { r: 0, c: 2 }, piece: p, castling: 'q' });
      }
    }
  }

  // ---- Attack detection (for check) ----
  isSquareAttacked(r, c, byColor) {
    // Pawn attacks: a white pawn attacks from ONE ROW BELOW (r+1), a black
    // pawn from one row above (r-1) — consistent with _pawnMoves directions.
    const pawnRow = r + (byColor === 'w' ? 1 : -1);
    for (const dc of [-1, 1]) {
      const pc = c + dc;
      if (this.inBounds(pawnRow, pc)) {
        const p = this.board[pawnRow][pc];
        if (p && p.toLowerCase() === 'p' && this.pieceColor(p) === byColor) return true;
      }
    }
    // Knight
    for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
      const nr = r + dr, nc = c + dc;
      if (!this.inBounds(nr, nc)) continue;
      const p = this.board[nr][nc];
      if (p && p.toLowerCase() === 'n' && this.pieceColor(p) === byColor) return true;
    }
    // King
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr, nc = c + dc;
        if (!this.inBounds(nr, nc)) continue;
        const p = this.board[nr][nc];
        if (p && p.toLowerCase() === 'k' && this.pieceColor(p) === byColor) return true;
      }
    }
    // Sliding (bishop/queen on diagonals)
    for (const [dr, dc] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
      let nr = r + dr, nc = c + dc;
      while (this.inBounds(nr, nc)) {
        const p = this.board[nr][nc];
        if (p) {
          if (this.pieceColor(p) === byColor && (p.toLowerCase() === 'b' || p.toLowerCase() === 'q')) return true;
          break;
        }
        nr += dr; nc += dc;
      }
    }
    // Sliding (rook/queen on lines)
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      let nr = r + dr, nc = c + dc;
      while (this.inBounds(nr, nc)) {
        const p = this.board[nr][nc];
        if (p) {
          if (this.pieceColor(p) === byColor && (p.toLowerCase() === 'r' || p.toLowerCase() === 'q')) return true;
          break;
        }
        nr += dr; nc += dc;
      }
    }
    return false;
  }

  findKing(color) {
    const target = color === 'w' ? 'K' : 'k';
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (this.board[r][c] === target) return { r, c };
    return null;
  }

  isInCheck(color) {
    const k = this.findKing(color);
    if (!k) return false;
    return this.isSquareAttacked(k.r, k.c, color === 'w' ? 'b' : 'w');
  }

  // ---- Make / unmake ----
  makeMove(move) {
    const snapshot = {
      move: JSON.parse(JSON.stringify(move)),
      captured: null, castling: { ...this.castling }, enPassant: this.enPassant,
      halfmoveClock: this.halfmoveClock, turn: this.turn,
    };
    const { from, to, piece, captured, promotion, castling, enPassant: epFlag, double } = move;

    // Save castled rook move
    if (castling) {
      if (castling === 'K') { this.board[7][5] = 'R'; this.board[7][7] = null; }
      else if (castling === 'Q') { this.board[7][3] = 'R'; this.board[7][0] = null; }
      else if (castling === 'k') { this.board[0][5] = 'r'; this.board[0][7] = null; }
      else if (castling === 'q') { this.board[0][3] = 'r'; this.board[0][0] = null; }
    }
    // En passant capture
    if (epFlag) {
      snapshot.capturedPawn = { r: from.r, c: to.c };
      this.board[from.r][to.c] = null;
    }

    snapshot.captured = captured ? this.board[to.r][to.c] : null;

    // Move piece
    this.board[to.r][to.c] = promotion ? (piece === 'P' ? 'Q' : 'q') : piece;
    this.board[from.r][from.c] = null;

    // Update en passant square
    this.enPassant = double ? { r: (from.r + to.r) / 2, c: from.c } : null;

    // Update castling rights
    if (piece === 'K') { this.castling.K = false; this.castling.Q = false; }
    if (piece === 'k') { this.castling.k = false; this.castling.q = false; }
    if (piece === 'R' && from.r === 7 && from.c === 7) this.castling.K = false;
    if (piece === 'R' && from.r === 7 && from.c === 0) this.castling.Q = false;
    if (piece === 'r' && from.r === 0 && from.c === 7) this.castling.k = false;
    if (piece === 'r' && from.r === 0 && from.c === 0) this.castling.q = false;
    if (this.board[7][0] !== 'R') this.castling.Q = false;
    if (this.board[7][7] !== 'R') this.castling.K = false;
    if (this.board[0][0] !== 'r') this.castling.q = false;
    if (this.board[0][7] !== 'r') this.castling.k = false;

    this.history.push(snapshot);
    this.halfmoveClock = (piece.toLowerCase() === 'p' || captured) ? 0 : this.halfmoveClock + 1;
    this.turn = this.turn === 'w' ? 'b' : 'w';
    if (this.turn === 'w') this.fullmoveNumber++;
    return snapshot;
  }

  unmakeMove() {
    const snap = this.history.pop();
    if (!snap) return null;
    const { move } = snap;
    const { from, to, piece, promotion, castling, enPassant: epFlag, captured } = move;

    // Move piece back
    this.board[from.r][from.c] = piece;
    this.board[to.r][to.c] = snap.captured || null;

    // Undo castling rook
    if (castling) {
      if (castling === 'K') { this.board[7][7] = 'R'; this.board[7][5] = null; }
      else if (castling === 'Q') { this.board[7][0] = 'R'; this.board[7][3] = null; }
      else if (castling === 'k') { this.board[0][7] = 'r'; this.board[0][5] = null; }
      else if (castling === 'q') { this.board[0][0] = 'r'; this.board[0][3] = null; }
    }
    // Undo en passant
    if (epFlag && snap.capturedPawn) {
      this.board[snap.capturedPawn.r][snap.capturedPawn.c] = captured;
      this.board[to.r][to.c] = null;
    }
    this.castling = snap.castling;
    this.enPassant = snap.enPassant;
    this.halfmoveClock = snap.halfmoveClock;
    this.turn = snap.turn;
    if (this.turn === 'b') this.fullmoveNumber--;
    return snap;
  }

  // ---- Legal moves ----
  legalMoves(color = this.turn) {
    const pseudo = this.generateMoves(color, true);
    const legal = [];
    for (const m of pseudo) {
      this.makeMove(m);
      if (!this.isInCheck(color)) legal.push(m);
      this.unmakeMove();
    }
    return legal;
  }

  isCheckmate(color = this.turn) {
    return this.isInCheck(color) && this.legalMoves(color).length === 0;
  }
  isStalemate(color = this.turn) {
    return !this.isInCheck(color) && this.legalMoves(color).length === 0;
  }

  // ---- Notation ----
  toAlgebraic(move) {
    if (move.castling === 'K') return 'O-O';
    if (move.castling === 'Q' || move.castling === 'k' || move.castling === 'q') return 'O-O-O';
    const type = move.piece.toLowerCase();
    const files = 'abcdefgh';
    let s = '';
    if (type !== 'p') s += type.toUpperCase();
    // disambiguation
    if (type !== 'p' && type !== 'k') {
      const others = this.legalMoves().filter(m =>
        m.piece === move.piece && m.to.r === move.to.r && m.to.c === move.to.c &&
        !(m.from.r === move.from.r && m.from.c === move.from.c)
      );
      if (others.length > 0) {
        const sameFile = others.some(o => o.from.c === move.from.c);
        const sameRank = others.some(o => o.from.r === move.from.r);
        if (!sameFile) s += files[move.from.c];
        else if (!sameRank) s += (8 - move.from.r);
        else s += files[move.from.c] + (8 - move.from.r);
      }
    }
    if (move.captured || move.enPassant) {
      if (type === 'p') s += files[move.from.c];
      s += 'x';
    }
    s += files[move.to.c] + (8 - move.to.r);
    if (move.promotion) s += '=' + move.promotion.toUpperCase();
    return s;
  }
}

// =====================================================
// AI — negamax with alpha-beta + quiescence + iterative deepening
// =====================================================
class ChessAI {
  constructor() { this.nodes = 0; this.pvMove = null; }

  // Piece-square tables (white POV; black is mirrored)
  PST = {
    p: [
      [0,  0,  0,  0,  0,  0,  0,  0],
      [50, 50, 50, 50, 50, 50, 50, 50],
      [10, 10, 20, 30, 30, 20, 10, 10],
      [5,  5, 10, 25, 25, 10,  5,  5],
      [0,  0,  0, 20, 20,  0,  0,  0],
      [5, -5,-10,  0,  0,-10, -5,  5],
      [5, 10, 10,-20,-20, 10, 10,  5],
      [0,  0,  0,  0,  0,  0,  0,  0],
    ],
    n: [
      [-50,-40,-30,-30,-30,-30,-40,-50],
      [-40,-20,  0,  0,  0,  0,-20,-40],
      [-30,  0, 10, 15, 15, 10,  0,-30],
      [-30,  5, 15, 20, 20, 15,  5,-30],
      [-30,  0, 15, 20, 20, 15,  0,-30],
      [-30,  5, 10, 15, 15, 10,  5,-30],
      [-40,-20,  0,  5,  5,  0,-20,-40],
      [-50,-40,-30,-30,-30,-30,-40,-50],
    ],
    b: [
      [-20,-10,-10,-10,-10,-10,-10,-20],
      [-10,  0,  0,  0,  0,  0,  0,-10],
      [-10,  0,  5, 10, 10,  5,  0,-10],
      [-10,  5,  5, 10, 10,  5,  5,-10],
      [-10,  0, 10, 10, 10, 10,  0,-10],
      [-10, 10, 10, 10, 10, 10, 10,-10],
      [-10,  5,  0,  0,  0,  0,  5,-10],
      [-20,-10,-10,-10,-10,-10,-10,-20],
    ],
    r: [
      [0,  0,  0,  0,  0,  0,  0,  0],
      [5, 10, 10, 10, 10, 10, 10,  5],
      [-5,  0,  0,  0,  0,  0,  0, -5],
      [-5,  0,  0,  0,  0,  0,  0, -5],
      [-5,  0,  0,  0,  0,  0,  0, -5],
      [-5,  0,  0,  0,  0,  0,  0, -5],
      [-5,  0,  0,  0,  0,  0,  0, -5],
      [0,  0,  0,  5,  5,  0,  0,  0],
    ],
    q: [
      [-20,-10,-10, -5, -5,-10,-10,-20],
      [-10,  0,  0,  0,  0,  0,  0,-10],
      [-10,  0,  5,  5,  5,  5,  0,-10],
      [ -5,  0,  5,  5,  5,  5,  0, -5],
      [  0,  0,  5,  5,  5,  5,  0, -5],
      [-10,  5,  5,  5,  5,  5,  0,-10],
      [-10,  0,  5,  0,  0,  0,  0,-10],
      [-20,-10,-10, -5, -5,-10,-10,-20],
    ],
    k: [
      [-30,-40,-40,-50,-50,-40,-40,-30],
      [-30,-40,-40,-50,-50,-40,-40,-30],
      [-30,-40,-40,-50,-50,-40,-40,-30],
      [-30,-40,-40,-50,-50,-40,-40,-30],
      [-20,-30,-30,-40,-40,-30,-30,-20],
      [-10,-20,-20,-20,-20,-20,-20,-10],
      [ 20, 20,  0,  0,  0,  0, 20, 20],
      [ 20, 30, 10,  0,  0, 10, 30, 20],
    ],
  };

  evaluate(game) {
    let score = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = game.board[r][c];
        if (!p) continue;
        const type = p.toLowerCase();
        const val = PIECE_VALUES[type] * 100;
        // PST row = rank from the piece's own perspective:
        // white piece at row r → index r; black piece at row r → index 7-r.
        const pst = this.PST[type][p === p.toUpperCase() ? r : 7 - r][c];
        if (game.pieceColor(p) === 'w') score += val + pst;
        else score -= val + pst;
      }
    }
    // Pawn structure: doubled & isolated pawns are weaknesses
    score += this._pawnStructure(game, 'w') - this._pawnStructure(game, 'b');
    return game.turn === 'w' ? score : -score;
  }

  _pawnStructure(game, color) {
    const files = [0, 0, 0, 0, 0, 0, 0, 0];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = game.board[r][c];
        if (p && p.toLowerCase() === 'p' && game.pieceColor(p) === color) files[c]++;
      }
    }
    let penalty = 0;
    for (let c = 0; c < 8; c++) {
      if (files[c] > 1) penalty += 12 * (files[c] - 1);            // doubled/tripled
      if (files[c] > 0) {
        const adj = (c > 0 ? files[c - 1] : 0) + (c < 7 ? files[c + 1] : 0);
        if (adj === 0) penalty += 18;                              // isolated
      }
    }
    return penalty;
  }

  orderMoves(moves, pvHint = null) {
    const score = (m) => {
      let s = 0;
      if (pvHint && m.from.r === pvHint.from.r && m.from.c === pvHint.from.c &&
          m.to.r === pvHint.to.r && m.to.c === pvHint.to.c) s += 100000;  // PV move first
      if (m.promotion) s += 900;
      if (m.captured) s += 10 * PIECE_VALUES[m.captured.toLowerCase()] - PIECE_VALUES[m.piece.toLowerCase()];
      return s;
    };
    return moves.sort((a, b) => score(b) - score(a));
  }

  search(game, depth, alpha, beta, ply = 0) {
    this.nodes++;
    const inCheck = game.isInCheck(game.turn);
    if (depth === 0) {
      // Check extension: when in check at the horizon, look one ply deeper
      if (inCheck && ply < 40) depth = 1;
      else return this.quiescence(game, alpha, beta);
    }
    const moves = this.orderMoves(game.legalMoves(game.turn));
    if (moves.length === 0) {
      if (inCheck) return -99999 + (100 - depth);   // checkmate
      return 0;                                      // stalemate
    }
    let best = -Infinity;
    for (const m of moves) {
      game.makeMove(m);
      const score = -this.search(game, depth - 1, -beta, -alpha, ply + 1);
      game.unmakeMove();
      if (score > best) best = score;
      if (best > alpha) alpha = best;
      if (alpha >= beta) break;
    }
    return best;
  }

  // Quiescence search: at the search horizon, keep resolving captures so
  // the evaluation isn't fooled by hanging pieces ("horizon effect").
  quiescence(game, alpha, beta, qDepth = 0) {
    this.nodes++;
    const standPat = this.evaluate(game);
    if (standPat >= beta) return beta;
    if (standPat > alpha) alpha = standPat;
    if (qDepth >= 8) return alpha;
    const inCheck = game.isInCheck(game.turn);
    let moves = game.legalMoves(game.turn);
    if (!inCheck) moves = moves.filter(m => m.captured || m.promotion);
    moves = this.orderMoves(moves);
    for (const m of moves) {
      game.makeMove(m);
      const score = -this.quiescence(game, -beta, -alpha, qDepth + 1);
      game.unmakeMove();
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }

  // Iterative deepening: search depth 1, 2, 3... until maxTime ms elapses.
  // Each deeper pass reuses the previous best move for better ordering.
  bestMove(game, maxDepth, maxTime) {
    const start = performance.now();
    this.nodes = 0;
    this.pvMove = null;
    let bestResult = null;
    for (let d = 1; d <= maxDepth; d++) {
      const moves = this.orderMoves(game.legalMoves(game.turn), this.pvMove);
      if (moves.length === 0) return bestResult || { move: null, score: 0, nodes: this.nodes };
      let bestScore = -Infinity, bestMove = moves[0];
      for (const m of moves) {
        game.makeMove(m);
        const score = -this.search(game, d - 1, -Infinity, Infinity);
        game.unmakeMove();
        if (score > bestScore) { bestScore = score; bestMove = m; }
      }
      bestResult = { move: bestMove, score: bestScore, nodes: this.nodes };
      this.pvMove = bestMove;
      if (performance.now() - start > maxTime) break;
    }
    return bestResult;
  }
}

// =====================================================
// OPENING BOOK — standard lines so the AI plays real openings
// (UCI-ish coordinate pairs: "e2e4" = from e2 to e4)
// =====================================================
const OPENING_BOOK = [
  // ---- 1.e4 e5 (open games) ----
  ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'g8f6'],                 // Italian
  ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'a7a6', 'b5a4', 'g8f6'],  // Ruy Lopez
  ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5'],                 // Giuoco Piano
  ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8e7'],                 // Hungarian
  ['e2e4', 'e7e5', 'g1f3', 'g8f6'],                                 // Petrov
  ['e2e4', 'e7e5', 'g1f3', 'f7f5'],                                 // Latvian gambit (fun!)
  // ---- 1.e4 c5 (Sicilian) ----
  ['e2e4', 'c7c5', 'g1f3', 'd7d6', 'd2d4', 'c5d4', 'f3d4', 'g8f6'], // Open Sicilian
  ['e2e4', 'c7c5', 'g1f3', 'b8c6', 'd2d4', 'c5d4', 'f3d4', 'g8f6'], // Sicilian Nc6
  ['e2e4', 'c7c5', 'g1f3', 'e7e6', 'd2d4', 'c5d4', 'f3d4'],         // Taimanov-ish
  ['e2e4', 'c7c5', 'c2c3'],                                         // Alapin
  // ---- other replies to e4 ----
  ['e2e4', 'e7e6', 'd2d4', 'd7d5', 'b1c3', 'g8f6'],                 // French Classical
  ['e2e4', 'e7e6', 'd2d4', 'd7d5', 'e4e5'],                         // French Advance
  ['e2e4', 'c7c6', 'd2d4', 'd7d5', 'b1c3', 'd5e4', 'c3e4'],         // Caro-Kann
  ['e2e4', 'd7d5', 'e4d5', 'd8d5', 'b1c3'],                         // Scandinavian
  // ---- 1.d4 ----
  ['d2d4', 'd7d5', 'c2c4', 'e7e6'],                                 // QGD
  ['d2d4', 'd7d5', 'c2c4', 'c7c6'],                                 // Slav
  ['d2d4', 'd7d5', 'c1f4'],                                         // London
  ['d2d4', 'g8f6', 'c2c4', 'g7g6'],                                 // King's Indian
  ['d2d4', 'g8f6', 'c2c4', 'e7e6'],                                 // QID
  ['d2d4', 'g8f6', 'c2c4', 'c7c5'],                                 // Benoni-ish
  // ---- other first moves ----
  ['c2c4', 'e7e5'],                                                 // English
  ['g1f3', 'd7d5', 'g2g3'],                                         // Reti
  ['g1f3', 'g8f6', 'g2g3'],                                         // Fianchetto
  ['b2b3', 'e7e5', 'c1b2'],                                         // Nimzo-Larsen
];

function sqName({ r, c }) { return 'abcdefgh'[c] + (8 - r); }

function bookMove(game) {
  const seq = game.history.map(h => sqName(h.move.from) + sqName(h.move.to));
  const cands = OPENING_BOOK.filter(line =>
    line.length > seq.length && seq.every((m, i) => line[i] === m));
  if (!cands.length) return null;
  const nexts = cands.map(l => l[seq.length]);
  return nexts[Math.floor(Math.random() * nexts.length)];   // random among book moves
}

function bookToMove(game, uci) {
  const from = { r: 8 - +uci[1], c: uci.charCodeAt(0) - 97 };
  const to = { r: 8 - +uci[3], c: uci.charCodeAt(2) - 97 };
  return {
    from, to,
    piece: game.board[from.r][from.c],
    captured: game.board[to.r][to.c] || null,
  };
}

// =====================================================
// UI
// =====================================================
const game = new ChessGame();
const ai = new ChessAI();

const state = {
  selected: null,
  legalForSelected: [],
  mode: 'pve',          // 'pve' or 'pvp'
  aiDepth: 1,
  playerColor: 'w',
  lastMove: null,
  flipped: false,
  animating: false,
  capturedByWhite: [],
  capturedByBlack: [],
  historySAN: [],
  pendingPromotion: null,
  aiThinking: false,
};

// ---- Board rendering ----
const boardEl = document.getElementById('board');
const filesCoord = document.getElementById('filesCoord');

function squareName(r, c) {
  return FILE_TO_LETTER[c] + (8 - r);
}

function renderBoard() {
  boardEl.innerHTML = '';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = document.createElement('div');
      const isLight = (r + c) % 2 === 0;
      sq.className = 'square ' + (isLight ? 'light' : 'dark');
      sq.dataset.r = r; sq.dataset.c = c;

      // rank/file labels
      if (c === 0) {
        const rl = document.createElement('div');
        rl.className = 'rank-label';
        rl.textContent = 8 - r;
        sq.appendChild(rl);
      }
      if (r === 7) {
        const fl = document.createElement('div');
        fl.className = 'file-label';
        fl.textContent = FILE_TO_LETTER[c];
        sq.appendChild(fl);
      }

      // last move highlight
      if (state.lastMove &&
          ((state.lastMove.from.r === r && state.lastMove.from.c === c) ||
           (state.lastMove.to.r === r && state.lastMove.to.c === c))) {
        sq.classList.add('last-move');
      }
      // selected
      if (state.selected && state.selected.r === r && state.selected.c === c) sq.classList.add('selected');
      // check
      if (game.board[r][c] && game.board[r][c].toLowerCase() === 'k' && game.isInCheck(game.pieceColor(game.board[r][c]))) {
        sq.classList.add('check');
      }
      // piece
      const piece = game.board[r][c];
      if (piece) {
        const p = document.createElement('div');
        p.className = 'piece';
        p.dataset.piece = piece;
        p.innerHTML = SVG_PIECES[piece];
        sq.appendChild(p);
      }
      // move indicators
      if (state.selected) {
        const isLegal = state.legalForSelected.find(m => m.to.r === r && m.to.c === c);
        if (isLegal) {
          const ind = document.createElement('div');
          ind.className = (game.board[r][c] || isLegal.enPassant) ? 'capture-ring' : 'move-dot';
          sq.appendChild(ind);
        }
      }
      sq.addEventListener('click', () => handleSquareClick(r, c));
      boardEl.appendChild(sq);
    }
  }
  // file coordinates row
  filesCoord.innerHTML = '';
  for (let c = 0; c < 8; c++) {
    const sp = document.createElement('span');
    sp.textContent = FILE_TO_LETTER[c];
    filesCoord.appendChild(sp);
  }
}

function updateStatus() {
  const text = document.getElementById('statusText');
  const dot = document.querySelector('#statusPill .dot');
  const color = state.aiThinking ? 'AI berpikir...' : (game.turn === 'w' ? 'Putih' : 'Hitam');
  text.textContent = `Giliran: ${color}`;
  dot.style.background = game.turn === 'w' ? '#f5b942' : '#00e5ff';
  dot.style.boxShadow = `0 0 12px ${game.turn === 'w' ? '#f5b94266' : '#00e5ff55'}`;
}

function updateCaptured() {
  const w = document.getElementById('capturedByWhite');
  const b = document.getElementById('capturedByBlack');
  w.innerHTML = state.capturedByWhite.map(p => SVG_PIECES[p]).join('');
  b.innerHTML = state.capturedByBlack.map(p => SVG_PIECES[p]).join('');
  // material advantage
  const matW = state.capturedByBlack.reduce((s, p) => s + PIECE_VALUES[p.toLowerCase()], 0);
  const matB = state.capturedByWhite.reduce((s, p) => s + PIECE_VALUES[p.toLowerCase()], 0);
  const adv = matW - matB;
  const advEl = document.getElementById('materialAdv');
  if (adv > 0) { advEl.textContent = `+${adv} untuk Putih`; advEl.className = 'material-adv pos'; }
  else if (adv < 0) { advEl.textContent = `+${-adv} untuk Hitam`; advEl.className = 'material-adv neg'; }
  else { advEl.textContent = 'Material: seimbang'; advEl.className = 'material-adv'; }
}

function updateMovesList() {
  const list = document.getElementById('movesList');
  list.innerHTML = '';
  for (let i = 0; i < state.historySAN.length; i += 2) {
    const li = document.createElement('li');
    const moveNum = Math.floor(i / 2) + 1;
    const white = state.historySAN[i] || '';
    const black = state.historySAN[i + 1] || '';
    li.innerHTML = `<span>${moveNum}.</span><span>${white} ${black}</span>`;
    list.appendChild(li);
  }
  list.scrollTop = list.scrollHeight;
}

// ---- Interaction ----
function handleSquareClick(r, c) {
  if (state.animating || state.aiThinking || state.pendingPromotion) return;
  if (state.mode !== 'pvp' && game.turn !== state.playerColor) return;

  const piece = game.board[r][c];

  // No selection — try to select
  if (!state.selected) {
    if (piece && game.pieceColor(piece) === game.turn) {
      state.selected = { r, c };
      state.legalForSelected = game.legalMoves().filter(m => m.from.r === r && m.from.c === c);
      renderBoard();
    }
    return;
  }

  // Click on same square — deselect
  if (state.selected.r === r && state.selected.c === c) {
    state.selected = null; state.legalForSelected = [];
    renderBoard(); return;
  }

  // Click on another own piece — switch selection
  if (piece && game.pieceColor(piece) === game.turn) {
    state.selected = { r, c };
    state.legalForSelected = game.legalMoves().filter(m => m.from.r === r && m.from.c === c);
    renderBoard(); return;
  }

  // Try to move
  const move = state.legalForSelected.find(m => m.to.r === r && m.to.c === c);
  if (move) {
    executeMove(move);
  } else {
    state.selected = null; state.legalForSelected = [];
    renderBoard();
  }
}

function executeMove(move) {
  // Promotion?
  if (move.promotion && !state.pendingPromotion) {
    state.pendingPromotion = move;
    showPromotionModal(move.piece);
    return;
  }
  state.selected = null;
  state.legalForSelected = [];
  performMove(move);
}

function showPromotionModal(piece) {
  const modal = document.getElementById('promotionModal');
  const container = document.getElementById('promoPieces');
  const color = game.pieceColor(piece);
  const choices = color === 'w' ? ['Q', 'R', 'B', 'N'] : ['q', 'r', 'b', 'n'];
  container.innerHTML = choices.map(c =>
    `<div class="promo-piece" data-piece="${c}">${SVG_PIECES[c]}</div>`
  ).join('');
  modal.classList.add('show');
  container.querySelectorAll('.promo-piece').forEach(el => {
    el.addEventListener('click', () => {
      const chosen = el.dataset.piece;
      const move = state.pendingPromotion;
      move.promotion = chosen;
      state.pendingPromotion = null;
      modal.classList.remove('show');
      performMove(move);
    });
  });
}

function performMove(move, fromRemote = false) {
  // Animate from → to
  const fromSq = boardEl.children[move.from.r * 8 + move.from.c];
  const toSq = boardEl.children[move.to.r * 8 + move.to.c];
  const pieceEl = fromSq.querySelector('.piece');
  if (pieceEl && !state.flipped) {
    const fromRect = fromSq.getBoundingClientRect();
    const toRect = toSq.getBoundingClientRect();
    const dx = toRect.left - fromRect.left;
    const dy = toRect.top - fromRect.top;
    state.animating = true;
    pieceEl.style.position = 'absolute';
    pieceEl.style.zIndex = 100;
    pieceEl.style.transition = 'left 0.22s cubic-bezier(0.4, 0, 0.2, 1), top 0.22s cubic-bezier(0.4, 0, 0.2, 1)';
    pieceEl.style.left = '0';
    pieceEl.style.top = '0';
    requestAnimationFrame(() => {
      pieceEl.style.transform = `translate(${dx}px, ${dy}px) scale(1.05)`;
    });
  }

  // capture
  if (move.captured || move.enPassant) {
    const cap = move.enPassant
      ? boardEl.children[move.from.r * 8 + move.to.c].querySelector('.piece')
      : toSq.querySelector('.piece');
    if (cap) cap.classList.add('captured');
    const capturer = move.captured
      ? move.piece
      : (move.piece === 'P' ? 'P' : 'p');  // en passant captures pawn
    if (game.pieceColor(capturer) === 'w') state.capturedByBlack.push(move.captured || 'p');
    else state.capturedByWhite.push(move.captured || 'P');
  }

  setTimeout(() => {
    game.makeMove(move);
    state.lastMove = move;
    state.historySAN.push(sanForMove(move));
    state.animating = false;
    renderBoard();
    updateStatus();
    updateCaptured();
    updateMovesList();
    saveGame();
    if (state.mode === 'online' && !fromRemote) sendMove(move);
    checkEndgame();
    if (!state.pendingPromotion && state.mode === 'pve' && game.turn !== state.playerColor && !isGameOver()) {
      scheduleAI();
    }
  }, 230);
}

function sanForMove(move) {
  // Temporarily unmake to get pre-move context for disambiguation, then remake
  game.unmakeMove();
  const san = game.toAlgebraic(move);
  game.makeMove(move);
  return san;
}

function isGameOver() {
  return game.isCheckmate() || game.isStalemate();
}

function checkEndgame() {
  if (game.isCheckmate()) {
    const winner = game.turn === 'w' ? 'Hitam' : 'Putih';
    showEndgame('♚', 'Skakmat!', `${winner} menang 🏆`);
  } else if (game.isStalemate()) {
    showEndgame('⚖', 'Stalemate!', 'Seri — tidak ada langkah legal');
  }
}

function showEndgame(emoji, title, sub) {
  document.getElementById('endgameEmoji').textContent = emoji;
  document.getElementById('endgameTitle').textContent = title;
  document.getElementById('endgameSub').textContent = sub;
  const btn = document.getElementById('endgameNewBtn');
  btn.textContent = 'Main Lagi';
  btn.disabled = false;
  document.getElementById('endgameModal').classList.add('show');
}

// ---- AI scheduling ----
const AI_LEVELS = {
  1: { maxDepth: 2, maxTime: 700,  name: 'Pemula' },
  2: { maxDepth: 4, maxTime: 1800, name: 'Sedang' },
  3: { maxDepth: 6, maxTime: 3500, name: 'Sulit'  },
};

function scheduleAI() {
  state.aiThinking = true;
  updateStatus();
  setTimeout(() => {
    const level = AI_LEVELS[state.aiDepth] || AI_LEVELS[1];
    let move = null;
    const bookUci = bookMove(game);               // 1) opening book dulu
    if (bookUci) {
      move = bookToMove(game, bookUci);
    } else {                                       // 2) baru search (ID + quiescence)
      const result = ai.bestMove(game, level.maxDepth, level.maxTime);
      move = result && result.move;
    }
    state.aiThinking = false;
    if (move) performMove(move);
    updateStatus();
  }, 300);
}

// ---- Controls ----
document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.mode-btn').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  state.mode = b.dataset.mode;
  newGame();
}));
document.querySelectorAll('.diff-btn').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.diff-btn').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  state.aiDepth = b.dataset.depth;
}));
document.querySelectorAll('.color-btn').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.color-btn').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  state.playerColor = b.dataset.color;
  newGame();
}));

function exitToMenu() {
  clearSave();
  cleanupOnline();
  resetSetupUI();
  setupOverlay.classList.add('show');
}

document.getElementById('newGameBtn').addEventListener('click', () => {
  if (state.mode === 'online') { leaveOnline(); return; }
  newGame();
});
document.getElementById('exitBtn').addEventListener('click', exitToMenu);
document.getElementById('undoBtn').addEventListener('click', () => {
  if (state.mode === 'online') return;   // undo tidak berlaku di game online
  // Undo last 2 moves in PvE (player + AI), or 1 in PvP
  const n = state.mode === 'pve' ? 2 : 1;
  for (let i = 0; i < n; i++) {
    if (game.history.length === 0) break;
    game.unmakeMove();
    state.historySAN.pop();
    state.capturedByWhite.pop();
    state.capturedByBlack.pop();
  }
  state.lastMove = game.history.length ? game.history[game.history.length - 1].move : null;
  state.selected = null; state.legalForSelected = [];
  renderBoard(); updateStatus(); updateCaptured(); updateMovesList();
  saveGame();
});
document.getElementById('flipBtn').addEventListener('click', () => {
  state.flipped = !state.flipped;
  applyFlip();
  saveGame();
});
document.getElementById('endgameNewBtn').addEventListener('click', () => {
  const modal = document.getElementById('endgameModal');
  modal.classList.remove('show');
  if (state.mode === 'online') {
    if (online.disconnected) { leaveOnline(); return; }
    sendRematch();
    return;
  }
  newGame();
});

function newGame() {
  game.reset();
  state.selected = null; state.legalForSelected = [];
  state.capturedByWhite = []; state.capturedByBlack = [];
  state.historySAN = []; state.lastMove = null; state.aiThinking = false;
  state.pendingPromotion = null;
  // Auto-orientasi papan: pemain hitam lihat dari sisi hitam (vs AI & online);
  // mode 2 pemain (hot-seat) selalu putih di bawah.
  state.flipped = state.mode === 'pvp' ? false : state.playerColor === 'b';
  renderBoard(); updateStatus(); updateCaptured(); updateMovesList();
  applyFlip();
  saveGame();
  if (state.mode === 'pve' && state.playerColor === 'b' && game.turn === 'w') {
    // AI plays white first
    setTimeout(scheduleAI, 400);
  }
}

// ---- Setup screen (first visit) ----
const setupOverlay = document.getElementById('setupOverlay');
const setupConfig = { mode: 'pve', depth: '1', color: 'w' };

document.querySelectorAll('.setup-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.dataset.config;
    document.querySelectorAll(`.setup-btn[data-config="${group}"]`).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    setupConfig[group] = btn.dataset.value;
    // Mode-dependent sections: AI level & color only for vs-AI;
    // online shows its own lobby section instead.
    if (group === 'mode') {
      const m = btn.dataset.value;
      const diffEl = document.getElementById('setupDiffSection');
      const colorEl = document.getElementById('setupColorSection');
      const onlineEl = document.getElementById('setupOnlineSection');
      const startBtn = document.getElementById('setupStartBtn');
      if (m === 'online') {
        diffEl.style.display = 'none';
        colorEl.style.display = 'none';
        onlineEl.style.display = '';
        startBtn.style.display = 'none';
      } else if (m === 'pvp') {
        diffEl.style.display = 'none';
        colorEl.style.display = 'none';
        onlineEl.style.display = 'none';
        startBtn.style.display = '';
      } else {
        diffEl.style.display = '';
        colorEl.style.display = '';
        onlineEl.style.display = 'none';
        startBtn.style.display = '';
      }
    }
  });
});

document.getElementById('setupStartBtn').addEventListener('click', () => {
  state.mode = setupConfig.mode;
  state.aiDepth = setupConfig.depth;
  state.playerColor = setupConfig.color;
  // Sync the in-game panel buttons with the chosen config
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === state.mode));
  document.querySelectorAll('.diff-btn').forEach(b => b.classList.toggle('active', b.dataset.depth === state.aiDepth));
  document.querySelectorAll('.color-btn').forEach(b => b.classList.toggle('active', b.dataset.color === state.playerColor));
  setupOverlay.classList.remove('show');
  newGame();
});

// =====================================================
// ONLINE MODE — PeerJS (WebRTC P2P), no backend needed
// =====================================================
const online = {
  peer: null, conn: null, code: null,
  isHost: false, color: 'w',
  connected: false, waiting: false, disconnected: false,
  rematchMe: false, rematchThem: false,
  keepalive: null, lastData: 0,
  reconnecting: false, reconnectTimer: null,
};

const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';  // tanpa huruf ambigu (I,L,O,0,1)

function genRoomCode() {
  let s = '';
  for (let i = 0; i < 6; i++) s += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return s.slice(0, 3) + '-' + s.slice(3);
}

function peerIdFromCode(code) {
  return 'caturgo-' + String(code || '').replace('-', '').toLowerCase();
}

function onlineStatus(text, isErr = false) {
  const el = document.getElementById('onlineStatus');
  el.textContent = text || '';
  el.style.color = isErr ? '#f87171' : 'var(--text-dim)';
}

function cleanupOnline() {
  if (online.keepalive) { clearInterval(online.keepalive); online.keepalive = null; }
  if (online.reconnectTimer) { clearInterval(online.reconnectTimer); online.reconnectTimer = null; }
  try { if (online.conn) online.conn.close(); } catch (e) {}
  try { if (online.peer) online.peer.destroy(); } catch (e) {}
  online.peer = null; online.conn = null; online.code = null;
  online.connected = false; online.waiting = false; online.disconnected = false;
  online.rematchMe = false; online.rematchThem = false;
  online.lastData = 0;
  online.reconnecting = false;
}

function leaveOnline() {
  cleanupOnline();
  clearSave();
  document.getElementById('endgameModal').classList.remove('show');
  resetSetupUI();
  setupOverlay.classList.add('show');
  renderBoard(); updateStatus();
}

function applyFlip() {
  boardEl.classList.toggle('flipped', state.flipped);
  const wrap = boardEl.closest('.board-wrap');
  if (wrap) wrap.classList.toggle('flipped', state.flipped);
}

function startOnlineGame() {
  state.mode = 'online';
  state.playerColor = online.color;
  document.getElementById('endgameModal').classList.remove('show');
  setupOverlay.classList.remove('show');
  newGame();   // orientasi papan otomatis mengikuti warna (lihat newGame)
}

function wireConn(conn) {
  online.conn = conn;
  conn.on('open', () => {
    online.connected = true;
    online.waiting = false;
    online.lastData = Date.now();
    // Keepalive: ping 3s; kalau 9s+ nggak ada aktivitas, anggap putus
    online.keepalive = setInterval(() => {
      if (!online.connected) return;
      try { online.conn.send({ type: 'ping' }); } catch (e) {}
      if (Date.now() - online.lastData > 9000) handleOnlineDisconnect();
    }, 3000);
    if (online.reconnecting) {
      // Koneksi pulih setelah refresh — resync state biar dua sisi sinkron
      online.reconnecting = false;
      try { conn.send({ type: 'resync', state: onlineSnapshot() }); } catch (e) {}
      // Fallback: kalau lawan nggak bales resync (mis. state identik), tetap lanjut
      setTimeout(finishReconnect, 1500);
      return;
    }
    startOnlineGame();
    try { conn.send({ type: 'hello', color: online.color }); } catch (e) {}
  });
  conn.on('data', handleOnlineData);
  conn.on('close', () => {
    online.connected = false;
    handleOnlineDisconnect();
  });
  conn.on('error', (e) => console.warn('[online] conn error', e));
}

function handleOnlineData(raw) {
  const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
  if (!data || !data.type) return;
  online.lastData = Date.now();
  if (data.type === 'hello' || data.type === 'ping') return;   // heartbeat / handshake
  if (data.type === 'resync' || data.type === 'resync-ack') {
    const theirLen = data.state && data.state.historySAN ? data.state.historySAN.length : 0;
    const myLen = onlineSnapshot().historySAN.length;
    if (data.type === 'resync') {
      // State dengan riwayat lebih panjang = lebih baru; kirim balik state kita
      try { online.conn.send({ type: 'resync-ack', state: onlineSnapshot() }); } catch (e) {}
      if (theirLen > myLen) adoptState(data.state);
      else if (theirLen < myLen) { /* kita yang lebih baru, pertahankan */ }
      finishReconnect();
    } else { // resync-ack
      if (theirLen > myLen) adoptState(data.state);
      finishReconnect();
    }
    return;
  }
  if (data.type === 'move') {
    const move = data.move;
    const oppColor = online.color === 'w' ? 'b' : 'w';
    if (game.turn !== oppColor) return;   // bukan giliran lawan? abaikan
    const legal = game.legalMoves().find(m =>
      m.from.r === move.from.r && m.from.c === move.from.c &&
      m.to.r === move.to.r && m.to.c === move.to.c &&
      (m.promotion || null) === (move.promotion || null)
    );
    if (!legal) return;                    // move ilegal? abaikan
    performMove(legal, true);
  } else if (data.type === 'rematch') {
    online.rematchThem = true;
    if (online.rematchMe) {
      online.rematchMe = false; online.rematchThem = false;
      startOnlineGame();
    } else {
      document.getElementById('endgameSub').textContent = 'Lawan minta main lagi — klik "Main Lagi"';
      const btn = document.getElementById('endgameNewBtn');
      btn.textContent = 'Main Lagi';
      btn.disabled = false;
    }
  }
}

function handleOnlineDisconnect() {
  if (online.disconnected) return;
  online.disconnected = true;
  if (online.waiting) {
    onlineStatus('Lawan batal / koneksi hilang. Coba buat lagi.', true);
    document.getElementById('onlineCancelWaitBtn').style.display = '';
    return;
  }
  // Koneksi putus di tengah game — tunggu lawan reconnect, jangan langsung akhiri
  online.reconnecting = true;
  showEndgame('📡', 'Lawan Terputus', 'Menunggu lawan kembali...');
  document.getElementById('endgameNewBtn').textContent = 'Kembali ke Menu';
  startReconnect();
}

function startReconnect() {
  if (online.reconnectTimer) clearInterval(online.reconnectTimer);
  if (!online.isHost) {
    // Guest: coba connect ulang ke host tiap 3 detik
    online.reconnectTimer = setInterval(() => {
      if (online.connected) {
        clearInterval(online.reconnectTimer);
        online.reconnectTimer = null;
        return;
      }
      try {
        const conn = online.peer.connect(peerIdFromCode(online.code), { reliable: true });
        wireConn(conn);
        conn.on('error', () => {});
      } catch (e) {}
    }, 3000);
  }
  // Host: peer-nya masih hidup, event 'connection' akan menangani reconnect
}

function sendMove(move) {
  if (!online.conn || !online.connected) return;
  online.lastData = Date.now();
  try {
    online.conn.send({
      type: 'move',
      move: {
        from: move.from, to: move.to,
        piece: move.piece, captured: move.captured || null,
        promotion: move.promotion || null,
        enPassant: !!move.enPassant,
        castling: move.castling || null,
        double: !!move.double,
      },
    });
  } catch (e) { console.warn('[online] send failed', e); }
}

function sendRematch() {
  if (!online.conn || !online.connected) return;
  online.rematchMe = true;
  try { online.conn.send({ type: 'rematch' }); } catch (e) {}
  document.getElementById('endgameSub').textContent = 'Menunggu lawan main lagi...';
  document.getElementById('endgameNewBtn').textContent = 'Menunggu...';
  document.getElementById('endgameNewBtn').disabled = true;
}

function startOnlineHost() {
  if (typeof Peer === 'undefined') { onlineStatus('Gagal memuat modul online. Periksa internet.', true); return; }
  online.isHost = true; online.color = 'w';
  let attempts = 0;
  const tryCreate = () => {
    online.code = genRoomCode();
    onlineStatus('Membuat game...');
    const peer = new Peer(peerIdFromCode(online.code));
    online.peer = peer;
    peer.on('open', () => {
      online.waiting = true;
      document.getElementById('onlineCodeValue').textContent = online.code;
      document.getElementById('onlineCodeBox').style.display = '';
      document.getElementById('onlineCancelWaitBtn').style.display = '';
      onlineStatus('Menunggu lawan bergabung...');
    });
    peer.on('connection', wireConn);
    peer.on('error', (err) => {
      if (err.type === 'unavailable-id' && attempts < 4) {
        attempts++;
        try { peer.destroy(); } catch (e) {}
        tryCreate();
      } else {
        handlePeerError(err);
      }
    });
  };
  tryCreate();
}

function startOnlineGuest(code) {
  if (typeof Peer === 'undefined') { onlineStatus('Gagal memuat modul online. Periksa internet.', true); return; }
  online.isHost = false; online.color = 'b';
  online.code = code;   // penting untuk reconnect & persistence
  onlineStatus('Menghubungkan...');
  const peer = new Peer();
  online.peer = peer;
  peer.on('open', () => {
    const conn = peer.connect(peerIdFromCode(code), { reliable: true });
    wireConn(conn);
    conn.on('error', (e) => console.warn('[online] guest conn err', e));
  });
  peer.on('error', handlePeerError);
}

function handlePeerError(err) {
  console.warn('[online] peer error', err.type, err.message);
  if (err.type === 'peer-unavailable') {
    onlineStatus('Kode tidak ditemukan. Coba cek lagi kodenya.', true);
    document.getElementById('onlineJoinForm').style.display = '';
  } else if (err.type === 'network' || err.type === 'server-error' || err.type === 'socket-error') {
    onlineStatus('Koneksi gagal. Periksa internetmu, lalu coba lagi.', true);
  } else if (err.type !== 'unavailable-id') {
    onlineStatus('Terjadi kendala: ' + (err.message || err.type), true);
  }
}

// --- Wiring UI online ---
document.getElementById('onlineCreateBtn').addEventListener('click', () => {
  document.getElementById('onlineActions').style.display = 'none';
  startOnlineHost();
});
document.getElementById('onlineJoinBtn').addEventListener('click', () => {
  document.getElementById('onlineJoinForm').style.display = '';
  document.getElementById('onlineCodeInput').focus();
});
document.getElementById('onlineJoinGoBtn').addEventListener('click', () => {
  const code = document.getElementById('onlineCodeInput').value.trim().toUpperCase();
  if (!/^[A-Z2-9]{3}-?[A-Z2-9]{3}$/.test(code)) {
    onlineStatus('Format kode salah (cth: K2P9-X7)', true);
    return;
  }
  document.getElementById('onlineActions').style.display = 'none';
  document.getElementById('onlineJoinForm').style.display = 'none';
  startOnlineGuest(code);
});
document.getElementById('onlineJoinCancelBtn').addEventListener('click', () => {
  document.getElementById('onlineJoinForm').style.display = 'none';
  onlineStatus('');
});
document.getElementById('onlineCodeInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('onlineJoinGoBtn').click();
});
document.getElementById('onlineCancelWaitBtn').addEventListener('click', () => {
  cleanupOnline();
  document.getElementById('onlineCodeBox').style.display = 'none';
  document.getElementById('onlineCancelWaitBtn').style.display = 'none';
  document.getElementById('onlineActions').style.display = '';
  onlineStatus('');
});

// =====================================================
// GAME STATE PERSISTENCE — refresh nggak mengakhiri game
// =====================================================
const SAVE_KEY = 'caturgo-save-v1';

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      v: 1,
      mode: state.mode, playerColor: state.playerColor, aiDepth: state.aiDepth,
      board: game.board, turn: game.turn, castling: game.castling,
      enPassant: game.enPassant, halfmoveClock: game.halfmoveClock,
      fullmoveNumber: game.fullmoveNumber, history: game.history,
      capturedByWhite: state.capturedByWhite, capturedByBlack: state.capturedByBlack,
      historySAN: state.historySAN, lastMove: state.lastMove, flipped: state.flipped,
      onlineCode: online.code || null, onlineIsHost: online.isHost,
    }));
  } catch (e) { /* quota / privacy mode — abaikan */ }
}

function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function resetSetupUI() {
  document.getElementById('onlineActions').style.display = '';
  document.getElementById('onlineJoinForm').style.display = 'none';
  document.getElementById('onlineCodeBox').style.display = 'none';
  document.getElementById('onlineCancelWaitBtn').style.display = 'none';
  document.getElementById('onlineCodeInput').value = '';
  onlineStatus('');
}

function onlineSnapshot() {
  return {
    board: game.board, turn: game.turn, castling: game.castling,
    enPassant: game.enPassant, halfmoveClock: game.halfmoveClock,
    fullmoveNumber: game.fullmoveNumber, history: game.history,
    historySAN: state.historySAN, capturedByWhite: state.capturedByWhite,
    capturedByBlack: state.capturedByBlack, lastMove: state.lastMove, flipped: state.flipped,
  };
}

function adoptState(s) {
  if (!s) return;
  game.board = s.board; game.turn = s.turn; game.castling = s.castling;
  game.enPassant = s.enPassant; game.halfmoveClock = s.halfmoveClock;
  game.fullmoveNumber = s.fullmoveNumber; game.history = s.history;
  state.historySAN = s.historySAN || []; state.capturedByWhite = s.capturedByWhite || [];
  state.capturedByBlack = s.capturedByBlack || []; state.lastMove = s.lastMove || null;
  state.flipped = !!s.flipped;
  state.selected = null; state.legalForSelected = [];
  renderBoard(); updateStatus(); updateCaptured(); updateMovesList(); applyFlip();
}

function finishReconnect() {
  if (online.reconnectTimer) { clearInterval(online.reconnectTimer); online.reconnectTimer = null; }
  online.reconnecting = false;
  online.disconnected = false;
  online.connected = true;
  document.getElementById('endgameModal').classList.remove('show');
  updateStatus();
}

function startOnlineReconnect() {
  online.reconnecting = true;
  online.disconnected = true;
  showEndgame('📡', 'Menyambung Ulang', 'Mencari lawan...');
  document.getElementById('endgameNewBtn').textContent = 'Kembali ke Menu';
  if (online.isHost) {
    // Host: daftarkan ulang peer ID dari kode, tunggu guest connect
    let attempts = 0;
    const tryCreate = () => {
      const peer = new Peer(peerIdFromCode(online.code));
      online.peer = peer;
      peer.on('open', () => { /* menunggu guest */ });
      peer.on('connection', wireConn);
      peer.on('error', (err) => {
        if (err.type === 'unavailable-id' && attempts < 20) {
          attempts++;
          setTimeout(() => { try { peer.destroy(); } catch (e) {} tryCreate(); }, 2000);
        }
      });
    };
    tryCreate();
  } else {
    // Guest: buat peer baru, lalu retry connect ke host
    const peer = new Peer();
    online.peer = peer;
    peer.on('open', startReconnect);
    peer.on('error', () => {});
  }
}

function restoreGame(s) {
  game.board = s.board; game.turn = s.turn; game.castling = s.castling;
  game.enPassant = s.enPassant; game.halfmoveClock = s.halfmoveClock;
  game.fullmoveNumber = s.fullmoveNumber; game.history = s.history;
  state.mode = s.mode; state.playerColor = s.playerColor; state.aiDepth = s.aiDepth;
  state.capturedByWhite = s.capturedByWhite || []; state.capturedByBlack = s.capturedByBlack || [];
  state.historySAN = s.historySAN || []; state.lastMove = s.lastMove || null;
  state.flipped = !!s.flipped;
  state.selected = null; state.legalForSelected = []; state.aiThinking = false;
  state.pendingPromotion = null;
  if (s.mode === 'online') {
    online.code = s.onlineCode || null;
    online.isHost = !!s.onlineIsHost;
    online.color = s.playerColor;
    online.connected = false;
    renderBoard(); updateStatus(); updateCaptured(); updateMovesList(); applyFlip();
    startOnlineReconnect();
    return;
  }
  renderBoard(); updateStatus(); updateCaptured(); updateMovesList(); applyFlip();
  if (game.isCheckmate() || game.isStalemate()) {
    checkEndgame();
  } else if (s.mode === 'pve' && game.turn !== state.playerColor) {
    setTimeout(scheduleAI, 400);   // giliran AI setelah refresh
  }
}

// ---- Boot ----
const savedGame = loadSave();
if (savedGame && savedGame.v === 1 && savedGame.mode) {
  restoreGame(savedGame);
} else {
  setupOverlay.classList.add('show');
}
