---
title: Model Context Protocol
layout: content
clicks: 5
---

<script setup lang="ts">
import McpIcon from '~icons/octicon/mcp-24'
import UsbIcon from '~icons/ph/usb'
import PlugIcon from '~icons/fluent/plug-disconnected-28-filled'
import CopilotIcon from '~icons/logos/github-copilot'
import ShieldIcon from '~icons/ph/shield-check-fill'

const clientX = 20
const apiX = 1046
const boxWidth = 250
const boxHeight = 62
const hub = { x: 658, y: 290, r: 84 }
const toolFlowWidth = 164
const toolFlowX = apiX - toolFlowWidth

const clients = [
  { label: 'GitHub Copilot', y: 80, logo: true },
  { label: 'App 2', y: 200 },
  { label: 'App 3', y: 320 },
  { label: 'App n', y: 500 },
]

const apis = [
  { label: 'API 1', y: 60 },
  { label: 'API 2', y: 160 },
  { label: 'API 3', y: 260 },
  { label: 'API 4', y: 360 },
  { label: 'API m', y: 520 },
]

const clientEdge = clientX + boxWidth
const palette = ['#ffcb00', '#b0f000', '#00c8ef', '#ff8c42', '#e86bff']
const dashes = ['none', '10 6', '3 6', '16 5 3 5', '22 8']

const tangle = clients.flatMap((client, i) =>
  apis.map((api, j) => {
    const k = i * apis.length + j
    const bend = ((k % 3) - 1) * 60
    return {
      d: `M${clientEdge} ${client.y}C${470 + (k % 4) * 40} ${client.y + bend} ${846 - (k % 5) * 40} ${api.y - bend} ${apiX} ${api.y}`,
      color: palette[k % palette.length],
      dash: dashes[(i + j) % dashes.length],
      extraClient: i > 0,
    }
  }),
)

type Cubic = [start: number, control1: number, control2: number, end: number]

function cubicAt(t: number, [start, control1, control2, end]: Cubic) {
  const u = 1 - t
  return {
    position: u ** 3 * start + 3 * u ** 2 * t * control1
      + 3 * u * t ** 2 * control2 + t ** 3 * end,
    tangent: 3 * (u ** 2 * (control1 - start) + 2 * u * t * (control2 - control1)
      + t ** 2 * (end - control2)),
  }
}

function mcpLink(label: string, t: number, x: Cubic, y: Cubic) {
  const plugX = cubicAt(t, x)
  const plugY = cubicAt(t, y)
  const angle = Math.atan2(plugY.tangent, plugX.tangent) * 180 / Math.PI
  return {
    label,
    d: `M${x[0]} ${y[0]}C${x[1]} ${y[1]} ${x[2]} ${y[2]} ${x[3]} ${y[3]}`,
    plugTransform: `translate(${plugX.position} ${plugY.position}) rotate(${angle})`,
  }
}

const clientLinks = clients.map(c =>
  mcpLink(c.label, 0.55, [clientEdge, 440, 500, hub.x], [c.y, c.y, hub.y, hub.y]),
)

function serviceLinks(endX: number, plugPosition: number, extendToApi = false) {
  const scale = (endX - hub.x) / (apiX - hub.x)
  const x: Cubic = [hub.x, hub.x + (816 - hub.x) * scale, hub.x + (876 - hub.x) * scale, endX]
  return apis.map((a) => {
    const link = mcpLink(a.label, plugPosition, x, [hub.y, hub.y, a.y, a.y])
    return extendToApi ? { ...link, d: `${link.d}H${apiX}` } : link
  })
}

const mcpLinks = [...clientLinks, ...serviceLinks(toolFlowX, 0.63, true)]
const mcpToolLinks = [...clientLinks, ...serviceLinks(toolFlowX, 0.63)]
</script>

::title::

# Model Context Protocol (MCP)

::default::

<div class="mcp-slide" :class="['mcp-step-' + $clicks, { 'mcp-active': $clicks >= 2 }]">
  <svg class="mcp-diagram" viewBox="0 0 1316 560" role="img" aria-label="From n by m API integrations to MCP" aria-describedby="mcp-desc">
    <desc id="mcp-desc">
      Before MCP, one client needs a separate integration for each API it uses to access
      actions or knowledge. Adding more clients gives n times m integrations.
      With MCP, each client and service connects once to a common
      interface, like plugging devices into USB. MCP services provide actions and
      knowledge; plug icons show both clients and services attaching through MCP.
      Each service sends its tool catalog out for discovery and receives tool calls.
      A governance ring represents policies around MCP connections: allow or deny
      services and tools, monitor usage, protect sensitive data, and grant only the
      permissions each task needs. Clients, servers and gateways enforce these
      policies, not MCP itself. An MCP gateway puts those controls in one place:
      every client connects through it to reach approved services.
    </desc>
    <defs>
      <filter id="mcp-hub-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
      <marker id="mcp-tool-arrow" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="12" refX="10" refY="6" orient="auto">
        <path class="tool-arrowhead" d="M0 0L10 6L0 12Z" />
      </marker>
    </defs>
    <g class="tangle" fill="none">
      <path v-for="(line, index) in tangle" :key="index" :class="{ 'extra-client': line.extraClient }" :d="line.d" :stroke="line.color" :stroke-dasharray="line.dash === 'none' ? undefined : line.dash" />
    </g>
    <g class="mcp-links" fill="none">
      <path v-for="link in ($clicks >= 3 ? mcpToolLinks : mcpLinks)" :key="link.label" :d="link.d" />
    </g>
    <g v-if="$clicks >= 3" class="tool-flows" text-anchor="middle">
      <g v-for="api in apis" :key="api.label" :transform="`translate(${toolFlowX} ${api.y})`">
        <path d="M0 -13V13" />
        <path :d="`M${toolFlowWidth} -13H0`" marker-end="url(#mcp-tool-arrow)" />
        <path :d="`M0 13H${toolFlowWidth}`" marker-end="url(#mcp-tool-arrow)" />
        <text :x="toolFlowWidth / 2" y="-19">Discover Tools</text>
        <text :x="toolFlowWidth / 2" y="7">Invoke Tool</text>
      </g>
    </g>
    <g class="mcp-hub">
      <circle class="hub-glow" :cx="hub.x" :cy="hub.y" :r="hub.r + 6" filter="url(#mcp-hub-glow)" />
      <circle class="hub-body" :cx="hub.x" :cy="hub.y" :r="hub.r" />
      <McpIcon class="hub-icon" :x="hub.x - 34" :y="hub.y - 56" width="68" height="68" aria-hidden="true" />
      <text class="hub-label" :x="hub.x" :y="hub.y + 50" text-anchor="middle">MCP</text>
    </g>
    <g v-if="$clicks === 4" class="governance-ring">
      <ellipse :cx="hub.x + hub.r - 4" :cy="hub.y + 10" rx="22" ry="124" />
      <text :x="hub.x + 30" :y="hub.y - 132" text-anchor="middle">Governance</text>
    </g>
    <g v-if="$clicks >= 5" class="mcp-gateway">
      <rect :x="hub.x + hub.r - 17" :y="hub.y - 114" width="26" height="248" rx="8" />
      <ShieldIcon :x="hub.x - 86" :y="hub.y - 154" width="28" height="28" aria-hidden="true" />
      <text :x="hub.x - 52" :y="hub.y - 132">MCP Gateway</text>
    </g>
    <g v-for="(client, index) in clients" :key="client.label" class="node" :class="{ 'extra-client': index > 0 }">
      <rect :x="clientX" :y="client.y - boxHeight / 2" :width="boxWidth" :height="boxHeight" rx="6" />
      <template v-if="client.logo">
        <CopilotIcon class="brand-icon" :x="clientX + 14" :y="client.y - 18" width="36" height="36" aria-hidden="true" />
        <text class="node-label brand-label" :x="clientX + 60" :y="client.y" dominant-baseline="central" v-text="client.label" />
      </template>
      <text v-else class="node-label" :x="clientX + 20" :y="client.y + 8" v-text="client.label" />
      <g class="node-role" :transform="`translate(${clientEdge - 16} ${client.y + (client.logo ? 21 : 6)})`">
        <rect x="-82" y="-17" width="92" height="24" rx="12" />
        <text text-anchor="end">MCP client</text>
      </g>
    </g>
    <text class="ellipsis extra-client" :x="clientX + boxWidth / 2" y="420" text-anchor="middle">⋮</text>
    <g text-anchor="middle">
      <text :x="apiX + boxWidth / 2" y="-10" class="service-title">MCP Services</text>
      <text :x="apiX + boxWidth / 2" y="14" class="service-types">Actions &amp; knowledge</text>
    </g>
    <g class="connection-plugs" aria-hidden="true">
      <g v-for="link in ($clicks >= 3 ? mcpToolLinks : mcpLinks)" :key="link.label" :transform="link.plugTransform">
        <rect x="-20" y="-8" width="40" height="16" fill="var(--stack-background)" />
        <PlugIcon x="-18" y="-18" width="36" height="36" transform="rotate(45)" />
      </g>
    </g>
    <g v-for="api in apis" :key="api.label" class="node">
      <rect :x="apiX" :y="api.y - boxHeight / 2" :width="boxWidth" :height="boxHeight" rx="6" />
      <g class="node-role" :transform="`translate(${apiX + 16} ${api.y + 6})`">
        <rect y="-17" width="92" height="24" rx="12" />
        <text x="10" text-anchor="start">MCP server</text>
      </g>
      <text class="node-label" :x="apiX + boxWidth - 16" :y="api.y + 8" text-anchor="end" v-text="api.label" />
    </g>
    <text class="ellipsis" :x="apiX + boxWidth / 2" y="450" text-anchor="middle">⋮</text>
  </svg>
  <div class="mcp-captions">
    <p class="caption caption-0"><span class="caption-lead">Before MCP: APIs</span> - every API needs its own custom integration</p>
    <p class="caption caption-1"><span class="caption-lead">Before MCP: APIs</span> - n Apps × m APIs = n × m Integrations to build and maintain</p>
    <p class="caption caption-2"><UsbIcon class="usb-icon" aria-hidden="true" /><span><span class="caption-lead">With MCP</span> - one common interface, like USB: plug in compatible clients and services</span></p>
    <p class="caption caption-3"><span class="caption-lead">MCP tools</span> - discover what each service offers, then invoke a tool through the same interface</p>
    <p class="caption caption-4"><span class="caption-lead">Governance</span> - Allow / deny &middot; Monitor usage &middot; Data protection &middot; Least-privilege access</p>
    <p class="caption caption-5"><span class="caption-lead">MCP Gateway</span> - one controlled entry point: Approved tools &middot; Central auth &middot; Audit logging</p>
  </div>
</div>

<style scoped>
.mcp-slide {
  position: absolute;
  inset: 0;
  color: #f4f7fb;
}

.mcp-diagram {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  font-family: "Segoe UI", Arial, sans-serif;
}

.governance-ring ellipse {
  fill: none;
  stroke: var(--stack-yellow);
  stroke-width: 3;
  stroke-dasharray: 8 6;
}

.governance-ring text {
  fill: var(--stack-yellow);
  font-size: 24px;
  font-weight: 600;
}

.mcp-gateway rect {
  fill: rgb(255 203 0 / 22%);
  stroke: var(--stack-yellow);
  stroke-width: 3;
}

.mcp-gateway svg {
  color: var(--stack-yellow);
}

.mcp-gateway text {
  fill: var(--stack-yellow);
  font-size: 24px;
  font-weight: 600;
}

.tangle path,
.mcp-links path,
.extra-client {
  transition: opacity 0.6s ease;
}

.tangle path {
  stroke-width: 2;
  opacity: 0.6;
}

.mcp-step-0 .extra-client,
.mcp-active .tangle path {
  opacity: 0;
}

.mcp-links path {
  stroke: var(--stack-cyan);
  stroke-width: 4;
  opacity: 0;
}

.tool-flows,
.tool-arrowhead {
  fill: var(--stack-cyan);
}

.tool-flows {
  font-size: 19px;
}

.tool-flows path {
  fill: none;
  stroke: var(--stack-cyan);
  stroke-width: 3;
}

.connection-plugs {
  color: var(--stack-cyan);
}

.service-title,
.connection-plugs {
  opacity: 0;
  transition: opacity 0.6s ease;
}

.mcp-active .service-title,
.mcp-active .connection-plugs {
  opacity: 1;
}

.service-title {
  fill: var(--stack-yellow);
  font-size: 24px;
}

.service-types {
  fill: #fff;
  font-size: 20px;
}

.mcp-active .service-types {
  fill: var(--stack-cyan);
}

.mcp-active .mcp-links path {
  opacity: 1;
}

.mcp-hub {
  opacity: 0;
  transition: opacity 0.6s ease;
}

.mcp-active .mcp-hub {
  opacity: 1;
}

.hub-glow {
  fill: var(--stack-cyan);
  opacity: 0;
  transition: opacity 0.6s ease;
}

.mcp-active .hub-glow {
  opacity: 0.45;
}

.hub-body {
  fill: #0b2a39;
  stroke: var(--stack-cyan);
  stroke-width: 4;
}

.hub-icon {
  color: #f4f7fb;
}

.hub-label {
  fill: var(--stack-yellow);
  font-size: 26px;
  font-weight: 700;
}

.node > rect {
  fill: #171e24;
  stroke: #d5d9dc;
  stroke-width: 1;
}

.node-label {
  fill: #bcc3cd;
  font-family: Consolas, "Liberation Mono", monospace;
  font-size: 22px;
  font-weight: 600;
}

.brand-icon {
  filter: brightness(0) invert(1);
}

.brand-label {
  fill: #fff;
  font-family: inherit;
  font-size: 21px;
  transition: transform 0.6s ease;
}

.mcp-active .brand-label {
  transform: translateY(-11px);
}

.node-role {
  fill: var(--stack-cyan);
  font-size: 15px;
  opacity: 0;
  transition: opacity 0.6s ease;
}

.node-role rect {
  fill: #0b2a39;
  stroke: var(--stack-cyan);
}

.mcp-active .node-role {
  opacity: 1;
}

.ellipsis {
  fill: #bcc3cd;
  font-size: 34px;
}

.mcp-captions {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 44px;
}

.mcp-captions .caption {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin: 0;
  font-size: 26px;
  line-height: 1.2;
  opacity: 0;
  transition: opacity 0.5s ease;
}

.caption-lead {
  color: var(--stack-yellow);
}

.mcp-step-0 .caption-0,
.mcp-step-1 .caption-1,
.mcp-step-2 .caption-2,
.mcp-step-3 .caption-3,
.mcp-step-4 .caption-4,
.mcp-step-5 .caption-5 {
  opacity: 1;
}

.usb-icon {
  width: 40px;
  height: 40px;
  color: var(--stack-cyan);
}
</style>

 
