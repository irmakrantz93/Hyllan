# Komponenter i bruk

> Listar de komponenter som faktiskt används i det här projektet.
> En **delmängd** av `design-system/components.md`.
> Agenten använder den för att snabbt avgöra om en komponent är etablerad
> eller om den är ny (och därmed kräver extra noggrann `api.md`-läsning).
>
> Uppdatera när nya komponenter introduceras.

---

## Strukturella komponenter

| Komponent | HTML-tagg | Används i |
|-----------|-----------|-----------|
| IcaHeader | `mb-ica-header` | menu (App.vue) |
| IcaSegment | `mb-ica-segment` | menu (App.vue) |

---

## Listor och rader

| Komponent | HTML-tagg | Används i |
|-----------|-----------|-----------|
| IcaCardRow | `mb-ica-card-row` | menu (App.vue) |
| IcaMediaObject | `mb-ica-media-object` | menu (App.vue) |
| IcaMeta | `mb-ica-meta` | menu (App.vue) |

---

## Knappar

| Komponent | HTML-tagg | Används i |
|-----------|-----------|-----------|
| MbIcaButtonIconVertical | `mb-ica-button-icon-vertical` | bottom-nav (App.vue) |

---

## Transitions

| Komponent | HTML-tagg | Används i |
|-----------|-----------|-----------|
| IcaTransitionSlide | `mb-ica-transition-slide` | App.vue (vy-transitions) |

---

## Notering

En komponent som inte finns i den här listan är inte förbjuden — men agenten
ska läsa dess `api.md` extra noggrant och bekräfta med användaren om det är
ett nytt tillägg till projektet.

Vy-mallarna i `prototyp/app/src/views/_templates/` använder fler komponenter
(filter, drawer, accordion, input-search, sorting-dropdown, dialog,
input, button) — när du kopierar en mall, lägg till de komponenterna här.
