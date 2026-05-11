# Design System Patterns

Denna fil beskriver sammansatta mönster som involverar flera komponenter.
Läs alltid relevant sektion här innan du implementerar något av dessa mönster.

---

## Sidnavigering inuti dialog (undersidor)

Använd `mb-ica-transition-slide` med `preset`-attributet.

### Regler
- Använd ALDRIG en enda wrapper med v-if/toggle — det ger sekventiell animation, inte simultan
- Använd ALDRIG `mb-ica-transition-panel` — det projektet inte använder Vue Router
- Använd ALLTID `preset` för simultana animationer
- Wrapperelementet behöver alltid `position: relative` och `overflow: hidden`
- Två instanser av `mb-ica-transition-slide` behövs alltid — en för utgående vy, en för inkommande

### Preset-värden
| Navigering | Utgående vy | Inkommande vy |
|------------|-------------|---------------|
| Framåt (djupare) | `preset="out-left"` | `preset="in-right"` |
| Bakåt | `preset="out-right"` | `preset="in-left"` |

### Korrekt implementation i Vue

```vue
<template>
  <div style="position: relative; overflow: hidden;">

    <!-- Startsida -->
    <mb-ica-transition-slide :preset="view === 'main' ? null : 'out-left'">
      <div v-if="view === 'main'">
        <mb-ica-header heading="Titel" leftaction="close" />
        <!-- Startsidans innehåll -->
      </div>
    </mb-ica-transition-slide>

    <!-- Undersida -->
    <mb-ica-transition-slide :preset="view === 'sub' ? 'in-right' : 'out-right'">
      <div v-if="view === 'sub'">
        <mb-ica-header heading="Undersida" leftaction="back" @leftactionclick="view = 'main'" />
        <!-- Undersidans innehåll -->
      </div>
    </mb-ica-transition-slide>

  </div>
</template>

<script setup>
import { ref } from 'vue'
const view = ref('main')
</script>
```

### Vanliga fel
- Bygga en enda wrapper med toggle → ger sekventiell animation (fel)
- Använda `inactive`-attributet manuellt istället för `preset` → ger inkonsekvent animation
- Glömma `position: relative` och `overflow: hidden` på wrapperelementet → vyer syns utanför sin container
- Använda `transition-panel` utan Vue Router → fungerar inte

---

## Sök + Filter — layoutmönster

`mb-ica-filter` har en odokumenterad `left`-slot. Sökfältet placeras där
så att filter-komponenten styr hela layouten. Bygg ALDRIG sök och filter
som separata block under varandra.

### Variant A: Sök + Filter (samma vy)

Sökfältet i `left`-sloten → filter-knappen hamnar till höger om sökfältet.
Shortcuts renderas på en egen rad under.

```
Rad 1: [Sökfält                    ] [Filter-knapp]
Rad 2: [Shortcut A] [Shortcut B] [Shortcut C]
```

```html
<mb-ica-filter
  :incard="false"
  :shortcuts='JSON.stringify([
    { id: "avdelning", text: "Avdelning" },
    { id: "status", text: "Status" }
  ])'
  :filters='JSON.stringify(activeFilters)'
  @filterclick="openFilterDialog"
  @shortcutclick="onShortcutClick"
  @filterremove="onFilterRemove"
>
  <mb-ica-input-search
    slot="left"
    label="Sök artikel..."
    :value="searchQuery"
    @input="onSearch"
    @clear="searchQuery = ''"
  ></mb-ica-input-search>
</mb-ica-filter>
```

### Variant B: Enbart filter (ingen sök)

Utan `left`-slot sitter filter-knapp och shortcuts på samma rad.

```
Rad 1: [Filter-knapp] [Shortcut A] [Shortcut B] [Shortcut C]
```

```html
<mb-ica-filter
  :incard="false"
  :shortcuts='JSON.stringify([...])'
  :filters='JSON.stringify(activeFilters)'
  @filterclick="openFilterDialog"
  @shortcutclick="onShortcutClick"
  @filterremove="onFilterRemove"
></mb-ica-filter>
```

### Regler

- Sökfältet ska ALLTID in i filter-komponentens `left`-slot — aldrig som separat element
- Använd ALLTID `:incard="false"` — ingen card-wrapper runt filter
- Lägg ALDRIG till wrapper-divs, extra padding eller margin runt filter-komponenten
- Placera ALDRIG sökfält och filter som separata block under varandra

### Vanliga fel

- ❌ Sökfält som eget element ovanför filter → ger fel layout och extra spacing
- ❌ Wrappa sökfältet i en `<div class="search-row">` → bryter filter-komponentens interna layout
- ❌ `incard="true"` (default) → ger oönskad card-wrapping med skugga
- ❌ Bygga custom flex-rad med sök + filter-knapp → filter-komponenten hanterar detta redan

---

## Bottom navigation (mobil)

Bottom navigation för mobila vyer (430px frame). Ska ALLTID se ut exakt som nedan.

### Fasta värden — ändra aldrig dessa

| Egenskap | Värde |
|----------|-------|
| Höjd | `44px` |
| Layout | `display: grid; grid-auto-columns: 1fr; grid-auto-flow: column` |
| Bakgrund | `#fff` |
| Skugga | `box-shadow: 0 0 3px rgba(0, 0, 0, 0.2)` |
| Position | `position: fixed; bottom: 0` |
| z-index | `900` |

### Fasta tabs — alltid dessa 5 i denna ordning

| Tab | Ikon | Text |
|-----|------|------|
| 1 | `mb-ica-icon-home` | Hem |
| 2 | `mb-ica-icon-view-image` | Appar |
| 3 | `mb-ica-icon-rate` | Genvägar |
| 4 | `mb-ica-icon-alarm` | Notiser |
| 5 | `mb-ica-icon-user` | Profil |

### Aktiv tab
- Aktiv tab markeras med `--active`-klass på `<li>`
- Aktiv tab får `color: var(--ica-red)` (ICA-röd)

### HTML-struktur

Varje tab använder **`mb-ica-button-icon-vertical`** — bygg aldrig custom buttons.

```html
<div class="mb-navigation-bottom" role="navigation" aria-label="Huvudnavigation">
  <ul class="mb-navigation-bottom__list">
    <li class="mb-navigation-bottom__item">
      <mb-ica-button-icon-vertical text="Hem" variation="inherit" arialabel="Gå till hem">
        <mb-ica-icon-home style="font-size:1.3rem;margin-bottom:-4px;margin-top:-4px;" />
      </mb-ica-button-icon-vertical>
    </li>
    <li class="mb-navigation-bottom__item mb-navigation-bottom__item--active">
      <mb-ica-button-icon-vertical text="Appar" variation="inherit">
        <mb-ica-icon-view-image style="font-size:1.3rem;margin-bottom:-4px;margin-top:-4px;" />
      </mb-ica-button-icon-vertical>
    </li>
    <li class="mb-navigation-bottom__item">
      <mb-ica-button-icon-vertical text="Genvägar" variation="inherit">
        <mb-ica-icon-rate style="font-size:1.3rem;margin-bottom:-4px;margin-top:-4px;" />
      </mb-ica-button-icon-vertical>
    </li>
    <li class="mb-navigation-bottom__item">
      <mb-ica-button-icon-vertical text="Notiser" variation="inherit">
        <mb-ica-icon-alarm style="font-size:1.3rem;margin-bottom:-4px;margin-top:-4px;" />
      </mb-ica-button-icon-vertical>
    </li>
    <li class="mb-navigation-bottom__item">
      <mb-ica-button-icon-vertical text="Profil" variation="inherit">
        <mb-ica-icon-user style="font-size:1.3rem;margin-bottom:-4px;margin-top:-4px;" />
      </mb-ica-button-icon-vertical>
    </li>
  </ul>
</div>
```

### CSS (bara wrapper — komponentens interna stilar hanteras av shadow DOM)

```css
.mb-navigation-bottom {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;
  height: 44px;
  z-index: 900;
  background: #fff;
  box-shadow: 0 0 3px rgba(0, 0, 0, 0.2);
}

.mb-navigation-bottom__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  align-items: start;
  height: 100%;
}

.mb-navigation-bottom__item {
  display: grid;
  place-items: center;
  height: 100%;
}

.mb-navigation-bottom__item--active mb-ica-button-icon-vertical {
  color: var(--ica-red);
}
```

### Synlighet och z-index
- Bottom-nav visas ALDRIG i dialoger (`mb-ica-dialog`)
- Bottom-nav visas bara på toppnivå-vyer (meny, leveranser, reklamationer etc.)
- Undersidor som öppnas som steg i ett flöde (varumottagning, steg 2–4) döljer bottom-nav
- Dialoger har ALLTID högre z-index än bottom-nav (`z-index: 900`). Dialogen ska ligga ovanpå — bottom-nav får aldrig synas genom eller ovanpå en öppen dialog

### Vanliga fel
- ❌ Visa bottom-nav inuti en dialog — den ska ALDRIG synas där
- ❌ Bygga custom `<button>` + `<span>` istället för `mb-ica-button-icon-vertical` — komponenten hanterar typografi och layout via shadow DOM
- ❌ Använda `display: flex` med `justify-content: space-around` — ger ojämna kolumner
- ❌ Använda `border-top` istället för `box-shadow`
- ❌ Sätta `font-weight: 400` på texten — ska vara `700` (bold)
- ❌ Använda `mb-ica-icon-grid` för Appar — ska vara `mb-ica-icon-view-image`
- ❌ Använda `mb-ica-icon-star-filled` för Genvägar — ska vara `mb-ica-icon-rate`
- ❌ Använda `mb-ica-icon-bell` för Notiser — ska vara `mb-ica-icon-alarm`
- ❌ Sätta höjden till 56px eller annan — ska vara exakt `44px`

### Referens
Se `references/button-icon-vertical/api.md` för komponent-API.

## Filtrering

Filter-mönstret är en **komposition** av flera komponenter som arbetar tillsammans.
Läs alltid denna sektion OCH `references/filter/api.md` innan du bygger filtrering.

### Steg 1: Välj variant

| Kontext | Variant | Öppnar | Referens |
|---------|---------|--------|----------|
| **Standard** | **Drawer-filter** | **`mb-ica-drawer`** | **Se "Filter-drawer" nedan** |
| Redan inuti en modal/dialog | Nivå-filter | Ny vy inuti dialogen via `mb-ica-transition-slide` | Se "Filter inuti modal" nedan |
| Enkelt val, få alternativ | Tag-filter | Ingen — taggar filtrerar direkt | Se "Tag-filter" nedan |

> **Filterpanelen öppnas alltid i en `mb-ica-drawer`** — inte i en `mb-ica-dialog`.
> Detta gäller oavsett skärmstorlek (mobil och desktop).

### Steg 2: Placering i vyn — spacing är kritiskt

Filter-bar, sökfält och lista sitter **tätt ihop**. De bildar ett visuellt block.

```
┌──────────────────────────────┐
│  mb-ica-header              │
├──────────────────────────────┤  ← ingen padding mellan header och sök
│  mb-ica-input-search        │  ← padding: 0 var(--ica-spacing-md)
├──────────────────────────────┤  ← ingen gap mellan sök och filter
│  mb-ica-filter              │  ← incard="false"
├──────────────────────────────┤  ← ingen extra gap
│  Sortering (om det finns)    │
├──────────────────────────────┤
│  Lista (card-rows)           │
└──────────────────────────────┘
```

Regler:
- `mb-ica-filter` ska ha `incard="false"` — default `true` skapar en card-wrapper
  med skugga/ram som bryter det täta blocket
- Sökfältet ska ha `--IcaInputSearch--max-width: 100%` så det fyller hela bredden
- Inga extra wrapper-divs med padding mellan sök, filter och lista
- Om sökfältet behöver sidopadding, använd padding på sökfältets container —
  inte en wrapper runt hela blocket

### Filter-drawer (standard)

Fullständig komponentsammansättning — se `references/filter/api.md` för kodexempel.

```
mb-ica-drawer
  ├─ slot="head"
  │   └─ mb-ica-header (variant="dialog", heading="Filter",
  │       leftaction="close", @leftactionclick="stängDrawer")
  ├─ default slot
  │   ├─ mb-ica-accordion (heading="Avdelningar", :expanded) × N
  │   │   └─ mb-ica-card-row (noninteractive, truncate) × N
  │   │       └─ mb-ica-checkbox (default slot, EN klickyta)
  │   │           └─ mb-ica-meta (heading="Filterval", child av checkbox)
  │   └─ ... fler accordion-sektioner
  └─ slot="buttons"
      ├─ mb-ica-button (fullwidth, text="Visa")
      └─ mb-ica-button (fullwidth, variation="secondary", text="Spara filter")
```

Kritiska detaljer:
- Headern är `mb-ica-header` med `variant="dialog"` — inte en custom div
- Drawern öppnas vid klick på filter-knappen (`@filterbuttonclick`) eller shortcut-chip (`@shortcutitemclick`)
- När en shortcut-chip klickas: öppna drawern med matchande accordion redan expanderad
- Två knappar i botten: "Visa" (primary) + "Spara filter" (secondary)
- Bakgrunden bakom drawern dimmad (overlay)

### Filter inuti modal

När filtret sitter inuti en redan öppen dialog (t.ex. en sökning-i-sökning):

- Använd INTE en ny `mb-ica-dialog` — det ger staplad modal-problematik
- Navigera istället till en ny vy inuti den befintliga dialogen med
  `mb-ica-transition-slide` (se "Sidnavigering inuti dialog" ovan)
- Filtervyn ersätter modalens innehåll temporärt, inte lägger sig ovanpå

### Tag-filter (alternativ till filterdialog)

När det finns få alternativ (3–6 st) som inte behöver en dialog.

| Typ | Beteende | Användning |
|-----|----------|------------|
| Choice tags | En aktiv åt gången (radio) | Alternativ till segment-control |
| Selection tags | Multipelt val (checkbox) | Snabbfilter ovanför lista |

Regler:
- Taggar ska alltid ligga i en horisontell rad
- Om de inte får plats: **horisontell scroll** — aldrig wrap till ny rad
- Wrap ger ett rörigt intryck och tar mer vertikal plats

```html
<!-- Choice tags (en åt gången) — wrappa i scrollbar container -->
<div style="display:flex;gap:var(--ica-spacing-xs);overflow-x:auto;padding:var(--ica-spacing-sm) var(--ica-spacing-md)">
  <mb-ica-tag v-for="tag in tags" :key="tag.id"
    :text="tag.name"
    :active="tag.id === activeTag"
    interactive
    @click="activeTag = tag.id"
  ></mb-ica-tag>
</div>
```

### Interaktionsflöde — steg för steg

```
1. Användaren ser filter-bar (mb-ica-filter med shortcuts)
   └─ Inga aktiva filter → bara shortcut-chips synliga

2. Klickar "Filter"-knappen (tratt-ikon) ELLER en shortcut-chip
   └─ filterclick → öppna dialog/drawer
   └─ shortcutclick → öppna dialog/drawer med matchande sektion expanderad

3. Inuti dialogen: väljer checkboxar
   └─ "Visa X resultat"-knappen uppdateras i realtid

4. Klickar "Visa (X)"
   └─ Dialog/drawer stängs
   └─ Filter-bar visar aktiva val som removable chips
   └─ Listan filtreras

5. Användaren tar bort en aktiv filter-chip (klickar X på chippen)
   └─ filterremove → ta bort filtret, uppdatera listan
```

### Vanliga fel

- ❌ **Använda `mb-ica-dialog` för filter** — använd alltid `mb-ica-drawer`
- ❌ Lägga till padding/gap mellan sökfält och filter-bar — de ska sitta tätt
- ❌ Lämna `incard` på default (`true`) — ger card-wrapper med skugga
- ❌ Bygga custom header-div i filter-drawern — använd `mb-ica-header` med `variant="dialog"`
- ❌ Öppna en ny dialog inuti en redan öppen dialog — navigera med transition-slide istället
- ❌ Wrappa filter-taggar till ny rad — de ska scrolla horisontellt
- ❌ Bygga custom filter-chips med egna `<div>` + `<span>` — använd `mb-ica-filter`
- ❌ Glömma att expandera rätt accordion-sektion vid shortcutclick
- ❌ Bara en knapp i botten — det ska vara "Visa" (primary) + "Spara filter" (secondary)

### Referens
Se `references/filter/api.md` för komponent-API och fullständiga kodexempel.
Figma: "Patterns" → "Filter" → "Placement" och "Examples" sektionerna.

---

## Tekniska workarounds — shadow DOM och stacking context

ICA Elements bygger på Svelte web components, vilket innebär shadow DOM. Det
påverkar hur `position: fixed`, `transform` och slottad content interagerar.
Läs hela det här avsnittet innan du implementerar dialoger, drawers eller
overlays — flera av buggarna är **tysta** (komponenten renderas men beter sig
fel) och svåra att felsöka utan grundförståelsen nedan.

### Dialog-knappar (`slot="buttons"`) renderar inte visuellt

`mb-ica-dialog` placerar `slot="buttons"` inuti content-slotens
`overflow: hidden auto`. Knapparna finns i DOM men syns inte.

**Workaround:** Placera knapparna utanför dialogen med
`position: fixed; bottom: 0; z-index: 1001`, gated med `v-if="open"`.

### Overlays fångas av transition-slide stacking context

`mb-ica-transition-slide` har `transform` i shadow DOM som skapar en
stacking context. `position: fixed`-barn kan inte escape.

**Workaround:** Använd `<Teleport to="body">` för alla dialoger, drawers
och overlays som öppnas inuti en transition-slide.

### Header actionmenu-dropdown hamnar under bottom-nav

Headerens inbyggda actions-dropdown är fast i transition-slides
stacking context.

**Workaround:** Sätt `actionmenu` + `actions` på headern för att rendera
meatball-ikonen korrekt, men intercepta klicket via shadow DOM och öppna
en egen Teleportad dialog:

```js
const btn = header.shadowRoot
  ?.querySelector('.IcaHeader__action mb-ica-button-icon')
  ?.shadowRoot?.querySelector('button')
btn?.addEventListener('click', () => { /* stäng intern dialog, öppna egen */ })
```

### Header text-actions (t.ex. "Skicka", "Ta bort", "Rensa")

`actions`-attributet renderar alltid ikoner, aldrig text. För text-actions
(röd text till höger i headern), wrappa headern i en `<div slot="header">`
med en absolute-positionerad `<button>` — samma mönster som filterdialogen
använder för "Rensa".

### Card-komponentens slot-namn

`mb-ica-card` har slot-namn `heading` (inte `header`) och `action` för card
med heading och action-länk. `onlytext` på `mb-ica-placeholder` döljer ikonen.

### Nästlade `mb-ica-transition-slide` — använd grid-stacking, inte absolute

Om du har en vy som själv renderar två `mb-ica-transition-slide`:s (t.ex.
push-navigation **inuti** App.vue:s yttre slide), stackar du dem med
`display: grid` + `grid-row: 1; grid-column: 1` — **inte**
`position: absolute; inset: 0`.

```css
.mobile-stack {
  display: grid;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.mobile-slide {
  grid-row: 1;
  grid-column: 1;
  min-width: 0;
  --IcaTransitionSlide--duration: 0.3s;
  display: flex !important;
  flex-direction: column;
  overflow: auto;
}
```

**Symptom** när man använder `position: absolute`: slide-elementen har rätt
storlek och korrekta transform-värden i DOM-inspektion, men visuell rendering
blir tom (vit sida). Transform + absolute positioning i nästlad shadow-DOM-miljö
skapar paint-problem.

Samma mönster som App.vue använder för sin `.view-stack` / `.view-slide`.

### Använd inte `h()` render-funktioner för custom-element-markup

När du vill dela upprepad template-markup med `mb-ica-*`-komponenter mellan
flera vyer, frestelsen är att skapa en render-funktion-komponent:

```js
// Funkar inte pålitligt för custom elements
const DetailContent = {
  render() {
    return h('mb-ica-segment', { heading: 'DETALJER' }, [
      h('mb-ica-card-row', { noninteractive: true }, [/* ... */])
    ])
  }
}
```

**Problem:** Vue:s `h()` sätter props som **properties** på custom elements,
inte som **attributes**. Web components läser ofta sin konfiguration från
attribut (`hasAttribute('noninteractive')`, `getAttribute('heading')`) — och
får då ingen data. Resultat: komponenten renderar tomt.

**Lösning:** Duplicera template-markupen i båda branches, eller extrahera
till en `.vue`-SFC om det blir stor mängd duplicering. Att skriva 20 rader
template två gånger är billigare än att jaga paint-buggar från
`h()`-render-funktioner.
