<script lang="ts" setup>
import { type ClassValue, tv } from 'tailwind-variants';

const props = defineProps<{
  class?: ClassValue;
}>();

const styles = tv({
  base: '[&_tr]:border-0',
});
</script>

<template>
  <thead :class="styles({ class: props.class })">
    <slot></slot>
  </thead>
</template>
