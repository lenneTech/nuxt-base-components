<script lang="ts" setup>
import { tv } from 'tailwind-variants';
import type { HTMLAttributes } from 'vue';

const props = defineProps<{
  class?: HTMLAttributes['class'];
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
