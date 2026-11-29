---
title: MCP Tools
layout: content
clicks: 3
---

<script setup lang="ts">
import McpIcon from '~icons/octicon/mcp-24'
import PlugIcon from '~icons/fluent/plug-disconnected-28-filled'
import BrainIcon from '~icons/ph/brain'
import WrenchIcon from '~icons/ph/wrench'
import CopilotIcon from '~icons/logos/github-copilot'

const examplePrompt = '"Open a new issue for the login bug where ..."'

const tools = [
  { name: 'search_code', description: 'Search code across repositories', kind: 'Knowledge' },
  { name: 'list_issues', description: 'List issues in a repository', kind: 'Knowledge' },
  { name: 'create_issue', description: 'Create a new issue', kind: 'Action', chosen: true },
]
</script>

::title::

# MCP Tools

<p class="tools-subtitle">Example: GitHub Copilot using GitHub MCP tools</p>

::default::

<div class="tools-slide" :class="'tools-step-' + $clicks">
  <div class="lanes">
    <section class="lane model">
      <BrainIcon class="lane-icon" aria-hidden="true" />
      <div class="lane-name">AI model</div>
      <div class="lane-role">LLM</div>
      <div class="bubble decision step-2">Use <code>create_issue</code></div>
    </section>
    <div class="flow">
      <div class="arrow to-left step-1">
        <div class="arrow-label">Prompt + tools</div>
        <div class="payload">
          <div><span class="payload-key">Prompt:</span> <span v-text="examplePrompt" /></div>
          <div><span class="payload-key">Tools:</span> search_code, list_issues, create_issue</div>
        </div>
        <div class="line" />
      </div>
      <div class="arrow to-right step-2">
        <div class="arrow-label">Tool call: <code>create_issue</code></div>
        <div class="line" />
      </div>
      <div class="arrow to-left step-3">
        <div class="arrow-label">Tool result</div>
        <div class="line" />
      </div>
      <div class="arrow to-right step-3">
        <div class="arrow-label">Answer</div>
        <div class="line" />
      </div>
    </div>
    <section class="lane client">
      <CopilotIcon class="lane-icon brand-icon" aria-hidden="true" />
      <div class="lane-name">GitHub Copilot</div>
      <div class="lane-port client-port">MCP client</div>
      <div class="bubble prompt step-1" v-text="examplePrompt" />
    </section>
    <div class="flow mcp-flow">
      <div class="arrow to-left">
        <div class="arrow-label">Discover tools</div>
        <div class="line">
          <span class="mcp-plug" aria-hidden="true"><PlugIcon class="plug-icon" /></span>
        </div>
      </div>
      <div class="arrow to-right step-2">
        <div class="arrow-label">Invoke</div>
        <div class="line">
          <span class="mcp-plug" aria-hidden="true"><PlugIcon class="plug-icon" /></span>
        </div>
      </div>
      <div class="arrow to-left step-3">
        <div class="arrow-label">Result</div>
        <div class="line">
          <span class="mcp-plug" aria-hidden="true"><PlugIcon class="plug-icon" /></span>
        </div>
      </div>
    </div>
    <section class="lane server">
      <div class="lane-port server-port">MCP server</div>
      <div class="server-head">
        <div class="server-badge">
          <McpIcon class="server-icon" aria-hidden="true" />
        </div>
        <div>
          <div class="lane-name">GitHub MCP server</div>
          <div class="lane-role">Exposes tools</div>
        </div>
      </div>
      <div v-for="tool in tools" :key="tool.name" class="tool" :class="{ chosen: tool.chosen }">
        <div class="tool-head">
          <WrenchIcon class="tool-icon" aria-hidden="true" />
          <code v-text="tool.name" />
          <span class="tool-kind" :class="tool.kind.toLowerCase()" v-text="tool.kind" />
        </div>
        <div class="tool-desc" v-text="tool.description" />
      </div>
    </section>
  </div>
  <div class="tools-captions">
    <p class="caption caption-0">
      <span><span class="caption-lead">MCP server</span> - exposes tools, each with a name and a description of what it does</span>
      <span><span class="caption-lead">MCP client</span> - discovers tools available for use</span>
    </p>
    <p class="caption caption-1"><span class="caption-lead">MCP client</span> - sends the prompt plus the available tools to the AI</p>
    <p class="caption caption-2"><span class="caption-lead">MCP client</span> - invokes the tool requested by the AI model</p>
    <p class="caption caption-3"><span class="caption-lead">AI model</span> - uses the tool result to answer or request another tool call</p>
  </div>
</div>

<style scoped>
.tools-slide {
  position: absolute;
  inset: 0;
  color: #f4f7fb;
  font-family: "Segoe UI", Arial, sans-serif;
}

.deck-title .tools-subtitle {
  margin: 2px 0 0;
  color: #fff;
  font-size: 22px;
  line-height: 1.2;
  opacity: 1;
}

.lanes {
  display: grid;
  grid-template-columns: 210px 1fr 240px 170px 380px;
  grid-template-rows: 1fr repeat(4, auto) 2.25fr;
  align-items: center;
  gap: 12px 16px;
  height: calc(100% - 70px);
}

.lane {
  grid-row: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 22px 16px;
  border: 1px solid #d5d9dc;
  border-radius: 6px;
  background: #171e24;
  text-align: center;
}

.lane-icon {
  width: 56px;
  height: 56px;
  color: var(--stack-yellow);
}

.model .lane-icon {
  color: var(--stack-lime);
}

.brand-icon {
  filter: brightness(0) invert(1);
}

.lane-name {
  font-size: 22px;
  font-weight: 600;
}

.lane-role {
  font-size: 16px;
  color: var(--stack-lime);
}

.server .lane-role {
  color: var(--stack-cyan);
}

.client {
  position: relative;
  padding-right: 22px;
}

.lane-port {
  position: absolute;
  top: 50%;
  display: grid;
  place-items: center;
  width: 28px;
  height: 128px;
  transform: translateY(-50%);
  border: 1px solid var(--stack-cyan);
  border-radius: 999px;
  background: #0b2a39;
  color: var(--stack-cyan);
  font-size: 15px;
  line-height: 1;
  writing-mode: vertical-rl;
}

.client-port {
  right: -14px;
}

.server-port {
  left: -14px;
}

.bubble {
  margin-top: 10px;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 17px;
  line-height: 1.3;
}

.prompt {
  border: 1px dashed var(--stack-lime);
  color: #dfe5ec;
}

.decision {
  border: 1px solid var(--stack-lime);
  color: var(--stack-lime);
  transition: opacity 0.5s ease;
}

.model {
  transition: opacity 0.5s ease;
}

.tools-step-0 .model {
  opacity: 0.35;
}

.flow {
  --flow-color: var(--stack-lime);
  grid-row: 2 / -2;
  align-self: stretch;
  display: grid;
  grid-template-rows: subgrid;
  align-items: end;
}

.mcp-flow {
  --flow-color: var(--stack-cyan);
}

.arrow {
  position: relative;
  transition: opacity 0.5s ease;
}

.tools-step-0 .step-1,
:is(.tools-step-0, .tools-step-1) .step-2,
:is(.tools-step-0, .tools-step-1, .tools-step-2) .step-3 {
  opacity: 0;
}

.arrow-label {
  margin-bottom: 6px;
  font-size: 17px;
  text-align: center;
  color: #dfe5ec;
}

.mcp-plug {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 26px;
  height: 12px;
  background: var(--stack-background);
  color: var(--flow-color);
  transform: translate(-50%, -50%);
}

.plug-icon {
  width: 24px;
  height: 24px;
  transform: rotate(45deg);
}

.line {
  position: relative;
  height: 3px;
  background: var(--flow-color);
}

.line::after {
  content: "";
  position: absolute;
  top: -7px;
  border: 8px solid transparent;
}

.to-right .line::after {
  right: -4px;
  border-left: 12px solid var(--flow-color);
}

.to-left .line::after {
  left: -4px;
  border-right: 12px solid var(--flow-color);
}

.payload {
  margin-bottom: 10px;
  padding: 8px 12px;
  border: 1px solid #3a4550;
  border-radius: 6px;
  background: #0f151a;
  font-size: 15px;
  line-height: 1.45;
  color: #bcc3cd;
}

.payload-key {
  color: var(--stack-yellow);
}

.server {
  position: relative;
  align-items: stretch;
  gap: 10px;
  text-align: left;
}

.server-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 4px;
}

.server-badge {
  display: grid;
  place-items: center;
  flex: none;
  width: 52px;
  height: 52px;
  border: 2px solid var(--stack-cyan);
  border-radius: 50%;
  background: #0b2a39;
}

.server-icon {
  width: 34px;
  height: 34px;
}

.tool {
  padding: 8px 12px;
  border: 1px solid #3a4550;
  border-radius: 6px;
  transition: border-color 0.5s ease, box-shadow 0.5s ease;
}

:is(.tools-step-2, .tools-step-3) .tool.chosen {
  border-color: var(--stack-cyan);
  box-shadow: 0 0 14px color-mix(in srgb, var(--stack-cyan) 45%, transparent);
}

.tool-head {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
}

.tool-head code,
.bubble code,
.arrow-label code {
  color: var(--stack-cyan);
  font-family: Consolas, "Liberation Mono", monospace;
}

.tool-icon {
  width: 18px;
  height: 18px;
  color: var(--stack-cyan);
}

.tool-kind {
  margin-left: auto;
  font-size: 13px;
  padding: 1px 8px;
  border-radius: 10px;
}

.tools-step-2 .tool.chosen .tool-kind.action,
.tools-step-3 .tool.chosen .tool-kind.action {
  color: #0b1014;
  background: var(--stack-cyan);
}

.tool-kind.action {
  color: #0b1014;
  background: var(--stack-lime);
}

.tool-kind.knowledge {
  color: #0b1014;
  background: var(--stack-cyan);
}

.tool-desc {
  margin-top: 2px;
  font-size: 15px;
  color: #bcc3cd;
}

.tools-captions {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 44px;
}

.tools-captions .caption {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 0;
  font-size: 26px;
  line-height: 1.2;
  opacity: 0;
  transition: opacity 0.5s ease;
}

.tools-captions .caption-0 {
  inset: auto 0 4px;
  width: fit-content;
  margin-inline: auto;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  text-align: left;
}

.caption-lead {
  color: var(--stack-yellow);
}

.tools-step-0 .caption-0,
.tools-step-1 .caption-1,
.tools-step-2 .caption-2,
.tools-step-3 .caption-3 {
  opacity: 1;
}
</style>

<!--
Let's zoom in on one MCP connection: GitHub Copilot and the GitHub MCP server. The server exposes tools, each with a name and a description of what it does. Some tools provide knowledge, such as searching code. Others perform actions, such as creating an issue. The client discovers these tools when it connects.

[click] When you ask Copilot something, the client sends your prompt to the AI model along with the list of available tools and their descriptions. The descriptions help the model choose the right tool.

[click] The AI decides whether it needs a tool. If it does, it replies with a tool call, here create_issue. Copilot invokes that tool on the MCP server.

[click] The server returns the result to Copilot, which passes it back to the model. The model can request another tool call or send an answer back to Copilot, which shows it to the user. The user can then follow up.
-->
