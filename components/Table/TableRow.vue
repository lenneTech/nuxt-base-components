<script lang="ts" setup>
import { type ClassValue, tv } from 'tailwind-variants';

const props = defineProps<{
  class?: ClassValue;
}>();

const styles = tv({
  base: 'border-b transition-colors bg-background hover:bg-zinc-50 data-[state=selected]:bg-zinc-50',
});
</script>

<template>
  <tr :class="styles({ class: props.class })">
    <slot></slot>
  </tr>
</template>
