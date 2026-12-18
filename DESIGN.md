---
name: Khalil Boujemaa Portfolio
description: A circuit-board-inspired software engineering portfolio
colors:
  graphite: "#121315"
  surface: "#191B1E"
  linen: "#EEE9DF"
  light-canvas: "#FAF6EF"
  light-surface: "#FFFCF7"
  copper: "#FFA37F"
  oxide: "#913919"
  mint: "#B7E6CC"
  pine: "#285B45"
typography:
  display:
    fontFamily: "Bricolage Grotesque"
    fontWeight: 720
    lineHeight: 0.97
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Instrument Sans"
    fontSize: "1rem"
  data:
    fontFamily: "Geist Mono"
    fontSize: "0.875rem"
rounded:
  control: "8px"
  panel: "14px"
components:
  button-primary:
    backgroundColor: "{colors.copper}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.control}"
    height: "44px"
---

# Portfolio design

## Overview

A circuit-board diagram is the main interaction. Its links lead to application work, Linux systems, and the toolchain. The illustration maps portfolio topics. It uses the visual language of circuit boards and does not represent a real deployment.

The homepage moves from the diagram to a featured engineering case study, then to the project index, portrait, toolchain, education, and contact. Project pages put the original screenshots at the center of the layout and present verified technologies and capabilities alongside them.

## Typography

Bricolage Grotesque sets the name, section headings, and case study titles. Instrument Sans keeps dense project information and controls legible. Geist Mono is reserved for timeline dates. `app/tokens.css` defines primitive colors, semantic theme roles, and component tokens.

## Components

The diagram animates a single signal across its traces on arrival. Each named node is a real, keyboard-accessible link. The project cards use native disclosures for technology and documented capabilities. Reduced motion renders the full diagram and all content immediately and disables movement on hover.
