// Code-drawn art shown when the illustration files cannot be loaded.
const uri = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

const towers = Array.from({ length: 26 }, (_, i) => {
  const w = 42 + ((i * 37) % 50), h = 160 + ((i * 97) % 330), x = i * 63 - 20
  const lights = Array.from({ length: 6 }, (_, j) => `<rect x="${x + 8 + ((j * 13 + i * 7) % (w - 16))}" y="${900 - h + 20 + j * 34}" width="4" height="9" fill="#42C8FF" opacity="${0.25 + ((i + j) % 3) * 0.2}"/>`).join('')
  return `<rect x="${x}" y="${900 - h}" width="${w}" height="${h}" fill="${i % 3 ? '#0c1a30' : '#10233D'}"/>${lights}`
}).join('')

export const standinBackground = uri(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080F1B"/><stop offset=".62" stop-color="#10233D"/><stop offset=".86" stop-color="#5a3d3c"/><stop offset="1" stop-color="#FF9B45"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s)"/><circle cx="1150" cy="330" r="190" fill="none" stroke="#42C8FF" stroke-opacity=".35" stroke-width="2"/>${towers}</svg>`)

export const standinCharacter = uri(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200"><defs><linearGradient id="r" x1="0" x2="1"><stop offset="0" stop-color="#42C8FF"/><stop offset=".5" stop-color="#10233D"/><stop offset="1" stop-color="#FF9B45"/></linearGradient></defs><path fill="#0a1424" stroke="url(#r)" stroke-width="9" stroke-linejoin="round" d="M300 330 L262 250 L330 262 L322 165 L400 205 L450 110 L505 190 L590 150 L578 240 L650 262 L596 330 C610 450 560 540 500 575 L510 640 L690 720 C760 760 800 900 820 1200 L90 1200 C110 900 140 760 215 720 L395 640 L398 575 C330 540 288 450 300 330 Z"/><path d="M395 645 L450 800 L512 645" fill="none" stroke="#42C8FF" stroke-width="7"/><path d="M250 730 L640 1200" stroke="#FF9B45" stroke-width="26"/><path d="M340 372 l70 12 M490 384 l70 -12" stroke="#42C8FF" stroke-width="10"/></svg>`)
