<template>
  <!--
    MALL: Detalj-/undersida med tillbaka-knapp och strukturerat innehåll.
    Kopiera till `views/[DittNamn]View.vue`, byt heading och innehåll.
    Importera i App.vue och lägg till djup i `viewDepth` (vanligtvis 2).
  -->
  <mb-ica-header
    heading="Pågen Lingongrova"
    variant="pageheader"
    leftaction="back"
    @leftactionclick="$emit('navigate', 'list')"
  ></mb-ica-header>

  <div class="detail-content">
    <mb-ica-segment heading="ARTIKEL">
      <mb-ica-card-row noninteractive>
        <mb-ica-media-object>
          <img slot="first" :src="productImage" alt="Pågen Lingongrova" width="48" height="48" class="detail-thumb" />
          <mb-ica-meta
            slot="last"
            heading="Pågen Lingongrova"
            subheading="Art.nr: 7311070060011"
            text="Bageri · Aktiv"
          />
        </mb-ica-media-object>
      </mb-ica-card-row>
    </mb-ica-segment>

    <mb-ica-segment heading="LEVERANS">
      <mb-ica-card-row noninteractive>
        <mb-ica-key-value label="Leverantör" value="Pågen" />
      </mb-ica-card-row>
      <mb-ica-card-row noninteractive>
        <mb-ica-key-value label="Standardleveranstid" value="2 vardagar" />
      </mb-ica-card-row>
      <mb-ica-card-row noninteractive>
        <mb-ica-key-value label="Minsta beställning" value="12 st" />
      </mb-ica-card-row>
    </mb-ica-segment>

    <mb-ica-segment heading="BESKRIVNING">
      <mb-ica-card-row noninteractive>
        <p class="detail-text">
          Lingongrova från Pågen — saftigt fullkornsbröd med torkade lingon och fiber.
          Passar bra till frukost eller mellanmål, både med och utan pålägg.
        </p>
      </mb-ica-card-row>
    </mb-ica-segment>
  </div>

  <!--
    Sticky-knapp i botten — `margin-top: auto` skickar den till botten i flex-column-slidet.
    `patchSlideInner` i App.vue gör shadow DOM:en till flex-column för att det här ska fungera.
  -->
  <div class="sticky-actions">
    <mb-ica-button
      text="Lägg till i favoriter"
      variation="primary"
      fullwidth
      @click="onPrimaryClick"
    ></mb-ica-button>
  </div>
</template>

<script setup>
import productImage from '../../assets/images/products/pagen-lingongrova.webp'

defineEmits(['navigate'])

function onPrimaryClick() {
  // Hookpunkt — byt mot din riktiga handler
  console.log('[detail] primär action klickad')
}
</script>

<style scoped>
.detail-content {
  flex: 1;
}

.detail-text {
  padding: var(--ica-spacing-sm) var(--ica-spacing-md);
  color: var(--ica-text);
  line-height: 1.5;
}

.detail-thumb {
  display: block;
  width: 48px;
  height: 48px;
  border-radius: 4px;
  object-fit: contain;
  background: var(--ica-bg);
}

.sticky-actions {
  margin-top: auto;
  padding: var(--ica-spacing-md);
  padding-bottom: 0;
  position: sticky;
  bottom: 16px;
  background: var(--ica-bg);
}
</style>
