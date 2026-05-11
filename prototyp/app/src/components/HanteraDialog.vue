<template>
  <mb-ica-dialog :open="open" :variation="'action'" @closed="$emit('close')">
    <mb-ica-button
      slot="buttons"
      :text="'Markera som kontrollerad'"
      :fullwidth="true"
      @click="$emit('markera'); $emit('close')"
    ></mb-ica-button>
    <mb-ica-button
      slot="buttons"
      :text="'Ta bort'"
      :variation="'secondary'"
      :fullwidth="true"
      @click="$emit('tabort'); $emit('close')"
    ></mb-ica-button>
  </mb-ica-dialog>
</template>

<script setup>
defineProps({ open: Boolean })
defineEmits(['close', 'markera', 'tabort'])
</script>
