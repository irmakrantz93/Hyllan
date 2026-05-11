<template>
  <!--
    MALL: Formulär med inputs och spara-knapp.
    Kopiera till `views/[DittNamn]View.vue`, byt fält och submit-handler.
    Validering är minimal i mallen — bygg ut i din kopia.
  -->
  <mb-ica-header
    heading="Ny anteckning"
    variant="pageheader"
    leftaction="back"
    @leftactionclick="$emit('navigate', 'menu')"
  ></mb-ica-header>

  <div class="form-content">
    <mb-ica-segment heading="GRUNDUPPGIFTER">
      <mb-ica-input
        label="Titel"
        :value="form.title"
        @input="e => form.title = e.target.value"
      ></mb-ica-input>

      <mb-ica-input
        label="Beskrivning"
        :value="form.description"
        @input="e => form.description = e.target.value"
      ></mb-ica-input>
    </mb-ica-segment>

    <mb-ica-segment heading="VAL">
      <mb-ica-card-row noninteractive>
        <mb-ica-checkbox
          :checked="form.notify"
          @change="form.notify = !form.notify"
        >
          <mb-ica-meta heading="Skicka påminnelse" text="Notis när anteckningen blir aktuell" />
        </mb-ica-checkbox>
      </mb-ica-card-row>

      <mb-ica-card-row noninteractive>
        <mb-ica-checkbox
          :checked="form.shareWithTeam"
          @change="form.shareWithTeam = !form.shareWithTeam"
        >
          <mb-ica-meta heading="Dela med teamet" text="Synlig för alla i butiken" />
        </mb-ica-checkbox>
      </mb-ica-card-row>
    </mb-ica-segment>
  </div>

  <!-- Sticky-knappar i botten — primär först -->
  <div class="sticky-actions">
    <mb-ica-button
      text="Spara"
      variation="primary"
      fullwidth
      :loading="saving"
      :hasloader="saving"
      :disabled="!isValid || saving"
      @click="onSave"
    ></mb-ica-button>
    <mb-ica-button
      text="Avbryt"
      variation="secondary"
      fullwidth
      @click="$emit('navigate', 'menu')"
    ></mb-ica-button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

defineEmits(['navigate'])

const form = ref({
  title: '',
  description: '',
  notify: true,
  shareWithTeam: false,
})

const saving = ref(false)

const isValid = computed(() => form.value.title.trim().length > 0)

async function onSave() {
  if (!isValid.value) return
  saving.value = true
  // Simulera nätverkscall — byt mot din riktiga submit
  await new Promise(r => setTimeout(r, 600))
  saving.value = false
  // Återgå till föregående vy efter spar
  // (anpassa till ditt riktiga flöde — bekräftelsedialog, lista, etc.)
  console.log('[form] sparat:', form.value)
}
</script>

<style scoped>
.form-content {
  flex: 1;
}

.sticky-actions {
  margin-top: auto;
  padding: var(--ica-spacing-md);
  padding-bottom: 0;
  display: flex;
  flex-direction: column;
  gap: var(--ica-spacing-sm);
  position: sticky;
  bottom: 16px;
  background: var(--ica-bg);
}
</style>
