import type { PaperReference } from '../curriculum';
import { studyPack } from '../curriculumLesson';

const DIESTEL_GRAPH_THEORY: PaperReference = {
  title: 'Graph Theory',
  authors: 'Reinhard Diestel',
  citation: 'Springer Graduate Texts in Mathematics Vol. 173 (5th ed., 2017)',
  sourceUrl: 'https://diestel-graph-theory.com/',
  relevantSections:
    'Chapters 1–5: Trees, Connectivity, Directed Acyclic Graphs, Coloring, and Algebraic Matrix Methods'
};

const SPIELMAN_SPECTRAL: PaperReference = {
  title: 'Spectral and Algebraic Graph Theory',
  authors: 'Daniel A. Spielman',
  citation: 'Yale University Lecture Notes, 2019',
  sourceUrl: 'https://cs-www.cs.yale.edu/homes/spielman/sagt/sagt.pdf',
  relevantSections:
    'Chapters 2–4: Adjacency Matrices, Graph Laplacians, Fiedler Vector, and Cheeger-style Expansion'
};

export const GRAPH_THEORY_PACK = studyPack(
  {
    id: 'graph-theory-foundations',
    title: 'Graph theory, DAGs, coloring, and spectral Laplacians',
    subtitle:
      'Trees & Handshaking, DAGs & Topological Sort, Brooks/Turán/Hall Theorems, and Algebraic Graph Laplacians',
    description:
      'Finite undirected graphs, degree-sum parity, trees, directed acyclic graphs and Kahn topological order, chromatic bounds and bipartite matching, and graph Laplacians with Fiedler connectivity.',
    color: 'slate',
    symbol: '𝒢',
    prerequisites: ['combinatorics-and-recurrences', 'logic-and-axioms', 'linear-algebra-foundations']
  },
  149,
  [
    {
      id: 'L149-graphs-trees-connectivity',
      title: 'Graphs, Trees, Handshaking Lemma, and Connectivity',
      question:
        'Why does the sum of degrees always equal twice the number of edges, and what five conditions characterize a tree?',
      prerequisites: [
        'L01-sets-maps-proofs',
        'L121-counting-bijections-pigeonhole',
        'L71-induction-recursive-arguments'
      ],
      durationMinutes: 50,
      reference: DIESTEL_GRAPH_THEORY,
      formula: {
        name: 'Handshaking lemma and Euler tree edge identity',
        expression: String.raw`\sum_{v \in V} \deg(v) = 2|E|,\qquad T\text{ a tree on } n \ge 1 \text{ vertices} \implies |E(T)| = n - 1`,
        context: 'Double counting edge incidences and exact sparsity of connected acyclic graphs'
      },
      extraFormulas: [
        {
          formulaName: 'Euler planar characteristic',
          expression: String.raw`v - e + f = 2 \quad \text{(connected planar graph with }v\text{ vertices, }e\text{ edges, }f\text{ faces)}`,
          source: DIESTEL_GRAPH_THEORY.title,
          theoremOrEquation:
            'Theorem 4.2.9: Topological invariant forcing e <= 3v - 6 on simple planar graphs'
        }
      ],
      overview:
        'Graphs encode pairwise relationships through vertices $V$ and edges $E$. Double counting edge-vertex incidences gives the Handshaking Lemma, while characterizing trees shows how minimal connectivity ($|E| = n - 1$), unique simple paths, and absence of cycles coincide.',
      theory: String.raw`### Simple graphs, walks, components, and the Handshaking Lemma

A **simple undirected graph** $G = (V, E)$ consists of a finite vertex set $V$ and an edge set $E \subseteq \binom{V}{2}$ of unordered $2$-element subsets $\{u, v\}$. Vertices $u, v$ are **adjacent** if $\{u, v\} \in E$, and the **degree** $\deg_G(v) = |\{e \in E : v \in e\}|$ counts neighbors of $v$.

:::definition Paths, Cycles, Connectivity, and Trees

1. A **walk** is a sequence $v_0, v_1, \dots, v_k$ with $\{v_{i-1}, v_i\} \in E$; a **path** has distinct vertices; a **cycle** ($k \ge 3$) closes $v_k = v_0$ with $v_0, \dots, v_{k-1}$ distinct.
2. $G$ is **connected** if every pair $u, v \in V$ is joined by a path (equivalently by a walk).
3. A **tree** is a connected acyclic graph (having no cycles); an acyclic graph is a **forest**.

:::

:::lemma Handshaking Lemma, Odd-Degree Parity, and Leaf Existence in Finite Trees

1. **Handshaking:** $\sum_{v \in V} \deg_G(v) = 2|E|$; hence the number of odd-degree vertices in any finite graph is even.
2. **Leaves in Trees:** Every finite tree $T$ on $n \ge 2$ vertices has at least two **leaves** (vertices of degree $1$).

:::proof

1. Double count incidences $I = \{(v, e) \in V \times E : v \in e\}$ (L121). Counting by vertices gives $\sum_{v \in V} \deg_G(v)$; counting by edges gives $\sum_{e \in E} 2 = 2|E|$ because every edge contains two distinct vertices. Reducing modulo $2$ leaves $\sum_{v : \deg(v)\text{ odd}} 1 \equiv 0 \pmod 2$.
2. Let $P = v_0 v_1 \cdots v_k$ be a longest path in $T$. Because $n \ge 2$ and $T$ is connected, $k \ge 1$. Consider neighbors of $v_0$: if $v_0$ had any neighbor $w \notin \{v_1, \dots, v_k\}$, then $w v_0 v_1 \cdots v_k$ would be a strictly longer path; if $v_0$ had neighbor $v_j$ ($j \ge 2$), then $v_0 v_1 \cdots v_j v_0$ would form a cycle, contradicting acyclicity of $T$. Hence $v_0$'s unique neighbor is $v_1$, so $\deg_T(v_0) = 1$, and symmetrically $\deg_T(v_k) = 1$ with $v_0 \ne v_k$. $\square$

:::

:::

:::theorem Five Equivalent Characterizations of a Tree

For a finite graph $T = (V, E)$ with $|V| = n \ge 1$, the following are equivalent:
1. $T$ is a tree (connected and acyclic).
2. For every $u, v \in V$, there is a **unique** path between $u$ and $v$ in $T$.
3. $T$ is connected and $|E| = n - 1$.
4. $T$ is acyclic and $|E| = n - 1$.
5. $T$ is maximally acyclic (adding any non-edge creates a cycle).

:::proof

- $(1 \Rightarrow 2)$: Connectedness supplies a path between $u$ and $v$. If two distinct $u$–$v$ paths $P_1 \ne P_2$ existed, consider the first vertex $x$ where $P_2$ diverges from $P_1$, and the next vertex $y$ where $P_2$ rejoins $P_1$; the segments of $P_1$ and $P_2$ between $x$ and $y$ form a cycle, contradicting acyclicity.
- $(1 \Rightarrow 3)$: Induct on $n \ge 1$ (L71). For $n = 1$, $|E| = 0 = 1 - 1$. For $n \ge 2$, Lemma 2 gives a leaf $v$ ($\deg_T(v) = 1$). Deleting $v$ and its unique incident edge leaves $T - v$ connected (no shortest path between other vertices passes through a degree-$1$ vertex) and acyclic on $n - 1$ vertices; by IH, $|E(T - v)| = n - 2$, so $|E(T)| = n - 1$.
- $(3 \Rightarrow 1)$: Let $T$ be connected with $n - 1$ edges. While $T$ contains a cycle, remove an edge from that cycle; connectivity is preserved because the remaining arc replaces the deleted edge. We obtain a connected acyclic subgraph $T'$ (hence a tree) on $n$ vertices, which by $(1 \Rightarrow 3)$ must have $n - 1$ edges—so zero edges could have been removed and $T$ was already acyclic.
- $(4 \Rightarrow 1)$: Let $T$ be acyclic with $n - 1$ edges and $c \ge 1$ connected components $C_1, \dots, C_c$, each a tree of size $n_i$. Summing $(1 \Rightarrow 3)$ across components gives $n - 1 = |E| = \sum_{i=1}^c (n_i - 1) = n - c \implies c = 1$, so $T$ is connected.
- $(2 \Rightarrow 5)$ and $(5 \Rightarrow 1)$: If $T$ has unique $u$–$v$ paths, $T$ is connected and acyclic (otherwise a cycle contains two $u$–$v$ paths), and adding edge $\{u, v\}$ closes the unique $u$–$v$ path into a cycle. Conversely, if $T$ is maximally acyclic and $u, v$ were disconnected, adding $\{u, v\}$ could not create a cycle, contradiction. $\square$

:::

:::`,
      example: String.raw`### Every connected graph has a spanning tree and Euler planar bound

If $G = (V, E)$ is connected, deleting one edge from any cycle preserves connectivity until no cycles remain, yielding a **spanning tree** of $n - 1$ edges. In a connected simple planar graph ($n \ge 3$) embedded without crossings into $f$ faces, every face boundary has length $\ge 3$, so double counting face-edge incidences gives $3f \le 2e$. Combining with Euler's formula $n - e + f = 2$ (proved by induction on cycles/faces from the tree base case $n - (n-1) + 1 = 2$) yields $e \le 3n - 6$—immediately proving $K_5$ ($n=5, e=10 > 9$) is non-planar!`,
      exercise: String.raw`Write formal proofs for the following three core results in structural graph theory.

**Exercise 1 — Minimum Degree $\ge 2$ Forces a Cycle.**
Prove cleanly that if every vertex in a finite nonempty graph $G = (V, E)$ satisfies $\deg_G(v) \ge 2$, then $G$ contains a cycle of length at least $\delta(G) + 1$ (where $\delta(G) = \min_v \deg_G(v) \ge 2$).

:::hint
Inspect a longest simple path $P = v_0 v_1 \cdots v_k$ in $G$. Where must all $\deg_G(v_0) \ge \delta(G)$ neighbors of $v_0$ lie?
:::

:::solution
**Formal Proof.**
Let $P = v_0 v_1 \cdots v_k$ be a path in $G$ of maximum possible length $k$. Suppose $v_0$ had a neighbor $w \notin \{v_1, \dots, v_k\}$: since $w \ne v_0$ (simple graph), $w v_0 v_1 \cdots v_k$ would be a path of length $k + 1$, contradicting maximality of $k$. Therefore every neighbor of $v_0$ lies in $\{v_1, \dots, v_k\}$.
Let $j = \max\{i \in \{1, \dots, k\} : \{v_0, v_i\} \in E\}$. Since all $\deg_G(v_0)$ neighbors of $v_0$ lie in $\{v_1, \dots, v_j\}$, we must have $j \ge \deg_G(v_0) \ge \delta(G) \ge 2$. Then $v_0 v_1 \cdots v_j v_0$ is a closed walk whose vertices $v_0, \dots, v_j$ are distinct and of length $j + 1 \ge \delta(G) + 1 \ge 3$, hence a cycle of length $\ge \delta(G) + 1$. $\square$
:::

**Exercise 2 — Characterization of Bipartite Graphs by Odd Cycles.**
A graph $G = (V, E)$ is **bipartite** if $V = A \sqcup B$ with every edge joining $A$ to $B$. Prove rigorously that $G$ is bipartite if and only if $G$ contains no cycle of odd length.

:::hint
$(\Rightarrow)$ alternates between $A$ and $B$ along a cycle. For $(\Leftarrow)$, pick a root $r$ in each connected component, run breadth-first distance $d(r, v)$, and place even-distance vertices in $A$ and odd-distance vertices in $B$; show an edge inside $A$ or inside $B$ creates an odd cycle!
:::

:::solution
**Formal Proof.**
($\Rightarrow$) Suppose $V = A \sqcup B$ is a bipartition and $v_0 v_1 \cdots v_{k-1} v_0$ is a cycle. Without loss of generality $v_0 \in A$. By induction on $i$ (L71), $v_i \in A$ for even $i$ and $v_i \in B$ for odd $i$. Since $\{v_{k-1}, v_0\} \in E$ and $v_0 \in A$, we must have $v_{k-1} \in B$, forcing $k - 1$ to be odd, hence $k$ is even. No odd cycle exists.

($\Leftarrow$) Suppose $G$ has no odd cycle. Color each connected component independently: pick a root $r$ and define $d(v)$ as the minimum length of a path from $r$ to $v$. Put $A = \{v : d(v)\text{ is even}\}$ and $B = \{v : d(v)\text{ is odd}\}$. Suppose for contradiction that an edge $\{u, v\} \in E$ connects two vertices of the same parity $d(u) \equiv d(v) \pmod 2$. Take shortest paths $P_u$ (length $d(u)$) and $P_v$ (length $d(v)$) from $r$ to $u$ and $v$, and choose the vertex $w \in P_u \cap P_v$ that maximizes $d(w)$ (such a $w$ exists because $r \in P_u \cap P_v$). Since prefixes of shortest paths are shortest paths, the $r \to w$ prefix in both $P_u$ and $P_v$ has length $d(w)$, so subtracting $d(w)$ from $d(u)$ and $d(v)$ gives suffix lengths $d(u) - d(w)$ and $d(v) - d(w)$, whose sum plus $1$ is
$$
(d(u) - d(w)) + (d(v) - d(w)) + 1 = d(u) + d(v) - 2d(w) + 1 \equiv d(u) + d(v) + 1 \equiv 1 \pmod 2.
$$
By choice of $w$ maximizing $d(w)$ on $P_u \cap P_v$, no vertex strictly after $w$ on $P_u$ can lie on $P_v$ (any strictly later vertex has distance strictly greater than $d(w)$). Therefore the $w \to u$ suffix of $P_u$, the edge $\{u, v\}$, and the $v \to w$ suffix of $P_v$ meet only at $w$, forming a simple odd cycle—contradiction! Hence every edge crosses between $A$ and $B$. $\square$
:::

**Exercise 3 — Every $n$-Vertex Graph With $\ge n$ Edges Contains a Cycle (and Cut-Edge Characterization).**
Prove two facts cleanly:
(a) Every graph $G$ on $n \ge 1$ vertices with $|E| \ge n$ contains a cycle.
(b) An edge $e \in E$ is a **bridge** (its deletion increases the number of connected components) if and only if $e$ does *not* belong to any cycle in $G$.

:::hint
In (a), apply Theorem (4 => 1) componentwise: an acyclic graph with $c \ge 1$ components has $|E| = n - c \le n - 1$. In (b), inspect a cycle containing $e = \{u, v\}$ vs. separating the component of $G - e$.
:::

:::solution
**Formal Proof.**
(a) Suppose for contradiction that $G$ is acyclic (a forest) with $c \ge 1$ connected components $C_1, \dots, C_c$. Each component $C_i$ is a tree on $n_i = |C_i|$ vertices, so $|E(C_i)| = n_i - 1$ by Theorem 3. Summing gives
$$
|E(G)| = \sum_{i=1}^c (n_i - 1) = n - c \le n - 1 < n,
$$
contradicting $|E(G)| \ge n$. Thus $G$ must contain a cycle.

(b) Let $e = \{u, v\} \in E$. ($\Rightarrow$) Suppose $e$ belongs to a cycle $C$; then $C - e$ gives an alternative $u$–$v$ path in $G - e$. Any walk in $G$ using $e$ can replace $e$ with $C - e$, so all vertex pairs remain connected in the same components, proving $e$ is not a bridge.
($\Leftarrow$) Suppose $e = \{u, v\}$ is not a bridge, so $u$ and $v$ remain in the same connected component of $G - e$. Thus there is a simple path $P$ from $u$ to $v$ in $G - e$. Adjoining the edge $e = \{v, u\}$ closes $P$ into a simple cycle containing $e$. $\square$
:::`,
      reflectionPrompts: [
        'In Exercise 2, why was choosing the common vertex w maximizing d(w) the exact trick needed to keep the two path tails disjoint?',
        'Why does knowing a tree has n - 1 edges force any dense planar graph to satisfy e <= 3n - 6?'
      ]
    },
    {
      id: 'L150-digraphs-dags-topological-sort',
      title: 'Directed Graphs, DAGs, Topological Sorting, and Condensation',
      question:
        'Why does every finite directed acyclic graph admit a prerequisite-respecting linear order, and how do cycles collapse into a DAG of strongly connected components?',
      prerequisites: [
        'L149-graphs-trees-connectivity',
        'L116-relations-equivalence-orders',
        'L72-invariants-termination'
      ],
      durationMinutes: 55,
      reference: DIESTEL_GRAPH_THEORY,
      formula: {
        name: 'DAG topological characterization and SCC quotient',
        expression: String.raw`D\text{ is a DAG} \iff D\text{ has a topological ordering } (v_1,\dots,v_n)\text{ with }(v_i\to v_j)\implies i < j`,
        context: 'Exact equivalence between directed acyclicity and prerequisite-first linear sequencing'
      },
      extraFormulas: [
        {
          formulaName: 'Kahn invariant and handshaking in digraphs',
          expression: String.raw`\sum_{v \in V} \deg^-(v) = \sum_{v \in V} \deg^+(v) = |A|`,
          source: DIESTEL_GRAPH_THEORY.title,
          theoremOrEquation: 'Chapter 1: Directed arc sum and source-peeling invariant'
        }
      ],
      overview: String.raw`Replacing undirected edges by ordered arcs $(u, v) \in A$ turns graphs into directed graphs (modeling prerequisites, causal circuits, and state transitions). A directed graph is a DAG iff it admits a topological sort, which Kahn’s algorithm computes via induction on sources ($\deg^-(v) = 0$). General digraphs decompose uniquely into an equivalence relation of mutually reachable strongly connected components whose quotient graph is always a DAG.`,
      theory: String.raw`### Directed graphs, reachability, and DAGs

A **directed graph (digraph)** $D = (V, A)$ has finite vertices $V$ and directed arcs $A \subseteq V \times V$. For $v \in V$, $\deg^-(v) = |\{u : (u, v) \in A\}|$ is its **in-degree** (prerequisites) and $\deg^+(v) = |\{w : (v, w) \in A\}|$ is its **out-degree** (dependents).

:::definition Directed Acyclic Graphs (DAGs), Topological Orders, and Strong Components

1. A **directed cycle** ($k \ge 1$) is a closed directed walk $v_0 \to v_1 \to \cdots \to v_k = v_0$. A digraph with no directed cycles is a **DAG**.
2. A **topological ordering** of $D = (V, A)$ ($|V| = n$) is a bijection $\pi : V \to \{1, \dots, n\}$ (equivalently a linear order $v_1, \dots, v_n$) such that every arc $(u, v) \in A$ satisfies $\pi(u) < \pi(v)$.
3. Two vertices $u, v \in V$ are **mutually reachable** ($u \leftrightarrow v$) if there exist directed walks from $u$ to $v$ and from $v$ to $u$.

:::

:::lemma Source Existence in Every Nonempty Finite DAG

Every finite nonempty DAG $D = (V, A)$ contains at least one **source** (vertex with $\deg^-(v) = 0$) and at least one **sink** (vertex with $\deg^+(v) = 0$).

:::proof

Suppose for contradiction that $\deg^-(v) \ge 1$ for every $v \in V$. Start at any $v_0 \in V$ and construct an infinite backward walk $\cdots \to v_2 \to v_1 \to v_0$ by repeatedly choosing an incoming predecessor $(v_{k+1}, v_k) \in A$. Because $V$ is finite ($|V| = n$), by the Pigeonhole Principle (L121) among $v_0, v_1, \dots, v_n$ some vertex repeats: $v_i = v_j$ with $0 \le i < j \le n$. Then $v_j \to v_{j-1} \to \cdots \to v_i = v_j$ is a directed cycle, contradicting acyclicity of $D$. Reversing arcs symmetrically gives a sink. $\square$

:::

:::

:::theorem Characterization of DAGs (Kahn’s Theorem) and SCC Condensation

1. **Topological Equivalence:** A finite digraph $D = (V, A)$ is a DAG if and only if $D$ admits a topological ordering.
2. **Condensation DAG:** Mutual reachability $\leftrightarrow$ is an equivalence relation on $V$ (L116). The **strongly connected components (SCCs)** $C_1, \dots, C_m$ partition $V$, and contracting each $C_i$ to a single vertex produces the **condensation digraph** $D^{\text{SCC}}$ (with arc $C_i \to C_j$, $i \ne j$, whenever some $u \in C_i, v \in C_j$ has $(u, v) \in A$), which is always a DAG.

:::proof

1. ($\Leftarrow$) Suppose $\pi : V \to \{1, \dots, n\}$ is a topological ordering and suppose for contradiction $D$ had a directed cycle $w_0 \to w_1 \to \cdots \to w_k = w_0$. Then $\pi(w_0) < \pi(w_1) < \cdots < \pi(w_k) = \pi(w_0)$, impossible.
($\Rightarrow$) Induct on $n = |V|$ (L71–L72). If $n = 0$ (or $1$), trivial. For $n \ge 1$, Lemma 1 supplies a source $s \in V$ ($\deg^-(s) = 0$). Removing $s$ leaves $D - s$, which remains a DAG on $n - 1$ vertices; by the induction hypothesis, $D - s$ has a topological ordering $v_2, \dots, v_n$. Prepending $v_1 = s$ preserves all arc constraints because $s$ has no incoming arcs ($u \to s$ cannot occur), and all outgoing arcs from $s$ go to $\{v_2, \dots, v_n\}$ with indices $> 1$.
2. Reflexivity (walk of length $0$), symmetry ($u \leftrightarrow v$ is symmetric), and transitivity (concatenating directed walks $u \rightsquigarrow v \rightsquigarrow w$ and $w \rightsquigarrow v \rightsquigarrow u$) confirm $\leftrightarrow$ is an equivalence relation partitioning $V$ into SCCs (L116). If $D^{\text{SCC}}$ contained a cycle $C_{i_0} \to C_{i_1} \to \cdots \to C_{i_k} = C_{i_0}$ ($k \ge 2$), concatenating witness arcs with internal walks inside each $C_{i_r}$ would place every $x \in C_{i_0}$ and $y \in C_{i_1}$ in mutual reachability ($x \leftrightarrow y$), forcing $C_{i_0} = C_{i_1}$, contradiction. $\square$

:::

:::`,
      example: String.raw`### Unique topological ordering characterizes Hamiltonian paths in DAGs

A DAG can have many topological orderings (for instance, an edgeless graph on $n$ vertices has $n!$). Conversely, when is a topological ordering $(v_1, \dots, v_n)$ *unique*? Precisely when every consecutive pair has an arc $(v_i, v_{i+1}) \in A$ ($1 \le i < n$): if $(v_i, v_{i+1}) \notin A$, swapping $v_i$ and $v_{i+1}$ leaves every arc constraint intact, creating a second valid topological ordering; conversely, if all $(v_i, v_{i+1}) \in A$, then $\pi(v_1) < \pi(v_2) < \cdots < \pi(v_n)$ forces $\pi$ uniquely!`,
      exercise: String.raw`Complete three formal proofs on digraphs, DAGs, and tournaments.

**Exercise 1 — Directed Walk Reachability Induces a Preorder and Partial Order on Condensation.**
For $u, v \in V$, write $u \rightsquigarrow v$ if there is a directed walk from $u$ to $v$. Prove rigorously using L116 definitions that $\rightsquigarrow$ is a preorder (reflexive and transitive), that $u \leftrightarrow v \iff (u \rightsquigarrow v \land v \rightsquigarrow u)$ is an equivalence relation, and that $u \rightsquigarrow v$ induces a well-defined partial order on $D^{\text{SCC}}$.

:::hint
Verify antisymmetry on quotient classes $[u], [v]$: $[u] \le [v]$ and $[v] \le [u] \implies u \rightsquigarrow v$ and $v \rightsquigarrow u \implies [u] = [v]$.
:::

:::solution
**Formal Proof.**
1. *Preorder:* For any $u \in V$, the zero-step walk gives $u \rightsquigarrow u$ (reflexive). If $u \rightsquigarrow v$ via walk $W_1$ and $v \rightsquigarrow w$ via $W_2$, concatenating $W_1$ and $W_2$ at $v$ yields a walk from $u$ to $w$, so $u \rightsquigarrow w$ (transitive).
2. *Equivalence relation:* Define $u \leftrightarrow v$ iff $u \rightsquigarrow v \land v \rightsquigarrow u$. Reflexivity and transitivity follow immediately from those of $\rightsquigarrow$, and $u \rightsquigarrow v \land v \rightsquigarrow u$ is visibly symmetric.
3. *Quotient partial order:* Define $[u] \preceq [v]$ on equivalence classes $V / {\leftrightarrow}$ iff $u \rightsquigarrow v$. Well-definedness: if $u' \in [u]$ and $v' \in [v]$, then $u' \rightsquigarrow u \rightsquigarrow v \rightsquigarrow v'$. Reflexivity and transitivity inherit directly from $\rightsquigarrow$. Finally, for antisymmetry: if $[u] \preceq [v]$ and $[v] \preceq [u]$, then $u \rightsquigarrow v$ and $v \rightsquigarrow u$, so $u \leftrightarrow v$ and thus $[u] = [v]$. $\square$
:::

**Exercise 2 — Kahn’s Algorithm Loop Invariant and Correctness.**
Consider Kahn's algorithm: maintain active subgraph $D'$, queue $Q = \{v \in V(D') : \deg^-_{D'}(v) = 0\}$, and output list $L$. At each step, pop $u \in Q$, append $u$ to $L$, delete $u$ and its outgoing arcs from $D'$, and push any neighbor whose in-degree in $D'$ drops to $0$. Prove via an explicit loop invariant (L72) that $|L| = |V|$ upon termination if and only if $D$ is a DAG, and when it holds, $L$ is a valid topological sort.

:::hint
State the invariant on $L$ and $D'$: (i) $L$ contains vertices already placed before all remaining vertices of $D'$, and (ii) no arc enters $L$ from $D'$ nor violates topological order inside $L$. Deduce that if termination occurs with $V(D') \ne \varnothing$, every remaining vertex has $\deg^-_{D'}(v) \ge 1$, yielding a directed cycle!
:::

:::solution
**Formal Proof.**
Maintain the invariant after each iteration:
(I1) $V = L \sqcup V(D')$ as a disjoint set partition;
(I2) Every arc $(x, y) \in A$ with $x, y \in L$ satisfies $x$ precedes $y$ in $L$;
(I3) No arc goes from $V(D')$ to $L$, and every vertex in $Q$ has $\deg^-_{D'}(v) = 0$.

Initially $L = \varnothing, D' = D$, trivially satisfying (I1)–(I3). When $u \in Q$ is popped and moved from $D'$ to the end of $L$: every $x \in L_{\text{old}}$ precedes $u$ (and if $(x, u) \in A$, $x$ precedes $u$ in $L_{\text{new}}$). Because $\deg^-_{D'}(u) = 0$ prior to removal, NO vertex in $V(D')$ has an arc into $u$, preserving (I2) and (I3). Since $|V(D')|$ decreases by $1$ per step, the loop terminates in at most $|V|$ iterations (L72).
At termination ($Q = \varnothing$):
- If $|L| = |V|$, then $V(D') = \varnothing$, so by (I2) every arc goes forward in $L$, proving $L$ is a topological ordering and hence $D$ is a DAG (Theorem 1).
- If $|L| < |V|$, then $V(D') \ne \varnothing$, yet $Q = \varnothing$, meaning every $v \in V(D')$ has $\deg^-_{D'}(v) \ge 1$. Walking backward inside $D'$ produces a directed cycle by Pigeonhole (Lemma 1), so $D$ is not a DAG. $\square$
:::

**Exercise 3 — Rédei’s Theorem (Hamiltonian Directed Path in Every Tournament).**
A **tournament** on $n$ vertices is a digraph obtained by orienting every unordered pair $\{u, v\} \in \binom{V}{2}$ with exactly one arc ($u \to v$ or $v \to u$). Prove by strong induction on $n \ge 1$ that every tournament has a directed Hamiltonian path (visiting all $n$ vertices cleanly).

:::hint
Induct on $n$: insert $v_n$ into an existing directed path $v_1 \to v_2 \to \cdots \to v_{n-1}$ by finding the first $i$ where $v_n \to v_i$! What if no such $i$ exists, or if $i = 1$?
:::

:::solution
**Formal Proof.**
Base case $n = 1$: the trivial $1$-vertex path $(v_1)$ visits every vertex.
Inductive step ($n \ge 2$): Assume true for $n - 1$. Pick an arbitrary vertex $w \in V$. By the induction hypothesis on $T - w$, there is a directed Hamiltonian path $v_1 \to v_2 \to \cdots \to v_{n-1}$ covering $V \setminus \{w\}$.
- Case 1 ($w \to v_1$): Prepend $w$ to get $w \to v_1 \to v_2 \to \cdots \to v_{n-1}$.
- Case 2 ($v_{n-1} \to w$): Append $w$ to get $v_1 \to v_2 \to \cdots \to v_{n-1} \to w$.
- Case 3 (neither Case 1 nor Case 2): Since $T$ is a tournament, $v_1 \to w$ and $w \to v_{n-1}$. Consider the largest index $i \in \{1, \dots, n-2\}$ such that $v_i \to w$ (nonempty since $i = 1$ satisfies it). Because $i$ is maximal and $w \to v_{n-1}$, the next index $i + 1$ must satisfy $w \to v_{i+1}$. Inserting $w$ between $v_i$ and $v_{i+1}$ produces the directed Hamiltonian path
$$
v_1 \to \cdots \to v_i \to w \to v_{i+1} \to \cdots \to v_{n-1}. \quad \square
$$
:::`,
      reflectionPrompts: [
        'Why is Exercise 1/Theorem 2 the exact mathematical guarantee behind topological scheduling of a prerequisite DAG?',
        'In Kahn’s algorithm (Exercise 2), why can cycles never be peeled down to in-degree zero?'
      ]
    },
    {
      id: 'L151-graph-coloring-cliques',
      title: 'Graph Coloring, Turán’s Theorem, and Hall’s Marriage Theorem',
      question:
        'How many colors suffice to separate adjacent vertices, how dense can triangle-free graphs be, and when does a bipartite graph admit a complete matching?',
      prerequisites: ['L149-graphs-trees-connectivity', 'L121-counting-bijections-pigeonhole'],
      durationMinutes: 55,
      reference: DIESTEL_GRAPH_THEORY,
      formula: {
        name: 'Greedy chromatic bound, Mantel bound, and Hall matching criterion',
        expression: String.raw`\chi(G) \le \Delta(G) + 1,\qquad e(K_3\text{-free}) \le \lfloor n^2/4\rfloor,\qquad (\forall S \subseteq A,\; |N(S)| \ge |S|) \iff \exists\text{ matching covering }A`,
        context: 'Exact coloring upper bound, extremal edge density, and augmenting-path characterization'
      },
      extraFormulas: [
        {
          formulaName: 'Clique lower bound and six-color planar bound',
          expression: String.raw`\omega(G) \le \chi(G),\qquad G\text{ planar} \implies \delta(G) \le 5 \implies \chi(G) \le 6`,
          source: DIESTEL_GRAPH_THEORY.title,
          theoremOrEquation: 'Chapter 5: Degeneracy-based coloring and five-colorable vertex removal'
        }
      ],
      overview: String.raw`Three cornerstones of extremal and structural combinatorics meet on finite graphs: vertex coloring ($\chi(G)$, coloring commuting measurement observables without conflict!), Mantel/Turán extremal bounds (maximum edges avoiding cliques $K_{r+1}$), and Hall’s Marriage Theorem giving necessary and sufficient expansion conditions for bipartite matchings.`,
      theory: String.raw`### Chromatic number, greedy coloring, and degeneracy

A **proper $k$-coloring** of $G = (V, E)$ is a map $c : V \to \{1, \dots, k\}$ such that $\{u, v\} \in E \implies c(u) \ne c(v)$. Each color class $c^{-1}(j)$ is an **independent set** (no edges inside it), while a **clique** is a subset of pairwise adjacent vertices.

:::definition Chromatic Number, Clique Number, and Bipartite Matching

1. The **chromatic number** $\chi(G)$ is the minimum $k$ permitting a proper $k$-coloring; the **clique number** $\omega(G)$ is the maximum size of a clique in $G$. Always $\omega(G) \le \chi(G)$ (clique vertices take distinct colors), and $\chi(G) \ge |V|/\alpha(G)$ where $\alpha(G)$ is the maximum independent set size.
2. In a bipartite graph $G = (A \sqcup B, E)$, a **matching** $M \subseteq E$ is a set of pairwise disjoint edges; $M$ **covers $A$** if every $a \in A$ meets an edge of $M$. For $S \subseteq A$, $N(S) = \{b \in B : \exists a \in S,\, \{a, b\} \in E\}$.

:::

:::lemma Greedy Coloring Bound ($\chi \le \Delta + 1$) and Degeneracy Bound

1. Every finite graph $G$ with maximum degree $\Delta(G) = \max_{v \in V} \deg_G(v)$ satisfies $\chi(G) \le \Delta(G) + 1$.
2. More generally, if every induced subgraph $H \subseteq G$ has minimum degree $\delta(H) \le d$ ($d$-degenerate), then $\chi(G) \le d + 1$.

:::proof

1. Ordering $V = (v_1, \dots, v_n)$ arbitrarily, color greedily: when coloring $v_i$, at most $\deg_G(v_i) \le \Delta(G)$ neighbors among $\{v_1, \dots, v_{i-1}\}$ already have colors, leaving at least one free color in $\{1, \dots, \Delta(G) + 1\}$ by Pigeonhole (L121).
2. Induct on $n = |V|$ (L71): pick $v_n$ with $\deg_G(v_n) \le d$ (possible since $G$ itself is an induced subgraph of $G$). Properly $(d+1)$-color $G - v_n$ by the induction hypothesis; since $v_n$ has at most $d$ neighbors, at least one of the $d + 1$ colors stays unused on $N(v_n)$ and can be assigned to $v_n$. $\square$

:::

:::

:::theorem Mantel’s Theorem (and Hall’s Marriage Theorem)

1. **Mantel's Theorem:** Every triangle-free ($K_3$-free) graph $G = (V, E)$ on $n$ vertices has $|E| \le \lfloor n^2 / 4 \rfloor$, with equality uniquely realized by the complete bipartite graph $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$.
2. **Hall's Marriage Theorem:** A finite bipartite graph $G = (A \sqcup B, E)$ has a matching covering $A$ if and only if
$$
|N(S)| \ge |S| \qquad \text{for every subset } S \subseteq A.
$$

:::proof

1. Let $G$ be $K_3$-free. For every edge $\{u, v\} \in E$, $u$ and $v$ have *no common neighbor*, so $\deg(u) + \deg(v) \le n$ (since $N(u) \cap N(v) = \varnothing \implies |N(u) \cup N(v)| = \deg(u) + \deg(v) \le n$). Summing over all $\{u, v\} \in E$ counts each $\deg(x)$ inside edges $\deg(x)$ times on the left:
$$
\sum_{x \in V} \deg(x)^2 = \sum_{\{u, v\} \in E} (\deg(u) + \deg(v)) \le n |E|.
$$
By Cauchy–Schwarz on $(\deg(x))_{x \in V}$ and Handshaking (L149):
$$
\frac{4|E|^2}{n} = \frac{1}{n}\left(\sum_{x \in V} \deg(x)\right)^2 \le \sum_{x \in V} \deg(x)^2 \le n|E| \implies |E| \le \frac{n^2}{4}.
$$
Since $|E|$ is an integer, $|E| \le \lfloor n^2/4 \rfloor$. Alternatively (for uniqueness too), take a vertex $u$ of maximum degree $d = \Delta(G)$; its independent neighborhood $I = N(u)$ satisfies every edge has at least one endpoint in $V \setminus I$, whose vertices each have degree $\le d$, giving $|E| \le \sum_{v \notin I} \deg(v) \le (n - d)d \le \lfloor n^2/4 \rfloor$ with equality forcing $I = A$ and $V \setminus I = B$ balanced bipartite!
2. ($\Rightarrow$) Every matching covering $A$ maps elements of $S$ injectively into $N(S)$, so $|S| \le |N(S)|$.
($\Leftarrow$) Induct on $|A|$ (L71). Base case $|A| = 0$ is vacuous, $|A| = 1$ needs $|N(\{a\})| \ge 1$. For $|A| \ge 2$:
- *Case 1:* Every nonempty proper subset $S \subsetneq A$ has strict slack $|N(S)| \ge |S| + 1$. Pick any $a_0 \in A$ and match it to any neighbor $b_0 \in N(a_0)$ (possible since $|N(\{a_0\})| \ge 1$). In $G' = G - \{a_0, b_0\}$, every $S \subseteq A \setminus \{a_0\}$ loses at most $b_0$, so $|N_{G'}(S)| \ge |N_G(S)| - 1 \ge |S|$. By IH, $G'$ has a matching covering $A \setminus \{a_0\}$, which together with $\{a_0, b_0\}$ covers $A$.
- *Case 2:* Some nonempty proper subset $S \subsetneq A$ is *tight*: $|N(S)| = |S|$. By IH applied to $G[S \cup N(S)]$, there is a matching $M_1$ matching $S$ bijectively onto $N(S)$. Now inspect $G_2 = G - (S \cup N(S))$ with left side $A \setminus S$. For any $T \subseteq A \setminus S$, look at $S \cup T \subseteq A$: Hall on $G$ gives $|N_G(S \cup T)| \ge |S \cup T| = |S| + |T|$. Since $N_G(S \cup T) = N(S) \sqcup N_{G_2}(T)$ and $|N(S)| = |S|$, subtracting $|S|$ yields $|N_{G_2}(T)| \ge |T|$. By IH on $G_2$, there is a matching $M_2$ covering $A \setminus S$; $M_1 \cup M_2$ covers $A$! $\square$

:::

:::`,
      example: String.raw`### Every simple planar graph is 6-colorable (and 5-colorable)

For any connected simple planar graph ($n \ge 3$), Euler's formula gives $|E| \le 3n - 6$ (and disconnected graphs satisfy it componentwise or vacuously on small components). By the Handshaking Lemma (L149), the average degree satisfies $\frac{1}{n}\sum_v \deg(v) = \frac{2|E|}{n} \le 6 - \frac{12}{n} < 6$, forcing $\delta(G) \le 5$ in every planar graph and every planar induced subgraph ($5$-degenerate!). Lemma 2 immediately proves $\chi(G) \le 6$ (and swapping two alternating colors along Kempe chains upgrades $6$ to $5$; Appel–Haken proved $4$).`,
      exercise: String.raw`Complete three formal proofs in graph coloring, extremal density, and bipartite matchings.

**Exercise 1 — Tightness Gap Between Clique Number and Chromatic Number (Mycielski 4-Chromatic Triangle-Free Graph).**
Define the **Grötzsch graph** $M_4$ on $11$ vertices: start with a $5$-cycle $C_5 = (v_0, v_1, v_2, v_3, v_4)$ (indices mod $5$), add five vertices $u_0, \dots, u_4$ where each $u_i$ connects to the two neighbors $v_{i-1}, v_{i+1}$ of $v_i$ on $C_5$, and add an apex $w$ connected to all $u_0, \dots, u_4$.
Prove rigorously that $M_4$ is triangle-free ($\omega(M_4) = 2$), yet $\chi(M_4) = 4$.

:::hint
To prove $K_3$-free, check $w$ sees independent set $\{u_i\}$, while $N(u_i) \cap C_5 = \{v_{i-1}, v_{i+1}\}$ has no edge between $v_{i-1}$ and $v_{i+1}$. For $\chi(M_4) \ge 4$, assume a proper $3$-coloring $c : V \to \{1, 2, 3\}$ exists: WLOG $c(w) = 3$, forcing $c(u_i) \in \{1, 2\}$, and recolor every $v_i$ having $c(v_i) = 3$ with $c(u_i)$ to contradict $\chi(C_5) = 3$.
:::

:::solution
**Formal Proof.**
1. *Triangle-free:* First, $C_5$ is triangle-free. Vertex $w$ is adjacent only to $U = \{u_0, \dots, u_4\}$, which has no internal edges, so $w$ lies in no triangle. Every edge not touching $w$ either lies inside $C_5$ or joins some $u_i$ to $N(u_i) \cap C_5 = \{v_{i-1}, v_{i+1}\}$; since $v_{i-1}$ and $v_{i+1}$ are at distance $2$ on $C_5$, $\{v_{i-1}, v_{i+1}\} \notin E$, and $u_i$ has no edge to any other $u_j$. Hence $M_4$ contains no $K_3$ ($\omega(M_4) = 2$).
2. *Not 3-colorable:* Suppose for contradiction that $c : V(M_4) \to \{1, 2, 3\}$ is a proper $3$-coloring. Without loss of generality $c(w) = 3$, forcing $c(u_i) \in \{1, 2\}$ for all $i \in \{0, \dots, 4\}$. Now define a new coloring $c'$ of $C_5$ alone by setting
$$
c'(v_i) = \begin{cases} c(v_i) & \text{if } c(v_i) \in \{1, 2\}, \\ c(u_i) & \text{if } c(v_i) = 3. \end{cases}
$$
We claim $c'$ is a proper **$2$-coloring** of $C_5$ using only $\{1, 2\}$! Check any edge $\{v_i, v_{i+1}\}$ of $C_5$:
- If neither uses color $3$ under $c$, $c'(v_i) = c(v_i) \ne c(v_{i+1}) = c'(v_{i+1})$.
- If $c(v_i) = 3$, then $c(v_{i+1}) \in \{1, 2\}$ (as edge $\{v_i, v_{i+1}\}$ is proper), so $c'(v_{i+1}) = c(v_{i+1})$, while $c'(v_i) = c(u_i)$. Since $u_i$ is adjacent to $v_{i+1}$ in $M_4$, $c(u_i) \ne c(v_{i+1})$, i.e., $c'(v_i) \ne c'(v_{i+1})$! (And both cannot equal $3$ since $\{v_i, v_{i+1}\} \in E$).
Thus $C_5$ would admit a proper $2$-coloring, impossible for an odd cycle! Giving $C_5$ three colors, matching $c(u_i) = c(v_i)$, and giving $w$ color $4$ achieves $\chi(M_4) = 4$. $\square$
:::

**Exercise 2 — Every $k$-Regular Bipartite Graph ($k \ge 1$) Has a Perfect Matching.**
Let $G = (A \sqcup B, E)$ be a finite bipartite graph in which every vertex has degree $k \ge 1$. Prove using Handshaking and Hall's Marriage Theorem that $|A| = |B|$ and $G$ decomposes cleanly into $k$ edge-disjoint perfect matchings!

:::hint
Count $|E| = k|A| = k|B|$ to deduce $|A| = |B|$. For any $S \subseteq A$, count the $k|S|$ edges leaving $S$: they all enter $N(S)$, each receiving at most $k$ edges, so $k|S| \le k|N(S)|$. Remove a perfect matching and apply induction on $k$ (L71)!
:::

:::solution
**Formal Proof.**
Counting edges from $A$ and from $B$ gives $k|A| = |E| = k|B|$; since $k \ge 1$, $|A| = |B|$. We prove existence of a $k$-matching decomposition by induction on $k \ge 1$ (L71).
For any $S \subseteq A$, the number of edges incident to $S$ is $e(S, N(S)) = k|S|$. Every such edge has its right endpoint in $N(S)$, and each vertex $b \in N(S)$ has degree $k$ in $G$, so at most $k|N(S)|$ edges can enter $N(S)$. Thus $k|S| \le k|N(S)| \implies |S| \le |N(S)|$ (as $k \ge 1$). By Hall's Marriage Theorem, $G$ has a matching $M_1$ covering $A$ (hence a perfect matching since $|A| = |B|$).
If $k = 1$, $M_1 = E$ finishes the base case. If $k \ge 2$, removing $M_1$ drops every vertex degree by exactly $1$, producing a $(k - 1)$-regular bipartite graph $G - M_1$. By the induction hypothesis, $E \setminus M_1$ partitions into $k - 1$ disjoint perfect matchings $M_2, \dots, M_k$, so $E = M_1 \sqcup M_2 \sqcup \cdots \sqcup M_k$. $\square$
:::

**Exercise 3 — Weak Duality Between Maximum Matching and Minimum Vertex Cover (Kőnig Setup).**
For any graph $G = (V, E)$, let $\nu(G)$ be the maximum size of a matching and $\tau(G)$ the minimum size of a **vertex cover** $C \subseteq V$ (meeting every edge).
(a) Prove $\nu(G) \le \tau(G)$ for *every* graph, and construct $K_3$ showing $\nu(K_3) < \tau(K_3)$.
(b) Using Hall's Marriage Theorem on a minimum vertex cover $C = C_A \cup C_B$ of a bipartite graph $G = (A \sqcup B, E)$, prove **Kőnig's Theorem** $\nu(G) = \tau(G)$ in full.

:::hint
Let $C = C_A \cup C_B$ be a minimum vertex cover of bipartite $G = (A \sqcup B, E)$ ($C_A \subseteq A$, $C_B \subseteq B$). Apply Hall's theorem between $C_A$ and $B \setminus C_B$, and symmetrically between $C_B$ and $A \setminus C_A$! Why must Hall hold on $(C_A, B \setminus C_B)$? Otherwise replacing $S \subseteq C_A$ by $N(S) \cap (B \setminus C_B)$ shrinks the vertex cover $C$!
:::

:::solution
**Formal Proof.**
(a) Every vertex cover $C$ must contain at least one endpoint of every edge in a matching $M$. Because the edges of $M$ share no endpoints, no single vertex of $C$ can cover two edges of $M$, forcing $|M| \le |C|$ for every matching $M$ and cover $C$, hence $\nu(G) \le \tau(G)$. On $K_3$, two edges cannot be disjoint ($\nu(K_3) = 1$), while one vertex covers only $2$ of the $3$ edges ($\tau(K_3) = 2$).

(b) Let $C = C_A \sqcup C_B$ ($C_A \subseteq A$, $C_B \subseteq B$) be a minimum-size vertex cover of bipartite $G = (A \sqcup B, E)$, so $|C| = |C_A| + |C_B| = \tau(G)$. Notice there are zero edges between $A \setminus C_A$ and $B \setminus C_B$ (because $C$ covers every edge).
Consider the induced bipartite subgraph $H_1$ between $C_A$ and $B \setminus C_B$. For any $S \subseteq C_A$, set $T = N_{H_1}(S) \subseteq B \setminus C_B$. Every edge incident to $S$ not already covered by $C_B$ must touch $T$, so replacing $S$ with $T$ in $C$ creates a valid vertex cover $C' = (C_A \setminus S) \cup C_B \cup T$! By minimality of $C$, $|C'| \ge |C| \implies |T| \ge |S|$, so Hall's condition holds on $H_1$, supplying a matching $M_1$ of size $|C_A|$ completely inside $H_1$.
Symmetrically, minimality of $C$ implies Hall's condition holds between $C_B$ and $A \setminus C_A$ in $H_2$, supplying a matching $M_2$ of size $|C_B|$ completely inside $H_2$. Because $H_1 \subseteq C_A \times (B \setminus C_B)$ and $H_2 \subseteq (A \setminus C_A) \times C_B$ use disjoint vertex sets on both sides, $M = M_1 \sqcup M_2$ is a matching of size $|C_A| + |C_B| = \tau(G)$. Combining with Part (a) gives $\nu(G) = \tau(G)$. $\square$
:::`,
      reflectionPrompts: [
        'In Exercise 1, why can triangle-free graphs still force arbitrarily high chromatic numbers (Mycielski’s construction)?',
        'How does Exercise 3 relate bipartite matchings (combinatorial optimization) directly to strong LP duality (minimum cover = maximum matching)?'
      ]
    },
    {
      id: 'L152-algebraic-graph-theory-laplacians',
      title: 'Adjacency Matrices, Graph Laplacians, and Algebraic Connectivity',
      question:
        'How do eigenvalues of the adjacency matrix and graph Laplacian count walks, components, and expansion bottlenecks?',
      prerequisites: ['L149-graphs-trees-connectivity', 'L131-spectral-theorem-hermitian'],
      durationMinutes: 60,
      reference: SPIELMAN_SPECTRAL,
      formula: {
        name: 'Graph Laplacian quadratic form and algebraic connectivity',
        expression: String.raw`L = D - A,\qquad x^T L x = \sum_{\{u,v\} \in E} (x_u - x_v)^2 \ge 0,\qquad \lambda_2(L) > 0 \iff G\text{ connected}`,
        context: 'Positive semidefiniteness of the Laplacian and spectral characterization of connectivity'
      },
      extraFormulas: [
        {
          formulaName: 'Walk counting via adjacency powers',
          expression: String.raw`(A^k)_{uv} = \#\{\text{walks of length }k\text{ from }u\text{ to }v\},\qquad \operatorname{tr}(A^3) = 6\cdot \#(\text{triangles})`,
          source: SPIELMAN_SPECTRAL.title,
          theoremOrEquation: 'Chapter 2: Combinatorial trace and walk powers of symmetric adjacency matrices'
        }
      ],
      overview: String.raw`Algebraic graph theory embeds combinatorial graphs into Euclidean linear algebra via real symmetric matrices: the adjacency matrix $A$ (whose $k$-th power counts $k$-step walks) and the graph Laplacian $L = D - A$. By the Spectral Theorem (L131), $L$ has real nonnegative eigenvalues $0 = \lambda_1 \le \lambda_2 \le \cdots \le \lambda_n$, whose zero multiplicity equals the number of connected components and whose Fiedler value $\lambda_2$ quantifies spectral expansion and bottlenecks.`,
      theory: String.raw`### Adjacency matrices, oriented incidence, and the graph Laplacian

Let $G = (V, E)$ be a finite simple graph with $V = \{1, \dots, n\}$. Its **adjacency matrix** $A \in \mathbb{R}^{n \times n}$ has $A_{ij} = 1$ if $\{i, j\} \in E$ and $0$ otherwise, and its **degree matrix** is $D = \operatorname{diag}(\deg(1), \dots, \deg(n))$.

:::definition Graph Laplacian $L$ and Oriented Incidence Matrix $B$

1. The **graph Laplacian** of $G$ is the real symmetric $n \times n$ matrix $L = D - A$, with $L_{ii} = \deg(i)$, $L_{ij} = -1$ for $\{i, j\} \in E$, and $0$ elsewhere.
2. Choosing an arbitrary orientation $u \to v$ for each edge $e = \{u, v\} \in E$, the **incidence matrix** $B \in \mathbb{R}^{E \times V}$ has row $e$ equal to $(e_u - e_v)^T$, i.e., $B_{e, u} = 1$, $B_{e, v} = -1$, and $0$ elsewhere.

:::

Notice the algebraic factorization $B^T B$: for any $i, j \in V$, $(B^T B)_{ij} = \sum_{e \in E} B_{e, i} B_{e, j}$. For $i = j$, each incident edge contributes $(\pm 1)^2 = 1$, summing to $\deg(i)$; for $i \ne j$, edge $\{i, j\}$ contributes $1(-1) = -1$ and other edges contribute $0$. Thus $L = B^T B$, immediately giving the fundamental energy form:
$$
x^T L x = \|B x\|^2 = \sum_{e=\{u,v\}\in E} (x_u - x_v)^2 \ge 0.
$$

:::lemma Walk Counting ($A^k$) and Rayleigh Characterization of $L$

1. For every integer $k \ge 1$ and $u, v \in V$, $(A^k)_{uv}$ equals the number of walks of length $k$ from $u$ to $v$ in $G$.
2. The Laplacian $L$ is real symmetric positive semidefinite with all eigenvalues real and $0 = \lambda_1(L) \le \lambda_2(L) \le \cdots \le \lambda_n(L)$ (L131). Moreover $\mathbf{1} = (1, \dots, 1)^T$ always satisfies $L \mathbf{1} = 0$, and by the Rayleigh–Courant quotient (L131),
$$
\lambda_2(L) = \min_{\substack{x \in \mathbb{R}^n \setminus \{0\} \\ x \perp \mathbf{1}}} \frac{x^T L x}{x^T x}.
$$

:::proof

1. Induct on $k \ge 1$ (L71). For $k = 1$, $A_{uv} = 1$ iff $\{u, v\} \in E$ (walk of length $1$). Assuming $(A^{k-1})_{uw}$ counts length-$(k-1)$ $u \to w$ walks, a walk of length $k$ from $u$ to $v$ chooses a penultimate vertex $w$ adjacent to $v$ ($A_{wv} = 1$) preceded by a length-$(k-1)$ walk from $u$ to $w$; summing over $w$ gives $\sum_{w \in V} (A^{k-1})_{uw} A_{wv} = (A^k)_{uv}$.
2. Symmetry $L^T = L$ holds since $D^T = D$ and $A^T = A$; by L131 $L$ has an orthonormal eigenbasis $v_1, \dots, v_n$ with real eigenvalues $\lambda_1 \le \cdots \le \lambda_n$. Because $x^T L x = \|Bx\|^2 \ge 0$, every $\lambda_j = v_j^T L v_j \ge 0$. Clearly $(L\mathbf{1})_i = \deg(i) - \sum_{j \sim i} 1 = 0$, so $\lambda_1 = 0$ with $v_1 = \mathbf{1}/\sqrt{n}$. Expanding any $x \perp v_1$ as $x = \sum_{j=2}^n c_j v_j$ gives $x^T L x = \sum_{j=2}^n \lambda_j c_j^2 \ge \lambda_2 \sum_{j=2}^n c_j^2 = \lambda_2 \|x\|^2$, attained at $x = v_2$. $\square$

:::

:::

:::theorem Spectral Component Counting, Fiedler Connectivity, and Regular Eigenbounds

1. **Nullspace Dimension = Component Count:** $\dim \ker(L)$ equals the number of connected components $c(G)$ of $G$; in particular, $\lambda_2(L) > 0$ if and only if $G$ is connected (Fiedler's Theorem).
2. **Spectral Bound for $d$-Regular Graphs:** If $G$ is $d$-regular ($\deg(v) = d$ for all $v$), then $L = dI - A$, every adjacency eigenvalue obeys $|\mu| \le d$, and $G$ is connected iff $\mu_2(A) < d$.

:::proof

1. Let $C_1, \dots, C_c$ be the connected components of $G$. For any $x \in \mathbb{R}^n$, $Lx = 0 \iff x^T L x = \langle x, Lx \rangle = 0$ (since $L = B^T B \implies Lx = 0 \iff Bx = 0$). From $\|Bx\|^2 = \sum_{\{u, v\} \in E} (x_u - x_v)^2 = 0$, $x \in \ker(L)$ iff $x_u = x_v$ along every edge $\{u, v\} \in E$, which holds iff $x$ is constant on every connected component $C_k$ (by induction along paths). Thus $\ker(L) = \operatorname{span}\{\mathbf{1}_{C_1}, \dots, \mathbf{1}_{C_c}\}$, a $c$-dimensional subspace. Hence $\lambda_2(L) > 0 \iff \dim\ker(L) = 1 \iff c = 1$ ($G$ connected).
2. If $G$ is $d$-regular, $D = dI$, so $L = dI - A$. An eigenvector $v$ of $A$ with $Av = \mu v$ satisfies $Lv = (d - \mu)v$, so $d - \mu \ge 0 \implies \mu \le d$. For the lower bound, if $Av = \mu v$, pick $i$ maximizing $|v_i| > 0$; then $|\mu| |v_i| = |\sum_{j \sim i} v_j| \le \sum_{j \sim i} |v_j| \le d |v_i| \implies |\mu| \le d$. Thus $\lambda_2(L) = d - \mu_2(A) > 0 \iff \mu_2(A) < d$. $\square$

:::

:::`,
      example: String.raw`### Complete graph $K_n$ and bipartite symmetry of $\operatorname{Spec}(A)$

For $K_n$, $A = J - I$ where $J = \mathbf{1}\mathbf{1}^T$ is the all-ones rank-1 matrix. Vector $\mathbf{1}$ has $A\mathbf{1} = (n - 1)\mathbf{1}$, while every $x \perp \mathbf{1}$ satisfies $Jx = 0$, hence $Ax = -x$! Thus $\operatorname{Spec}(A(K_n)) = \{n - 1, (-1)^{(n-1)}\}$ and $L(K_n) = (n - 1)I - A = nI - \mathbf{1}\mathbf{1}^T$ has eigenvalues $0$ (multiplicity $1$) and $n$ (multiplicity $n - 1$), giving huge Fiedler connectivity $\lambda_2(K_n) = n$. For the $n$-cycle $C_n$, eigenvectors $e_k(j) = e^{2\pi i jk/n}$ (L141) diagonalize $A$ with eigenvalues $2\cos(2\pi k/n)$ and $L$ with $2 - 2\cos(2\pi k/n) = 4\sin^2(\pi k/n)$.`,
      exercise: String.raw`Write formal proofs for three cornerstone spectral theorems of algebraic graph theory.

**Exercise 1 — Signed Bipartite Symmetry of Adjacency Eigenvalues.**
Prove rigorously that for any finite graph $G$, $G$ is bipartite if and only if its adjacency spectrum is symmetric about $0$ (meaning whenever $\mu$ is an eigenvalue of $A$ with multiplicity $m$, $-\mu$ is also an eigenvalue with multiplicity $m$).

:::hint
$(\Rightarrow)$ Let $V = A_0 \sqcup B_0$ be the bipartition and define diagonal matrix $S$ with $+1$ on $A_0$ and $-1$ on $B_0$: show $S A S = -A$.
$(\Leftarrow)$ Inspect odd closed walks via $\operatorname{tr}(A^{2k+1}) = \sum_{j=1}^n \mu_j^{2k+1}$! If spectrum is symmetric, $\operatorname{tr}(A^{2k+1}) = 0$ for all $k \ge 0$, yet every edge on a shortest odd cycle produces a diagonal entry $(A^{2k+1})_{vv} > 0$!
:::

:::solution
**Formal Proof.**
($\Rightarrow$) Assume $V = A_0 \sqcup B_0$ is a bipartition of $G$. Define the diagonal matrix $S = \operatorname{diag}(s_1, \dots, s_n)$ with $s_v = +1$ for $v \in A_0$ and $s_v = -1$ for $v \in B_0$, so $S^2 = I$. Since every edge joins $A_0$ and $B_0$, $(u, v)$ has $A_{uv} = 1 \implies s_u s_v = -1$, giving $(S A S)_{uv} = s_u A_{uv} s_v = -A_{uv}$ for all $u, v$. Hence $S A S^{-1} = -A$; since similar matrices have identical characteristic polynomials (L130), $\mu$ and $-\mu$ share the same multiplicity.

($\Leftarrow$) Suppose the eigenvalues $\mu_1, \dots, \mu_n$ of $A$ are symmetric around $0$. Then for every odd integer $2k + 1 \ge 1$, canceling pairs $\mu_j^{2k+1} + (-\mu_j)^{2k+1} = 0$ gives
$$
\operatorname{tr}(A^{2k+1}) = \sum_{j=1}^n \mu_j^{2k+1} = 0.
$$
By Lemma 1, $\operatorname{tr}(A^{2k+1}) = \sum_{v \in V} (A^{2k+1})_{vv}$ counts the number of closed walks of length $2k + 1$ in $G$. Because every closed walk of odd length has at least one cycle and bipartite fails iff an odd cycle exists (L149 Exercise 2), suppose $G$ were not bipartite and let $2k + 1 \ge 3$ be the length of an odd cycle starting at $v$: then $(A^{2k+1})_{vv} \ge 1$, and all diagonal entries of $A^{2k+1}$ are nonnegative, forcing $\operatorname{tr}(A^{2k+1}) \ge 1 > 0$, contradiction! Thus $G$ has no odd cycle and is bipartite. $\square$
:::

**Exercise 2 — Spectral Cut (Cheeger-Style) Lower Bound from $\lambda_2(L)$.**
For any proper nonempty subset $S \subsetneq V$, define the edge boundary $\partial S = \{\{u, v\} \in E : u \in S,\, v \notin S\}$. Prove cleanly from the Rayleigh quotient of $\lambda_2(L)$ that
$$
|\partial S| \ge \lambda_2(L) \frac{|S|(|V| - |S|)}{|V|}.
$$

:::hint
Test the vector $x \in \mathbb{R}^V$ orthogonal to $\mathbf{1}$ defined by $x_u = n - |S|$ for $u \in S$ and $x_u = -|S|$ for $u \notin S$ (where $n = |V|$)! Compute $x^T L x = \sum_{\{u, v\} \in E} (x_u - x_v)^2$ and $\|x\|^2$ explicitly.
:::

:::solution
**Formal Proof.**
Set $n = |V|$, $s = |S| \in \{1, \dots, n - 1\}$, and define $x \in \mathbb{R}^V$ by $x_u = n - s$ for $u \in S$ and $x_u = -s$ for $u \notin S$. First verify orthogonality to $\mathbf{1}$:
$$
\langle x, \mathbf{1} \rangle = \sum_{u \in S} (n - s) + \sum_{u \notin S} (-s) = s(n - s) - (n - s)s = 0.
$$
Compute the squared norm of $x$:
$$
\|x\|^2 = s(n - s)^2 + (n - s) s^2 = s(n - s)\bigl((n - s) + s\bigr) = n\, s(n - s) > 0.
$$
Compute the Laplacian quadratic form $x^T L x = \sum_{\{u, v\} \in E} (x_u - x_v)^2$: edges with both ends in $S$ or both ends in $V \setminus S$ contribute $0$, while every edge $\{u, v\} \in \partial S$ contributes $((n - s) - (-s))^2 = n^2$. Hence $x^T L x = n^2 |\partial S|$. By Lemma 2, $x \perp \mathbf{1}$ implies $x^T L x \ge \lambda_2(L) \|x\|^2$, so
$$
n^2 |\partial S| \ge \lambda_2(L)\, n\, s(n - s) \implies |\partial S| \ge \lambda_2(L) \frac{|S|(|V| - |S|)}{|V|}. \quad \square
$$
:::

**Exercise 3 — Matrix-Tree / Kirchhoff Determinant Symmetry for Connected Graphs ($L = B^T B$).**
Let $T$ be a finite tree on $n \ge 2$ vertices with oriented incidence matrix $B \in \mathbb{R}^{(n-1)\times n}$, and let $B_0 \in \mathbb{R}^{(n-1)\times(n-1)}$ be obtained by deleting column $r$ (corresponding to a root vertex $r \in V$). Prove by induction on $n \ge 2$ (peeling a leaf $\ne r$!) that $\det(B_0) = \pm 1$, and deduce that the reduced Laplacian $L_0 = B_0^T B_0$ (obtained by deleting row $r$ and column $r$ of $L$) always has $\det(L_0) = 1$ for any tree!

:::hint
Since $T$ has at least two leaves (L149), pick a leaf $v \ne r$ with unique incident edge $e$. Then row $e$ and column $v$ of $B_0$ meet with entry $\pm 1$ and ZERO other nonzeros in column $v$! Expand $\det(B_0)$ along column $v$!
:::

:::solution
**Formal Proof.**
Proceed by induction on $n \ge 2$ (L71). For $n = 2$, $T$ has a single edge between $r$ and $v \ne r$, so $B_0$ is the $1 \times 1$ matrix $[\pm 1]$ with $\det(B_0) = \pm 1$.
Now assume $n \ge 3$ and the claim holds for all trees on $n - 1$ vertices. By Lemma 2 of L149, $T$ has at least two leaves, so at least one leaf $v \in V \setminus \{r\}$ is not the root $r$. Let $e$ be the unique edge incident to $v$. In the $(n-1)\times(n-1)$ matrix $B_0$ (which retains column $v$), column $v$ has nonzero entry $\pm 1$ in row $e$ and $0$ in every other row $e' \ne e$ (since no other edge touches $v$).
Expanding $\det(B_0)$ by cofactors along column $v$ (L130) yields
$$
\det(B_0) = \pm \det(B_0'),
$$
where $B_0'$ is obtained by deleting row $e$ and column $v$ from $B_0$—precisely the root-$r$-deleted incidence matrix of the $(n - 1)$-vertex tree $T - v$! By the induction hypothesis, $\det(B_0') = \pm 1$, hence $\det(B_0) = \pm 1$.
Finally, since $B_0$ keeps all rows of $B$ and columns $V \setminus \{r\}$, entry $(i, j)$ of $L$ ($i, j \ne r$) is $(B^T B)_{ij} = (B_0^T B_0)_{ij}$, so $L_0 = B_0^T B_0$ and $\det(L_0) = \det(B_0^T)\det(B_0) = (\det B_0)^2 = (\pm 1)^2 = 1$. $\square$
:::`,
      reflectionPrompts: [
        'How does Exercise 2 connect an algebraic eigenvalue lambda_2(L) directly to combinatorial graph expansion (min cuts / bottlenecks)?',
        'Why does Exercise 3 form the key unimodular lemma behind Kirchhoff’s Matrix-Tree Theorem (det L_0 counts all spanning trees of ANY graph via Cauchy–Binet)?'
      ]
    }
  ]
);
