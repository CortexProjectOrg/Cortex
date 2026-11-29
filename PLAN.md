# Study Plan: 27-Pack Progression & Companion Sessions

[Study home](PROGRESS.md) · [Personal path](PERSONAL_PATH.md) · [Sources](SOURCES.md) · [Setup](SETUP.md)

## Purpose

Build an authoritative, mathematically rigorous foundation you can defend with concrete proofs and code examples: why Pauli labels are binary, where phases belong, why Clifford maps preserve symplectic commutation, how stabilizer measurement works, and how these ideas scale across open quantum systems, hardware physics, quantum error correction, algorithms, and complexity. Use Rust to verify and investigate your theoretical derivations.

The full Cortex syllabus spans **27 four-hour mastery packs (108 lectures)**, complemented here in the Reference Library by **4 foundational companion sessions** covering the core stabilizer simulation core in depth.

## Budget and Rhythm

Each 4-hour pack is structured into four 60-minute blocks, balancing rigorous paper derivations with practical systems implementation:

| Block | Purpose | Core Output |
|---|---|---|
| **Block 1** — Theory (60 min) | Learn the core mathematical concept and establish invariants | Derivations on paper, lemma proofs |
| **Block 2** — Implementation (60 min) | Model the concept through high-performance Rust example code | Type definitions, unit tests, bitwise operations |
| **Block 3** — Theory (60 min) | Connect the concept to the next structural quantum theorem | Invariant preservation proofs ($S^T J S \equiv J$) |
| **Block 4** — Verification (60 min) | Verify paper predictions against simulated outputs | Benchmarks, test suites, and reflection notes |

Take 10–15 minutes between blocks. Practice exercises are contained within the four-hour pack budget. If an investigation expands, carry it forward systematically into your custom learning path.

## Foundational Companion Sessions

| Session | Mathematical Theory | Practical Systems Output |
|---|---|---|
| [Session 1: Foundations](sessions/01-foundations/README.md) | Fields with two elements ($\mathbb{F}_2$), vector spaces, symplectic bases, linear transformations | A bit-pair operator type, memory ownership model, and unit tests |
| [Session 2: Qubits and Paulis](sessions/02-quantum-paulis/README.md) | Hilbert state vectors, measurement projection, global vs. relative phase, Pauli group, symplectic form | Single-qubit matrix derivations and a commutation checker |
| [Session 3: Cliffords and Stabilizers](sessions/03-cliffords-stabilizers/README.md) | Group conjugation, symplectic preservation, commuting generator groups, Bell states | Gate-action tests, Bell state circuit, and pure-data program representation |
| [Session 4: Measurement & Performance](sessions/04-measurement-performance/README.md) | Stabilizer measurement theorem, Gottesman-Knill polynomial scaling, batched frame sampling | CPU execution flow diagram, 64-bit word bitwise benchmarks |

Each companion session contains separate theory, homework exercises, and architectural code tours. Read the session overview first; use the companion pages alongside the corresponding packs while working.

## Scope & Progression

Begin with the foundational packs on qubits, Paulis, and Clifford circuits, then continue across the 27-pack curriculum (open systems, hardware noise, QEC, Hamiltonian symmetry & Krylov/Lanczos methods, computational mathematics, algorithms, and complexity theory) or extract custom paper study paths in **Paper to Tree**.

## Advancing Beyond the Companion Sessions

Use [your personal path](PERSONAL_PATH.md) to plan custom packs or branch from any topic in **Study Path** or **Knowledge Map**, and record derivations, predictions, code connections, and open questions directly in [Notebook](notes/session.md). Each new investigation should specify one theoretical prerequisite, one paper derivation, one testable code example, and clear criteria for completion.
