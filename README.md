# Mobile Template — ICA Elements Prototyping (Mobile-Only)

Skal för att skapa **mobila** prototyper med ICA Elements designsystem.
Optimerat för att gå snabbt från prompt till klickbar mobilvy med en kodagent.

> Behöver du desktop-stöd? Använd `project-template/` istället. Den här templaten
> bygger inga desktop-vyer, har ingen DesktopNav, och inga responsiva brytpunkter.

---

## Kom igång

1. Kopiera hela den här mappen och döp om den till ditt projektnamn
2. Öppna den nya mappen i Claude Code
3. Börja prototypa — agenten sköter setup automatiskt vid första start

```bash
chmod +x setup.sh && ./setup.sh
cd prototyp/app && npm run dev
```

Vid första körning startar appen direkt med en meny-hub som länkar till tre
demo-mallar (lista med sök/filter, detaljvy, formulär). Klicka runt för att
se att allt fungerar.

---

## Vad gör den här templaten snabbare?

Jämfört med `project-template/`:

- **Mobile-only.** Inga desktop-komponenter, inga media queries, inga
  responsiva brytpunkter. Allt är fast 430px-frame.
- **3 färdiga vy-mallar** under `prototyp/app/src/views/_templates/`:
  `ListWithFilterView.vue`, `DetailView.vue`, `FormView.vue`. Kopiera och
  byt innehåll — minst möjliga skrivande från noll.
- **En CLAUDE.md istället för tre + två SKILL.md.** Hela bas-kontexten är
  ~260 rader istället för ~1 900. Agenten kommer igång snabbare.
- **Inbyggda cheat-sheets.** Token-tabell och event-namn-tabell finns direkt
  i CLAUDE.md (de två fällorna agenter oftast trillar i).
- **Core/Extra-split i `components.md`.** 17 Core-komponenter listade först —
  de räcker till ~80% av vyerna. Resten finns kvar som "slå upp vid behov".

---

## Vad ingår

```
mobile-template/
├── .claude/
│   └── CLAUDE.md            ← agentens enda ingångsfil (260 rader)
├── design-system/
│   ├── README.md            ← navigation
│   ├── components.md        ← Core + Extra-tabeller
│   ├── tokens.md            ← färger, spacing, typografi
│   ├── PATTERNS.md          ← sammansatta mönster + workarounds (folded)
│   ├── WORKAROUNDS.md       ← stub (folded i PATTERNS.md)
│   ├── layouts/             ← layout-referensbilder + index
│   └── references/          ← api.md per komponent
├── prototyp/
│   ├── .claude/CLAUDE.md    ← projektspecifik (vyer, beslut)
│   ├── .claude/context/     ← komponenter-i-bruk, aktiva-beslut
│   ├── node_modules/@ica-azure/ica-elements/  ← privat designsystem-paket
│   └── app/                 ← Vue 3 + Vite app-skal
│       └── src/
│           ├── App.vue              ← navigation, transitions, bottom-nav
│           ├── main.js              ← ICA Elements imports
│           ├── style.css            ← tokens i :root
│           ├── views/
│           │   └── _templates/      ← 3 mall-vyer att kopiera
│           ├── components/          ← (egna komponenter)
│           ├── utils/               ← (affärslogik)
│           └── stubs/               ← produktionsmotsvarigheter
├── README.md                ← den här filen
├── TROUBLESHOOTING.md       ← felsökning (delas med project-template)
└── setup.sh                 ← installer
```

---

## Ny dator / byter maskin

Kör `./setup.sh` från projektroten. Scriptet detekterar automatiskt om
`node_modules/` installerades på en annan maskin och installerar om med
lokal npm om så behövs.

## Felsökning

**Dev-servern kraschar med "Cannot find native binding"**
`prototyp/app/node_modules/` har kopierats från en annan dator — native
bindings (rolldown, lightningcss) är plattformsspecifika och måste
installeras om på den lokala maskinen. Kör `./setup.sh` från roten.

**`@ica-azure/ica-elements` saknas**
Paketet ligger på ICAs privata registry och kan inte hämtas via npm.
Kopiera mappen `prototyp/node_modules/@ica-azure/` manuellt från en
befintlig prototyp.

**Node.js saknas eller är för gammal**
Vite 8 kräver Node 20.19+. Installera via [nvm](https://github.com/nvm-sh/nvm),
Homebrew (`brew install node`) eller [nodejs.org](https://nodejs.org/).

Mer detaljerad logg i `TROUBLESHOOTING.md`.
