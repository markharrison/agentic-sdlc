---
title: Wave2 Software Engineer
layout: diagram
clicks: 2
---

<script setup lang="ts">
import AttachmentIcon from '~icons/ph/paperclip'
import SendIcon from '~icons/ph/paper-plane-right'
import InstructionsIcon from '~icons/ph/book-bookmark-fill'
import SkillsIcon from '~icons/ph/head-circuit-fill'
import PromptsIcon from '~icons/ph/chat-centered-text-fill'
import HooksIcon from '~icons/ph/webhooks-logo-fill'
import MemoryIcon from '~icons/ph/brain-fill'
import ModelsIcon from '~icons/ph/cube-transparent'
import PlugIcon from '~icons/fluent/plug-disconnected-28-filled'

// Positions follow the dashed primitives connector so the cards form a diagonal.
const primitives = [
  { key: 'instructions', label: 'Instruction(s)', icon: InstructionsIcon, top: 272, left: 972 },
  { key: 'skills', label: 'Skill(s)', icon: SkillsIcon, top: 324, left: 1001 },
  { key: 'prompts', label: 'Prompt(s)', icon: PromptsIcon, top: 376, left: 1029 },
  { key: 'hooks', label: 'Hook(s)', icon: HooksIcon, top: 428, left: 1058 },
  { key: 'memory', label: 'Memory', icon: MemoryIcon, top: 480, left: 1086 },
]
const spokes = [
  { x1: 601, y1: 294, x2: 646, y2: 389, cx: 626, cy: 345 },
  { x1: 846, y1: 294, x2: 801, y2: 389, cx: 822, cy: 345 },
  { x1: 399, y1: 415, x2: 516, y2: 461, cx: 449, cy: 435 },
  { x1: 1042, y1: 415, x2: 925, y2: 461, cx: 991, cy: 435 },
  { x1: 399, y1: 625, x2: 503, y2: 582, cx: 437, cy: 609 },
  { x1: 1042, y1: 625, x2: 942, y2: 582, cx: 997, cy: 609 },
  { x1: 601, y1: 746, x2: 646, y2: 669, cx: 618, cy: 716 },
  { x1: 846, y1: 746, x2: 812, y2: 669, cx: 832, cy: 716 },
]
</script>

::title::

# Wave2 Software Engineer ...

::default::

<div class="wave-software-engineer">
  <SpecsToEngineer class="wave-specs" />

  <div class="wave-layer wave-orbit" role="group" aria-label="Agentic layer around the software lifecycle">
    <svg viewBox="0 0 1440 810" class="wave-orbit-art" fill="none" aria-hidden="true">
      <ellipse cx="720" cy="520" rx="370" ry="245" class="agentic-layer-halo" />
      <ellipse cx="720" cy="520" rx="370" ry="245" class="agentic-layer-line" />
      <g v-for="(spoke, index) in spokes" :key="index">
        <line :x1="spoke.x1" :y1="spoke.y1" :x2="spoke.x2" :y2="spoke.y2" class="wave-spoke" />
        <circle :cx="spoke.cx" :cy="spoke.cy" r="4.5" class="wave-spoke-dot" />
      </g>
    </svg>
  </div>

  <DevOpsLoops style="position: absolute; top: 315px; left: 410px; width: 600px" />

  <div class="wave-layer wave-hq-layer" role="group" aria-label="Agent HQ command center">
    <div class="wave-command-center">
      <span class="wave-command-prompt">the command center ...</span>
      <span class="wave-command-title">Agent HQ</span>
      <div class="wave-command-brands">
        <StackIcon name="copilot" />
        <StackIcon name="openai" />
        <StackIcon name="claude" />
      </div>
      <div class="wave-command-actions"><AttachmentIcon /><SendIcon /></div>
    </div>
    <div class="wave-hq-connector" aria-hidden="true"></div>
    <div class="wave-agentic-label">Agentic layer</div>
  </div>

  <div v-click="1" class="wave-layer wave-enter-left wave-fleet-layer" role="group" aria-label="Agent fleet">
    <p class="wave-fleet-description">AI Powered agents operating as teammates<br>automating, optimising and accelerating every<br>stage of the software lifecycle.</p>
    <div class="wave-card-stack wave-compact-stack wave-agent-stack">
      <div v-for="offset in [3, 2, 1]" :key="offset" class="wave-card wave-card-back" :style="{ transform: `translate(${-offset * 7}px, ${-offset * 5}px)` }" aria-hidden="true"></div>
      <div class="wave-card"><span>Agent(s)</span><StackIcon name="copilot" /></div>
    </div>
    <span class="wave-fleet-label">Agent<br>Fleet</span>
  </div>

  <div v-click="2" class="wave-layer wave-enter-left wave-models-layer" role="group" aria-label="Models">
    <div class="wave-card-stack wave-compact-stack wave-model-stack">
      <div v-for="offset in [2, 1]" :key="offset" class="wave-card wave-card-back" :style="{ transform: `translate(${-offset * 7}px, ${-offset * 5}px)` }" aria-hidden="true"></div>
      <div class="wave-card"><span>Model(s)</span><ModelsIcon /></div>
    </div>
  </div>

  <div v-click="2" class="wave-layer wave-enter-right wave-primitives-layer" role="group" aria-label="Agent primitives and MCP services">
    <p class="wave-primitives-description">Agent Primitives:<br>The context and rules agents<br>operate with.</p>
    <svg viewBox="0 0 1440 810" class="wave-primitives-connector" aria-hidden="true">
      <path d="M1103 219L1334 642" />
      <circle cx="1103" cy="219" r="4.5" />
      <circle cx="1334" cy="642" r="4.5" />
    </svg>
    <div v-for="primitive in primitives" :key="primitive.key" class="wave-card-stack wave-compact-stack" :style="{ top: `${primitive.top}px`, left: `${primitive.left}px` }">
      <div v-for="offset in [2, 1]" :key="offset" class="wave-card wave-card-back" :style="{ transform: `translate(${-offset * 7}px, ${-offset * 5}px)` }" aria-hidden="true"></div>
      <div class="wave-card"><span>{{ primitive.label }}</span><component :is="primitive.icon" /></div>
    </div>
    <div class="wave-card wave-compact-card wave-integration-card">
      <span>Integration(s)</span>
      <span class="wave-mcp-mark"><StackIcon name="mcp" /><small>MCP</small></span>
    </div>
    <div class="wave-service-plugs" aria-hidden="true"><PlugIcon /><PlugIcon /><span>...</span><PlugIcon /></div>
    <div class="wave-services">
      MCP Services (aka Tools):
      <ul><li>Actions</li><li>Knowledge</li></ul>
    </div>
  </div>
</div>


<style scoped>
.wave-software-engineer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  color: #f4f7fb;
}

.wave-layer {
  position: absolute;
  inset: 0;
  transition: transform 850ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 450ms ease;
}

.wave-enter-left.slidev-vclick-hidden {
  transform: translateX(-1480px);
  opacity: 0;
}

.wave-enter-right.slidev-vclick-hidden {
  transform: translateX(1480px);
  opacity: 0;
}

.wave-specs {
  position: absolute;
  top: 110px;
  left: 46px;
}

.wave-orbit-art,
.wave-primitives-connector {
  position: absolute;
  inset: 0;
  width: 1440px;
  height: 810px;
  pointer-events: none;
}

.wave-spoke {
  stroke: #47984e;
  stroke-width: 1.5px;
}

.wave-spoke-dot {
  fill: var(--stack-lime);
}

.wave-command-center {
  position: absolute;
  top: 110px;
  left: 350px;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 780px;
  height: 60px;
  padding: 0 24px;
  border: 1.5px solid #e6e8ed;
  border-radius: 20px;
  background: #0c1118;
}

.wave-command-prompt {
  display: flex;
  align-items: center;
  font-size: 19px;
}

.wave-command-title {
  margin-left: 80px;
  font-size: 23px;
}

.wave-command-brands {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: 80px;
}

.wave-command-brands :deep(.stack-icon) {
  width: 36px;
  height: 36px;
  flex-basis: 36px;
}

.wave-command-actions {
  display: flex;
  gap: 18px;
  margin-left: auto;
  color: #6a737d;
}

.wave-command-actions > svg {
  width: 20px;
  height: 20px;
}

.wave-hq-connector {
  position: absolute;
  top: 170px;
  left: 719px;
  height: 96px;
  border-left: 1px solid #71a70b;
}

.wave-hq-connector::before {
  position: absolute;
  top: 10px;
  left: -5px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--stack-lime);
  content: "";
}

.wave-agentic-label {
  position: absolute;
  top: 198px;
  left: 602px;
  display: grid;
  box-sizing: border-box;
  width: 236px;
  height: 46px;
  place-items: center;
  border: 2px solid transparent;
  border-radius: 25px;
  background: linear-gradient(#0b3539, #0b3539) padding-box,
    linear-gradient(100deg, var(--stack-lime), var(--stack-lime)) border-box;
  font-size: 24px;
}

.wave-software-engineer .wave-fleet-description {
  position: absolute;
  top: 232px;
  left: 58px;
  margin: 0;
  font-size: 20px;
  line-height: 1.3;
}

.wave-card-stack {
  position: absolute;
  width: 246px;
  height: 60px;
}

.wave-card {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 246px;
  height: 60px;
  gap: 22px;
  padding: 4px 14px;
  border: 3px solid var(--stack-lime);
  border-radius: 8px;
  background: #004774;
  font-size: 24px;
  line-height: 1;
  white-space: nowrap;
}

.wave-card-back {
  position: absolute;
  inset: 0;
  justify-content: flex-end;
}

.wave-card > svg,
.wave-card :deep(.stack-icon) {
  width: 36px;
  height: 36px;
  flex: 0 0 36px;
}

.wave-agent-stack { top: 364px; left: 228px; }
.wave-model-stack { top: 533px; left: 170px; }

.wave-compact-stack,
.wave-compact-stack .wave-card,
.wave-compact-card {
  width: 200px;
  height: 38px;
}

.wave-compact-stack .wave-card,
.wave-compact-card {
  justify-content: space-between;
  padding: 2px 16px;
  border-width: 2px;
  border-radius: 6px;
  font-size: 19px;
}

.wave-compact-stack .wave-card > svg,
.wave-compact-stack .wave-card :deep(.stack-icon),
.wave-compact-card > svg {
  width: 24px;
  height: 24px;
  flex-basis: 24px;
}

.wave-fleet-label {
  position: absolute;
  top: 358px;
  left: 142px;
  font-size: 20px;
  line-height: 1.25;
}

.wave-software-engineer .wave-primitives-description {
  position: absolute;
  top: 190px;
  left: 1135px;
  margin: 0;
  color: var(--stack-lime);
  font-size: 18px;
  line-height: 1.2;
}

.wave-primitives-connector path {
  fill: none;
  stroke: var(--stack-lime);
  stroke-width: 2px;
  stroke-dasharray: 7 6;
}

.wave-primitives-connector circle {
  fill: var(--stack-lime);
}

.wave-integration-card {
  position: absolute;
  top: 534px;
  left: 1110px;
}

.wave-mcp-mark {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
}

.wave-mcp-mark :deep(.stack-icon) {
  width: 20px;
  height: 20px;
  flex-basis: 20px;
}

.wave-mcp-mark small {
  font-size: 9px;
  line-height: 1;
}

.wave-service-plugs {
  position: absolute;
  top: 570px;
  left: 1110px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: 200px;
  padding: 0 14px;
  color: var(--deck-link);
}

.wave-service-plugs > svg {
  display: block;
  width: 44px;
  height: 66px;
  transform: rotate(-24deg);
}

.wave-service-plugs > span {
  font-size: 20px;
}

.wave-services {
  position: absolute;
  top: 642px;
  left: 1105px;
  color: var(--deck-link);
  font-size: 18px;
  line-height: 1.2;
}

.wave-software-engineer .wave-services ul {
  margin: 2px 0 0;
  padding-left: 24px;
  font-size: 17px;
}

.wave-software-engineer .wave-services li {
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .wave-layer {
    transition: none;
  }
}
</style>
