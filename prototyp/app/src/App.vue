<template>
  <div class="app" :class="{ 'app--no-nav': hideBottomNav }">

    <div class="view-stack">
      <!-- Utgående vy (klon under transition) -->
      <mb-ica-transition-slide
        v-if="isNavigating"
        ref="outSlide"
        class="view-slide"
      ></mb-ica-transition-slide>

      <!-- Inkommande / aktiv vy -->
      <mb-ica-transition-slide ref="inSlide" class="view-slide">

        <!-- ─────────────────────────────────────── -->
        <!-- VY: Meny-hub                            -->
        <!-- ─────────────────────────────────────── -->
        <template v-if="currentView === 'menu'">
          <mb-ica-header heading="Min prototyp" variant="pageheader"></mb-ica-header>

          <div class="menu-sections">
            <mb-ica-segment heading="PROTOTYP">
              <mb-ica-card-row chevron @click="navigateTo('hyllan')">
                <mb-ica-meta heading="Hyllan" subheading="Ohanterade artiklar med orderstopp" />
              </mb-ica-card-row>
            </mb-ica-segment>
            <mb-ica-segment heading="MALLAR (DEMO)">
              <mb-ica-card-row chevron @click="navigateTo('list')">
                <mb-ica-meta heading="Lista med sök & filter" subheading="ListWithFilterView" />
              </mb-ica-card-row>
              <mb-ica-card-row chevron @click="navigateTo('detail')">
                <mb-ica-meta heading="Detalj-/undersida" subheading="DetailView" />
              </mb-ica-card-row>
              <mb-ica-card-row chevron @click="navigateTo('form')">
                <mb-ica-meta heading="Formulär med spara" subheading="FormView" />
              </mb-ica-card-row>
            </mb-ica-segment>
          </div>
        </template>

        <!-- Mall-vyer (kopiera och döp om till dina riktiga vyer) -->
        <ListWithFilterView v-if="currentView === 'list'" @navigate="navigateTo" />
        <DetailView v-if="currentView === 'detail'" @navigate="navigateTo" />
        <FormView v-if="currentView === 'form'" @navigate="navigateTo" />
        <HyllanView v-if="currentView === 'hyllan'" @navigate="navigateTo" />

      </mb-ica-transition-slide>
    </div>

    <!-- ─────────────────────────────────────── -->
    <!-- Bottom Navigation                       -->
    <!-- ─────────────────────────────────────── -->
    <div
      v-if="!hideBottomNav"
      class="mb-navigation-bottom"
      role="navigation"
      aria-label="Huvudnavigation"
    >
      <ul class="mb-navigation-bottom__list">
        <li class="mb-navigation-bottom__item">
          <mb-ica-button-icon-vertical text="Hem" variation="inherit">
            <mb-ica-icon-home class="bottom-nav__icon" />
          </mb-ica-button-icon-vertical>
        </li>
        <li class="mb-navigation-bottom__item mb-navigation-bottom__item--active">
          <mb-ica-button-icon-vertical text="Appar" variation="inherit">
            <mb-ica-icon-view-image class="bottom-nav__icon" />
          </mb-ica-button-icon-vertical>
        </li>
        <li class="mb-navigation-bottom__item">
          <mb-ica-button-icon-vertical text="Genvägar" variation="inherit">
            <mb-ica-icon-rate class="bottom-nav__icon" />
          </mb-ica-button-icon-vertical>
        </li>
        <li class="mb-navigation-bottom__item">
          <mb-ica-button-icon-vertical text="Notiser" variation="inherit">
            <mb-ica-icon-alarm class="bottom-nav__icon" />
          </mb-ica-button-icon-vertical>
        </li>
        <li class="mb-navigation-bottom__item">
          <mb-ica-button-icon-vertical text="Profil" variation="inherit">
            <mb-ica-icon-user class="bottom-nav__icon" />
          </mb-ica-button-icon-vertical>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted } from 'vue'
import ListWithFilterView from './views/_templates/ListWithFilterView.vue'
import DetailView from './views/_templates/DetailView.vue'
import FormView from './views/_templates/FormView.vue'
import HyllanView from './views/HyllanView.vue'

// ─────────────────────────────────────────────────────
// Mock av window.utils — produktionskod från MinButik förväntar sig
// ICAs globala logger på window.utils.getUtils().UtilsLogHelper.logHelper(name).
// Utan den här mocken kraschar kopierade vyer direkt vid första log-anropet.
// Ta bort hela blocket när prototypen lämnas över till utvecklare.
// ─────────────────────────────────────────────────────
window.utils = {
  getUtils: () => ({
    UtilsLogHelper: {
      logHelper: (name) => ({
        error: (...args) => console.error(`[${name}]`, ...args),
        info: (...args) => console.info(`[${name}]`, ...args),
        warn: (...args) => console.warn(`[${name}]`, ...args),
      }),
    },
  }),
}

// ─────────────────────────────────────────────────────
// Navigation
// ─────────────────────────────────────────────────────

const currentView = ref('menu')
const inSlide = ref(null)
const outSlide = ref(null)

// Registrera varje vy med sitt djup (0 = rot, 1 = nivå 1, osv.)
// Djupet avgör slide-riktning: högre = framåt (slide från höger),
// lägre = bakåt (slide från vänster). Lägg till nya vyer här.
const viewDepth = {
  menu: 0,
  list: 1,
  detail: 1,
  form: 1,
  hyllan: 1,
}

// Vyer som ska dölja bottom-nav (t.ex. fullskärms-flöden)
const viewsWithoutNav = []

const hideBottomNav = computed(() => viewsWithoutNav.includes(currentView.value))

// Patcha transition-slidens shadow DOM för flex-column.
// Krävs för att sticky-knappar och `margin-top: auto` ska fungera inuti slides.
function patchSlideInner(slide) {
  if (!slide) return
  const inner = slide.shadowRoot?.querySelector('.IcaTransitionSlide')
  if (inner) {
    inner.style.display = 'flex'
    inner.style.flexDirection = 'column'
  }
}

onMounted(() => {
  const tryPatch = () => {
    patchSlideInner(inSlide.value)
    patchSlideInner(outSlide.value)
  }
  tryPatch()
  requestAnimationFrame(tryPatch)
})

const isNavigating = ref(false)

async function navigateTo(view) {
  if (isNavigating.value) return

  const slideIn = inSlide.value
  if (!slideIn) { currentView.value = view; return }

  const goingForward = (viewDepth[view] ?? 0) > (viewDepth[currentView.value] ?? 0)

  // 1. Visa outSlide (v-if mountar elementet) och vänta på render
  isNavigating.value = true
  await nextTick()
  await new Promise(r => requestAnimationFrame(r))

  const slideOut = outSlide.value
  if (!slideOut) { currentView.value = view; isNavigating.value = false; return }

  patchSlideInner(slideOut)

  // 2. Klona nuvarande vy-innehåll till utgående slide
  slideOut.innerHTML = slideIn.innerHTML

  // 3. Förbered utgående: synlig på plats, preset satt
  slideOut.setAttribute('preset', goingForward ? 'out-left' : 'out-right')
  slideOut.removeAttribute('inactive')

  // 4. Positionera inkommande off-screen UTAN animation
  const inInner = slideIn.shadowRoot?.querySelector('.IcaTransitionSlide')
  if (inInner) inInner.style.transitionDuration = '0s'
  slideIn.setAttribute('preset', goingForward ? 'in-right' : 'in-left')
  slideIn.setAttribute('inactive', '')

  // 5. Tvinga browser att applicera den omedelbara positionen
  slideIn.offsetHeight

  // 6. Återställ transition-duration
  if (inInner) inInner.style.transitionDuration = ''

  // 7. Byt vy-innehåll (renderas i inSlide som är off-screen)
  currentView.value = view
  await nextTick()

  // 8. Vänta en frame så browser layoutar nytt innehåll
  await new Promise(r => requestAnimationFrame(r))

  // 9. Trigga båda animationerna samtidigt
  slideOut.setAttribute('inactive', '')
  slideIn.removeAttribute('inactive')

  // 10. Vänta på att inkommande animation slutförs
  await new Promise(r => {
    const done = () => { slideIn.removeEventListener('transitionend:in', done); r() }
    slideIn.addEventListener('transitionend:in', done)
    setTimeout(r, 500)
  })

  // 11. Städa upp
  slideIn.removeAttribute('preset')
  slideIn.removeAttribute('inactive')
  isNavigating.value = false
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--ica-bg);
  padding-bottom: 4.5rem;
}
.app--no-nav {
  padding-bottom: 0;
}

.view-stack {
  display: grid;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.view-slide {
  grid-row: 1;
  grid-column: 1;
  min-width: 0;
  --IcaTransitionSlide--duration: 0.3s;
  display: flex !important;
  flex-direction: column;
}

mb-ica-header {
  --IcaHeader--border-color: var(--ica-red);
}

mb-ica-segment {
  --IcaSegment--inner-padding: 0;
}

.menu-sections {
  flex: 1;
}

/* Dialoger och drawers ovanpå bottom-nav */
mb-ica-dialog {
  --IcaDialog--z-index: 1000;
}
mb-ica-drawer {
  --IcaDrawer--z-index: 1000;
}

/* ── Bottom navigation ──────────────────────── */

.mb-navigation-bottom {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;
  height: 44px;
  z-index: 900;
  background: var(--ica-bg);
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

.bottom-nav__icon {
  font-size: 1.3rem;
  margin-bottom: -4px;
  margin-top: -4px;
}
</style>
