# ♞ CaturGo

Game catur modern dengan AI — main melawan komputer atau lawan 2 pemain di perangkat yang sama. Dibangun murni dengan HTML, CSS, dan JavaScript (tanpa dependency).

🔗 **Live demo:** https://caturgo.rakasyau.my.id

## ✨ Fitur

- 🤖 **AI catur beneran** — negamax + alpha-beta pruning, quiescence search, iterative deepening
- 📖 **Opening book** — 24 line pembukaan standar (Italian, Ruy Lopez, Sicilian, French, Caro-Kann, Queen's Gambit, King's Indian, dll)
- 🎚️ **3 level kesulitan** — Pemula / Sedang / Sulit (kedalaman pencarian & batas waktu berbeda)
- 🎮 **Mode vs AI atau 2 Pemain** (hot-seat)
- 🌐 **Online multiplayer** — buat game dengan kode acak (cth: `K2P9-X7`), temanmu gabung pakai kode itu; koneksi WebRTC P2P via PeerJS (tanpa backend)
- 🏁 **Aturan lengkap** — castling, en passant, promosi (dengan modal pilihan bidak), skak, skakmat, stalemate
- 🎨 **Tampilan menarik** — papan kayu dengan gradasi, bidak SVG detail, animasi gerakan & capture smooth, tema dark neon
- 📱 **Responsive** — desktop, tablet, dan smartphone (board menyesuaikan ukuran layar)
- 💾 **Anti-hilang** — game tersimpan otomatis (localStorage); refresh halaman nggak mengakhiri permainan, termasuk reconnect otomatis di mode online
- 📜 **Riwayat langkah (SAN)** + bidak tertangkap + indikator material
- ⏪ **Undo**, balik papan, game baru

## 🚀 Cara Menjalankan

Tinggal buka `index.html`, atau jalanin server statis:

```bash
cd chess-game
python -m http.server 8765
# buka http://localhost:8765
```

## 🧠 Cara Kerja AI

AI menggunakan **negamax dengan alpha-beta pruning**:

- **Pencarian berlapis (iterative deepening)** — ngedalamin pencarian sampai batas waktu
- **Quiescence search** — menuntaskan rantai capture di batas kedalaman biar nggak "blunder horizon"
- **Evaluasi posisi** — nilai material + piece-square tables + struktur pion (doubled/isolated)
- **Move ordering** — PV move, promosi, dan capture dihitung duluan biar pruning efektif
- **Check extension** — kalau lagi kena skak di batas kedalaman, AI ngintip satu ply lebih dalam

## 🧪 Testing

Ada test harness untuk engine (`test-engine.js`) — 37 assertion mencakup move generation, castling, en passant, promosi, skakmat, stalemate, dan perilaku AI:

```bash
node test-engine.js
# RESULT: 37 pass, 0 fail
```

## 📁 Struktur

```
chess-game/
├── index.html      # Struktur halaman + setup screen
├── style.css       # Tema, layout, responsive
├── chess.js        # Engine catur + AI + UI logic
└── test-engine.js  # Test harness engine (node)
```
