# Aktiva beslut

> Logg över designbeslut som är låsta. Agenten ska ALDRIG ifrågasätta eller
> omvärdera beslut som finns här. Lägg till nya beslut löpande — datera dem
> så historiken är spårbar.
>
> Format: `**[ÅÅÅÅ-MM-DD] Rubrik** — vad som gäller. Varför (valfritt).`

---

## Rekommenderade utgångspunkter

Mönster som validerats i tidigare prototyper och fungerar väl med ICA Elements.
**Inte låsta** — anpassa efter behov, men börja härifrån om inget annat kräver
avvikelse.

**Header-varianter**
Toppnivå-vyer (hub/startsida) använder `variant="pageheader"` som ger grå
bakgrund och synlig border-bottom. Undersidor kombinerar `variant="pageheader"`
med `leftaction="back"` för att få både border och tillbaka-knapp.

**Transition-duration**
Override från default 0.7s till 0.3s via `--IcaTransitionSlide--duration: 0.3s`.
Snabbare känns mer responsivt på mobil.

**Shadow DOM-patching för flex-column**
`patchSlideInner()` i App.vue patchar transition-slidens inre `.IcaTransitionSlide`
till `display: flex; flex-direction: column`. Nödvändigt för att sticky-knappar
och `margin-top: auto` ska fungera inuti slides.

**Filter som drawer**
Filterpanel öppnas alltid i `mb-ica-drawer` — aldrig `mb-ica-dialog`.
Drawern har header med stäng-knapp (`leftaction="close"`) och två knappar
i botten: "Visa X resultat" (primär) + "Spara filter" (sekundär).

**Filter-chips utan card-wrapper**
`mb-ica-filter` med `:incard="false"` så att chipsen sitter direkt i flödet
utan visuell separation. Sök och filter ska sitta tätt ihop visuellt utan
separat padding-block.

**Bottom-nav-synlighet**
Bottom-nav visas på toppnivå och undersidor. Bara modala flöden (dialoger
via Teleport med z-index 1000+) döljer den. Styr via `viewsWithoutNav`-arrayen
i App.vue.

---

## Beslut

_(Tomt i fresh template. Lägg till låsta beslut nedan när de fattas.)_
