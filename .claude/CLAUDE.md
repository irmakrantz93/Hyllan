# Mobile Template — ICA Elements Prototyping (Mobile-Only)

> Mobile-first prototyper med ICA Elements. **Endast mobila vyer (≤ 430px frame).**
> Bygger du för både desktop och mobil — använd `project-template/` istället. Den här
> templaten är optimerad för att gå snabbt från prompt till klickbar mobilvy.

---

## Innan du svarar på något — kör auto-bootstrap

Kör `./setup.sh` som första åtgärd i varje session — INNAN du svarar
användaren på något. Scriptet är idempotent: snabbt när allt redan funkar
(< 2 sek), läker automatiskt om något är trasigt (saknad node, fel
plattform-bindings i node_modules, saknat `@ica-azure`-paket).

Att bara kolla `node_modules/.bin/vite` räcker inte — node_modules kan
ha kopierats från en annan plattform där bindings är fel arch.

```bash
chmod +x setup.sh && ./setup.sh
```

Setup-skriptet är pre-approved i `.claude/settings.json` — du behöver inte
fråga om lov. Säg en kort rad till användaren när du kör det första gången
("Installerar deps, tar en stund första gången...") så de förstår att
första prompten tar längre tid än vanligt.

Om setup fallerar (t.ex. saknad Node, saknat `@ica-azure`-paket) — visa
felmeddelandet och stoppa. Försök inte gissa fixen.

---

## Stack

- Vue 3 + Vite
- ICA Elements web components (prefix `mb-ica-*`) från `@ica-azure/ica-elements`
- CSS custom properties för tokens (definierade i `prototyp/app/src/style.css`)
- Fast 430px-frame — ingen responsiv brytning, inga media queries, ingen DesktopNav

## Första körning (nytt projekt)

Om `prototyp/app/node_modules/` saknas:

```bash
chmod +x setup.sh && ./setup.sh
```

Om `prototyp/node_modules/@ica-azure/ica-elements/` saknas: kopiera mappen manuellt
från en befintlig prototyp (paketet ligger på ICAs privata registry).

## Dev

```bash
cd prototyp/app && npm run dev
```

---

## Läsordning — tre filer, inte sju

Det här är hela bas-kontexten. Läs i ordning, **en gång per session**:

1. **Den här filen** — arbetsflöde, hårda regler, event/token-cheat-sheet
2. **`prototyp/.claude/context/aktiva-beslut.md`** — låsta beslut för det här projektet
3. **`prototyp/.claude/context/komponenter-i-bruk.md`** — vilka komponenter projektet redan använder

Sedan, **per ny komponent du tänker använda**:
- `design-system/references/<komponent>/api.md` — alltid. Aldrig gissa props/events/slots.

Allt annat — `tokens.md`, `components.md`, `PATTERNS.md`, `WORKAROUNDS.md`,
`layouts/`-bilder — är **uppslagsverk**. Slå upp när du behöver, läs inte upfront.

---

## Snabbväg: kopiera en mall

För 80% av nya vyer finns redan en mall som är 80% rätt. Kopiera och justera.

| Vy-typ | Mall |
|--------|------|
| Lista med sök, filter, sortering | `prototyp/app/src/views/_templates/ListWithFilterView.vue` |
| Undersida (detalj, läge, info) med tillbaka-knapp | `prototyp/app/src/views/_templates/DetailView.vue` |
| Formulär med inputs och spara-knapp | `prototyp/app/src/views/_templates/FormView.vue` |

Hittar du en mall som passar — kopiera den till `views/[DittNamn]View.vue`,
importera i App.vue, lägg till djup i `viewDepth`. Klart på två minuter.

Ingen mall passar? Bygg från `App.vue`-skalets meny-hub-mönster och primitiver.

---

## Hårda regler

### 1. Tokens — slå upp, gissa aldrig

Hårdkoda **aldrig** hex-värden eller px/rem för spacing. Använd token.

| Hex / värde | Token | Användning |
|-------------|-------|------------|
| `#e13205` | `var(--ica-red)` | Primär CTA, accent |
| `#9b0600` | `var(--ica-red-dark)` | Active-state, focus |
| `#cf2e05` | `var(--ica-red-hover)` | Hover, länkfärg |
| `#fcece7` | `var(--ica-red-light)` | Ljusröd bakgrund |
| `#3a3a3a` | `var(--ica-text)` | Brödtext |
| `#6e6e6e` | `var(--ica-text-secondary)` | Subheadings, hjälptext |
| `#ebebeb` | `var(--ica-border)` | Avdelare, ramar |
| `#f6f6f6` | `var(--ica-subtle)` | Subtil bakgrund |
| `#ffffff` | `var(--ica-bg)` | Sidbakgrund |
| `#007a78` | `var(--ica-teal)` | Sekundära actions |
| `0.25rem` | `var(--ica-spacing-xs)` | 4px — minsta gap |
| `0.5rem` | `var(--ica-spacing-sm)` | 8px |
| `1rem` | `var(--ica-spacing-md)` | 16px — standard |
| `1.5rem` | `var(--ica-spacing-lg)` | 24px — sektioner |
| `2rem` | `var(--ica-spacing-xl)` | 32px |
| `0.5rem` radius | `var(--ica-radius)` | Standard (cards) |
| `1rem` radius | `var(--ica-radius-lg)` | Stora element (dialogs) |

Komponentspecifika CSS-properties (`--IcaHeader--border-color`,
`--IcaTransitionSlide--duration` m.fl.) finns i respektive `api.md`.
Fullständig lista i `design-system/tokens.md`.

**Innan du lämnar över:** sök efter regex `#[0-9a-fA-F]{3,6}` och
`\b\d+(px|rem)\b` i din diff — varje träff ska vara ett token (eller en
motiverad shadow-DOM-patch).

### 2. Event-namn — kopiera exakt från api.md

Web components använder **egna event-namn** som inte följer HTML-konvention.
Fel namn ger **tyst fel** — komponenten renderas men reagerar inte.

| Komponent | Egenskap som triggar | Korrekt event |
|-----------|----------------------|---------------|
| `mb-ica-header` | `leftaction="back"` / `"close"` | `@leftactionclick` (inte `@leftclick`) |
| `mb-ica-header` | `actions='[...]'` | `@rightactionclick` (inte `@actionclick`) |
| `mb-ica-dialog` | standard `open` | `@close` |
| `mb-ica-dialog` | `variation="action"` | `@closed` (notera -d) |
| `mb-ica-drawer` | `open` | `@close` |
| `mb-ica-input-search` | input | `@input` (läs `e.target.value`) |
| `mb-ica-input-search` | rensa | `@clear` |
| `mb-ica-filter` | filter-knapp | `@filterbuttonclick` (inte `@filterclick`) |
| `mb-ica-filter` | shortcut-chip | `@shortcutitemclick` (inte `@shortcutclick`) |
| `mb-ica-filter` | ta bort filter-chip | `@filteritemdelete` (inte `@filterremove`) |
| `mb-ica-sorting-drop-down` | val | `@sortingchanged` (`e.detail` = vald option) |
| `mb-ica-swipe-action` | full-svep + action | bind **både** `@fullswipe.stop` OCH `@actionclick.stop` |
| `mb-ica-checkbox` | tick | `@change` |
| `mb-ica-segment-control` | val | `@change` |

**Regel:** Innan du binder `@event`, öppna komponentens `api.md` →
sektion **Events** → kopiera namnet exakt. Aldrig härled från propsets namn.

### 3. Komponentval

- Bygg ALDRIG custom HTML+CSS när en designsystemkomponent finns. Slå upp
  i `design-system/components.md` om du är osäker.
- Importera ALDRIG från MUI, shadcn, Tailwind, Bootstrap eller liknande.
- Använd ALDRIG `mb-ica-transition-panel` (kräver Vue Router).
- Använd ALDRIG `mb-ica-layout-two-columns`, `mb-ica-breadcrumbs`,
  `mb-ica-file-tree` — desktop-komponenter, finns inte i mobila vyer.
- Lämna ALDRIG komponent-defaults utan att ha verifierat vad de renderar
  (t.ex. `incard` på filter, `variant` på header).

### 4. Listrader — alltid samma struktur

Bygg radinnehåll med `mb-ica-card-row` + `mb-ica-media-object` + `mb-ica-meta`.
Aldrig custom flexbox eller egna heading/text-strukturer.

```vue
<mb-ica-card-row chevron @click="handleClick(item)">
  <mb-ica-media-object>
    <img slot="first" :src="item.img" width="40" height="40" />
    <mb-ica-meta
      slot="last"
      :heading="item.name"
      :subheading="item.subtitle"
      :text="item.body"
    />
  </mb-ica-media-object>
</mb-ica-card-row>
```

Höger-sida (ikon, tag, action) som **sibling efter** `media-object` —
aldrig inuti `meta` eller som extra slot.

Bild i `slot="first"`, text i `slot="last"` — aldrig tvärtom.

**När card-row INTE är rätt container — smell-test:**

Behöver du `noninteractive` för att stänga av komponentens primära beteende?
→ Då använder du fel komponent.

```vue
<!-- ❌ Fel — mb-ica-input är inget list-element, behöver ingen rad-container -->
<mb-ica-card-row noninteractive>
  <mb-ica-input label="Titel" :value="form.title" />
</mb-ica-card-row>

<!-- ✅ Rätt — input direkt i segmentet, har egen visuell struktur -->
<mb-ica-segment heading="GRUNDUPPGIFTER">
  <mb-ica-input label="Titel" :value="form.title" />
  <mb-ica-input label="Beskrivning" :value="form.description" />
</mb-ica-segment>
```

`card-row noninteractive` ÄR rätt för **list-options** — t.ex. filter-checkboxar
i en drawer. Det är fel för **formulärfält** som har egen layout och inte
hör hemma i list-kontext.

### 5. Slots och dialoger

- Slotade element placeras direkt i rätt slot — aldrig i en extra wrapper-div.
- Alla dialoger → egen fil i `src/components/[Namn]Dialog.vue`, även om de
  bara visar innehåll. Inkluderar `mb-ica-dialog`, `mb-ica-drawer` och
  undersidor som bara existerar inuti en dialog.
- Header i dialog: `mb-ica-header variant="dialog" leftaction="close"` —
  events `@leftactionclick`, `@rightactionclick`.
- Knappar i dialog: i `slot="buttons"`, alltid `fullwidth`, primär först.
- Filter öppnas alltid i `mb-ica-drawer` — aldrig `mb-ica-dialog`.

Se `design-system/PATTERNS.md` → "Sök + Filter" och "Filtrering" för
fullständiga mönster med kodexempel.

### 6. CSS

- Använd komponenternas exponerade CSS custom properties (t.ex.
  `--IcaHeader--border-color`) i stället för att skriva egen CSS.
- Scopa CSS-overrides till rätt komponent-selektor (`mb-ica-header { ... }`)
  — aldrig globalt.
- Bygg ALDRIG transitions med Vue `<transition>`, CSS-klasser eller custom
  animations — använd `mb-ica-transition-slide`.
- Shadow DOM-patching (`patchSlideInner` i App.vue) gör så att sticky-knappar
  och `margin-top: auto` fungerar inuti transition-slides. Rör inte den.

### 7. Spacing — komponenter har ALDRIG padding/margin runt sig (default)

**Standard:** ICA-komponenter sitter tätt mot varandra. Inget gap mellan
adjacenta `mb-ica-card-row`, `mb-ica-segment` osv. Ingen padding på
wrapper-divar runt komponenter. Ingen margin på själva komponenten.

```css
/* ❌ Fel — wrapper med padding runt komponenter */
.col__scroll {
  padding: var(--ica-spacing-md);
  display: flex;
  flex-direction: column;
  gap: var(--ica-spacing-sm);
}

/* ❌ Fel — gap mellan card-rows */
.list { gap: 0.5rem; }

/* ❌ Fel — margin på komponent */
mb-ica-segment { margin-bottom: 1rem; }

/* ✅ Rätt — inget mellanrum, komponenter äger sin egen visuella separation */
.col__scroll {
  display: flex;
  flex-direction: column;
}
```

**Undantag som är OK** (tydligt motiverade):
- `position: sticky`/`fixed`-containrar som behöver clearance från skärmkant
  (t.ex. `.sticky-actions { padding: var(--ica-spacing-md) }`)
- Tom-state-placeholders som behöver visuell centrering
  (`.empty-state { padding: 4rem var(--ica-spacing-md) }`)
- Cellintern layout inuti en card-row eller tabellcell (text-padding,
  ikon+text-gap)
- Komponenters egna CSS custom properties
  (`--IcaSegment--inner-padding: 0` påverkar inuti komponenten, inte runt den)
- Browser-resets (`ul { margin: 0; padding: 0 }`)

Om du behöver mellanrum mellan komponenter — fråga användaren först. Lägg
inte till "för att det ser snyggare ut" på eget bevåg.

### 8. Struktur

- Varje ny vy → egen fil i `views/`. Aldrig inline `v-if` i App.vue (förutom
  meny-hubben som lever där).
- Alla dialoger → egen fil i `components/`.
- Block >50 rader template → bryt ut till egen komponent.
- Funktion utan `ref`/`computed`/`inject` → `utils/`.
- App.vue äger bara: navigation, transitions, bottom-nav, meny-hubben.

---

## Filstruktur

```
prototyp/app/src/
├── App.vue              ← navigation, transitions, bottom-nav, meny-hub
├── main.js              ← Vue + ICA Elements imports
├── style.css            ← tokens i :root
├── views/
│   ├── _templates/      ← startmallar (kopiera från, byt inte ut)
│   │   ├── ListWithFilterView.vue
│   │   ├── DetailView.vue
│   │   └── FormView.vue
│   └── [Namn]View.vue   ← dina vyer
├── components/
│   ├── [Namn]Dialog.vue ← alla dialoger
│   └── [Namn].vue       ← presentationskomponenter
├── utils/               ← affärslogik utan Vue
└── stubs/               ← mockar av produktionskod (logger, scanner)
```

### Bottom-nav-synlighet

Styrs av `viewsWithoutNav`-arrayen i App.vue. Default: synlig överallt.
Lägg till vyer där som ska dölja bottom-nav (t.ex. fullskärms-scanflöden).

---

## Snabbhets-princip

Templaten är ett skal för UX-designers. Första iterationen ska gå **fort**.
Inför inte ett nytt lager (`utils/`, `types/`) innan en befintlig vy redan
gör det. Mocka data direkt i vy-filen första gången — lyft ut till `utils/`
när en andra vy återanvänder logiken.

Använd realistisk exempeldata — aldrig "Lorem ipsum", "Item 1", "Test".

---

## Bilder i chatten

När användaren skickar en bild, fråga alltid:

> "Vill du att jag sparar den här som referens i `design-system/layouts/`
> (helskärmslayout) eller `design-system/references/<komponent>/`
> (enskild komponent)?"

Spara aldrig en bild utan explicit ja. Om ja:
1. Fråga vilket namn (t.ex. `lager-overview.png`, inte `Skärmavbild...`)
2. Spara i rätt mapp
3. Uppdatera `design-system/layouts/README.md` om det är en ny layout-bild
4. Bekräfta vad som sparades och var

---

## Vad du aldrig gör i den här templaten

- Bygger desktop-vyer eller responsiva brytpunkter
- Använder `mb-ica-layout-two-columns`, `DesktopNav`, `breadcrumbs`, `file-tree`
- Använder Vue Router eller `mb-ica-transition-panel`
- Hårdkodar färger eller spacing utanför tokens
- Gissar event-namn utan att läsa `api.md`
- Lägger inline-vyer i App.vue (utöver meny-hubben)
