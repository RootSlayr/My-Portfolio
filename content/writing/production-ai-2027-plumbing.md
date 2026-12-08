---
title: Production AI in 2027 Is Mostly a Plumbing Problem
date: 2026-12-08
summary: Retrieval, internal tooling and security: why the work around the LLM call decides which AI projects survive 2027.
layer: ai
tags: ai, rag, aws, security
---

Most production AI systems do not fail because the model is weak. They fail because the plumbing around it—how data is indexed, how unattended jobs are constrained and recovered, and how tool permissions are isolated—is treated as an afterthought.

That is the conclusion I keep coming back to from my own day-to-day work. I run a production RAG and agentic platform for ROI's clients, build internal tooling around it, ship custom CMS setups, and manage security across more than 100 live production sites. Across all of that, the actual LLM call is the smallest part of the job. Gartner projects that more than 40% of agentic AI projects will be canceled by the end of 2027, and 2026 tracking puts the share of custom enterprise AI tools reaching production at roughly 5%. Looking at how these systems are built, I think that cull is completely predictable—and my bet is that 2027 will reward the teams who focus on three unglamorous layers.

## 1. Retrieval Is a Geometry Problem, Not a Context-Window Problem

In 2026, a lot of engineers decided RAG was dead because Claude Code ripped out its local vector database in favor of grep and filesystem traversal. In my view, that takeaway confused two very different data shapes. grep works brilliantly on source code because code is structured, symbol-dense, and deterministic. Client knowledge bases, legal documents, and CMS content are none of those things.

Abandoning indexed retrieval on messy business corpora breaks on both cost and attention:

- Cursor’s 2026 telemetry showed input-to-output token ratios jumping from 4.52x in January to 11.41x by May (Forbes), while using a frontier LLM for retrieval-style scanning can cost up to 1,431x more than a specialized embedding model (Paradigma Digital).
- Even if tokens were free, Splunk’s September 2026 RAGUARD study showed that expanding from 1 to 5 retrieved chunks raised misleading-content recall from 21.3% to 44.8% and dropped task accuracy by up to 20%.

A good share of my working week goes into exactly this kind of problem. A plain-English question about family law ("What happens to my savings in a divorce?") kept returning passages about broadband speeds. Weeks of tuning the chunking settings did nothing, because chunking cannot fix the gap between how people phrase questions and how documents are written. The fix was upstream, in how the content is prepared before retrieval ever runs, not in the retriever itself.

**How I see this playing out in 2027:** Naive single-vector RAG is done, and query-time HyDE has clear limits—T2-RAGBench (April 2026) showed it actually hurts numerical QA when LLMs hallucinate fake numbers. I expect Hybrid RRF (BM25 + dense) paired with a cross-encoder reranker (+17.2pp MRR@3 in T2-RAGBench) to become the default baseline, with smarter preparation of documents at ingest time handling corpora where query phrasing and document prose diverge. RAG won’t disappear; it will just sit quietly upstream as a precision filter.

## 2. Internal Tooling and Harnesses Are Merging With Platform Engineering

Most "prompt reliability" issues I run into turn out to be distributed-systems and state-management bugs (MLflow). You can see this in public benchmarks too: LangChain jumped from outside the top 30 to top 5 on Terminal Bench 2.0 (52.8 to 66.5) without changing the underlying model, purely by redesigning the agent harness (Fahim ul Haq; Anthropic).

Looking at my own week, most of my time goes into the deterministic machinery around the model:

- **Treating prompt changes like releases:** Every client has its own voice, so prompt updates happen constantly. I treat each one as a change that has to be reversible, because the first thing a regression teaches you is how fast you need to undo it.
- **Making unattended work boring:** Unattended workflows hit rate limits, malformed payloads, and upstream timeouts. A lot of my time goes into retries, recovery, and visibility so that jobs fail loudly and predictably instead of silently.
- **Internal tooling and custom CMS plumbing:** Dropbox Engineering noted that faster AI output pushes bottlenecks downstream into validation and internal tooling. In practice, that means building full-stack tooling around the AI—pulling in analytics and search data to surface content gaps, or wiring structured data across custom CMS setups—so the AI layer receives clean, structured inputs instead of scraping messy HTML.
- **Modeling storage costs early:** Amazon S3 Vectors gives you up to 10,000 isolated indexes per bucket at $3/month for 10M vectors and 1,000 queries/month, which looks great for multi-tenant isolation. At 100M vectors and 10M queries/month, however, per-query pricing spikes to $9,405/month versus $1,578/month on Aurora pgvector—and S3 Vectors still lacks native BM25 for Hybrid RRF (Darryl Ruggles, June 2026).

**How I see this playing out in 2027:** The "AI Engineer" title is going to collapse into full-stack and platform engineering. As Ran Isenberg observed in his Dec 2026 review, we are spending less time writing boilerplate and more time designing specs, internal tools, and verification loops. The teams that survive the 2027 project cull will be the ones that already know how to run boring backend infrastructure.

## 3. Security Moves From Prompt Guardrails to Capability Boundaries

A year ago, I wrote about OWASP LLM01 (Prompt Injection)—hidden text in resumes or webpages steering a model’s output. Back then, a human usually read the text before anything happened.

Once agents gained access to internal APIs, databases, and CMSs, that buffer disappeared. Unlike parameterized SQL, transformers process system instructions and untrusted retrieved text in the exact same token stream; there is no native boundary between code and data. The OWASP Top 10 for Agentic Applications 2026 (ASI01 Goal Hijack, ASI02 Tool Misuse, ASI03 Identity & Privilege Abuse, ASI06 Memory & Context Poisoning) is just the formal catalog of what breaks when an untrusted document can trigger a real API call (Pitowings, Nov 2026).

Managing security and infrastructure across 100+ production sites has made me skeptical of prompt-level defenses. Telling a model "ignore malicious instructions" is probabilistic theater. In my opinion, security in 2027 has to be enforced outside the model:

- Hard isolation between clients at every layer, so one client’s poisoned context cannot bleed into another’s.
- Read-only by default, keeping analysis and generation permissions strictly separated from anything that can write to a site or deploy to it, behind deterministic validation.
- Boring perimeter hygiene: WAF rules, DNS controls, server hardening, and input sanitization still stop entire classes of abuse before an LLM ever sees a byte.

## Where I Think This Lands in 2027

LLMs are probabilistic engines, and production software still demands deterministic guarantees.

My prediction for 2027 is straightforward: model upgrades will continue to commoditize, while the gap between demo teams and production teams will widen around the plumbing. RAG will settle in as a quiet geometry and cost-control layer. Agentic workflows will succeed only where internal tooling, CMS integrations, and well-built harnesses absorb the messy state transitions. And security will belong to teams that enforce capability boundaries at the infrastructure layer rather than hoping a system prompt holds the line.
