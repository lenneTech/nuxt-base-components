<script lang="ts" setup>
import { tv } from 'tailwind-variants';
import type { HTMLAttributes } from 'vue';

const props = defineProps<{
  class?: HTMLAttributes['class'];
}>();

const styles = tv({
  base: 'whitespace-nowrap text-wrap p-4 align-middle',
});
</script>

<template>
  <td :class="styles({ class: props.class })">
    <slot></slot>
  </td>
</template>
