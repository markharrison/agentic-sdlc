<script setup lang="ts">
import SpecsIcon from '~icons/carbon/document-requirements'
import EngineerIcon from '~icons/uix-solid/devops-engineer'
import ArrowRightIcon from '~icons/ph/arrow-right-light'
</script>

<template>
  <div class="specs-to-engineer" role="img" aria-label="Specifications for the software engineer">
    <div class="specs-label"><SpecsIcon /><span>Specs</span></div>
    <ArrowRightIcon class="specs-arrow" />
    <EngineerIcon class="engineer-icon" />
  </div>
</template>

<style scoped>
.specs-to-engineer {
  display: flex;
  align-items: center;
  gap: 7px;
}

.specs-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  font-size: 16px;
}

.specs-label > svg {
  width: 48px;
  height: 54px;
}

.specs-arrow {
  width: 50px;
  height: 38px;
  margin-top: -14px;
}

.engineer-icon {
  width: 80px;
  height: 90px;
}
</style>
