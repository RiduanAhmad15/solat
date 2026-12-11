# Solat v1.0

A simple, clean guide to solat (Muslim prayer) for beginners and young people. Live at **https://solat.listedin.org**.

Every recitation is shown in **Arabic**, **transliteration** and **English meaning**. Descriptions are in English. Follows the Shafi'i school as commonly taught in Malaysia & Singapore.

## What's inside
**Essentials**
- **Basics** – the 5 prayers (rakaat, times, aloud/quiet), conditions before praying, the 13 rukun, what breaks the prayer, how other prayers differ from Maghrib.
- **Wudhu** – steps (fardhu & sunat), niat, doa after wudhu, the 6 fardhu, what breaks wudhu.
- **Niat Solat** – Subuh, Zohor, Asar, Maghrib, Isyak and Jumaat, with switches for alone / imam / makmum and on-time / qadha.
- **How to Pray (Maghrib)** – 19 steps, one at a time (or all at once), with rakaat tracker, posture notes and the bacaan for each step; choose your short surah.
- **Bacaan dalam Solat** – every recitation in order, including Doa Qunut.
- **Doa selepas solat** – istighfar, Ayat al-Kursi, tasbih with a tap counter to 100, and short doa.
- **Solat Jumaat** – who must attend, sunat acts, niat mandi Jumaat, what happens in order, niat.

**Optional**
- **Azan & Iqamah** – every line, what to reply, doa after azan.
- **Solat Sunat** – niat for 18 sunat prayers with when to pray them.
- **Solat Jenazah** – the 4 takbir step by step, male/female and makmum versions.
- **Jamak & Qasar** – meaning, conditions, and a niat builder (Zohor+Asar or Maghrib+Isyak, taqdim/takhir, qasar).

Display options (top right): **Abc** shows/hides transliteration, **EN** shows/hides meaning, **Aa** changes text size. Settings are saved on the device. Dark mode follows the phone.

## Tech
A Cloudflare Worker (`src/index.ts`) serves the static files bundled as text modules – no database, no tracking, no API keys.
- `public/content.js.txt` – all recitations and step data (edit text here).
- `public/app.js.txt` – pages, step player, niat builders, counter.
- `public/index.html`, `public/styles.css` – shell and styles.

```bash
npm install
npx wrangler dev      # local
npx wrangler deploy   # deploys to solat.listedin.org
```

## Please note
This is a learning aid. Arabic texts follow standard references but should be checked with a qualified teacher (ustaz/ustazah); rulings (e.g. jamak & qasar) can differ between authorities such as JAKIM and MUIS.

Built by MohdR · v1.0
