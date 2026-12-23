# crypto-lab-isogeny-atlas

## Isogeny research update — 1 November 2026

Ouyang, Wei and Xu report smoothness bounds that remove the heuristic from Wesolowski’s asymptotic p^(1/3+o(1)) endomorphism-ring algorithm. This is a theoretical result in a preprint, not demonstrated production SQIsign key recovery. It does not remove the separate memory, overhead and parallelization assumptions in concrete cost estimates, or make this toy graph search a measurement of those costs.

Source: [Ouyang, Wei and Xu, *Smoothness of Shortest Isogenies to Frobenius Conjugates*](https://eprint.iacr.org/2026/2677), received 29 October, approved 31 October 2026. Find this note in **Exhibit 3 → Problem 1 or 3 → The precise problem & its stakes**.

### Concrete costs — separate assumptions

The 30 October 2026 revision of Maher Mamah’s preprint (ePrint 2026/1821) revises concrete cost estimates for the newer isogeny-path algorithm. In the practical memory ranges studied, its expected advantage is concentrated at NIST Level I; substantial parallelization can change that comparison. These are heuristic estimates conditional on memory and parallelization assumptions, not demonstrated production SQIsign key recovery. The small graph experiments here do not measure those attack costs.

Source: [Maher Mamah, *Complexity Analysis and Security Implications of the New Isogeny-Path Algorithm*](https://eprint.iacr.org/2026/1821), revised 30 October 2026. Preprint, not a standard or a demonstrated break of SQIsign.

## What It Is

A browser atlas of the **supersingular isogeny graph** — the mathematical object
whose navigation difficulty underwrites isogeny-based post-quantum cryptography
(the family that includes SQIsign and CSIDH). The page computes a **real**
supersingular ℓ-isogeny graph over `GF(431²)`: vertices are the 37 supersingular
j-invariants, and two vertices are joined exactly when the classical modular
polynomial `Φ_ℓ(j, j′)` vanishes, for ℓ = 2 and ℓ = 3. It then presents the
**seven foremost open problems** of isogeny-based cryptography — following
Castryck, De Feo, Galbraith, Kutas, Reijnders and Wesolowski,
["The Isogeny Problems"](https://eprint.iacr.org/2026/1431) (ePrint 2026/1431) —
each drawn as a concrete structure on that graph: a path, a cycle, a walk, a
distinguished subset.

The prime is deliberately tiny (p = 431 instead of p ≈ 2²⁵⁶) so every vertex
fits on screen; the page and this README say so wherever it matters. **This is
an educational atlas, not an attack lab, a key-exchange demo, or production
crypto.**

### What is real here, and what is not

| Component | Status |
|---|---|
| `GF(431²)` field arithmetic (`fp2.ts`) | **Real**, exact (i² = −1, p ≡ 3 mod 4) |
| Modular polynomials Φ₂, Φ₃ (`modpoly.ts`) | **Real** classical integer coefficients, BigInt-exact |
| Vertex/edge discovery (`graph.ts`) | **Real** BFS with genuine polynomial factorization (square-free reduction + Cantor–Zassenhaus, seeded) |
| Supersingularity verification (`curve.ts`, tests) | **Real** independent check via Weierstrass point arithmetic and Frobenius-trace group orders |
| Self-checks shown in-page | **Real**: vertex count ⌊p/12⌋+2, Eichler mass formula, (ℓ+1)-regularity, all recomputed live |
| Path search, cycles, exact-length walks (`walk.ts`) | **Real** graph algorithms on the computed graph |
| "Hash" walk (Problem 5) | **Real** deterministic bit walk on the computed graph, CGL-inspired; the kernel-level simplifications are stated in the in-page "Model note" |
| Collision finder (Problem 7) | **Real** brute-force enumeration — feasible only because p is tiny, which is the lesson |
| The seven problem statements | Teaching **paraphrases** of the literature; the page links the paper for the experts' precise write-ups |

## Exhibits

1. **The atlas, computed — not drawn.** The graph is built live at page load by
   factoring `Φ_ℓ(j, Y)` over `GF(431²)` starting from j = 1728. Toggle 2- vs
   3-isogeny edges, inspect any vertex (curve model, conjugate, automorphisms,
   neighbors), and open the details panel for the live structural self-checks
   and the raw adjacency list. Square vertices mark the `GF(431)` "spine".
2. **Find the path — feel the hard problem.** Walk from curve to curve by hand,
   then let breadth-first search flood the graph (animated or step-by-step) and
   compare your route to the optimum. If both endpoints are the same, the walk is
   complete in zero steps. The result reports how many vertices the one-ended
   search visited. A separate table illustrates generic meet-in-the-middle work
   at larger primes.
3. **The seven open problems**, each as a structure on the graph, with
   newcomer-first text and a "precise problem & stakes" expert layer:
   path-finding · the endomorphism ring · one endomorphism · fixed-degree
   isogenies · hashing into the graph · the group-action (vectorization)
   problem · collisions and cycles. Every problem has a live widget — reveal a
   path, draw cycles, slide the exact degree, hash your own message, highlight
   the spine, find a genuine collision.

## When to Use It

- **Teaching post-quantum cryptography** — this shows the *object* isogeny
  security lives on, complementing lattice- and hash-based demos.
- **Reading the isogeny literature** — the seven problems give a map: when a
  paper says "endomorphism ring computation", you have seen it as cycles.
- **Exploring SQIsign's underlying isogeny problems**, while distinguishing
  mathematical assumptions from implementation security.
- **Do NOT use it** to generate keys, hash data, or estimate concrete security:
  it is a demo app over a 9-bit prime and does not provide hardened
  operational controls.

## Live Demo

<https://systemslibrarian.github.io/crypto-lab-isogeny-atlas/>

Toggle edge sets, inspect all 37 curves, race breadth-first search by hand,
step through the seven problems, hash a message into the graph, and brute-force
a real hash collision — everything computed in your browser.

## Provenance of the Seven Problems

The framing follows ePrint 2026/1431 ("The Isogeny Problems", Castryck, De Feo,
Galbraith, Kutas, Reijnders, Wesolowski). Paper metadata (title, authors,
abstract's "seven foremost unsolved problems" framing) was verified against
eprint.iacr.org on 2026-07-19/20; the PDF itself is behind the publisher's bot
challenge and has **not** been machine-verified line-by-line against this demo.
The titles below are therefore **this demo's labels** for seven problem areas
long studied in the open literature — each grounded in the primary sources
linked in-page — and the one-to-one mapping to the paper's own section headings
is pending verification against the paper text:

| Displayed problem | Grounding in the literature |
|---|---|
| 1. Path-Finding | Charles–Goren–Lauter 2006; De Feo, arXiv:1711.04062 |
| 2. Endomorphism Ring | Kohel 1996; EHLMP 2018; Wesolowski FOCS 2021 |
| 3. One Endomorphism | Page–Wesolowski, Eurocrypt 2024 (ePrint 2023/1399) |
| 4. Fixed-Degree Isogeny | Castryck–Decru 2022; Robert 2022 (context) |
| 5. Hashing Into the Graph | Booher et al., ePrint 2022/518 |
| 6. Group Action / Vectorization | Couveignes; CSIDH (ePrint 2018/383); Kuperberg |
| 7. Collisions / Cycles | Petit–Lauter, ePrint 2017/962; Bank et al., arXiv:1804.04063 |

All in-page problem text is paraphrase, never quotation, and is labelled as
such on the page.

## What Can Go Wrong


- **Deterministic-CSIDH fault research — 20 October 2026.** Deterministic execution can make the same secret-dependent step easier to target repeatedly. Banegas, Dimitrova and Trimoska study fault attacks on deterministic CSIDH variants and OSIDH-LD. They recover full OSIDH-LD keys in software fault simulation and separately demonstrate a targeted instruction skip on ChipWhisperer-Lite hardware. This is not complete hardware key recovery or a public-key-only mathematical break of CSIDH. The result requires targeted fault injection and output observations; it is distinct from the SIDH/SIKE mathematical break. [Banegas, Dimitrova and Trimoska, *From if to Oops: Turning a conditional into a key-recovery oracle*, ePrint 2026/2542](https://eprint.iacr.org/2026/2542), received 19 October and approved 20 October 2026. **Preprint; attack-model-conditional.** This lab does not implement the attacked variants or reproduce the fault experiment.

- **Mathematical hardness does not prevent implementation leakage.** [Kim et al., *Power Analysis on SQIsign via Ideal Reconstruction from Quaternion Leakages* (ePrint 2026/2508)](https://eprint.iacr.org/2026/2508), received 16 October and published 17 October 2026, is a **preprint** reporting key recovery from leaked intermediate values in Round-3 SQIsign signing, including partial leakage. The result is **attack-model-conditional**: it does not establish a public-key-only mathematical break of SQIsign or a break of CSIDH. This lab does not implement SQIsign or reproduce the reported power analysis.
- **Reading toy sizes as security estimates.** Every count on the page (37
  vertices, 33-curve floods, instant collisions) is honest for p = 431 and
  meaningless at p ≈ 2²⁵⁶ except through the stated scaling laws.
- **"Non-backtracking" subtleties.** At the two extra-automorphism vertices
  (j = 0, j ≡ 1728) and at multi-edges, the standard walk conventions are
  subtler than a toy can show; the page uses the usual teaching simplification
  (previous-vertex non-backtracking, parallel edges collapsed, self-loops
  skipped in walks) and renders a "Model note" beside Problems 4, 5, and 7
  saying exactly that. The corresponding semantics are pinned by unit tests.
- **Paraphrase drift.** The seven problem statements are paraphrases; the
  authoritative statements are the experts' write-ups in ePrint 2026/1431,
  linked in-page.

## Real-World Usage

- **SQIsign** (NIST post-quantum signature on-ramp; [advanced to round 3](https://csrc.nist.gov/News/2026/nist-advances-9-candidates-to-the-3rd-round-of-pqc)
  on 14 May 2026, the only isogeny-based candidate — rationale in NIST IR 8610) —
  secret keys are endomorphism rings; Problems 1–4 inform its mathematical
  assumptions, not an assurance of implementation security.
- **CSIDH and group-action protocols** — Problem 6, on the spine.
- **CGL-style expander hashes and VDF proposals** — Problems 5 and 7.

**Standards reviewed 15 November 2026:** SQIsign's round status is from NIST IR 8610 (May 2026), which closed round 2 on 14 May 2026 and selected nine third-round candidates, SQIsign the only isogeny-based one. This atlas computes a graph over GF(431²) and does not implement SQIsign, so it reproduces none of the round-3 specification's parameters or timings.

## How to Run Locally

```bash
npm install
npm run dev        # Vite dev server
npm test           # Vitest — unit tests incl. the spec KATs
npm run build      # typecheck + production build
npm run test:a11y  # Playwright: axe WCAG gate (both themes) + behavior + mobile suites (port 4329)
```

## Further reading

<!-- BEGIN GENERATED FURTHER READING -->

The research papers and specifications behind this lab: where each construction comes from, the attacks and analyses that test it, and the standards it follows. Each note says what that source adds to this lab.

- **Survey of the seven open problems.** Wouter Castryck, Luca De Feo, Steven D. Galbraith, Péter Kutas, Krijn Reijnders, Benjamin Wesolowski. The Isogeny Problems. Cryptology ePrint Archive, Paper 2026/1431, 2026. [ePrint 2026/1431](https://eprint.iacr.org/2026/1431). Collects expert write-ups of the foremost open problems of isogeny-based cryptography; Exhibit 3 follows its seven-problem framing in its own teaching paraphrase, and the paper gives the experts' precise statements.
- **Original isogeny-graph hash.** Denis X. Charles, Kristin E. Lauter, Eyal Z. Goren. Cryptographic Hash Functions from Expander Graphs. Journal of Cryptology 22(1), pp. 93–113, 2009. [doi:10.1007/s00145-007-9002-x](https://doi.org/10.1007/s00145-007-9002-x). Proposes collision-resistant hash functions built from walks on expander graphs, among them the graph of supersingular elliptic curves and their isogenies that Exhibit 1 computes; Problem 5 walks a simplified form of this hash, and a collision of the kind Problem 7 finds by brute force is what would break it.
- **Path-finding between curves over the prime field.** Christina Delfs, Steven D. Galbraith. Computing Isogenies between Supersingular Elliptic Curves over F_p. Designs, Codes and Cryptography 78(2), pp. 425–440, 2016. [doi:10.1007/s10623-014-0010-1](https://doi.org/10.1007/s10623-014-0010-1). Gives an algorithm, with its running time, for finding an isogeny between two supersingular curves defined over the prime field, the square spine vertices of Exhibit 1 and Problem 6: a path-finding attack on that subgraph, where Exhibit 2 searches the whole graph by breadth-first search.
- **Path-finding and endomorphism rings are equivalent.** Benjamin Wesolowski. The supersingular isogeny path and endomorphism ring problems are equivalent. 2021 IEEE 62nd Annual Symposium on Foundations of Computer Science (FOCS), pp. 1100–1111, 2022. [doi:10.1109/focs52979.2021.00109](https://doi.org/10.1109/focs52979.2021.00109). Proves, assuming the generalised Riemann hypothesis, that finding a path in the isogeny graph and computing a curve's endomorphism ring are equivalent problems, the link between Problems 1 and 2; its rigorous quaternion path-finding algorithm is also a cryptanalytic tool.
- **Key-recovery attack on SIDH.** Wouter Castryck, Thomas Decru. An Efficient Key Recovery Attack on SIDH. Advances in Cryptology – EUROCRYPT 2023, LNCS 14008, pp. 423–447, 2023. [doi:10.1007/978-3-031-30589-4_15](https://doi.org/10.1007/978-3-031-30589-4_15). Recovers SIDH and SIKE secret keys by using the torsion-point images those schemes publish beside a secret isogeny of fixed degree; Problem 4 explains why this broke SIDH without solving the fixed-degree problem itself.
- **Why hashing into the graph is still open.** Jeremy Booher, Ross Bowden, Javad Doliskani, Tako Boris Fouotsa, Steven D. Galbraith, Sabrina Kunzweiler, Simon-Philipp Merz, Christophe Petit, Benjamin Smith, Katherine E. Stange, Yan Bo Ti, Christelle Vincent, José Felipe Voloch, Charlotte Weitkämper, Lukas Zobernig. Failing to Hash Into Supersingular Isogeny Graphs. The Computer Journal 67(8), pp. 2702–2719, 2024. [doi:10.1093/comjnl/bxae038](https://doi.org/10.1093/comjnl/bxae038). Documents failed attempts to hash into the supersingular isogeny graph without revealing the endomorphism ring or a path to a curve of known ring, the open problem behind Problem 5, where the message walk always knows its own way back.
- **Original CSIDH group action.** Wouter Castryck, Tanja Lange, Chloe Martindale, Lorenz Panny, Joost Renes. CSIDH: An Efficient Post-Quantum Commutative Group Action. Advances in Cryptology – ASIACRYPT 2018, LNCS 11274, pp. 395–427, 2018. [doi:10.1007/978-3-030-03332-3_15](https://doi.org/10.1007/978-3-030-03332-3_15). Builds a commutative group action on supersingular curves defined over a prime field and uses it for non-interactive Diffie–Hellman key exchange; it is the group action that Problem 6 draws on the GF(431) spine.
- **Quantum hidden-shift attack.** Greg Kuperberg. A Subexponential-Time Quantum Algorithm for the Dihedral Hidden Subgroup Problem. SIAM Journal on Computing 35(1), pp. 170–188, 2005. [doi:10.1137/s0097539703436345](https://doi.org/10.1137/s0097539703436345). Solves the dihedral hidden subgroup problem, and the hidden shift problem in any finitely generated abelian group, in subexponential quantum time; Problem 6 cites it as the quantum attack that a commutative group action such as CSIDH's admits.

<!-- END GENERATED FURTHER READING -->

## Related Demos

<!-- BEGIN GENERATED RELATED DEMOS -->

- [Isogeny Gate](https://systemslibrarian.github.io/crypto-lab-isogeny-gate/)
- [Point Arithmetic](https://systemslibrarian.github.io/crypto-lab-ec-point-arithmetic/)
- [PQ Families](https://systemslibrarian.github.io/crypto-lab-pq-families/)

<!-- END GENERATED RELATED DEMOS -->

## Build & Verify

- **Vitest unit tests**, colocated in `src/`, including **17 numbered spec
  KATs**: classical CM identities for Φ₂/Φ₃ in exact integers
  (e.g. `Φ₂(1728, 66³) = 0`, `Φ₂(8000, 8000) = 0`, `Φ₃(0, −12288000) = 0`),
  the 37-vertex count, the Eichler mass formula `Σ 1/|Aut| = (p−1)/24`,
  (ℓ+1)-regularity, connectivity, Galois stability, an independent
  supersingularity verification of all 37 curves by Frobenius-trace point
  arithmetic — plus a control test proving ordinary curves *fail* it — and
  pinned walk-model semantics (self-loop and parallel-edge behavior).
- **Accessibility gate:** `@axe-core/playwright` scans the production build in
  **both themes** after driving every exhibit into its post-interaction state
  (test timeout 120 s — a full light-theme scan measures ~60 s); zero WCAG 2.1
  A/AA violations, enforced in CI before deploy.
- **Behavior suite** (separate from axe): graph-mode coherence between the
  displayed edge set and the tour (including the from-3-isogeny regression),
  exact path-edge highlight counts, all seven widgets, keyboard operation, and
  reduced-motion behavior.
- **Mobile suite** (390 × 844, touch): ≥ 24 px vertex hit targets, in-panel
  panning with no page-level horizontal overflow, and the Inspect-curve menu
  as a touch-compliant equivalent control.
- **Deploy:** GitHub Actions → Pages; unit tests, typecheck, build, and the
  full Playwright gate all block the deploy.
- **License:** MIT (see `LICENSE`).

## Performance

The whole graph — two rounds of polynomial factorization over `GF(431²)` for
37 vertices — is computed when the page loads. Exhibit 1 displays the elapsed time for that run in your browser.

---

*Part of the [Crypto Lab](https://crypto-lab.systemslibrarian.dev/) suite.*

*"So whether you eat or drink or whatever you do, do it all for the glory of God." — 1 Corinthians 10:31*

