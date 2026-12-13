<script lang="ts" setup>
import { tv } from 'tailwind-variants';
import type { HTMLAttributes } from 'vue';

const props = defineProps<{
  class?: HTMLAttributes['class'];
}>();

const styles = tv({
  base: 'h-12 px-4 text-left align-middle font-medium text-muted-foreground hover:text-foreground',
});
</script>

<template>
  <th :class="styles({ class: props.class })">
    <slot></slot>
  </th>
</template>
