<template>
  <!--
    MALL: Lista med sök, filter och sortering.
    Kopiera den här filen till `views/[DittNamn]View.vue`, byt heading,
    data och filter-kategorier. Importera i App.vue.
  -->
  <mb-ica-header
    heading="Artiklar"
    variant="pageheader"
    leftaction="back"
    @leftactionclick="$emit('navigate', 'menu')"
  ></mb-ica-header>

  <mb-ica-filter
    :incard="false"
    :shortcuts='JSON.stringify([
      { id: "avdelning", text: "Avdelning" },
      { id: "status", text: "Status" }
    ])'
    :filters='JSON.stringify(activeFilters)'
    @filterbuttonclick="filterOpen = true"
    @shortcutitemclick="onShortcutClick"
    @filteritemdelete="onFilterRemove"
  >
    <mb-ica-input-search
      slot="left"
      label="Sök artikel..."
      :value="search"
      @input="e => search = e.target.value"
      @clear="search = ''"
    ></mb-ica-input-search>
  </mb-ica-filter>

  <div class="sort-row">
    <mb-ica-sorting-drop-down
      :options='JSON.stringify(sortOptions)'
      @sortingchanged="onSortChange"
    ></mb-ica-sorting-drop-down>
  </div>

  <template v-if="filteredItems.length > 0">
    <mb-ica-card-row
      v-for="item in filteredItems"
      :key="item.id"
      chevron
      @click="$emit('navigate', 'detail')"
    >
      <mb-ica-media-object>
        <img slot="first" :src="item.image" :alt="item.name" width="40" height="40" class="lwf-thumb" />
        <mb-ica-meta
          slot="last"
          :heading="item.name"
          :subheading="'Art.nr: ' + item.articleNr"
          :text="item.department + ' · ' + item.status"
        ></mb-ica-meta>
      </mb-ica-media-object>
    </mb-ica-card-row>
  </template>

  <div v-else class="empty-state">
    <mb-ica-placeholder text="Inga artiklar hittades" align="center">
      <p slot="content">Försök med en annan sökning eller ändra filter.</p>
      <mb-ica-icon-search />
    </mb-ica-placeholder>
  </div>

  <!--
    Filter-drawer — Teleport ut ur transition-slide så z-index fungerar mot bottom-nav.
    Ligger inline i mallen för enkelhet — bryt ut till `components/FilterDialog.vue`
    när drawern växer eller du vill återanvända den.
  -->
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

      <mb-ica-accordion heading="Status" :expanded="expandedSection === 'status'">
        <mb-ica-card-row v-for="s in statuses" :key="s.id" noninteractive truncate>
          <mb-ica-checkbox :checked="s.selected" @change="s.selected = !s.selected">
            <mb-ica-meta :heading="s.name" />
          </mb-ica-checkbox>
        </mb-ica-card-row>
      </mb-ica-accordion>

      <mb-ica-button
        slot="buttons"
        :text="'Visa ' + filteredItems.length + ' resultat'"
        fullwidth
        @click="applyFilters"
      ></mb-ica-button>
      <mb-ica-button
        slot="buttons"
        text="Spara filter"
        variation="secondary"
        fullwidth
        @click="applyFilters"
      ></mb-ica-button>
    </mb-ica-drawer>
  </Teleport>
</template>

<script setup>
import { ref, computed } from 'vue'

// Produktbilder — Vite bundlar och hashar dessa automatiskt vid build.
import pagenLingongrovaImg from '../../assets/images/products/pagen-lingongrova.webp'
import felixKetchupImg from '../../assets/images/products/felix-tomatketchup.webp'
import cremeFraicheImg from '../../assets/images/products/creme-fraiche.webp'
import olwChipsImg from '../../assets/images/products/olw-chips.webp'
import oxpyttImg from '../../assets/images/products/oxpytt.webp'
import arlaFarskostImg from '../../assets/images/products/arla-farskost-naturell.webp'

defineEmits(['navigate'])

// ── Mock-data — byt mot din egen ────────────────────────
const items = ref([
  { id: 1, name: 'Pågen Lingongrova',  articleNr: '7311070060011', department: 'Bageri',   status: 'Aktiv',     image: pagenLingongrovaImg },
  { id: 2, name: 'Felix Tomatketchup', articleNr: '7311070060028', department: 'Kolonial', status: 'Aktiv',     image: felixKetchupImg },
  { id: 3, name: 'Arla Crème Fraiche', articleNr: '7311070060035', department: 'Mejeri',   status: 'Aktiv',     image: cremeFraicheImg },
  { id: 4, name: 'OLW Chips',          articleNr: '7311070060042', department: 'Kolonial', status: 'Aktiv',     image: olwChipsImg },
  { id: 5, name: 'Oxpytt',             articleNr: '7311070060059', department: 'Frys',     status: 'Pågående',  image: oxpyttImg },
  { id: 6, name: 'Arla Färskost',      articleNr: '7311070070010', department: 'Mejeri',   status: 'Aktiv',     image: arlaFarskostImg },
])

const departments = ref([
  { id: 'bageri', name: 'Bageri', selected: false },
  { id: 'kolonial', name: 'Kolonial', selected: false },
  { id: 'mejeri', name: 'Mejeri', selected: false },
  { id: 'frys', name: 'Frys', selected: false },
])

const statuses = ref([
  { id: 'aktiv', name: 'Aktiv', selected: false },
  { id: 'pagaende', name: 'Pågående', selected: false },
])

const sortOptions = ref([
  { id: 1, value: 'Namn A–Ö', selected: true },
  { id: 2, value: 'Namn Ö–A', selected: false },
  { id: 3, value: 'Art.nr stigande', selected: false },
])

// ── State ────────────────────────────────────────────────
const search = ref('')
const filterOpen = ref(false)
const expandedSection = ref('')

// ── Computed ────────────────────────────────────────────
const activeFilters = computed(() => {
  const filters = []
  departments.value.filter(d => d.selected).forEach(d => filters.push({ id: d.id, text: d.name, removable: true }))
  statuses.value.filter(s => s.selected).forEach(s => filters.push({ id: s.id, text: s.name, removable: true }))
  return filters
})

const filteredItems = computed(() => {
  let list = [...items.value]

  if (search.value) {
    const q = search.value.toLowerCase()
    list = list.filter(a => a.name.toLowerCase().includes(q) || a.articleNr.includes(q))
  }

  const selectedDepts = departments.value.filter(d => d.selected).map(d => d.name)
  if (selectedDepts.length) list = list.filter(a => selectedDepts.includes(a.department))

  const selectedStatuses = statuses.value.filter(s => s.selected).map(s => s.name)
  if (selectedStatuses.length) list = list.filter(a => selectedStatuses.includes(a.status))

  const active = sortOptions.value.find(o => o.selected)
  if (active) {
    if (active.id === 1) list.sort((a, b) => a.name.localeCompare(b.name, 'sv'))
    else if (active.id === 2) list.sort((a, b) => b.name.localeCompare(a.name, 'sv'))
    else if (active.id === 3) list.sort((a, b) => a.articleNr.localeCompare(b.articleNr))
  }

  return list
})

// ── Event handlers ──────────────────────────────────────
function onShortcutClick(e) {
  expandedSection.value = e.detail.id
  filterOpen.value = true
}

function onFilterRemove(e) {
  const id = e.detail.id
  const dept = departments.value.find(d => d.id === id)
  if (dept) { dept.selected = false; return }
  const status = statuses.value.find(s => s.id === id)
  if (status) status.selected = false
}

function onSortChange(e) {
  const selected = e.detail
  sortOptions.value.forEach(o => o.selected = false)
  const match = sortOptions.value.find(o => o.id === selected.id)
  if (match) match.selected = true
}

function clearFilters() {
  departments.value.forEach(d => d.selected = false)
  statuses.value.forEach(s => s.selected = false)
}

function applyFilters() {
  filterOpen.value = false
  expandedSection.value = ''
}
</script>

<style scoped>
.sort-row {
  display: flex;
  justify-content: flex-end;
}

.empty-state {
  padding: 4rem var(--ica-spacing-md);
  text-align: center;
}

.lwf-thumb {
  display: block;
  width: 40px;
  height: 40px;
  border-radius: 4px;
  object-fit: contain;
  background: var(--ica-bg);
}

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
