<template>
  <mb-ica-header
    heading="Hyllan"
    variant="pageheader"
    leftaction="back"
    @leftactionclick="$emit('navigate', 'menu')"
  ></mb-ica-header>

  <!-- Success-alert efter hantera-action -->
  <mb-ica-alert-message
    v-if="alertVisible"
    class="hyllan-alert"
    alarmtype="success"
    :text="alertText"
    persistencetype="temporary"
    :displayinseconds="3"
    @close="alertVisible = false"
  ></mb-ica-alert-message>

  <!-- Flik-navigation: Ohanterade / Kontrollerade / Ignorerade -->
  <div class="hyllan-tabs">
    <mb-ica-segmented-control
      :tabs='JSON.stringify(tabs)'
      :selected="activeTab"
      fullwidth
      @change="e => activeTab = e.detail.id"
    ></mb-ica-segmented-control>
  </div>

  <!-- Sök och filter -->
  <mb-ica-filter
    :incard="false"
    :filters='JSON.stringify(activeFilters)'
    @filterbuttonclick="filterOpen = true"
    @filteritemdelete="onFilterRemove"
  >
    <mb-ica-input-search
      v-if="activeTab === 'ohanterade' || activeTab === 'ignorerade'"
      slot="left"
      label="Sök artikel..."
      :value="search"
      @input="e => search = e.target.value"
      @clear="search = ''"
    ></mb-ica-input-search>
  </mb-ica-filter>

  <!-- Sortering -->
  <div class="sort-row">
    <mb-ica-sorting-drop-down
      ref="sortDropdownRef"
      :options='JSON.stringify(sortOptions)'
      @sortingchanged="onSortChange"
    ></mb-ica-sorting-drop-down>
  </div>

  <!-- Rubrikrad med markera-alla -->
  <div class="list-header">
    <mb-ica-checkbox
      :checked="someSelected"
      :multiple="someSelected && !allSelected"
      @change="toggleSelectAll"
    ></mb-ica-checkbox>
    <span class="list-header__label">ARTIKLAR ({{ visibleItems.length }})</span>
  </div>

  <!-- Produktlista -->
  <template v-if="visibleItems.length > 0">
    <mb-ica-card-row
      v-for="item in visibleItems"
      :key="item.id"
      noninteractive
      border
    >
      <mb-ica-checkbox
        :checked="item.selected"
        @change="item.selected = !item.selected"
      >
        <div class="product-row">
          <img
            :src="item.image"
            :alt="item.name"
            class="product-row__img"
          />
          <div class="product-row__info">
            <p class="product-row__name">{{ item.name }}</p>
            <div class="product-row__ean-row">
              <p class="product-row__ean">{{ item.ean }}</p>
              <div class="product-row__tags">
                <span
                  v-for="tag in item.tags"
                  :key="tag.label"
                  class="product-tag"
                  :style="{ background: tag.color || '#3a8c3a' }"
                  :title="tag.title"
                >{{ tag.label }}</span>
              </div>
            </div>
            <div class="product-row__meta">
              <div class="meta-line">
                Orderstopp
                <strong :class="{ 'meta-line--alert': item.orderstoppAlert }">
                  {{ item.orderstopp }}
                </strong>
              </div>
              <div class="meta-line">
                Försäljningstapp (v.) <strong>{{ item.forsaljningstapp }}</strong>
              </div>
              <div class="meta-line">
                Utan transaktion <strong>{{ item.utanTransaktion }}</strong>
              </div>
              <div class="meta-line">
                Normal dagsförsäljning <strong>{{ item.normalDag }}</strong>
              </div>
              <div class="meta-line">
                Lagersaldo <strong>{{ item.lagersaldo }}</strong>
              </div>
            </div>
          </div>
        </div>
      </mb-ica-checkbox>
    </mb-ica-card-row>
  <!-- Extra utrymme under listan när action-baren är synlig -->
  <div v-if="selectedCount > 0" class="action-bar-spacer"></div>
  </template>

  <div v-else class="empty-state">
    <mb-ica-placeholder text="Inga artiklar hittades" align="center">
      <p slot="content">Försök med en annan sökning eller ändra filter.</p>
      <mb-ica-icon-search />
    </mb-ica-placeholder>
  </div>

  <!-- Action-knapp (Teleport utanför transition-slide för korrekt fixed-positionering) -->
  <Teleport to="body">
    <div v-if="selectedCount > 0" class="action-bar">
      <button v-if="activeTab === 'ohanterade'" class="action-bar__btn" @click="hanteraOpen = true">
        Hantera {{ selectedCount }} {{ selectedCount > 1 ? 'artiklar' : 'artikel' }}
      </button>
      <button v-else-if="activeTab === 'kontrollerade' || activeTab === 'ignorerade'" class="action-bar__btn" @click="aterstall">
        Återställ {{ selectedCount }} {{ selectedCount > 1 ? 'artiklar' : 'artikel' }}
      </button>
    </div>
  </Teleport>

  <!-- Hantera-dialog -->
  <Teleport to="body">
    <mb-ica-dialog :open="hanteraOpen" variation="action" @closed="hanteraOpen = false" style="--IcaDialog--z-index: 1000">
      <mb-ica-button
        slot="buttons"
        :text="'Markera som kontrollerad'"
        fullwidth
        @click="markeraKontrollerade"
      ></mb-ica-button>
      <mb-ica-button
        slot="buttons"
        :text="'Ignorera'"
        variation="secondary"
        fullwidth
        @click="hanteraOpen = false; tabortConfirmOpen = true"
      ></mb-ica-button>
    </mb-ica-dialog>
  </Teleport>

  <!-- Ta bort bekräftelse-dialog -->
  <Teleport to="body">
    <mb-ica-dialog :open="tabortConfirmOpen" variation="action" @closed="tabortConfirmOpen = false" style="--IcaDialog--z-index: 1000">
      <div class="tabort-header">
        <mb-ica-application-icon class="tabort-header__icon">
          <mb-ica-icon-warning></mb-ica-icon-warning>
        </mb-ica-application-icon>
        <p class="tabort-header__text">Artikeln visas inte igen på 30 dagar. Ångra genom att återställa en ignorerad artikel.</p>
      </div>
      <mb-ica-button
        slot="buttons"
        :text="'Ignorera'"
        fullwidth
        @click="taBort"
      ></mb-ica-button>
      <mb-ica-button
        slot="buttons"
        :text="'Avbryt'"
        variation="secondary"
        fullwidth
        @click="tabortConfirmOpen = false"
      ></mb-ica-button>
    </mb-ica-dialog>
  </Teleport>

  <!-- Filter-drawer -->
  <Teleport to="body">
    <mb-ica-drawer
      :open="filterOpen"
      @close="filterOpen = false"
      style="--IcaDrawer--header-height: 44px"
    >
      <div slot="head" class="filter-drawer-head">
        <mb-ica-header
          variant="dialog"
          heading="Filter"
          leftaction="close"
          @leftactionclick="filterOpen = false"
        ></mb-ica-header>
        <button class="filter-drawer-head__clear" @click="clearFilters">Rensa</button>
      </div>

      <mb-ica-accordion heading="Avdelning" :expanded="expandedSection === 'avdelning'">
        <mb-ica-card-row v-for="d in departments" :key="d.id" noninteractive truncate>
          <mb-ica-checkbox :checked="d.selected" @change="d.selected = !d.selected">
            <mb-ica-meta :heading="d.name" />
          </mb-ica-checkbox>
        </mb-ica-card-row>
      </mb-ica-accordion>

      <mb-ica-button
        slot="buttons"
        :text="'Visa ' + visibleItems.length + ' resultat'"
        fullwidth
        @click="filterOpen = false"
      ></mb-ica-button>
    </mb-ica-drawer>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, nextTick, onUnmounted } from 'vue'

import felixKetchupImg from '../assets/images/products/felix-tomatketchup.webp'
import cremeFraicheImg from '../assets/images/products/creme-fraiche.webp'
import arlaFarskostImg from '../assets/images/products/arla-farskost-naturell.webp'
import olwChipsImg from '../assets/images/products/olw-chips.webp'
import laxfileImg from '../assets/images/products/laxfile.webp'
import oxpyttImg from '../assets/images/products/oxpytt.webp'
import pagenImg from '../assets/images/products/pagen-lingongrova.webp'
import kwikorgImg from '../assets/images/products/Kwikorg.webp'
import blabarsmuffinImg from '../assets/images/products/blabarsmuffin.png'
import chokladtartaImg from '../assets/images/products/chokladtarta.png'

defineEmits(['navigate'])

const TAGS_DEFAULT = [
  { label: 'E', title: 'E-handel', color: '#3a8c3a' },
  { label: 'K', title: 'Kampanj', color: '#3a8c3a' },
  { label: 'R', title: 'Retur', color: '#3a8c3a' },
  { label: 'S', title: 'Säljstopp', color: '#5B9BD5' },
]

const tabs = computed(() => [
  {
    id: 'ohanterade',
    title: 'Ohanterade',
    badge: items.value.filter(i => i.status === 'ohanterade').length || undefined,
  },
  {
    id: 'kontrollerade',
    title: `Kontrollerade (${items.value.filter(i => i.status === 'kontrollerade').length})`,
  },
  {
    id: 'ignorerade',
    title: `Ignorerade (${items.value.filter(i => i.status === 'ignorerade').length})`,
  },
])

const activeTab = ref('ohanterade')

const items = ref([
  {
    id: 1,
    name: 'Felix Tomatketchup 570g',
    ean: '7310240050189',
    tags: TAGS_DEFAULT,
    orderstopp: '29 apr 08:01',
    orderstoppAlert: true,
    forsaljningstapp: '230,90 kr',
    utanTransaktion: '21 dagar',
    normalDag: '36 st',
    lagersaldo: '2 st',
    image: felixKetchupImg,
    selected: false,
    status: 'ohanterade',
  },
  {
    id: 2,
    name: 'Arla Crème Fraiche 2dl',
    ean: '7310240050189',
    tags: TAGS_DEFAULT,
    orderstopp: '19 maj 09:30',
    orderstoppAlert: false,
    forsaljningstapp: '130,90 kr',
    utanTransaktion: '10 dagar',
    normalDag: '67 st',
    lagersaldo: '1 st',
    image: cremeFraicheImg,
    selected: false,
    status: 'ohanterade',
  },
  {
    id: 3,
    name: 'Arla Färskost Naturell 200g',
    ean: '7310240050189',
    tags: TAGS_DEFAULT,
    orderstopp: '10 maj 09:30',
    orderstoppAlert: false,
    forsaljningstapp: '630,90 kr',
    utanTransaktion: '5 dagar',
    normalDag: '12 st',
    lagersaldo: '4 st',
    image: arlaFarskostImg,
    selected: false,
    status: 'ohanterade',
  },
  {
    id: 4,
    name: 'OLW Chips Sourcream & Onion 275g',
    ean: '7310240050189',
    tags: [
      { label: 'E', title: 'E-handel', color: '#3a8c3a' },
      { label: 'K', title: 'Kampanj', color: '#3a8c3a' },
      { label: 'S', title: 'Säljstopp', color: '#5B9BD5' },
    ],
    orderstopp: '15 maj 14:00',
    orderstoppAlert: false,
    forsaljningstapp: '89,50 kr',
    utanTransaktion: '7 dagar',
    normalDag: '24 st',
    lagersaldo: '6 st',
    image: olwChipsImg,
    selected: false,
    status: 'ohanterade',
  },
  // ── Ignorerade ─────────────────────────────────
  {
    id: 8,
    name: 'Kwik & Easy Org 400g',
    ean: '7391835000046',
    tags: [
      { label: 'E', title: 'E-handel', color: '#3a8c3a' },
      { label: 'K', title: 'Kampanj', color: '#3a8c3a' },
    ],
    orderstopp: '3 maj 11:00',
    orderstoppAlert: false,
    forsaljningstapp: '95,00 kr',
    utanTransaktion: '4 dagar',
    normalDag: '22 st',
    lagersaldo: '8 st',
    image: kwikorgImg,
    selected: false,
    status: 'ignorerade',
  },
  {
    id: 9,
    name: 'Blåbärsmuffins 4-pack',
    ean: '7310240099821',
    tags: [
      { label: 'E', title: 'E-handel', color: '#3a8c3a' },
      { label: 'R', title: 'Retur', color: '#3a8c3a' },
      { label: 'S', title: 'Säljstopp', color: '#5B9BD5' },
    ],
    orderstopp: '5 maj 09:00',
    orderstoppAlert: false,
    forsaljningstapp: '145,00 kr',
    utanTransaktion: '6 dagar',
    normalDag: '31 st',
    lagersaldo: '2 st',
    image: blabarsmuffinImg,
    selected: false,
    status: 'ignorerade',
  },
  {
    id: 10,
    name: 'Chokladtårta 600g',
    ean: '7310240088122',
    tags: [
      { label: 'K', title: 'Kampanj', color: '#3a8c3a' },
      { label: 'R', title: 'Retur', color: '#3a8c3a' },
    ],
    orderstopp: '7 maj 14:00',
    orderstoppAlert: false,
    forsaljningstapp: '310,00 kr',
    utanTransaktion: '11 dagar',
    normalDag: '14 st',
    lagersaldo: '0 st',
    image: chokladtartaImg,
    selected: false,
    status: 'ignorerade',
  },
  // ── Kontrollerade ──────────────────────────────
  {
    id: 5,
    name: 'ICA Laxfilé 200g',
    ean: '7318690111475',
    tags: [
      { label: 'E', title: 'E-handel', color: '#3a8c3a' },
      { label: 'K', title: 'Kampanj', color: '#3a8c3a' },
      { label: 'R', title: 'Retur', color: '#3a8c3a' },
    ],
    orderstopp: '2 maj 10:00',
    orderstoppAlert: false,
    forsaljningstapp: '340,00 kr',
    utanTransaktion: '3 dagar',
    normalDag: '18 st',
    lagersaldo: '5 st',
    image: laxfileImg,
    selected: false,
    status: 'kontrollerade',
  },
  {
    id: 6,
    name: 'Scan Oxpytt 800g',
    ean: '7310500180026',
    tags: [
      { label: 'E', title: 'E-handel', color: '#3a8c3a' },
      { label: 'K', title: 'Kampanj', color: '#3a8c3a' },
      { label: 'R', title: 'Retur', color: '#3a8c3a' },
      { label: 'S', title: 'Säljstopp', color: '#5B9BD5' },
    ],
    orderstopp: '28 apr 08:00',
    orderstoppAlert: false,
    forsaljningstapp: '520,00 kr',
    utanTransaktion: '14 dagar',
    normalDag: '9 st',
    lagersaldo: '3 st',
    image: oxpyttImg,
    selected: false,
    status: 'kontrollerade',
  },
  {
    id: 7,
    name: 'Pågen Lingongrova 500g',
    ean: '7310160097029',
    tags: [
      { label: 'E', title: 'E-handel', color: '#3a8c3a' },
      { label: 'R', title: 'Retur', color: '#3a8c3a' },
    ],
    orderstopp: '1 maj 09:00',
    orderstoppAlert: false,
    forsaljningstapp: '210,00 kr',
    utanTransaktion: '8 dagar',
    normalDag: '42 st',
    lagersaldo: '11 st',
    image: pagenImg,
    selected: false,
    status: 'kontrollerade',
  },
])

const departments = ref([
  { id: 'mejeri', name: 'Mejeri', selected: false },
  { id: 'kolonial', name: 'Kolonial', selected: false },
  { id: 'frys', name: 'Frys', selected: false },
  { id: 'bageri', name: 'Bageri', selected: false },
])

const SORT_OPTIONS_DEFAULT = [
  { id: 1,  value: 'Orderstopp fallande',              selected: false },
  { id: 2,  value: 'Orderstopp stigande',              selected: false },
  { id: 3,  value: 'Försäljningstapp (v.) fallande',   selected: true  },
  { id: 4,  value: 'Försäljningstapp (v.) stigande',   selected: false },
  { id: 5,  value: 'Utan transaktion fallande',        selected: false },
  { id: 6,  value: 'Utan transaktion stigande',        selected: false },
  { id: 7,  value: 'Normal dagsförsäljning fallande',  selected: false },
  { id: 8,  value: 'Normal dagsförsäljning stigande',  selected: false },
  { id: 9,  value: 'Lagersaldo fallande',              selected: false },
  { id: 10, value: 'Lagersaldo stigande',              selected: false },
]

const SORT_OPTIONS_BY_TAB = {
  ohanterade:    SORT_OPTIONS_DEFAULT,
  kontrollerade: SORT_OPTIONS_DEFAULT,
  ignorerade:    SORT_OPTIONS_DEFAULT,
}

const sortOptions = ref(SORT_OPTIONS_BY_TAB.ohanterade.map(o => ({ ...o })))

const sortDropdownRef = ref(null)
const search = ref('')
const filterOpen = ref(false)
const hanteraOpen = ref(false)
const tabortConfirmOpen = ref(false)
const expandedSection = ref('')
const alertVisible = ref(false)
const alertText = ref('')

const activeFilters = computed(() =>
  departments.value
    .filter(d => d.selected)
    .map(d => ({ id: d.id, text: d.name, removable: true }))
)

const MONTH_MAP = { jan:1, feb:2, mar:3, apr:4, maj:5, jun:6, jul:7, aug:8, sep:9, okt:10, nov:11, dec:12 }

function parseKr(str) {
  return parseFloat(str.replace(/[^0-9,]/g, '').replace(',', '.')) || 0
}

function parseOrdStop(str) {
  const parts = str.split(' ')
  const day = parseInt(parts[0])
  const month = MONTH_MAP[parts[1]] || 0
  const [h, m] = (parts[2] || '0:0').split(':').map(Number)
  return month * 100000 + day * 1000 + h * 60 + m
}

const visibleItems = computed(() => {
  let list = items.value.filter(i => i.status === activeTab.value)
  if (search.value) {
    const q = search.value.toLowerCase()
    list = list.filter(i => i.name.toLowerCase().includes(q) || i.ean.includes(q))
  }
  const sortId = sortOptions.value.find(o => o.selected)?.id ?? 3
  list = [...list]
  if      (sortId === 1)  list.sort((a, b) => parseOrdStop(b.orderstopp) - parseOrdStop(a.orderstopp))
  else if (sortId === 2)  list.sort((a, b) => parseOrdStop(a.orderstopp) - parseOrdStop(b.orderstopp))
  else if (sortId === 3)  list.sort((a, b) => parseKr(b.forsaljningstapp) - parseKr(a.forsaljningstapp))
  else if (sortId === 4)  list.sort((a, b) => parseKr(a.forsaljningstapp) - parseKr(b.forsaljningstapp))
  else if (sortId === 5)  list.sort((a, b) => parseInt(b.utanTransaktion) - parseInt(a.utanTransaktion))
  else if (sortId === 6)  list.sort((a, b) => parseInt(a.utanTransaktion) - parseInt(b.utanTransaktion))
  else if (sortId === 7)  list.sort((a, b) => parseInt(b.normalDag) - parseInt(a.normalDag))
  else if (sortId === 8)  list.sort((a, b) => parseInt(a.normalDag) - parseInt(b.normalDag))
  else if (sortId === 9)  list.sort((a, b) => parseInt(b.lagersaldo) - parseInt(a.lagersaldo))
  else if (sortId === 10) list.sort((a, b) => parseInt(a.lagersaldo) - parseInt(b.lagersaldo))
  return list
})

const allSelected = computed(() =>
  visibleItems.value.length > 0 && visibleItems.value.every(i => i.selected)
)

const someSelected = computed(() => visibleItems.value.some(i => i.selected))

const selectedCount = computed(() => visibleItems.value.filter(i => i.selected).length)

watch(activeTab, (tab) => {
  sortOptions.value = (SORT_OPTIONS_BY_TAB[tab] ?? SORT_OPTIONS_BY_TAB.ohanterade).map(o => ({ ...o }))
  search.value = ''
})

function toggleSelectAll() {
  // multiple-state (some selected) → uncheck all; unchecked → check all; all checked → uncheck all
  const target = someSelected.value ? false : !allSelected.value
  visibleItems.value.forEach(i => { i.selected = target })
}

function onFilterRemove(e) {
  const dept = departments.value.find(d => d.id === e.detail.id)
  if (dept) dept.selected = false
}

function onSortChange(e) {
  if (Array.isArray(e.detail)) {
    sortOptions.value = e.detail.map(o => ({ ...o }))
  } else if (e.detail?.id != null) {
    sortOptions.value.forEach(o => { o.selected = o.id === e.detail.id })
  }
}

function clearFilters() {
  departments.value.forEach(d => { d.selected = false })
}

function markeraKontrollerade() {
  const count = visibleItems.value.filter(i => i.selected).length
  visibleItems.value
    .filter(i => i.selected)
    .forEach(i => { i.status = 'kontrollerade'; i.selected = false })
  hanteraOpen.value = false
  alertText.value = count === 1 ? 'Artikeln har kontrollerats.' : 'Artiklarna har kontrollerats.'
  alertVisible.value = false
  setTimeout(() => { alertVisible.value = true }, 0)
}

function aterstall() {
  const count = visibleItems.value.filter(i => i.selected).length
  visibleItems.value
    .filter(i => i.selected)
    .forEach(i => { i.status = 'ohanterade'; i.selected = false })
  alertText.value = count === 1 ? 'Artikeln har återställts.' : 'Artiklarna har återställts.'
  alertVisible.value = false
  setTimeout(() => { alertVisible.value = true }, 0)
}

function taBort() {
  const count = visibleItems.value.filter(i => i.selected).length
  visibleItems.value
    .filter(i => i.selected)
    .forEach(i => { i.status = 'ignorerade'; i.selected = false })
  tabortConfirmOpen.value = false
  alertText.value = count === 1 ? 'Artikeln har ignorerats.' : 'Artiklarna har ignorerats.'
  alertVisible.value = false
  setTimeout(() => { alertVisible.value = true }, 0)
}

function patchSegmentedControl() {
  nextTick(() => {
    const segControl = document.querySelector('mb-ica-segmented-control')
    if (!segControl?.shadowRoot) return

    // Badge-färg
    segControl.shadowRoot
      .querySelectorAll('.IcaSegmentedControl__item-badge')
      .forEach(badge => badge.style.setProperty('--IcaBadge__color', '#9b0600'))

    // Ta bort hover-bakgrund på aktiv tabb (syns annars utanför den vita pillen)
    let styleEl = segControl.shadowRoot.querySelector('#hyllan-patch')
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.id = 'hyllan-patch'
      segControl.shadowRoot.appendChild(styleEl)
    }
    styleEl.textContent = `
      .IcaSegmentedControl__item--active:hover,
      .IcaSegmentedControl__item--active:active {
        background-color: transparent !important;
      }
    `


  })
}

onMounted(patchSegmentedControl)
watch(activeTab, patchSegmentedControl)

// Patch sort-dropdown dialog: sätt full höjd så alla alternativ syns och är scrollbara
let sortDialogObserver = null
onMounted(() => {
  nextTick(() => {
    const el = sortDropdownRef.value
    if (!el) return
    const sd = el.shadowRoot
    if (!sd) return
    sortDialogObserver = new MutationObserver(() => {
      const dialog = sd.querySelector('mb-ica-dialog')
      if (dialog) {
        dialog.style.setProperty('--IcaDialog--full-height', '75vh')
        dialog.style.setProperty('--IcaDialog--content-offset', '0px')
      }
    })
    sortDialogObserver.observe(sd, { childList: true, subtree: true, attributes: true })
    // Patch omedelbart om dialogen redan finns
    const dialog = sd.querySelector('mb-ica-dialog')
    if (dialog) {
      dialog.style.setProperty('--IcaDialog--full-height', '75vh')
      dialog.style.setProperty('--IcaDialog--content-offset', '0px')
    }
  })
})
onUnmounted(() => sortDialogObserver?.disconnect())
</script>

<style scoped>
.hyllan-tabs {
  background: var(--ica-bg);
  padding: 8px 16px;
  border-bottom: 1px solid var(--ica-border);
}

.sort-row {
  display: flex;
  justify-content: flex-end;
  padding: var(--ica-spacing-sm) var(--ica-spacing-md);
}

/* Rubrikrad med kryssruta */
.list-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
  background: #f9f5f5;
}
.list-header__label {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--ica-text);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Produktrad inuti checkbox */
.product-row {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 4px 0;
  font-weight: 400;
}

.product-row__img {
  width: 52px;
  height: 68px;
  object-fit: contain;
  border-radius: 4px;
  background: #f9f5f5;
  flex-shrink: 0;
}

.product-row__info {
  flex: 1;
  min-width: 0;
}

.product-row__name {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--ica-text);
  line-height: 1.3;
  margin-bottom: 2px;
}

.product-row__ean-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
}

.product-row__ean {
  font-size: 0.75rem;
  color: var(--ica-text-secondary);
}

.product-row__tags {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.product-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  color: white;
  font-size: 10px;
  font-weight: 700;
  flex-shrink: 0;
}

.product-row__meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.meta-line {
  font-size: 0.8125rem;
  color: var(--ica-text);
  line-height: 1.4;
}

.meta-line strong {
  font-weight: 700;
}

.meta-line--alert {
  color: var(--ica-red);
}

.hyllan-alert {
  margin: var(--ica-spacing-sm) var(--ica-spacing-md);
}

.tabort-header {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 24px 24px var(--ica-spacing-lg);
}

.tabort-header__icon {
  color: #f5a623;
  flex-shrink: 0;
}

.tabort-header__icon mb-ica-icon-warning {
  color: #3a3a3a;
}

.tabort-header__text {
  font-family: ICATextNy, sans-serif;
  font-weight: 700;
  font-size: 1rem;
  line-height: 1.5;
  color: var(--ica-text);
  margin: 0;
}

/* Action-bar (visas när artiklar är markerade) */
.action-bar {
  position: fixed;
  bottom: 44px;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;
  background: var(--ica-bg);
  border-top: 1px solid var(--ica-border);
  padding: var(--ica-spacing-md);
  z-index: 850;
}

.action-bar__btn {
  width: 100%;
  height: 40px;
  background: var(--ica-red);
  color: white;
  border: none;
  border-radius: 1000px;
  font-family: ICATextNy, sans-serif;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  padding: 0 var(--ica-spacing-md);
}

.action-bar-spacer {
  height: 76px;
}

/* Tom-state */
.empty-state {
  padding: 4rem var(--ica-spacing-md);
  text-align: center;
}

/* Filter-drawer */
.filter-drawer-head {
  position: relative;
}
.filter-drawer-head__clear {
  position: absolute;
  right: var(--ica-spacing-md);
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--ica-red);
  font-size: 1rem;
  font-family: 'ICATextNy', sans-serif;
  cursor: pointer;
}
</style>
