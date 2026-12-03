import type { Lecture } from './curriculum';
import { lessonContent } from './curriculumLesson';

const ARTIN_ALGEBRA = {
  title: 'Algebra',
  authors: 'Michael Artin',
  citation: 'Pearson (2nd ed., 2010)',
  relevantSections: 'Chapter 2 (Groups, Homomorphisms, Quotients) and Chapter 6 (Symmetry & Actions)'
};

const DUMMIT_FOOTE = {
  title: 'Abstract Algebra',
  authors: 'David S. Dummit and Richard M. Foote',
  citation: 'Wiley (3rd ed., 2004)',
  relevantSections:
    'Chapters 3, 7, and 13: Quotient Groups, Isomorphism Theorems, Rings, and Field Automorphisms'
};

const AXLER_LINEAR = {
  title: 'Linear Algebra Done Right',
  authors: 'Sheldon Axler',
  citation: 'Springer (4th ed., 2024)',
  sourceUrl: 'https://linear.axler.net/',
  relevantSections: 'Chapter 3: Linear Maps, Isomorphisms, Matrices, and Change of Basis'
};

export const MORPHISM_LECTURES: Lecture[] = [
  {
    id: 'L109-group-homomorphisms-kernels',
    topicId: 'abstract-algebra',
    lectureNumber: 109,
    title: 'Group Homomorphisms, Kernels, and Images',
    subtitle: 'Structure-preserving maps between algebraic operations',
    durationMinutes: 50,
    packNumber: 28,
    packSlot: 1,
    sundaySession: 28,
    sundaySlot: 1,
    question:
      'What does it mean for a map to respect group composition, and what information does its kernel collapse?',
    theoreticalCitations: [
      {
        formulaName: 'Homomorphism Property and Kernel Injectivity Criterion',
        expression:
          '\\phi(ab) = \\phi(a)\\phi(b) \\implies \\ker(\\phi) = \\{e_G\\} \\iff \\phi \\text{ is injective}',
        source: 'Artin, Algebra (2nd ed., 2010)',
        theoremOrEquation: 'Chapter 2, Section 5: Homomorphisms'
      },
      {
        formulaName: 'Morphism Vocabulary (Mono, Epi, Iso)',
        expression:
          '\\text{Monomorphism (injective)}, \\quad \\text{Epimorphism (surjective)}, \\quad \\text{Isomorphism (bijective)}',
        source: 'Dummit & Foote, Abstract Algebra (3rd ed., 2004)',
        theoremOrEquation: 'Section 1.6: Homomorphisms and Isomorphisms'
      }
    ],
    paperReferences: [ARTIN_ALGEBRA, DUMMIT_FOOTE],
    codeReferences: [],
    implementationChoices: [],
    prerequisites: ['L02-groups-modular-arithmetic'],
    softLinks: [
      {
        targetId: 'L110-isomorphisms-quotient-groups',
        relationship: 'Quotient lift: kernels become normal subgroups dividing the domain by equivalence.'
      },
      {
        targetId: 'L23-symplectic-clifford-isomorphism',
        relationship:
          'Application: forgetting signs yields a group homomorphism from Cliffords to symplectic matrices.'
      }
    ],
    content: lessonContent(
      'In Lecture 1 we classified functions between plain sets as injective, surjective, or bijective. Algebraic structures carry binary operations, so arbitrary bijections rarely matter unless they commute with the operation itself. Homomorphisms, monomorphisms, and epimorphisms isolate exactly the maps that preserve algebraic arithmetic.',
      String.raw`### Homomorphisms preserve group operations

Let $(G, \cdot)$ and $(H, *)$ be groups. Instead of treating elements as isolated set labels, a homomorphism transports products from $G$ cleanly into products in $H$.

:::definition Group Homomorphism, Monomorphism, and Epimorphism

A map $\phi : G \to H$ between two groups $(G, \cdot)$ and $(H, *)$ is a **group homomorphism** if

$$
\phi(a \cdot b) = \phi(a) * \phi(b) \qquad \forall\, a, b \in G.
$$

A homomorphism $\phi : G \to H$ is additionally called:
1. a **monomorphism** (embedding) if $\phi$ is injective;
2. an **epimorphism** if $\phi$ is surjective;
3. an **isomorphism** if $\phi$ is bijective (both injective and surjective).

:::

Notice the naming rule shared across algebra: **homo-** means preserving the structure (*same shape* locally on pairs), **mono-** specializes to one-to-one embeddings, **epi-** specializes to onto projections, and **iso-** means an exact reversible equivalence. Simply preserving binary products automatically forces $\phi$ to preserve both identity elements and inverses.

:::theorem Basic Identities of Homomorphisms

Let $\phi : G \to H$ be a group homomorphism with identities $e_G \in G$ and $e_H \in H$. Then:
1. $\phi(e_G) = e_H$.
2. $\phi(a^{-1}) = \phi(a)^{-1}$ for every $a \in G$.
3. For every integer $k \in \mathbb{Z}$, $\phi(a^k) = \phi(a)^k$.

:::proof

**1. Identity preservation.** Since $e_G \cdot e_G = e_G$ in $G$, applying the homomorphism law yields

$$
\phi(e_G) * \phi(e_G) = \phi(e_G \cdot e_G) = \phi(e_G) = \phi(e_G) * e_H.
$$

Multiplying both sides on the left by $\phi(e_G)^{-1}$ in the group $H$ cancels $\phi(e_G)$ and leaves $\phi(e_G) = e_H$.

**2. Inverse preservation.** For any $a \in G$, using $a \cdot a^{-1} = e_G$ and part 1 gives

$$
\phi(a) * \phi(a^{-1}) = \phi(a \cdot a^{-1}) = \phi(e_G) = e_H,
$$

and symmetrically $\phi(a^{-1}) * \phi(a) = e_H$. By uniqueness of inverses in $H$ (Lecture 2), $\phi(a^{-1}) = \phi(a)^{-1}$.

**3. Integer powers.** For $k = 0$, $\phi(a^0) = \phi(e_G) = e_H = \phi(a)^0$. Induction on $k \ge 1$ gives $\phi(a^{k+1}) = \phi(a^k \cdot a) = \phi(a^k) * \phi(a) = \phi(a)^k * \phi(a) = \phi(a)^{k+1}$. For negative exponents $-k$ ($k > 0$), part 2 and positive induction yield $\phi(a^{-k}) = \phi((a^k)^{-1}) = (\phi(a)^k)^{-1} = \phi(a)^{-k}$. $\square$

:::

:::

### Kernels and images measure what collapses

When $\phi : G \to H$ is not injective, multiple elements of $G$ map to the same output in $H$. Because $\phi$ respects multiplication, checking injectivity at every pair collapses to checking only what maps to the identity $e_H$.

:::definition Kernel and Image of a Homomorphism

For a group homomorphism $\phi : G \to H$, define its **kernel** and **image** by

$$
\ker(\phi) = \{g \in G : \phi(g) = e_H\} \subseteq G, \qquad \operatorname{im}(\phi) = \{\phi(g) : g \in G\} \subseteq H.
$$

A subset $K \subseteq G$ is a **subgroup** of $G$ (written $K \le G$) if $e_G \in K$, $xy \in K$ whenever $x, y \in K$, and $x^{-1} \in K$ whenever $x \in K$.

:::

Every kernel is a subgroup of the domain measuring exact collision multiplicity, and a homomorphism is injective precisely when its kernel contains only the identity.

:::theorem Subgroup Closure and Kernel Injectivity Criterion

Let $\phi : G \to H$ be a group homomorphism. Then:
1. $\ker(\phi)$ is a subgroup of $G$ and $\operatorname{im}(\phi)$ is a subgroup of $H$.
2. $\phi$ is injective (a monomorphism) if and only if $\ker(\phi) = \{e_G\}$.
3. Every fiber $\phi^{-1}(h) = \{g \in G : \phi(g) = h\}$ for $h = \phi(g_0) \in \operatorname{im}(\phi)$ equals the coset $g_0 \ker(\phi) = \{g_0 k : k \in \ker(\phi)\}$, so every fiber has the exact same cardinality $|\ker(\phi)|$.

:::proof

**1. Subgroup closure.** By Theorem 1, $\phi(e_G) = e_H$, so $e_G \in \ker(\phi)$ and $e_H \in \operatorname{im}(\phi)$. If $x, y \in \ker(\phi)$, then $\phi(xy) = \phi(x)\phi(y) = e_H e_H = e_H$ and $\phi(x^{-1}) = \phi(x)^{-1} = e_H^{-1} = e_H$, proving $\ker(\phi) \le G$. Likewise if $\phi(a), \phi(b) \in \operatorname{im}(\phi)$, then $\phi(a)\phi(b) = \phi(ab) \in \operatorname{im}(\phi)$ and $\phi(a)^{-1} = \phi(a^{-1}) \in \operatorname{im}(\phi)$, so $\operatorname{im}(\phi) \le H$.

**2. Kernel criterion for injectivity.** If $\phi$ is injective, any $x \in \ker(\phi)$ satisfies $\phi(x) = e_H = \phi(e_G)$, forcing $x = e_G$; hence $\ker(\phi) = \{e_G\}$. Conversely, assume $\ker(\phi) = \{e_G\}$ and suppose $\phi(a) = \phi(b)$. Multiplying by $\phi(b)^{-1}$ and using the homomorphism law yields

$$
\phi(a b^{-1}) = \phi(a)\phi(b)^{-1} = \phi(b)\phi(b)^{-1} = e_H.
$$

Thus $ab^{-1} \in \ker(\phi) = \{e_G\}$, so $ab^{-1} = e_G$ and $a = b$.

**3. Uniform fibers.** Pick any $g_0 \in G$ with $\phi(g_0) = h$. For any $g \in G$, $\phi(g) = h = \phi(g_0)$ holds if and only if $\phi(g_0^{-1} g) = \phi(g_0)^{-1}\phi(g) = e_H$, i.e., $k = g_0^{-1}g \in \ker(\phi)$, equivalently $g = g_0 k \in g_0 \ker(\phi)$. Because left multiplication $k \mapsto g_0 k$ is invertible (with inverse $x \mapsto g_0^{-1}x$), each nonempty fiber has the same size as $\ker(\phi)$. $\square$

:::

:::`,
      String.raw`#### Example 1: Modular Reduction Map $\pi_n : (\mathbb{Z}, +) \to (\mathbb{Z}/n\mathbb{Z}, +)$

Fix $n = 4$ and define $\pi_4(k) = [k]_4 \in \{[0], [1], [2], [3]\}$.
- **Homomorphism check:** $\pi_4(a + b) = [a + b]_4 = [a]_4 + [b]_4 = \pi_4(a) + \pi_4(b)$.
- **Image:** Every residue class is reached ($\pi_4(r) = [r]_4$ for $r \in \{0,1,2,3\}$), so $\operatorname{im}(\pi_4) = \mathbb{Z}/4\mathbb{Z}$; $\pi_4$ is an **epimorphism**.
- **Kernel:** $\ker(\pi_4) = \{k \in \mathbb{Z} : [k]_4 = [0]_4\} = 4\mathbb{Z}$. Since $\ker(\pi_4) \ne \{0\}$, $\pi_4$ is not injective.

#### Example 2: Doubling Map on $\mathbb{Z}/6\mathbb{Z}$

Consider $\mu_2 : \mathbb{Z}/6\mathbb{Z} \to \mathbb{Z}/6\mathbb{Z}$ given by $\mu_2([x]_6) = [2x]_6$.
- Because $\mu_2([x + y]_6) = [2x + 2y]_6 = \mu_2([x]_6) + \mu_2([y]_6)$, $\mu_2$ is a group homomorphism from $\mathbb{Z}/6\mathbb{Z}$ to itself.
- Elements mapping to $[0]_6$ are $[0]_6$ and $[3]_6$, so $\ker(\mu_2) = \{[0], [3]\}$ has size $2$.
- Its image is $\operatorname{im}(\mu_2) = \{[0], [2], [4]\}$ of size $3$. Notice every element in the image has exactly $|\ker(\mu_2)| = 2$ preimages ($0 \mapsto 0 \leftarrow 3$, $1 \mapsto 2 \leftarrow 4$, $2 \mapsto 4 \leftarrow 5$).`,
      String.raw`1. Define $\phi : (\mathbb{Z}/6\mathbb{Z}, +) \to (\mathbb{Z}/3\mathbb{Z}, +)$ by $\phi([x]_6) = [x]_3$. Show $\phi$ is well-defined, verify $\phi$ is a group homomorphism, and compute $\ker(\phi)$ and $\operatorname{im}(\phi)$.
2. Explain why the map $\psi : (\mathbb{Z}/5\mathbb{Z}, +) \to (\mathbb{Z}/3\mathbb{Z}, +)$ sending $[x]_5 \mapsto [x]_3$ fails even to be well-defined.
3. Let $\phi : \mathbb{Z} \to \mathbb{R}_{>0}$ be $\phi(k) = 2^k$. Show $\phi$ is a homomorphism $(\mathbb{Z}, +) \to (\mathbb{R}_{>0}, \times)$ and identify its kernel.`,
      [
        'Why does checking only the identity preimage ker(phi) tell us whether a homomorphism is injective everywhere?',
        'Why does f(ab) = f(a)f(b) prevent different elements of the image from having unequal numbers of preimages?'
      ]
    )
  },
  {
    id: 'L110-isomorphisms-quotient-groups',
    topicId: 'abstract-algebra',
    lectureNumber: 110,
    title: 'Isomorphisms, Normal Subgroups, and Quotient Groups',
    subtitle: 'Identical algebraic structures and collapsing kernels cleanly',
    durationMinutes: 55,
    packNumber: 28,
    packSlot: 2,
    sundaySession: 28,
    sundaySlot: 2,
    question:
      'When are two algebraic structures truly the same (isomorphic), and how does the First Isomorphism Theorem build quotients?',
    theoreticalCitations: [
      {
        formulaName: 'First Isomorphism Theorem',
        expression: 'G / \\ker(\\phi) \\cong \\operatorname{im}(\\phi)',
        source: 'Artin, Algebra (2nd ed., 2010)',
        theoremOrEquation: 'Theorem 2.10.2: First Isomorphism Theorem'
      },
      {
        formulaName: 'Normal Subgroup Conjugation Condition',
        expression:
          'g N g^{-1} = N \\quad \\forall\\, g \\in G \\iff (g_1 N)(g_2 N) = (g_1 g_2) N \\text{ is well-defined}',
        source: 'Dummit & Foote, Abstract Algebra (3rd ed., 2004)',
        theoremOrEquation: 'Section 3.1: Quotient Groups and Homomorphisms'
      }
    ],
    paperReferences: [ARTIN_ALGEBRA, DUMMIT_FOOTE],
    codeReferences: [],
    implementationChoices: [],
    prerequisites: ['L109-group-homomorphisms-kernels', 'L03-finite-fields-gf2-gfp'],
    softLinks: [
      {
        targetId: 'L16-n-qubit-pauli-strings',
        relationship: 'Quotient isomorphism: P_n / Z(P_n) is isomorphic to the binary vector space F_2^{2n}.'
      },
      {
        targetId: 'L23-symplectic-clifford-isomorphism',
        relationship:
          'First Isomorphism Theorem: mod-out kernel P̄_n turns Ψ into an isomorphism onto Sp(2n, F_2).'
      }
    ],
    content: lessonContent(
      'Two groups may wear totally different notation—integers modulo 4 versus powers of i under multiplication, or permutations versus matrix symmetries—yet behave identically under every algebraic law. Isomorphisms formalize structural sameness, while normal subgroups and quotients turn every non-injective homomorphism into an exact isomorphism.',
      String.raw`### Isomorphisms formalize algebraic sameness

Recall from Lecture 109 that a **group isomorphism** $\phi : G \to H$ is a bijective homomorphism. Writing $G \cong H$ means there exists at least one isomorphism between $G$ and $H$.

:::definition Group Isomorphism and Structural Invariants

A map $\phi : G \to H$ is an **isomorphism** if $\phi$ is a bijective homomorphism. Two groups $G$ and $H$ are **isomorphic** (denoted $G \cong H$) if an isomorphism $G \to H$ exists.

A property of a group is an **algebraic invariant** if $G \cong H$ implies both groups agree on it—for instance cardinality $|G| = |H|$, commutativity, element orders, and number of elements of any given order.

:::

Unlike bare set bijections, the set-theoretic inverse $\phi^{-1}$ of a bijective homomorphism automatically inherits structure preservation without needing any extra hypothesis.

:::theorem Inverse of an Isomorphism and Preservation of Order

Let $\phi : G \to H$ be a group isomorphism. Then:
1. Its inverse map $\phi^{-1} : H \to G$ is also a group isomorphism.
2. For every $a \in G$ and $n \ge 1$, $a^n = e_G$ if and only if $\phi(a)^n = e_H$; thus $a$ and $\phi(a)$ have the exact same multiplicative order.
3. $G$ is abelian if and only if $H$ is abelian.

:::proof

**1. Inverse is a homomorphism.** Given $y_1, y_2 \in H$, let $x_1 = \phi^{-1}(y_1)$ and $x_2 = \phi^{-1}(y_2)$, so $\phi(x_1) = y_1$ and $\phi(x_2) = y_2$. By the homomorphism law for $\phi$,

$$
\phi(x_1 x_2) = \phi(x_1)\phi(x_2) = y_1 y_2.
$$

Applying the bijection $\phi^{-1}$ to both sides gives $\phi^{-1}(y_1 y_2) = x_1 x_2 = \phi^{-1}(y_1)\phi^{-1}(y_2)$. Since $\phi^{-1}$ is already bijective, it is an isomorphism.

**2. Element order.** By Theorem 1 of Lecture 109, $\phi(a^n) = \phi(a)^n$ and $\phi(e_G) = e_H$. If $a^n = e_G$, then $\phi(a)^n = \phi(e_G) = e_H$. Conversely, if $\phi(a)^n = e_H$, applying $\phi^{-1}$ yields $a^n = \phi^{-1}(\phi(a^n)) = \phi^{-1}(e_H) = e_G$. Therefore the smallest positive $n$ giving the identity is identical for $a$ and $\phi(a)$.

**3. Commutativity.** For $x_1, x_2 \in G$ with $x_1 x_2 = x_2 x_1$, we have $\phi(x_1)\phi(x_2) = \phi(x_1 x_2) = \phi(x_2 x_1) = \phi(x_2)\phi(x_1)$. Using $\phi^{-1}$ proves the reverse direction. $\square$

:::

:::

### Normal subgroups, cosets, and quotient groups

If $N \le G$ is a subgroup, the left cosets $gN = \{gn : n \in N\}$ partition $G$ into disjoint equivalence classes of equal size $|N|$ (Lagrange's Theorem: $|N|$ divides $|G|$ when $G$ is finite). Trying to multiply cosets by $(g_1 N)(g_2 N) = (g_1 g_2)N$ only depends solely on the coset—not the choice of representatives—when $N$ is invariant under conjugation.

:::definition Normal Subgroup and Quotient Group

A subgroup $N \le G$ is **normal** (written $N \trianglelefteq G$) if

$$
g n g^{-1} \in N \qquad \forall\, g \in G,\; n \in N \quad (\text{equivalently } gN = Ng \text{ for all } g \in G).
$$

When $N \trianglelefteq G$, the **quotient group** $G / N$ is the set of cosets $\{gN : g \in G\}$ equipped with well-defined multiplication $(g_1 N)(g_2 N) = (g_1 g_2)N$, identity $e_G N = N$, and inverse $(gN)^{-1} = g^{-1}N$.

:::

Why are normal subgroups precisely the kernels of homomorphisms? Whenever you collapse $\ker(\phi)$ to the identity, conjugate elements $g k g^{-1}$ must collapse too: $\phi(g k g^{-1}) = \phi(g) e_H \phi(g)^{-1} = e_H$.

:::theorem First Isomorphism Theorem

Let $\phi : G \to H$ be a group homomorphism with $K = \ker(\phi)$. Then:
1. $K$ is a normal subgroup of $G$ ($K \trianglelefteq G$).
2. The induced map $\overline{\phi} : G/K \to \operatorname{im}(\phi)$ defined by $\overline{\phi}(gK) = \phi(g)$ is well-defined and is an isomorphism:

$$
G / \ker(\phi) \cong \operatorname{im}(\phi).
$$

:::proof

**1. Normality of the kernel.** By Lecture 109, $K \le G$. For any $g \in G$ and $k \in K$, $\phi(k) = e_H$, so

$$
\phi(g k g^{-1}) = \phi(g)\phi(k)\phi(g)^{-1} = \phi(g) e_H \phi(g)^{-1} = e_H.
$$

Hence $g k g^{-1} \in K$, proving $K \trianglelefteq G$.

**2. Well-definedness and homomorphism property.** If $g_1 K = g_2 K$, then $g_1^{-1} g_2 \in K$, so $\phi(g_1^{-1} g_2) = e_H$ and thus $\phi(g_1) = \phi(g_2)$. Therefore $\overline{\phi}(gK) = \phi(g)$ is independent of the chosen representative. Moreover,

$$
\overline{\phi}((g_1 K)(g_2 K)) = \overline{\phi}((g_1 g_2)K) = \phi(g_1 g_2) = \phi(g_1)\phi(g_2) = \overline{\phi}(g_1 K)\overline{\phi}(g_2 K),
$$

so $\overline{\phi}$ is a group homomorphism.

**3. Bijectivity.** Any $y \in \operatorname{im}(\phi)$ equals $\phi(g) = \overline{\phi}(gK)$ for some $g \in G$, so $\overline{\phi}$ is surjective. To check injectivity, suppose $gK \in \ker(\overline{\phi})$, meaning $\phi(g) = \overline{\phi}(gK) = e_H$. Then $g \in \ker(\phi) = K$, so $gK = K$, the identity coset of $G/K$. By the kernel criterion (Lecture 109), $\overline{\phi}$ is injective, hence an isomorphism. $\square$

:::

:::`,
      String.raw`#### Concrete Quotient Isomorphism: Parity & Complex Roots vs Cyclic Addition

Define $\phi : (\mathbb{Z}, +) \to (\{1, i, -1, -i\}, \times)$ by $\phi(k) = i^k$.
- **Homomorphism:** $\phi(a + b) = i^{a+b} = i^a \cdot i^b = \phi(a)\phi(b)$.
- **Image:** Every fourth root of unity $\{1, i, -1, -i\}$ appears ($\operatorname{im}(\phi) = C_4$).
- **Kernel:** $i^k = 1 \iff 4 \mid k$, so $\ker(\phi) = 4\mathbb{Z}$.
- **First Isomorphism Theorem conclusion:**

$$
\mathbb{Z} / 4\mathbb{Z} \cong \{1, i, -1, -i\}.
$$

Even though one group is additive classes of integers and the other is multiplicative complex numbers on the unit circle, every structural equation in $\mathbb{Z}/4\mathbb{Z}$ translates one-for-one via $[k]_4 \leftrightarrow i^k$. Notice by contrast that the Klein four-group $V_4 = \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ also has order $4$ yet cannot be isomorphic to $\mathbb{Z}/4\mathbb{Z}$, because $V_4$ has three elements of order $2$ and no element of order $4$.`,
      String.raw`1. Prove that $\mathbb{Z}/6\mathbb{Z}$ is isomorphic to $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$ by constructing $\phi([x]_6) = ([x]_2, [x]_3)$ and applying the First Isomorphism Theorem.
2. Give two distinct group-invariant reasons why $(\mathbb{Z}/4\mathbb{Z}, +)$ and $(\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}, +)$ are not isomorphic even though both are abelian groups of order $4$.
3. Suppose $H$ is a subgroup of an abelian group $G$. Explain why $H$ is always normal in $G$.`,
      [
        'Why can quotient multiplication (g1 N)(g2 N) = (g1 g2)N break if N fails the conjugation test g N g^-1 = N?',
        'How does the First Isomorphism Theorem guarantee that modding out ker(phi) turns any epimorphism into an isomorphism?'
      ]
    )
  },
  {
    id: 'L111-endomorphisms-automorphisms-actions',
    topicId: 'abstract-algebra',
    lectureNumber: 111,
    title: 'Endomorphisms, Automorphisms, and Symmetry Actions',
    subtitle: 'Self-maps preserving structure, conjugation symmetries, and orbits',
    durationMinutes: 55,
    packNumber: 28,
    packSlot: 3,
    sundaySession: 28,
    sundaySlot: 3,
    question:
      'How do endomorphisms and automorphisms capture internal symmetries of a mathematical object, and how do groups act by permutation?',
    theoreticalCitations: [
      {
        formulaName: 'Inner Automorphism Quotient Theorem',
        expression: 'G / Z(G) \\cong \\operatorname{Inn}(G) \\trianglelefteq \\operatorname{Aut}(G)',
        source: 'Artin, Algebra (2nd ed., 2010)',
        theoremOrEquation: 'Section 6.7: Conjugation and Automorphisms'
      },
      {
        formulaName: 'Orbit-Stabilizer Theorem',
        expression: '|G| = |\\operatorname{Orb}_G(x)| \\cdot |\\operatorname{Stab}_G(x)|',
        source: 'Dummit & Foote, Abstract Algebra (3rd ed., 2004)',
        theoremOrEquation: 'Proposition 4.1.2: Orbit-Stabilizer Counting'
      }
    ],
    paperReferences: [ARTIN_ALGEBRA, DUMMIT_FOOTE],
    codeReferences: [],
    implementationChoices: [],
    prerequisites: ['L110-isomorphisms-quotient-groups'],
    softLinks: [
      {
        targetId: 'L21-clifford-group-definition',
        relationship:
          'Normalizer action: conjugating an operator subgroup induces automorphisms of the subgroup.'
      },
      {
        targetId: 'L41-partition-refinement-backtracking',
        relationship:
          'Graph automorphisms: structure-preserving vertex permutations preserving adjacency and colors.'
      },
      {
        targetId: 'L57-qec-stabilizer-codes-automorphisms',
        relationship: 'Code symmetries: automorphisms of parity check codes induce logical transformations.'
      }
    ],
    content: lessonContent(
      'Earlier lectures contrasted maps between different objects (homomorphisms and isomorphisms). Equally important are maps from an algebraic object back to itself: endomorphisms need not be invertible, while automorphisms are exact invertible symmetries. Understanding automorphisms and conjugation groups clarifies how groups act on themselves and on external discrete structures.',
      String.raw`### Endomorphisms vs. automorphisms

Restricting domain and codomain to the same object $G$ refines the morphism hierarchy cleanly.

:::definition Endomorphism, Automorphism, and Inner Conjugation

Let $G$ be a group:
1. A homomorphism $\phi : G \to G$ from $G$ back to itself is an **endomorphism** of $G$. The set of all endomorphisms is denoted $\operatorname{End}(G)$.
2. An isomorphism $\alpha : G \to G$ from $G$ onto itself is an **automorphism** of $G$ (an invertible endomorphism). The set of all automorphisms is denoted $\operatorname{Aut}(G)$.
3. For each fixed $g \in G$, the conjugation map $c_g : G \to G$ defined by $c_g(x) = g x g^{-1}$ is an **inner automorphism**, forming the subgroup $\operatorname{Inn}(G) = \{c_g : g \in G\}$.
4. The **center** of $G$ is the subgroup of elements commuting with every element: $Z(G) = \{z \in G : zg = gz\ \forall\, g \in G\}$.

:::

For any fixed algebraic structure $G$, composition turns $\operatorname{End}(G)$ into a monoid (non-invertible self-maps like $x \mapsto e_G$ lack inverses) and turns $\operatorname{Aut}(G)$ into the full symmetry group of $G$. Conjugation supplies built-in automorphisms whose kernel is the center.

:::theorem Automorphism Group Structure and Inner Quotient $G / Z(G) \cong \operatorname{Inn}(G)$

For any group $G$:
1. Under function composition, $\operatorname{Aut}(G)$ is a group with identity $\operatorname{id}_G$.
2. For each $g \in G$, $c_g(x) = g x g^{-1}$ belongs to $\operatorname{Aut}(G)$, and the assignment $\Phi : G \to \operatorname{Aut}(G)$ defined by $\Phi(g) = c_g$ is a group homomorphism with $\ker(\Phi) = Z(G)$ and $\operatorname{im}(\Phi) = \operatorname{Inn}(G)$.
3. Consequently, by the First Isomorphism Theorem (Lecture 110),

$$
G / Z(G) \cong \operatorname{Inn}(G).
$$

:::proof

**1. Group axioms for $\operatorname{Aut}(G)$.** Function composition is associative, $\operatorname{id}_G$ is bijective and satisfies $\operatorname{id}_G(xy) = xy = \operatorname{id}_G(x)\operatorname{id}_G(y)$, the composition $\alpha \circ \beta$ of two bijective homomorphisms satisfies $(\alpha \circ \beta)(xy) = \alpha(\beta(x)\beta(y)) = \alpha(\beta(x))\alpha(\beta(y))$ and is bijective, and by Theorem 1 of Lecture 110, every $\alpha \in \operatorname{Aut}(G)$ has an inverse $\alpha^{-1} \in \operatorname{Aut}(G)$.

**2. Conjugation homomorphism.** Fix $g \in G$. For $x, y \in G$,

$$
c_g(xy) = g(xy)g^{-1} = (g x g^{-1})(g y g^{-1}) = c_g(x) c_g(y),
$$

so $c_g$ is an endomorphism; moreover $c_{g^{-1}} \circ c_g = \operatorname{id}_G = c_g \circ c_{g^{-1}}$, so $c_g \in \operatorname{Aut}(G)$. Next, for $g, h, x \in G$,

$$
(\Phi(gh))(x) = (gh)x(gh)^{-1} = g(h x h^{-1})g^{-1} = c_g(c_h(x)) = (\Phi(g) \circ \Phi(h))(x),
$$

so $\Phi : G \to \operatorname{Aut}(G)$ is a homomorphism with image $\operatorname{Inn}(G)$. Finally, $g \in \ker(\Phi)$ holds if and only if $g x g^{-1} = x$ for every $x \in G$, equivalently $gx = xg$ for all $x \in G$, which is the exact definition of $g \in Z(G)$.

**3. Conclusion.** Applying the First Isomorphism Theorem to $\Phi$ yields $G / Z(G) = G / \ker(\Phi) \cong \operatorname{im}(\Phi) = \operatorname{Inn}(G)$. $\square$

:::

:::

### Complete Morphism Hierarchy & Group Actions

Summarizing Lectures 109–111 in one glance:

| Morphism term | Domain $\to$ Codomain | Extra condition on homomorphism |
| :--- | :--- | :--- |
| **Homomorphism** | $A \to B$ | Respects the algebraic operations |
| **Monomorphism** | $A \to B$ | Injective ($\ker(\phi) = \{e\}$ for groups) |
| **Epimorphism** | $A \to B$ | Surjective ($\operatorname{im}(\phi) = B$) |
| **Isomorphism** | $A \to B$ | Bijective (invertible structural equivalence $A \cong B$) |
| **Endomorphism** | $A \to A$ | Same domain and codomain (forms composition monoid $\operatorname{End}(A)$) |
| **Automorphism** | $A \to A$ | Bijective endomorphism (forms symmetry group $\operatorname{Aut}(A)$) |

When a group $G$ moves elements of a set $X$, each group element induces a permutation of $X$—a homomorphism $G \to \operatorname{Sym}(X)$.

:::theorem Orbit-Stabilizer Theorem and Cayley's Representation

Let $G$ act on a set $X$ via a homomorphism $\rho : G \to \operatorname{Sym}(X)$ (written $g \cdot x = \rho(g)(x)$). For $x \in X$, let $\operatorname{Orb}_G(x) = \{g \cdot x : g \in G\}$ and $\operatorname{Stab}_G(x) = \{g \in G : g \cdot x = x\}$.
1. **Orbit-Stabilizer Theorem:** When $G$ is finite, $|G| = |\operatorname{Orb}_G(x)| \cdot |\operatorname{Stab}_G(x)|$.
2. **Cayley's Theorem:** Every group $G$ acts faithfully on itself by left translation $L_g(x) = gx$, yielding an injective homomorphism (monomorphism) $G \hookrightarrow \operatorname{Sym}(G)$.

:::proof

**1. Orbit-Stabilizer bijection.** Write $S = \operatorname{Stab}_G(x) \le G$. Two group elements $g_1, g_2 \in G$ send $x$ to the same point $g_1 \cdot x = g_2 \cdot x$ if and only if $(g_2^{-1} g_1) \cdot x = x$, i.e., $g_2^{-1} g_1 \in S$, equivalently $g_1 S = g_2 S$. Thus the map $gS \mapsto g \cdot x$ is a well-defined bijection between the left cosets of $S$ in $G$ and the orbit $\operatorname{Orb}_G(x)$. Because every left coset $gS$ has size $|S|$ and partitions $G$, multiplying coset count $|\operatorname{Orb}_G(x)|$ by coset size $|S|$ gives $|G|$.

**2. Cayley embedding.** For each $g \in G$, left multiplication $L_g : G \to G$ is a bijection with inverse $L_{g^{-1}}$, and $L_{gh}(x) = (gh)x = g(hx) = (L_g \circ L_h)(x)$, so $\lambda : g \mapsto L_g$ is a homomorphism $G \to \operatorname{Sym}(G)$. If $g \in \ker(\lambda)$, then $g = g e_G = L_g(e_G) = \operatorname{id}_G(e_G) = e_G$, forcing $g = e_G$. By the kernel criterion, $\lambda$ is a monomorphism. $\square$

:::

:::`,
      String.raw`#### Computing Automorphisms of $(\mathbb{Z}/5\mathbb{Z}, +)$ vs $S_3$

1. **Automorphisms of a cyclic group $\mathbb{Z}/5\mathbb{Z}$:**
   Any group homomorphism $\alpha : \mathbb{Z}/5\mathbb{Z} \to \mathbb{Z}/5\mathbb{Z}$ is completely determined by $\alpha([1]_5) = [k]_5$, since $\alpha([m]_5) = m\,\alpha([1]_5) = [mk]_5$.
   - Total **endomorphisms** $|\operatorname{End}(\mathbb{Z}/5\mathbb{Z})| = 5$ (including $k = 0$, the zero map $[x] \mapsto [0]$!).
   - Bijective (**automorphism**) iff $\gcd(k, 5) = 1$, i.e., $k \in \{1, 2, 3, 4\}$.
   - Thus $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) \cong (\mathbb{Z}/5\mathbb{Z})^\times \cong \mathbb{Z}/4\mathbb{Z}$ has size $4$: e.g., doubling $x \mapsto 2x \pmod 5$ permutes residues $1 \mapsto 2 \mapsto 4 \mapsto 3 \mapsto 1$.
2. **Non-abelian example $S_3$:**
   Because the center of $S_3$ is trivial ($Z(S_3) = \{e\}$), Theorem 1 gives $S_3 / \{e\} \cong \operatorname{Inn}(S_3)$, so all six permutations act distinctly by inner conjugation $x \mapsto \sigma x \sigma^{-1}$.`,
      String.raw`1. Compute $|\operatorname{End}(\mathbb{Z}/6\mathbb{Z})|$ and $|\operatorname{Aut}(\mathbb{Z}/6\mathbb{Z})|$. Which multiplier maps are non-invertible endomorphisms?
2. Show that for any abelian group $G$, $\operatorname{Inn}(G)$ consists only of the identity automorphism, yet $\alpha(x) = -x$ is a nontrivial outer automorphism whenever $G$ contains an element of order greater than $2$.
3. Use Cayley's theorem to write down explicit permutations in $S_3$ representing left multiplication in $\mathbb{Z}/3\mathbb{Z}$.`,
      [
        'Every automorphism is an endomorphism, but why is the zero map on (Z/nZ, +) an endomorphism that fails to be an automorphism?',
        'Why do non-abelian groups possess nontrivial inner automorphisms whereas abelian groups have Inn(G) = {id}?'
      ]
    )
  },
  {
    id: 'L112-linear-isomorphisms-similarity',
    topicId: 'linear-algebra',
    lectureNumber: 112,
    title: 'Ring, Field, and Linear Isomorphisms',
    subtitle: 'Structure-preserving maps across rings, finite fields, and vector spaces',
    durationMinutes: 55,
    packNumber: 28,
    packSlot: 4,
    sundaySession: 28,
    sundaySlot: 4,
    question:
      'How do ring homomorphisms, Frobenius field automorphisms, and vector-space isomorphisms extend morphisms beyond a single operation?',
    theoreticalCitations: [
      {
        formulaName: 'Coordinate and Matrix Algebra Isomorphism',
        expression:
          '\\dim(V) = \\dim(W) < \\infty \\iff V \\cong W, \\qquad \\operatorname{End}_F(V) \\cong F^{n \\times n}',
        source: 'Axler, Linear Algebra Done Right (4th ed., 2024)',
        theoremOrEquation: 'Section 3D: Invertibility and Isomorphic Vector Spaces'
      },
      {
        formulaName: 'Frobenius Endomorphism in Characteristic p',
        expression:
          '(a + b)^p = a^p + b^p \\quad \\text{and} \\quad (ab)^p = a^p b^p \\quad (\\text{char}(F) = p)',
        source: 'Dummit & Foote, Abstract Algebra (3rd ed., 2004)',
        theoremOrEquation: 'Section 14.3: Finite Fields and the Frobenius Automorphism'
      }
    ],
    paperReferences: [AXLER_LINEAR, DUMMIT_FOOTE],
    codeReferences: [],
    implementationChoices: [],
    prerequisites: [
      'L110-isomorphisms-quotient-groups',
      'L05-linear-maps-matrices',
      'L08-eigenvalues-without-diagonalization'
    ],
    softLinks: [
      {
        targetId: 'L09-complex-inner-products-hilbert',
        relationship:
          'Metric enhancement: inner products refine linear isomorphisms into length-preserving unitary maps.'
      }
    ],
    content: lessonContent(
      'Groups carry one binary operation, while rings, finite fields, and vector spaces carry addition paired with multiplication or scalar scaling. Ring homomorphisms preserve both operations simultaneously, the Frobenius map provides a remarkable field automorphism in prime characteristic, and vector-space isomorphisms show that dimension classifies finite-dimensional vector spaces completely up to isomorphism.',
      String.raw`### Ring homomorphisms and finite-field Frobenius maps

When an algebraic set has both addition $+$ and multiplication $\cdot$ (a **ring** with multiplicative identity $1$, or a **field** when every nonzero element is invertible), a morphism must respect both laws at once.

:::definition Ring and Field Homomorphism

Let $R$ and $S$ be rings with identities $1_R, 1_S$. A **ring homomorphism** is a map $\varphi : R \to S$ satisfying for all $a, b \in R$:

$$
\varphi(a + b) = \varphi(a) + \varphi(b), \qquad \varphi(ab) = \varphi(a)\varphi(b), \qquad \varphi(1_R) = 1_S.
$$

Its kernel is $\ker(\varphi) = \{a \in R : \varphi(a) = 0_S\}$. A bijective ring homomorphism is a **ring isomorphism** (or **field isomorphism** when $R, S$ are fields).

:::

In prime characteristic $p$ (Lecture 3), every intermediate binomial coefficient $\binom{p}{k}$ for $0 < k < p$ is divisible by $p$, causing the $p$-th power map to distribute cleanly across sums!

:::theorem Frobenius Automorphism and Field Morphism Injectivity

Let $F$ be any field of prime characteristic $p$:
1. **Ring Homomorphism Injectivity on Fields:** Every ring homomorphism $\varphi : F \to R$ from a field $F$ into a nonzero ring $R$ is automatically a **monomorphism** ($\ker(\varphi) = \{0\}$).
2. **Frobenius Endomorphism & Finite-Field Automorphism:** The **Frobenius map** $\operatorname{Frob} : F \to F$ defined by $\operatorname{Frob}(x) = x^p$ is a ring endomorphism of $F$; when $F$ is finite ($|F| = p^k$), $\operatorname{Frob} \in \operatorname{Aut}(F)$ is a field automorphism fixing the prime subfield $\mathbb{F}_p$.

:::proof

**1. Injectivity on a field.** Suppose $\ker(\varphi) \ne \{0\}$, so there exists $a \in F \setminus \{0\}$ with $\varphi(a) = 0_R$. Since $F$ is a field, $a$ has inverse $a^{-1} \in F$, giving

$$
1_R = \varphi(1_F) = \varphi(a a^{-1}) = \varphi(a)\varphi(a^{-1}) = 0_R \cdot \varphi(a^{-1}) = 0_R,
$$

which forces every $r = r \cdot 1_R = r \cdot 0_R = 0_R$, contradicting $R \ne \{0\}$. Thus $\ker(\varphi) = \{0\}$, so by Lecture 109 (applied to $(F, +)$), $\varphi$ is injective.

**2. Binomial cancellation in Frobenius.** Clearly $\operatorname{Frob}(1) = 1^p = 1$ and $\operatorname{Frob}(ab) = (ab)^p = a^p b^p = \operatorname{Frob}(a)\operatorname{Frob}(b)$ because multiplication in $F$ is commutative. For sums, expand by the Binomial Theorem:

$$
(a + b)^p = \sum_{k=0}^p \binom{p}{k} a^{p-k} b^k = a^p + b^p + \sum_{k=1}^{p-1} \binom{p}{k} a^{p-k} b^k.
$$

For each $1 \le k \le p - 1$, $\binom{p}{k} = \frac{p!}{k!(p-k)!}$ has prime numerator $p$ and denominator factors strictly smaller than $p$, so $p \mid \binom{p}{k}$; since $\operatorname{char}(F) = p$, those intermediate terms vanish, leaving $(a + b)^p = a^p + b^p$. Because $F$ is a field, Part 1 makes $\operatorname{Frob}$ injective; when $F$ is finite, any injective self-map is automatically surjective (Pigeonhole Principle), hence a field automorphism $\operatorname{Frob} \in \operatorname{Aut}(F)$. For $x \in \mathbb{F}_p$, Fermat's Little Theorem gives $x^p = x$. $\square$

:::

:::

### Vector-space isomorphisms, $\operatorname{End}(V)$, and matrix similarity

In linear algebra, linear maps (Lecture 5) are precisely vector-space homomorphisms! Requiring bijectivity yields **linear isomorphisms**, which classify finite-dimensional vector spaces completely by a single integer: their dimension.

:::definition Linear Isomorphism and Automorphism Group $\operatorname{GL}(V)$

Let $V$ and $W$ be vector spaces over a field $F$. A linear map $T : V \to W$ is a **vector-space isomorphism** if it is bijective ($V \cong W$). The linear endomorphisms $T : V \to V$ form the ring/algebra $\operatorname{End}_F(V)$, and the invertible linear automorphisms form the general linear group $\operatorname{GL}(V) = \operatorname{Aut}_F(V)$.

:::

Choosing an ordered basis turns $V$ into coordinate vectors $F^n$ and turns $\operatorname{End}_F(V)$ into matrices $F^{n \times n}$; changing bases acts as inner automorphism conjugation in $\operatorname{GL}_n(F)$.

:::theorem Coordinate Classification and Matrix Algebra Isomorphism

Let $V$ and $W$ be finite-dimensional vector spaces over a field $F$:
1. $V \cong W$ if and only if $\dim(V) = \dim(W)$.
2. Every choice of ordered basis $\mathcal{B} = (v_1, \ldots, v_n)$ of $V$ defines a linear isomorphism $\Phi_{\mathcal{B}} : V \to F^n$ sending $\sum_{j=1}^n x_j v_j \mapsto (x_1, \ldots, x_n)^T$, and an algebra isomorphism $\operatorname{End}_F(V) \xrightarrow{\sim} F^{n \times n}$ via $T \mapsto [T]_{\mathcal{B} \leftarrow \mathcal{B}}$.
3. Changing from basis $\mathcal{B}$ to $\mathcal{C}$ applies an inner automorphism $A \mapsto P^{-1} A P$ of $F^{n \times n}$ (matrix similarity, Lecture 8), preserving trace, determinant, and eigenvalues.

:::proof

**1 & 2. Basis bijection.** Fix an ordered basis $\mathcal{B} = (v_1, \ldots, v_n)$ of $V$ and define $C(x_1, \ldots, x_n)^T = \sum_{j=1}^n x_j v_j$. Linearity holds directly, $\operatorname{im}(C) = \operatorname{span}(\mathcal{B}) = V$ (surjective), and linear independence of $\mathcal{B}$ forces $\ker(C) = \{0\}$ (injective); thus $\Phi_{\mathcal{B}} = C^{-1} : V \xrightarrow{\sim} F^n$ is a linear isomorphism. If $\dim(V) = \dim(W) = n$, composing $\Phi_{\mathcal{B}_W}^{-1} \circ \Phi_{\mathcal{B}_V}$ yields an isomorphism $V \xrightarrow{\sim} W$. Conversely, if $T : V \to W$ is a linear isomorphism, then by Rank-Nullity (Lecture 5) with $\ker(T) = \{0\}$ and $\operatorname{im}(T) = W$, $\dim(V) = 0 + \dim(W)$. Finally, $T \mapsto [T]_{\mathcal{B} \leftarrow \mathcal{B}}$ preserves sums, scalar multiples, and composition (Lecture 5) and recovers $T$ uniquely from the column images $T(v_j)$, establishing $\operatorname{End}_F(V) \cong F^{n \times n}$.

**3. Change of basis as conjugation.** If $P = [\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{C}} \in \operatorname{GL}_n(F)$ translates $\mathcal{C}$-coordinates to $\mathcal{B}$-coordinates, then $T$ acts in $\mathcal{C}$-coordinates as $[T]_{\mathcal{C} \leftarrow \mathcal{C}} = P^{-1} [T]_{\mathcal{B} \leftarrow \mathcal{B}} P$, an inner automorphism of the multiplicative unit group $\operatorname{GL}_n(F)$ and linear ring endomorphism of $F^{n \times n}$. $\square$

:::

:::`,
      String.raw`#### Concrete Verification: CRT Ring Isomorphism & Coordinate Matrix Conjugation

1. **Ring Isomorphism via Chinese Remainder Theorem:**
   Consider $\psi : \mathbb{Z}/6\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$ given by $\psi([x]_6) = ([x]_2, [x]_3)$.
   - It preserves BOTH addition and multiplication: $\psi([xy]_6) = ([xy]_2, [xy]_3) = ([x]_2[y]_2, [x]_3[y]_3) = \psi([x]_6)\psi([y]_6)$ and $\psi([1]_6) = ([1]_2, [1]_3)$.
   - Since $[x]_6 \in \ker(\psi) \iff 2 \mid x \text{ and } 3 \mid x \iff 6 \mid x$, the kernel is $\{[0]_6\}$; since both rings have $6$ elements, $\psi$ is a **ring isomorphism** $\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$.
2. **Coordinate Isomorphism & Similarity in $F^2$:**
   Suppose $T \in \operatorname{End}_{\mathbb{R}}(\mathbb{R}^2)$ has standard matrix $A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$. Relative to the eigenvector basis $\mathcal{C} = ((1,0)^T, (1,1)^T)$ with transition matrix $P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, inner conjugation yields

$$
[T]_{\mathcal{C} \leftarrow \mathcal{C}} = P^{-1} A P = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix},
$$

giving two different matrix labels for the exact same abstract linear endomorphism $T$.`,
      String.raw`1. Explain why the Frobenius map $x \mapsto x^2$ over $\mathbb{F}_4 = \mathbb{F}_2[\alpha]/(\alpha^2 + \alpha + 1)$ satisfies $\operatorname{Frob}(1 + \alpha) = 1 + \alpha^2 = \alpha$ and is a nontrivial field automorphism of order $2$.
2. Verify explicitly whether $\varphi : \mathbb{Z}/4\mathbb{Z} \to \mathbb{Z}/4\mathbb{Z}$ defined by $\varphi([x]_4) = [2x]_4$ is a group endomorphism versus a ring homomorphism (hint: check $\varphi([1] \cdot [1])$).
3. Show that any two real vector spaces $V$ and $W$ of dimension $3$ are linearly isomorphic, even if $V = \mathbb{R}^3$ and $W$ consists of quadratic polynomials $a + bx + cx^2$.`,
      [
        'Why can a map like x -> 2x mod 4 be a valid additive group homomorphism yet fail to be a ring homomorphism?',
        'How does matrix similarity B = P^{-1} A P relate the algebra isomorphism End(V) ~= F^{n x n} to inner automorphisms of GL_n(F)?'
      ]
    )
  }
];
