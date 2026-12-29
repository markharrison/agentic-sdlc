<script setup lang="ts">
import SpecsIcon from '~icons/carbon/document-requirements'
import EngineerIcon from '~icons/uix-solid/devops-engineer'
import ArrowRightIcon from '~icons/ph/arrow-right-light'
import GoalsIcon from '~icons/fluent/target-arrow-24-regular'
</script>

<template>
  <div class="specs-to-engineer" role="img" aria-label="Intent and goals lead to a spec and plan for the software engineer">
    <div class="specs-label"><GoalsIcon aria-hidden="true" /><span>Intent &amp; Goals</span></div>
    <ArrowRightIcon class="specs-arrow" aria-hidden="true" />
    <div class="specs-label"><SpecsIcon aria-hidden="true" /><span>Spec &amp; Plan</span></div>
    <ArrowRightIcon class="specs-arrow" aria-hidden="true" />
    <EngineerIcon class="engineer-icon" aria-hidden="true" />
  </div>
</template>

<style scoped>
.specs-to-engineer {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  white-space: nowrap;
}

.specs-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  font-size: 14px;
}

.specs-label > svg {
  width: 42px;
  height: 48px;
}

.specs-arrow {
  width: 24px;
  height: 48px;
}

.engineer-icon {
  width: 64px;
  height: 64px;
  margin-top: -8px;
}
</style>
