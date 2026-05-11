# ICA Elements — Komponenter

Alla komponenter importeras från `@ica-azure/ica-elements`. Web components
använder prefixet `mb-ica-*` i HTML.

> **Mobile-template:** Komponenter listas grupperade i **Core** (vad du använder
> till 80% av vyerna) och **Extra** (specialfall). Slå upp i Core först.
> `api.md` finns under `references/<komponent>/` för båda — strukturen är platt,
> grupperingen är bara här för orientering.

## Import

```js
// Komponenter
import '@ica-elements/IcaHeader.js'
import '@ica-elements/IcaButton.js'

// Ikoner
import '@ica-elements/IcaIconSearch.js'

// CSS
import '@ica-elements/fonts.css'
import '@ica-elements/variables.css'
import '@ica-elements/typography-base.css'
import '@ica-elements/typography-text.css'
```

---

## Core — räcker till 80% av mobila vyer

| Komponent | HTML-tagg | Användning | Referens |
|-----------|-----------|------------|----------|
| IcaHeader | `mb-ica-header` | Sidheader (`variant="pageheader"` toppnivå, `+leftaction="back"` undersidor) | `references/header/` |
| IcaSegment | `mb-ica-segment` | Sektion med versal rubrik | `references/segment/` |
| IcaCardRow | `mb-ica-card-row` | Klickbar listrad — bygg ALDRIG egen | `references/card-row/` |
| IcaMediaObject | `mb-ica-media-object` | Bild + text i `card-row` | `references/media-object/` |
| IcaMeta | `mb-ica-meta` | Strukturerad text (heading/subheading/text) | `references/meta/` |
| IcaButton | `mb-ica-button` | Standard knapp (primary/secondary) | `references/button/` |
| MbIcaButtonIconVertical | `mb-ica-button-icon-vertical` | Bottom-nav-tab. **OBS: mb-prefix.** | `references/button-icon-vertical/` |
| IcaInputSearch | `mb-ica-input-search` | Sökfält (i `slot="left"` på filter) | `references/input-search/` |
| IcaInput | `mb-ica-input` | Standard textfält | `references/input/` |
| IcaCheckbox | `mb-ica-checkbox` | Kryssruta (med `mb-ica-meta` som child) | `references/checkbox/` |
| IcaFilter | `mb-ica-filter` | Filterkontroll med chips. **Sätt `:incard="false"`.** | `references/filter/` |
| IcaSortingDropDown | `mb-ica-sorting-drop-down` | Sorteringsväljare (mobilen) | `references/sorting-dropdown/` |
| IcaDialog | `mb-ica-dialog` | Modal/bottom sheet | `references/dialog/` |
| IcaDrawer | `mb-ica-drawer` | Filterpanel. **Filter öppnas alltid i drawer, inte dialog.** | `references/drawer/` |
| IcaAccordion | `mb-ica-accordion` | Expanderbar sektion (filter-grupper) | `references/accordion/` |
| IcaTransitionSlide | `mb-ica-transition-slide` | Vy-transitions (push/pop) | `references/transition-slide/` |
| IcaPlaceholder | `mb-ica-placeholder` | Tom-state med ikon + text | `references/placeholder/` |

---

## Extra — slå upp vid behov

### Strukturella
| Komponent | HTML-tagg | Referens |
|-----------|-----------|----------|
| IcaPageHeader | `mb-ica-page-header` | `references/page-header/` |
| IcaCard | `mb-ica-card` | `references/card/` |

### Listor och rader
| Komponent | HTML-tagg | Användning | Referens |
|-----------|-----------|------------|----------|
| IcaSwipeAction | `mb-ica-swipe-action` | Wrapper för svep-åtgärder. **`actions` måste vara `JSON.stringify([...])`.** Bind både `@fullswipe.stop` och `@actionclick.stop`. | `references/swipe-action/` |
| IcaKeyValue | `mb-ica-key-value` | Nyckel-värde-par i detaljvyer | `references/key-value/` |
| IcaTimeline | `mb-ica-timeline` | Tidslinje | `references/timeline/` |

### Knappar
| Komponent | HTML-tagg | Referens |
|-----------|-----------|----------|
| IcaButtonIcon | `mb-ica-button-icon` | `references/buttonicon/` |

### Formulär och input
| Komponent | HTML-tagg | Referens |
|-----------|-----------|----------|
| IcaInputNumberStepper | `mb-ica-input-number-stepper` | `references/input-number-stepper/` |
| IcaInputSwitch | `mb-ica-input-switch` | `references/input-switch/` |
| IcaInputTime | `mb-ica-input-time` | `references/input-time/` |
| IcaInputTable | `mb-ica-input-table` | `references/input-table/` |
| IcaRadio | `mb-ica-radio` | `references/radio/` |
| IcaSelectDropdown | `mb-ica-select-dropdown` | `references/select-dropdown/` |

### Segment och tabs
| Komponent | HTML-tagg | Referens |
|-----------|-----------|----------|
| IcaSegmentControl | `mb-ica-segment-control` | `references/segment-control/` |

### Feedback och status
| Komponent | HTML-tagg | Referens |
|-----------|-----------|----------|
| IcaAlertMessage | `mb-ica-alert-message` | `references/alert-message/` |
| IcaColorIndicator | `mb-ica-color-indicator` | `references/color-indicator/` |
| IcaBadge | `mb-ica-badge` | `references/badge/` |
| IcaTag | `mb-ica-tag` | `references/tag/` |
| IcaProgressBar | `mb-ica-progress-bar` | `references/progress-bar/` |
| IcaSkeletonLoader | `mb-ica-skeleton-loader` | `references/skeleton-loader/` |
| IcaTooltip | `mb-ica-tooltip` | `references/tooltip/` |
| IcaAttentionHeader | `mb-ica-attention-header` | För bekräftelse/varningsdialoger | `references/attention-header/` |

### Typografi
| Komponent | HTML-tagg | Referens |
|-----------|-----------|----------|
| IcaTypographyBase | `mb-ica-typography-base` | `references/typography-base/` |

---

## Avlägsnade i mobile-template

Följande komponenter har `api.md` kvar under `references/` men ska **inte
användas** i mobila vyer. De är desktop- eller routing-komponenter:

| Komponent | Varför inte | Använd istället |
|-----------|-------------|------------------|
| `mb-ica-layout-two-columns` | Desktop-only sidmall | Vanlig flex-column i view-slide |
| `mb-ica-breadcrumbs` | Desktop-pattern | Header med `leftaction="back"` |
| `mb-ica-file-tree` | Desktop-explorer | (ingen direkt motsvarighet) |
| `mb-ica-table` | Desktop-tabell | Lista av `mb-ica-card-row` |
| `mb-ica-transition-panel` | Kräver Vue Router (används inte) | `mb-ica-transition-slide` |

---

## Ikoner

> **Designsystem-regel (hård):** Alla ikoner ska vara **outlined**, aldrig
> **filled**. När det finns både outlined- och filled-variant (t.ex.
> `star-filled` vs. `rate`, `bell` vs. `alarm`, `grid` vs. `view-image`)
> — välj alltid outlined. Den här regeln väger tyngre än enskilda
> komponenters defaults.

Alla ikoner importeras som separata moduler:

```js
import '@ica-elements/IcaIconSearch.js'    // → <mb-ica-icon-search>
import '@ica-elements/IcaIconCross.js'     // → <mb-ica-icon-cross>
```

Bottom-nav-ikoner är fasta — använd alltid dessa fem outlined-varianter:

| Tab | Ikon |
|-----|------|
| Hem | `mb-ica-icon-home` |
| Appar | `mb-ica-icon-view-image` (inte `grid` — filled) |
| Genvägar | `mb-ica-icon-rate` (inte `star-filled`) |
| Notiser | `mb-ica-icon-alarm` (inte `bell`) |
| Profil | `mb-ica-icon-user` |

Övriga vanliga ikoner (urval): `search`, `cross`, `angle-left`, `angle-right`,
`bar-code-scan`, `pen`, `trash`, `info`, `reload`, `pallet`, `recall`,
`return-rights`, `media-return`, `find-item`, `files`. Lägg till nya i
`main.js` när en vy använder dem — inte "för framtida behov".
