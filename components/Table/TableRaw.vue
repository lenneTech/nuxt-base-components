<script lang="ts" setup>
import { tv } from 'tailwind-variants';
import type { HTMLAttributes } from 'vue';

const props = defineProps<{
  class?: HTMLAttributes['class'];
}>();

const styles = tv({
  base: 'w-full caption-bottom text-sm table-auto',
});
</script>

<template>
  <table :class="styles({ class: props.class })">
    <slot></slot>
  </table>
</template>
