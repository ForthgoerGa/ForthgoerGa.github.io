---
title: "Programmable World Models as Physical Priors and Fast Evaluators"
date: "2026-11-28"
summary: "Three open questions driving my research direction: embodiment-agnostic action spaces, contact physics from video pretraining, and using world models to score and refine manipulation policies."
tags: ["World Models", "VLA", "Tactile Feedback", "Research Direction"]
readingTime: "3 min read"
---

Recent video world models exhibit early signs of LLM-like generalization: given structured conditioning—such as scene layouts, bounding boxes, or grounded language—they synthesize plausible physical rollouts in scenarios far outside their narrow training distribution.

A central question motivating my upcoming research is **how to turn those implicit physical priors into actionable signals for robot manipulation**.

## Three guiding questions

### 1. An embodiment-agnostic action space
Can interaction-centric, surface-patch representations serve as the action space of a video–action model so a single policy can drive many distinct hands and grippers without retraining per URDF?

### 2. Contact physics from video
Can world-model pretraining predict *how contact will evolve*—slip, tipping, jamming, and compliance—rather than merely predicting static target grasp poses?

### 3. Feedback as an online learning signal
When a robot imagines an upcoming contact trajectory and compares it against real-time **vision and tactile** measurements, can the discrepancy directly trigger failure recovery and refine the policy online?

## World models as fast, physics-informed evaluators

Working on large-scale manipulation data flywheels highlighted a painful trade-off: rigid-body simulators are fast but miss contact compliance, while real robots are ground truth but painfully slow.

> Can a programmable world model act as a fast, physics-informed verifier—scoring candidate trajectories before execution or grounding imagined rollouts into actions via inverse dynamics?

Exploring structured conditioning interfaces (scenes, contacts, goals) alongside closed-loop visuo-tactile recovery on real dexterous hands is where I believe the next leap in generalizable manipulation will happen.
