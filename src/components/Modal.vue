<template>
    <div v-if="show" class="modal-backdrop" @keydown.esc="close" tabindex="-1">
      <div class="modal" @click.stop>
        <slot></slot>
      </div>
    </div>
</template>
  
<script setup>
  import { defineProps, defineEmits } from 'vue'
  const props = defineProps({ show: { type: Boolean, required: true } })
  const emit = defineEmits(['close'])
  const close = () => emit('close')
</script>