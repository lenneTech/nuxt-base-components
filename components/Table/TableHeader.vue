<script lang="ts" setup>
import { tv } from 'tailwind-variants';
import type { HTMLAttributes } from 'vue';

const props = defineProps<{
  class?: HTMLAttributes['class'];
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
