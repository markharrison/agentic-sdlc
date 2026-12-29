---
title: Agentic SDLC
layout: title
---

<script setup lang="ts">
import titleBackground from './images/title.jpg'
import titleLogos from './images/title-logos.png'
import microsoftLogo from './images/microsoft-logo.svg'

declare const __DECK_UPDATED__: string
const deckUpdated = typeof __DECK_UPDATED__ === 'string' ? __DECK_UPDATED__ : ''
</script>

::title::

# Agentic SDLC

::default::

**Mark Harrison**

Developer SE

::brand::

<img :src="microsoftLogo" alt="Microsoft" />

::background::

<PhotoRight :src="titleBackground" alt="" />

::logos::

<img :src="titleLogos" alt="Visual Studio, GitHub and Microsoft Azure" />

::footer::

<span v-if="deckUpdated" class="deck-updated">Updated: {{ deckUpdated }}</span>
