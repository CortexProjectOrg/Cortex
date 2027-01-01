import type { EditionNineContentUpgrade } from './types';

export const EDITION_NINE_BATCH_01: Record<string, EditionNineContentUpgrade> = {
  'L01-sets-maps-proofs': {
    lemmaSection: String.raw`### Supporting Lemma: Cancellation Laws for Map Composition

Knowing when a map can be cancelled from the left or right of a composition translates injectivity and surjectivity directly into equational statements about $\circ$.

:::lemma Left- and Right-Cancellation Characterization

Let $f : A \to B$ be a map between sets.
1. $f$ is injective if and only if for every set $Z$ and all maps $u, v : Z \to A$, the equality $f \circ u = f \circ v$ implies $u = v$.
2. $f$ is surjective if and only if for every set $Z$ and all maps $u, v : B \to Z$, the equality $u \circ f = v \circ f$ implies $u = v$.

:::proof

**1. Left cancellation and injectivity.** Suppose first that $f$ is injective, and let $u, v : Z \to A$ satisfy $f \circ u = f \circ v$. For every element $z \in Z$, we have

$$
f(u(z)) = (f \circ u)(z) = (f \circ v)(z) = f(v(z)).
$$

Because $f$ is injective, $f(u(z)) = f(v(z))$ implies $u(z) = v(z)$. Since this holds for every $z \in Z$, we conclude that $u = v$.

Conversely, suppose $f$ satisfies the left-cancellation property, and let $a, a' \in A$ satisfy $f(a) = f(a')$. Let $Z = \{\ast\}$ be a one-element set and define maps $u, v : Z \to A$ by $u(\ast) = a$ and $v(\ast) = a'$. Then

$$
(f \circ u)(\ast) = f(a) = f(a') = (f \circ v)(\ast),
$$

so $f \circ u = f \circ v$. Left cancellation forces $u = v$, whence $a = u(\ast) = v(\ast) = a'$. Hence $f$ is injective.

**2. Right cancellation and surjectivity.** Suppose first that $f$ is surjective, and let $u, v : B \to Z$ satisfy $u \circ f = v \circ f$. Take any $b \in B$. By surjectivity of $f$, there exists $a \in A$ with $f(a) = b$. Evaluating $u$ and $v$ at $b$ yields

$$
u(b) = u(f(a)) = (u \circ f)(a) = (v \circ f)(a) = v(f(a)) = v(b).
$$

Because $b \in B$ was arbitrary, $u = v$.

Conversely, suppose $f$ satisfies the right-cancellation property. Take $Z = \{0, 1\}$, and define $u, v : B \to \{0, 1\}$ by setting $u(b) = 1$ for every $b \in B$, and

$$
v(b) = \begin{cases} 1 & \text{if } b \in f(A), \\ 0 & \text{if } b \notin f(A). \end{cases}
$$

For every $a \in A$, we have $f(a) \in f(A)$ by definition of the image, so $(v \circ f)(a) = v(f(a)) = 1 = u(f(a)) = (u \circ f)(a)$. Hence $u \circ f = v \circ f$. By right cancellation, $u = v$. Therefore every $b \in B$ satisfies $v(b) = u(b) = 1$, which by construction of $v$ implies $b \in f(A)$. Thus $f(A) = B$, so $f$ is surjective. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (One-Sided Composition Properties).** Let $f : A \to B$ and $g : B \to C$ be maps.
1. Prove that if $g \circ f$ is surjective, then $g$ must be surjective. Construct an explicit counterexample showing that $f$ need not be surjective.
2. Prove that if $g \circ f$ is injective, then $f$ must be injective. Construct an explicit counterexample showing that $g$ need not be injective.

:::hint

For each universal implication, unpack the definition of $(g \circ f)(a) = g(f(a))$ directly: in part 1, exhibit an element of $B$ mapped to $c$ by $g$; in part 2, apply $g$ after assuming $f(a) = f(a')$. For the counterexamples, choose a non-surjective inclusion $f : 2\mathbb{Z} \to \mathbb{Z}$ with a constant map $g : \mathbb{Z} \to \{0\}$ in part 1, and choose $f$ injective on a small set with $g$ collapsing distinct elements outside or inside $f(A)$ in part 2.

:::

:::solution

**Formal Proof.**

**1. Surjective composition.** Suppose $g \circ f : A \to C$ is surjective, and let $c \in C$ be arbitrary. By surjectivity of $g \circ f$, there exists $a \in A$ such that $(g \circ f)(a) = c$. Setting $b = f(a) \in B$, we have $g(b) = g(f(a)) = (g \circ f)(a) = c$, so $b$ is a preimage of $c$ under $g$. Hence $g$ is surjective.

To see that $f$ need not be surjective, let $A = 2\mathbb{Z}$ (the even integers), $B = \mathbb{Z}$, and $C = \{0\}$, with $f(2k) = 2k$ and $g(n) = 0$ for all $n \in \mathbb{Z}$. Then $(g \circ f)(2k) = 0$ attains the sole element of $C$, so $g \circ f$ is surjective, whereas $1 \in \mathbb{Z}$ has no preimage under $f$, so $f$ is not surjective.

**2. Injective composition.** Suppose $g \circ f : A \to C$ is injective, and suppose $f(a) = f(a')$ for some $a, a' \in A$. Applying $g$ to both sides gives

$$
(g \circ f)(a) = g(f(a)) = g(f(a')) = (g \circ f)(a').
$$

By injectivity of $g \circ f$, it follows that $a = a'$. Hence $f$ is injective.

To see that $g$ need not be injective, let $A = \{0\}$, $B = \{0, 1\}$, and $C = \{0\}$, with $f(0) = 0$ and $g(0) = g(1) = 0$. Since $A$ is a singleton, $g \circ f$ is automatically injective, whereas $g(0) = 0 = g(1)$ with $0 \ne 1$, so $g$ is not injective. $\square$

:::

**Exercise 2 (Composition of Bijections and Inversion Order).** Let $f : A \to B$ and $g : B \to C$ be bijective maps. Prove first that map composition is associative (for any composable maps $h \circ (g \circ f) = (h \circ g) \circ f$), and then prove that $g \circ f$ is bijective with two-sided inverse $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.

:::hint

By the Inverse Criterion for Maps, you do not need to verify injectivity and surjectivity of $g \circ f$ separately if you check directly that $f^{-1} \circ g^{-1}$ satisfies both two-sided inverse equations for $g \circ f$. Use associativity of composition to collapse the middle pair in each product.

:::

:::solution

**Formal Proof.**

First, for any maps $f : A \to B$, $g : B \to C$, and $h : C \to D$ and any $a \in A$,

$$
(h \circ (g \circ f))(a) = h((g \circ f)(a)) = h(g(f(a))) = (h \circ g)(f(a)) = ((h \circ g) \circ f)(a),
$$

so $h \circ (g \circ f) = (h \circ g) \circ f$.

Now suppose $f : A \to B$ and $g : B \to C$ are bijective, so by the Inverse Criterion for Maps their unique two-sided inverses $f^{-1} : B \to A$ and $g^{-1} : C \to B$ exist and satisfy $f^{-1} \circ f = \operatorname{id}_A$, $f \circ f^{-1} = \operatorname{id}_B$, $g^{-1} \circ g = \operatorname{id}_B$, and $g \circ g^{-1} = \operatorname{id}_C$. Set $h = f^{-1} \circ g^{-1} : C \to A$. By associativity of composition,

$$
h \circ (g \circ f) = (f^{-1} \circ g^{-1}) \circ (g \circ f) = f^{-1} \circ ((g^{-1} \circ g) \circ f) = f^{-1} \circ (\operatorname{id}_B \circ f) = f^{-1} \circ f = \operatorname{id}_A,
$$

and similarly

$$
(g \circ f) \circ h = (g \circ f) \circ (f^{-1} \circ g^{-1}) = g \circ ((f \circ f^{-1}) \circ g^{-1}) = g \circ (\operatorname{id}_B \circ g^{-1}) = g \circ g^{-1} = \operatorname{id}_C.
$$

Thus $h = f^{-1} \circ g^{-1}$ is a two-sided inverse of $g \circ f$. By the Inverse Criterion for Maps (including uniqueness), $g \circ f$ is bijective and $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$. $\square$

:::

**Exercise 3 (One-Sided Inverses and Failure of Uniqueness).** Given $f : A \to B$, a map $\ell : B \to A$ is a *left inverse* if $\ell \circ f = \operatorname{id}_A$, and $r : B \to A$ is a *right inverse* if $f \circ r = \operatorname{id}_B$.
1. Prove that if $f$ has both a left inverse $\ell$ and a right inverse $r$, then $\ell = r$ and $f$ is bijective.
2. Construct an explicit map $f : A \to B$ that admits at least two distinct right inverses, prove that both maps are right inverses, and prove why $f$ admits no left inverse.

:::hint

For part 1, evaluate $\ell \circ f \circ r$ in two ways using associativity of composition. For part 2, pick a surjective map that is not injective (for example, from a two-element set onto a one-element set, or from $\mathbb{Z}$ onto $\mathbb{Z}_{\ge 0}$) and check Exercise 1 part 2 to rule out any left inverse.

:::

:::solution

**Formal Proof.**

**1. Equality of left and right inverses.** Assume $\ell \circ f = \operatorname{id}_A$ and $f \circ r = \operatorname{id}_B$. Using associativity of map composition,

$$
\ell = \ell \circ \operatorname{id}_B = \ell \circ (f \circ r) = (\ell \circ f) \circ r = \operatorname{id}_A \circ r = r.
$$

Setting $h = \ell = r$, we have $h \circ f = \operatorname{id}_A$ and $f \circ h = \operatorname{id}_B$, so $h$ is a two-sided inverse of $f$. By the Inverse Criterion for Maps, $f$ is bijective.

**2. Explicit example with multiple right inverses.** Let $A = \{0, 1\}$, $B = \{0\}$, and define $f : A \to B$ by $f(0) = f(1) = 0$. Define $r_0, r_1 : B \to A$ by $r_0(0) = 0$ and $r_1(0) = 1$. Then $r_0 \ne r_1$, and for each $k \in \{0, 1\}$,

$$
(f \circ r_k)(0) = f(k) = 0 = \operatorname{id}_B(0),
$$

so both $r_0$ and $r_1$ are right inverses of $f$. If $f$ had a left inverse $\ell : B \to A$, then $\ell \circ f = \operatorname{id}_A$ would be injective; by Exercise 1 part 2, $f$ would have to be injective, contradicting $f(0) = f(1)$ with $0 \ne 1$. Hence $f$ has no left inverse. $\square$

:::`
  },
  'L02-groups-modular-arithmetic': {
    lemmaSection: String.raw`### Supporting Lemma: Power Identity in Finite Abelian Groups and Euler's Theorem

In the proof of Fermat's Little Theorem, left multiplication by a unit permutes $(\mathbb{Z}/p\mathbb{Z})^\times$. The exact same permutation argument applies to any finite abelian group and yields Euler's theorem for arbitrary moduli $n \ge 2$.

:::lemma Finite Abelian Group Power Identity and Euler's Theorem

Let $(G, \cdot)$ be a finite abelian group of order $|G| = m \ge 1$ with identity $e$. Then $g^m = e$ for every $g \in G$. Consequently, for every integer $n \ge 2$ and every $a \in \mathbb{Z}$ with $\gcd(a, n) = 1$, writing $\varphi(n) = |(\mathbb{Z}/n\mathbb{Z})^\times|$, we have

$$
a^{\varphi(n)} \equiv 1 \pmod n.
$$

:::proof

Fix $g \in G$, and define left multiplication $L_g : G \to G$ by $L_g(x) = gx$. Because $g$ has an inverse $g^{-1} \in G$, for every $x \in G$ we have

$$
(L_{g^{-1}} \circ L_g)(x) = g^{-1}(gx) = (g^{-1}g)x = ex = x, \qquad (L_g \circ L_{g^{-1}})(x) = g(g^{-1}x) = (gg^{-1})x = ex = x.
$$

Thus $L_{g^{-1}}$ is a two-sided inverse of $L_g$, so by Lecture 1, $L_g$ is a bijection from $G$ onto $G$.

Let $x_1, x_2, \ldots, x_m$ be a list of the $m$ distinct elements of $G$, and set $P = x_1 x_2 \cdots x_m \in G$. Because $L_g$ is a bijection, the elements $gx_1, gx_2, \ldots, gx_m$ are precisely the $m$ elements of $G$ in some permuted order. Since $G$ is associative and commutative, multiplying all elements in each list produces the same element of $G$:

$$
\prod_{i=1}^m (g x_i) = \prod_{i=1}^m x_i = P.
$$

Repeatedly applying associativity and commutativity on the left-hand side collects all $m$ factors of $g$ in front:

$$
g^m P = P = e P.
$$

Because $P \in G$ has an inverse $P^{-1} \in G$, multiplying both sides on the right by $P^{-1}$ yields $g^m = e$.

Finally, fix $n \ge 2$ and $a \in \mathbb{Z}$ with $\gcd(a, n) = 1$. The unit set $G = (\mathbb{Z}/n\mathbb{Z})^\times$ is a finite abelian group of order $m = \varphi(n)$ with identity $[1]$ and $[a] \in (\mathbb{Z}/n\mathbb{Z})^\times$. Applying the group identity gives $[a]^{\varphi(n)} = [1]$, which means $a^{\varphi(n)} \equiv 1 \pmod n$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Monoid of Units and Modular Arithmetic Counterexamples).** Let $(M, \cdot)$ be a monoid with identity $e$, and define its set of units by $M^\times = \{u \in M : \exists\, v \in M \text{ such that } uv = vu = e\}$.
1. Prove that every $u \in M^\times$ has a unique two-sided inverse in $M^\times$, and prove that $(M^\times, \cdot)$ is a group.
2. Prove why $(\mathbb{Z}_{\ge 0}, +)$ and $(\mathbb{Z}/4\mathbb{Z}, \cdot)$ are monoids that fail to be groups, specifying which group axiom fails in each case. Also determine all elements of $(\mathbb{Z}/10\mathbb{Z})^\times$ and compute the multiplicative inverse of each unit modulo $10$.

:::hint

For part 1, verify uniqueness of inverses just as in a group, then check closure of $M^\times$ under multiplication using $(u_1 u_2)(v_2 v_1) = e$ and $(v_2 v_1)(u_1 u_2) = e$, and note that $u^{-1}$ is invertible with inverse $u$. For part 2, use the Bézout criterion to characterize $(\mathbb{Z}/10\mathbb{Z})^\times$ as $\{[a] : \gcd(a, 10) = 1\}$.

:::

:::solution

**Formal Proof.**

**1. Group structure of $M^\times$.** Let $u \in M^\times$, and suppose $v, w \in M$ both satisfy $uv = vu = e$ and $uw = wu = e$. By associativity and the identity property in $M$,

$$
v = ve = v(uw) = (vu)w = ew = w,
$$

so $u$ has a unique two-sided inverse $u^{-1} \in M$. Moreover, because $u^{-1}u = u u^{-1} = e$, the element $u$ witnesses that $u^{-1} \in M^\times$ with $(u^{-1})^{-1} = u$. Next, $ee = e$ shows $e \in M^\times$. If $u_1, u_2 \in M^\times$, then

$$
(u_1 u_2)(u_2^{-1} u_1^{-1}) = u_1(u_2 u_2^{-1})u_1^{-1} = u_1 e u_1^{-1} = u_1 u_1^{-1} = e,
$$

and similarly $(u_2^{-1} u_1^{-1})(u_1 u_2) = e$, so $u_1 u_2 \in M^\times$ (closure). Associativity on $M^\times$ is inherited from $M$, $e \in M^\times$ is the identity, and every $u \in M^\times$ has inverse $u^{-1} \in M^\times$. Thus $(M^\times, \cdot)$ is a group.

**2. Non-group monoids and units modulo $10$.** Addition on $\mathbb{Z}_{\ge 0}$ is associative with identity $0$, so $(\mathbb{Z}_{\ge 0}, +)$ is a monoid; however, $1 \in \mathbb{Z}_{\ge 0}$ has no inverse in $\mathbb{Z}_{\ge 0}$ because $1 + b \ge 1 > 0$ for every $b \in \mathbb{Z}_{\ge 0}$, so the inverse axiom fails. Multiplication on $\mathbb{Z}/4\mathbb{Z}$ is associative with identity $[1]$, so $(\mathbb{Z}/4\mathbb{Z}, \cdot)$ is a monoid; however, $[0]$ and $[2]$ have no multiplicative inverses because $[0][b] = [0] \ne [1]$ for all $[b]$ and $\gcd(2, 4) = 2 \ne 1$ (indeed $[2] \cdot [0] = [0]$, $[2] \cdot [1] = [2]$, $[2] \cdot [2] = [0]$, $[2] \cdot [3] = [2]$), so the inverse axiom fails.

For $n = 10$, the Bézout criterion states $[a] \in (\mathbb{Z}/10\mathbb{Z})^\times$ if and only if $\gcd(a, 10) = 1$, which among $0 \le a \le 9$ selects precisely $[1], [3], [7], [9]$. Direct multiplication modulo $10$ gives $[1][1] = [1]$, $[3][7] = [21] = [1]$, and $[9][9] = [81] = [1]$, so $[1]^{-1} = [1]$, $[3]^{-1} = [7]$, $[7]^{-1} = [3]$, and $[9]^{-1} = [9]$. $\square$

:::

**Exercise 2 (Group Cancellation, Linear Equations, and $(\mathbb{Z}/4\mathbb{Z}, +)$).** Let $(G, \cdot)$ be a group with identity $e$.
1. Prove directly from the group axioms that for all $a, x, y \in G$, if $ax = ay$ then $x = y$, and if $xa = ya$ then $x = y$.
2. Prove that for all $a, b \in G$, each of the equations $ax = b$ and $ya = b$ has a unique solution in $G$, and deduce that for every $a \in G$, the left-translation map $L_a : G \to G$ ($x \mapsto ax$) is a bijection. Illustrate this explicitly by constructing the full Cayley addition table for $(\mathbb{Z}/4\mathbb{Z}, +)$ and identifying every element's inverse.

:::hint

In part 1, multiply on the appropriate side by $a^{-1}$ and apply associativity. In part 2, check $x = a^{-1}b$ and $y = ba^{-1}$ for existence and use part 1 for uniqueness; for the Cayley table of $(\mathbb{Z}/4\mathbb{Z}, +)$, observe that every row and column contains $[0], [1], [2], [3]$ exactly once.

:::

:::solution

**Formal Proof.**

**1. Cancellation laws.** Suppose $ax = ay$. Because $G$ is a group, $a^{-1} \in G$ exists. Multiplying on the left by $a^{-1}$ and using associativity and the identity property gives

$$
x = ex = (a^{-1}a)x = a^{-1}(ax) = a^{-1}(ay) = (a^{-1}a)y = ey = y.
$$

Similarly, if $xa = ya$, multiplying on the right by $a^{-1}$ gives

$$
x = xe = x(aa^{-1}) = (xa)a^{-1} = (ya)a^{-1} = y(aa^{-1}) = ye = y.
$$

**2. Unique solutions and addition table modulo $4$.** Fix $a, b \in G$. Setting $x = a^{-1}b \in G$ gives $ax = a(a^{-1}b) = (aa^{-1})b = eb = b$. If $x' \in G$ also satisfies $ax' = b$, then $ax' = ax$, so left cancellation yields $x' = x$; hence $x = a^{-1}b$ is the unique solution to $ax = b$. Symmetrically, $y = ba^{-1}$ satisfies $ya = (ba^{-1})a = b(a^{-1}a) = b$, and right cancellation gives uniqueness. Since every $b \in G$ has a unique $x \in G$ with $L_a(x) = ax = b$, $L_a$ is bijective.

For $(\mathbb{Z}/4\mathbb{Z}, +)$, the addition table is:

$$
\begin{array}{c|cccc}
+ & [0] & [1] & [2] & [3] \\ \hline
[0] & [0] & [1] & [2] & [3] \\
[1] & [1] & [2] & [3] & [0] \\
[2] & [2] & [3] & [0] & [1] \\
[3] & [3] & [0] & [1] & [2]
\end{array}
$$

Each row and column is a permutation of $\{[0], [1], [2], [3]\}$, and reading the entries equal to $[0]$ gives the additive inverses $-[0] = [0]$, $-[1] = [3]$, $-[2] = [2]$, and $-[3] = [1]$. $\square$

:::

**Exercise 3 (Commutativity Criteria via Inversion).** Let $G$ be a group with identity $e$.
1. Prove that $G$ is abelian if and only if $(ab)^{-1} = a^{-1}b^{-1}$ for all $a, b \in G$.
2. Prove that if $g^2 = e$ for every $g \in G$, then $G$ is abelian.

:::hint

For part 1, combine $(ab)^{-1} = b^{-1}a^{-1}$ with the double-inversion law $(x^{-1})^{-1} = x$. For part 2, show that $g^2 = e$ implies $g = g^{-1}$ for all $g \in G$, and apply part 1 or invert $ab$.

:::

:::solution

**Formal Proof.**

**1. Product inversion criterion for commutativity.** If $G$ is abelian, then for all $a, b \in G$, $(ab)^{-1} = b^{-1}a^{-1} = a^{-1}b^{-1}$ because $a^{-1}$ and $b^{-1}$ commute in $G$.

Conversely, suppose $(ab)^{-1} = a^{-1}b^{-1}$ for all $a, b \in G$. By the product-inversion rule in any group, $(ab)^{-1} = b^{-1}a^{-1}$, so $a^{-1}b^{-1} = b^{-1}a^{-1}$ for all $a, b \in G$. Given arbitrary $x, y \in G$, take $a = x^{-1}$ and $b = y^{-1}$. Using $(g^{-1})^{-1} = g$, we obtain

$$
xy = (x^{-1})^{-1}(y^{-1})^{-1} = (y^{-1})^{-1}(x^{-1})^{-1} = yx.
$$

Thus $G$ is abelian.

**2. Exponent-two groups are abelian.** Suppose $g^2 = e$ for every $g \in G$. Then for any $g \in G$, $gg = e$, so by uniqueness of the inverse in $G$, $g^{-1} = g$. Consequently, for all $a, b \in G$,

$$
ab = (ab)^{-1} = b^{-1}a^{-1} = ba,
$$

because $ab$, $a$, and $b$ are each equal to their own inverses. Hence $G$ is abelian. $\square$

:::`
  },
  'L03-finite-fields-gf2-gfp': {
    lemmaSection: String.raw`### Supporting Lemma: Self-Inverse Elements in a Field and Wilson's Theorem

Because a field has no zero divisors, equations such as $a + a = 0$ and $a^2 = 1$ have tightly constrained solutions whose structure depends on whether $\operatorname{char}(F) = 2$ or $\operatorname{char}(F) \ne 2$. In the prime field $\mathbb{F}_p$, counting the elements that equal their own multiplicative inverses yields Wilson's theorem.

:::lemma Self-Inverse Characterization and Wilson's Theorem

Let $F$ be a field.
1. An element $a \in F$ satisfies $a = -a$ if and only if either $a = 0$ or $\operatorname{char}(F) = 2$.
2. An element $a \in F$ satisfies $a^2 = 1$ if and only if $a = 1$ or $a = -1$; these two solutions coincide if and only if $\operatorname{char}(F) = 2$.
3. For every prime integer $p$, the product of all nonzero elements of $\mathbb{F}_p$ satisfies $\prod_{k=1}^{p-1} [k] = [-1]$ (equivalently, $(p - 1)! \equiv -1 \pmod p$).

:::proof

**1. Additive self-inverses.** An element $a \in F$ satisfies $a = -a$ if and only if $a + a = 0$. Since $a = 1 \cdot a$, distributivity gives $(1 + 1) \cdot a = 1 \cdot a + 1 \cdot a = a + a = 0$. Because a field has no zero divisors, $(1 + 1) \cdot a = 0$ holds if and only if either $a = 0$ or $1 + 1 = 0$. Since $1 \ne 0$ in any field, $1 + 1 = 0$ means precisely that $k = 2$ is the least positive integer with $k \cdot 1 = 0$, i.e., $\operatorname{char}(F) = 2$.

**2. Multiplicative self-inverses.** Using distributivity and commutativity in $F$,

$$
(a - 1)(a + 1) = a(a + 1) - 1 \cdot (a + 1) = a^2 + a - a - 1 = a^2 - 1.
$$

Thus $a^2 = 1$ if and only if $(a - 1)(a + 1) = 0$. Since $F$ has no zero divisors, this holds if and only if $a - 1 = 0$ or $a + 1 = 0$, that is, $a = 1$ or $a = -1$. Applying part 1 to $a = 1 \ne 0$, we have $1 = -1$ if and only if $\operatorname{char}(F) = 2$.

**3. Wilson's theorem in $\mathbb{F}_p$.** If $p = 2$, then $(2 - 1)! = 1 \equiv -1 \pmod 2$, so $\prod_{k=1}^{1} [k] = [1] = [-1]$. Now assume $p$ is an odd prime, so $\operatorname{char}(\mathbb{F}_p) = p \ne 2$. By part 2, the only elements of $\mathbb{F}_p \setminus \{[0]\}$ equal to their own multiplicative inverses are $[1]$ and $[-1] = [p - 1]$, and these are distinct. Every remaining element $[a] \in \{[2], \ldots, [p - 2]\}$ satisfies $[a] \ne [a]^{-1}$; moreover, $([a]^{-1})^{-1} = [a]$ and $[a]^{-1} \notin \{[1], [-1]\}$ (since $[1]^{-1} = [1]$ and $[-1]^{-1} = [-1]$). Hence $\{[2], \ldots, [p - 2]\}$ partitions into $(p - 3)/2$ disjoint pairs $\{[a], [a]^{-1}\}$, each having product $[a][a]^{-1} = [1]$. Multiplying all nonzero elements of $\mathbb{F}_p$ by commutativity and associativity gives

$$
\prod_{k=1}^{p-1} [k] = [1] \cdot [-1] \cdot \prod_{\text{pairs}} \bigl([a][a]^{-1}\bigr) = [-1] \cdot [1] = [-1],
$$

which translates back to $(p - 1)! \equiv -1 \pmod p$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Operations and Inverses in $\mathbb{F}_3$ and $\mathbb{F}_7$).**
1. Construct the full addition and multiplication tables for $\mathbb{F}_3 = \{[0], [1], [2]\}$, and prove directly why every nonzero element has a multiplicative inverse.
2. Find the multiplicative inverse $[a]^{-1}$ of every nonzero element $[a] \in \mathbb{F}_7$, and prove that for every prime $p \ge 3$,

$$
\sum_{k=1}^{p-1} [k] = [0] \qquad \text{and} \qquad \sum_{k=1}^{p-1} [k]^{-1} = [0] \qquad \text{in } \mathbb{F}_p.
$$

:::hint

In part 2, invert each $[a] \in \mathbb{F}_7 \setminus \{[0]\}$ by solving $au \equiv 1 \pmod 7$. For the general sums in $\mathbb{F}_p$ with $p \ge 3$, pair $[k]$ with $[-k] = [p - k]$ (noting $p$ is odd so $[k] \ne [-k]$ for $k \not\equiv 0$), and observe that the inversion map $x \mapsto x^{-1}$ is a bijection on $\mathbb{F}_p \setminus \{[0]\}$.

:::

:::solution

**Formal Proof.**

**1. Tables for $\mathbb{F}_3$.** Reducing sums and products of representatives $0, 1, 2$ modulo $3$ yields:

$$
\begin{array}{c|ccc}
+ & [0] & [1] & [2] \\ \hline
[0] & [0] & [1] & [2] \\
[1] & [1] & [2] & [0] \\
[2] & [2] & [0] & [1]
\end{array}
\qquad\qquad
\begin{array}{c|ccc}
\cdot & [0] & [1] & [2] \\ \hline
[0] & [0] & [0] & [0] \\
[1] & [0] & [1] & [2] \\
[2] & [0] & [2] & [1]
\end{array}
$$

From the multiplication table, $[1][1] = [1]$ and $[2][2] = [4] = [1]$, so $[1]^{-1} = [1]$ and $[2]^{-1} = [2]$; equivalently, $\gcd(1, 3) = \gcd(2, 3) = 1$, so by Bézout's identity every nonzero element of $\mathbb{F}_3$ is invertible.

**2. Inverses in $\mathbb{F}_7$ and vanishing sums in $\mathbb{F}_p$.** Direct multiplication modulo $7$ gives $[1][1] = [1]$, $[2][4] = [8] = [1]$, $[3][5] = [15] = [1]$, and $[6][6] = [36] = [1]$, so

$$
[1]^{-1} = [1], \quad [2]^{-1} = [4], \quad [3]^{-1} = [5], \quad [4]^{-1} = [2], \quad [5]^{-1} = [3], \quad [6]^{-1} = [6].
$$

Now let $p \ge 3$ be any prime, so $p$ is odd. In $\mathbb{F}_p$, we compute

$$
\sum_{k=1}^{p-1} [k] = \left[\sum_{k=1}^{p-1} k\right] = \left[\frac{(p - 1)p}{2}\right].
$$

Since $p$ is odd, $p - 1$ is even, so $\frac{p - 1}{2}$ is an integer and $p$ divides $\frac{p - 1}{2} \cdot p$, yielding $\sum_{k=1}^{p-1} [k] = [0]$ in $\mathbb{F}_p$. (Alternatively, $\sum_{k=1}^{p-1} [k] = \sum_{k=1}^{p-1} [-k] = -\sum_{k=1}^{p-1} [k]$ implies $[2]\sum_{k=1}^{p-1}[k] = [0]$, and $[2] \ne [0]$ in $\mathbb{F}_p$ forces the sum to be $[0]$.) Finally, because $x \mapsto x^{-1}$ is its own two-sided inverse on $\mathbb{F}_p \setminus \{[0]\}$, it is a bijection on $\mathbb{F}_p \setminus \{[0]\}$, so reordering the sum gives

$$
\sum_{k=1}^{p-1} [k]^{-1} = \sum_{k=1}^{p-1} [k] = [0],
$$

completing the proof. $\square$

:::

**Exercise 2 (Zero Divisors in $\mathbb{Z}/9\mathbb{Z}$ and Fields of Prime-Power Order).**
1. Prove that $\mathbb{Z}/9\mathbb{Z}$ is not a field by explicitly exhibiting a nonzero zero divisor, and prove more generally that in any commutative ring with $1 \ne 0$, no zero divisor can possess a multiplicative inverse.
2. Explain rigorously why the failure of $\mathbb{Z}/9\mathbb{Z}$ to be a field does not rule out the existence of a field with $9$ elements, and verify that in any field $F$ with $|F| = 9$, one must have $\operatorname{char}(F) = 3$ (so $[3] \cdot 1_F = 0$ holds automatically, whereas $1_F$ cannot generate all $9$ elements additively).

:::hint

In part 1, examine $[3] \in \mathbb{Z}/9\mathbb{Z}$ and show that if $ab = 0$ with $b \ne 0$, multiplying by $a^{-1}$ leads to a contradiction. In part 2, recall that $\mathbb{Z}/n\mathbb{Z}$ tests only the prime-field cyclic construction; if $|F| = 9$, apply Lagrange/Euler reasoning (or the order of $1$ in the additive group $(F, +)$) and the primality of positive characteristic to pin down $\operatorname{char}(F)$.

:::

:::solution

**Formal Proof.**

**1. Zero divisors obstruct invertibility.** In $\mathbb{Z}/9\mathbb{Z}$, $[3] \ne [0]$ because $9 \nmid 3$, yet $[3] \cdot [3] = [9] = [0]$. Thus $[3]$ is a nonzero zero divisor. By the elementary field laws, no field contains zero divisors, so $\mathbb{Z}/9\mathbb{Z}$ is not a field.

More generally, let $R$ be a commutative ring with $1 \ne 0$ and let $a \in R \setminus \{0\}$ be a zero divisor, so there exists $b \in R \setminus \{0\}$ with $ab = 0$. Suppose for contradiction that $a$ has a multiplicative inverse $a^{-1} \in R$. Multiplying $ab = 0$ on the left by $a^{-1}$ yields

$$
b = 1 \cdot b = (a^{-1} a) b = a^{-1} (ab) = a^{-1} \cdot 0 = 0,
$$

contradicting $b \ne 0$. Hence no zero divisor can be invertible.

**2. Why a field of size $9$ is still possible.** Proving that $\mathbb{Z}/9\mathbb{Z}$ is not a field only rules out making the cyclic additive group $\mathbb{Z}/9\mathbb{Z}$ into a field with modular multiplication. If $F$ is any field with $|F| = 9$, consider the finite abelian group $(F, +)$ of order $9$. By the power identity for finite abelian groups (written additively), $9 \cdot 1_F = 0$, so $\operatorname{char}(F)$ is positive and divides $9$ (indeed, dividing $9 = q \cdot \operatorname{char}(F) + r$ with $0 \le r < \operatorname{char}(F)$ forces $r \cdot 1_F = 0$, hence $r = 0$ by minimality of $\operatorname{char}(F)$). Since positive characteristic of a field must be prime and the only prime divisor of $9$ is $3$, we must have $\operatorname{char}(F) = 3$. Therefore the additive order of $1_F$ is $3$, so the additive subgroup generated by $1_F$ is isomorphic to $\mathbb{F}_3$ rather than $\mathbb{Z}/9\mathbb{Z}$; a $9$-element field instead has additive structure $\mathbb{F}_3 \times \mathbb{F}_3$ (constructed via an irreducible degree-$2$ polynomial over $\mathbb{F}_3$, e.g., $t^2 + 1$). $\square$

:::

**Exercise 3 (Freshman's Dream in Prime Characteristic).** Let $F$ be a field of prime characteristic $p$.
1. Using Bézout's identity for primality, prove that $p$ divides the binomial coefficient $\binom{p}{k} = \frac{p!}{k!(p - k)!}$ for every integer $1 \le k \le p - 1$.
2. Prove by induction on $n \ge 0$ the binomial formula $(a + b)^n = \sum_{k=0}^n \binom{n}{k} a^k b^{n-k}$ for all $a, b \in F$, and deduce that $(a + b)^p = a^p + b^p$ for all $a, b \in F$.

:::hint

For part 1, write $k!(p-k)! \binom{p}{k} = p!$, show that $\gcd(p, m) = 1$ for every $1 \le m < p$, and use Bézout's identity to show that if $p \mid xy$ and $\gcd(p, x) = 1$ then $p \mid y$. For part 2, use Pascal's identity $\binom{n}{k-1} + \binom{n}{k} = \binom{n+1}{k}$ in the inductive step and note that $m \cdot x = (m \cdot 1_F) x = 0$ in $F$ whenever $p \mid m$.

:::

:::solution

**Formal Proof.**

**1. Divisibility of binomial coefficients.** First observe that if a prime $p$ satisfies $p \mid xy$ for integers $x, y$ and $p \nmid x$, then $\gcd(p, x) = 1$ (the only positive divisors of $p$ are $1$ and $p$, and $p \nmid x$). By Bézout's identity, there exist $u, v \in \mathbb{Z}$ with $up + vx = 1$, so $y = upy + v(xy)$; since $p$ divides both $upy$ and $v(xy)$, $p \mid y$.

Now fix $1 \le k \le p - 1$. From the definition $\binom{p}{k} = \frac{p!}{k!(p - k)!}$, we have the integer identity

$$
k!(p - k)!\,\binom{p}{k} = p \cdot (p - 1)!.
$$

Thus $p$ divides $k!(p - k)!\binom{p}{k}$. Every factor $m$ in $k!$ satisfies $1 \le m \le k < p$, and every factor $m$ in $(p - k)!$ satisfies $1 \le m \le p - k < p$, so $p \nmid m$ for each factor. Applying the property above repeatedly to each factor $m$ shows $p \nmid k!(p - k)!$, and therefore $p \mid \binom{p}{k}$.

**2. Binomial theorem and Freshman's dream.** We prove $(a + b)^n = \sum_{k=0}^n \binom{n}{k} a^k b^{n-k}$ for all $a, b \in F$ by induction on $n \ge 0$ (with $x^0 = 1_F$). For $n = 0$, both sides equal $1_F$. Assume the formula holds for $n \ge 0$. Multiplying by $(a + b)$ and using distributivity and commutativity in $F$ gives

$$
(a + b)^{n+1} = (a + b) \sum_{k=0}^n \binom{n}{k} a^k b^{n-k} = \sum_{k=0}^n \binom{n}{k} a^{k+1} b^{n-k} + \sum_{k=0}^n \binom{n}{k} a^k b^{n+1-k}.
$$

Re-indexing the first sum via $j = k + 1$ and combining terms with identical powers using Pascal's identity $\binom{n}{j-1} + \binom{n}{j} = \binom{n+1}{j}$ ($1 \le j \le n$) along with $\binom{n}{0} = \binom{n+1}{0} = 1$ and $\binom{n}{n} = \binom{n+1}{n+1} = 1$ produces $\sum_{j=0}^{n+1} \binom{n+1}{j} a^j b^{n+1-j}$, completing the induction.

Setting $n = p$, we have $(a + b)^p = \sum_{k=0}^p \binom{p}{k} a^k b^{p-k}$. Because $\operatorname{char}(F) = p$, $p \cdot 1_F = 0$, so for any integer $m$ divisible by $p$, $m \cdot x = (m \cdot 1_F) x = 0 \cdot x = 0$ for all $x \in F$. By part 1, $p \mid \binom{p}{k}$ for every $1 \le k \le p - 1$, so every middle term vanishes, leaving

$$
(a + b)^p = \binom{p}{0} b^p + \binom{p}{p} a^p = a^p + b^p,
$$

as claimed. $\square$

:::`
  },
  'L04-vector-spaces-finite-fields': {
    lemmaSection: String.raw`### Supporting Lemma: Subspace Dimension Monotonicity and Complementary Subspaces

To know that every subspace of a finite-dimensional vector space is itself finite-dimensional—and can be paired with a complementary subspace to decompose the ambient space—we combine the exchange bound with greedy basis extension.

:::lemma Subspace Dimension Bound, Equality Criterion, and Direct Complements

Let $V$ be a finite-dimensional vector space of dimension $d$ over a field $F$, and let $W \subseteq V$ be a subspace.
1. $W$ is finite-dimensional with $\dim(W) \le d$, and $\dim(W) = d$ if and only if $W = V$.
2. There exists a subspace $U \subseteq V$ such that $V = W + U$, $W \cap U = \{0\}$, and $\dim(U) = d - \dim(W)$.

:::proof

**1. Dimension monotonicity and equality criterion.** Let $\mathcal{L}$ be the set of lengths of all linearly independent lists of vectors in $W$. Since the empty list is linearly independent in $W$, $0 \in \mathcal{L}$. Moreover, any linearly independent list in $W$ is also linearly independent in $V$, so by the exchange bound every length in $\mathcal{L}$ is at most $d$. Being a nonempty subset of $\{0, 1, \ldots, d\}$, $\mathcal{L}$ has a maximum $k \le d$.

Choose a linearly independent list $(w_1, \ldots, w_k)$ in $W$ of length $k$. Suppose for contradiction that $\operatorname{span}(w_1, \ldots, w_k) \ne W$, so there exists $w \in W \setminus \operatorname{span}(w_1, \ldots, w_k)$. If $c w + \sum_{i=1}^k c_i w_i = 0$ with $c, c_i \in F$, then $c \ne 0$ would imply $w = -\sum_{i=1}^k (c^{-1}c_i)w_i \in \operatorname{span}(w_1, \ldots, w_k)$, a contradiction; hence $c = 0$, leaving $\sum_{i=1}^k c_i w_i = 0$, which forces $c_1 = \cdots = c_k = 0$ by independence of $(w_1, \ldots, w_k)$. Thus $(w_1, \ldots, w_k, w)$ is linearly independent in $W$ of length $k + 1$, contradicting the maximality of $k$. Consequently $\operatorname{span}(w_1, \ldots, w_k) = W$, so $(w_1, \ldots, w_k)$ is a basis of $W$ and $\dim(W) = k \le d$.

If $W = V$, then $\dim(W) = \dim(V) = d$. Conversely, suppose $\dim(W) = d$, so $(w_1, \ldots, w_d)$ is a linearly independent list of length $d$ in $V$. If there existed $v \in V \setminus W$, then $v \notin \operatorname{span}(w_1, \ldots, w_d) = W$, so by the same argument $(w_1, \ldots, w_d, v)$ would be a linearly independent list of length $d + 1$ in $V$, violating the exchange bound. Hence $W = V$.

**2. Existence of a complementary subspace.** Consider all linearly independent lists in $V$ extending $(w_1, \ldots, w_k)$; their lengths are bounded above by $d$, so there exists one of maximum length $k + r \le d$, say $(w_1, \ldots, w_k, u_1, \ldots, u_r)$ (where $r = 0$ if $k = d$). By the same maximality argument in $V$, this list spans $V$ and is therefore a basis of $V$, giving $k + r = d$ and $r = d - \dim(W)$.

Define $U = \operatorname{span}(u_1, \ldots, u_r)$ (with $U = \{0\}$ when $r = 0$). Because $(u_1, \ldots, u_r)$ is a sublist of a linearly independent list, it is linearly independent and spans $U$, so $\dim(U) = r = d - \dim(W)$. Every $v \in V$ expands as $\sum_{i=1}^k \alpha_i w_i + \sum_{j=1}^r \beta_j u_j \in W + U$, so $V = W + U$. Finally, if $z \in W \cap U$, then $z = \sum_{i=1}^k \alpha_i w_i = \sum_{j=1}^r \beta_j u_j$ for scalars $\alpha_i, \beta_j \in F$, so

$$
\sum_{i=1}^k \alpha_i w_i - \sum_{j=1}^r \beta_j u_j = 0.
$$

Linear independence of the basis $(w_1, \ldots, w_k, u_1, \ldots, u_r)$ forces $\alpha_i = 0$ and $\beta_j = 0$ for all $i, j$, whence $z = 0$. Therefore $W \cap U = \{0\}$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Spans, Independence, and Solution Spaces over $\mathbb{F}_3$).**
1. In $V = \mathbb{F}_3^2$, list all elements of $W = \operatorname{span}((1, 1))$ and prove formally that $((1, 1), (1, 2))$ is a basis of $\mathbb{F}_3^2$.
2. Let $S = \{(x_1, x_2, x_3) \in \mathbb{F}_3^3 : x_1 + x_2 + x_3 = 0\}$. Prove that $S$ is a subspace of $\mathbb{F}_3^3$, exhibit a basis of $S$ and prove rigorously that it is a basis, and determine $|S|$.

:::hint

In part 1, verify linear independence of $((1, 1), (1, 2))$ directly by solving $a(1, 1) + b(1, 2) = (0, 0)$ in $\mathbb{F}_3$, and conclude spanning either directly or by counting $|\mathbb{F}_3^2| = 3^2 = 9$ via the coordinate bijection. In part 2, solve $x_1 = -(x_2 + x_3) = 2x_2 + 2x_3$ in $\mathbb{F}_3$ to parameterize $S$ with two free variables $x_2, x_3$.

:::

:::solution

**Formal Proof.**

**1. Span and basis in $\mathbb{F}_3^2$.** Over $\mathbb{F}_3 = \{0, 1, 2\}$ (writing representatives modulo $3$), the span of $(1, 1)$ is

$$
W = \{c(1, 1) : c \in \mathbb{F}_3\} = \{(0, 0), (1, 1), (2, 2)\}.
$$

To show that $((1, 1), (1, 2))$ is linearly independent, suppose $a(1, 1) + b(1, 2) = (0, 0)$ with $a, b \in \mathbb{F}_3$. Equating components gives $a + b = 0$ and $a + 2b = 0$. Subtracting the first equation from the second gives $b = 0$, and substituting back yields $a = 0$. Thus $((1, 1), (1, 2))$ is linearly independent. Since the coordinate map $\Phi : \mathbb{F}_3^2 \to \operatorname{span}((1, 1), (1, 2))$ is a bijection, $|\operatorname{span}((1, 1), (1, 2))| = 3^2 = 9 = |\mathbb{F}_3^2|$, so $\operatorname{span}((1, 1), (1, 2)) = \mathbb{F}_3^2$ (alternatively, $(x, y) = (2x - y)(1, 1) + (y - x)(1, 2)$ in $\mathbb{F}_3$). Hence $((1, 1), (1, 2))$ is a basis of $\mathbb{F}_3^2$.

**2. Solution subspace in $\mathbb{F}_3^3$.** First, $0 + 0 + 0 = 0$, so $(0, 0, 0) \in S$. If $u = (x_1, x_2, x_3), v = (y_1, y_2, y_3) \in S$ and $c \in \mathbb{F}_3$, then

$$
(x_1 + y_1) + (x_2 + y_2) + (x_3 + y_3) = (x_1 + x_2 + x_3) + (y_1 + y_2 + y_3) = 0 + 0 = 0,
$$

and $c x_1 + c x_2 + c x_3 = c(x_1 + x_2 + x_3) = c \cdot 0 = 0$, so $u + v \in S$ and $cu \in S$. Hence $S$ is a subspace of $\mathbb{F}_3^3$.

In $\mathbb{F}_3$, $-1 = 2$, so $x_1 + x_2 + x_3 = 0$ is equivalent to $x_1 = 2x_2 + 2x_3$. Thus every $(x_1, x_2, x_3) \in S$ satisfies

$$
(x_1, x_2, x_3) = (2x_2 + 2x_3, x_2, x_3) = x_2(2, 1, 0) + x_3(2, 0, 1).
$$

Conversely, $v_1 = (2, 1, 0)$ satisfies $2 + 1 + 0 = 3 = 0$ and $v_2 = (2, 0, 1)$ satisfies $2 + 0 + 1 = 3 = 0$, so $v_1, v_2 \in S$ and $S = \operatorname{span}(v_1, v_2)$. If $a v_1 + b v_2 = (2a + 2b, a, b) = (0, 0, 0)$, the second and third coordinates immediately force $a = 0$ and $b = 0$. Therefore $(v_1, v_2)$ is a basis of $S$, giving $\dim(S) = 2$ and $|S| = 3^2 = 9$. $\square$

:::

**Exercise 2 (Subspace Sums, Intersections, and Finite-Field Counting).** Let $U$ and $W$ be finite-dimensional subspaces of a vector space $V$ over the finite field $\mathbb{F}_q$.
1. Prove directly from the subspace axioms that both $U \cap W$ and $U + W = \{u + w : u \in U,\, w \in W\}$ are subspaces of $V$.
2. Using the dimension formula for $U + W$ and the finite-field counting theorem, prove that $|U + W| \cdot |U \cap W| = |U| \cdot |W|$, and verify this identity explicitly for $U = \operatorname{span}((1, 0, 0), (0, 1, 0))$ and $W = \operatorname{span}((0, 1, 0), (0, 0, 1))$ in $\mathbb{F}_2^3$.

:::hint

For part 1, verify containment of $0$, closure under addition, and closure under scalar multiplication separately for $U \cap W$ and $U + W$. For part 2, express each set size as $q^{\dim(\cdot)}$.

:::

:::solution

**Formal Proof.**

**1. Subspace closure of $U \cap W$ and $U + W$.** Because $U$ and $W$ are subspaces, $0 \in U$ and $0 \in W$, so $0 \in U \cap W$ and $0 = 0 + 0 \in U + W$.

If $x, y \in U \cap W$ and $c \in \mathbb{F}_q$, then $x, y \in U$ implies $x + y \in U$ and $cx \in U$, and $x, y \in W$ implies $x + y \in W$ and $cx \in W$; hence $x + y \in U \cap W$ and $cx \in U \cap W$. Thus $U \cap W$ is a subspace.

If $x = u_1 + w_1 \in U + W$ and $y = u_2 + w_2 \in U + W$ (with $u_1, u_2 \in U$ and $w_1, w_2 \in W$) and $c \in \mathbb{F}_q$, then $u_1 + u_2 \in U$, $w_1 + w_2 \in W$, $cu_1 \in U$, and $cw_1 \in W$, so

$$
x + y = (u_1 + u_2) + (w_1 + w_2) \in U + W, \qquad cx = (cu_1) + (cw_1) \in U + W.
$$

Thus $U + W$ is a subspace.

**2. Counting formula and $\mathbb{F}_2^3$ verification.** By the sum-of-subspaces dimension theorem, $\dim(U + W) + \dim(U \cap W) = \dim(U) + \dim(W)$. By the finite-field counting theorem, $|S| = q^{\dim(S)}$ for every finite-dimensional subspace $S$ over $\mathbb{F}_q$, so

$$
|U + W| \cdot |U \cap W| = q^{\dim(U + W)} q^{\dim(U \cap W)} = q^{\dim(U + W) + \dim(U \cap W)} = q^{\dim(U) + \dim(W)} = q^{\dim(U)} q^{\dim(W)} = |U| \cdot |W|.
$$

For $U = \operatorname{span}(e_1, e_2)$ and $W = \operatorname{span}(e_2, e_3)$ in $\mathbb{F}_2^3$, we have $\dim(U) = \dim(W) = 2$, so $|U| = |W| = 2^2 = 4$. Moreover, $U + W = \operatorname{span}(e_1, e_2, e_3) = \mathbb{F}_2^3$ has size $2^3 = 8$, and any $(x_1, x_2, x_3) \in U \cap W$ has $x_3 = 0$ (since it lies in $U$) and $x_1 = 0$ (since it lies in $W$), so $U \cap W = \operatorname{span}(e_2) = \{(0, 0, 0), (0, 1, 0)\}$ has size $2$. Indeed, $|U + W| \cdot |U \cap W| = 8 \cdot 2 = 16 = 4 \cdot 4 = |U| \cdot |W|$. $\square$

:::

**Exercise 3 (Direct-Sum Uniqueness Criterion).** Let $U$ and $W$ be subspaces of a vector space $V$ over a field $F$.
1. Prove that every vector $v \in U + W$ admits a *unique* decomposition $v = u + w$ with $u \in U$ and $w \in W$ if and only if $U \cap W = \{0\}$.
2. Deduce that if $U$ and $W$ are finite-dimensional, $V = U + W$, and $U \cap W = \{0\}$, then $\dim(V) = \dim(U) + \dim(W)$ and concatenating any basis of $U$ with any basis of $W$ yields a basis of $V$.

:::hint

For part 1, if $u_1 + w_1 = u_2 + w_2$, rearrange to put $u_1 - u_2 = w_2 - w_1 \in U \cap W$. For the converse in part 1, write any $z \in U \cap W$ as $z + 0 = 0 + z$.

:::

:::solution

**Formal Proof.**

**1. Uniqueness of decomposition.** Suppose first that $U \cap W = \{0\}$, and let $v = u_1 + w_1 = u_2 + w_2$ with $u_1, u_2 \in U$ and $w_1, w_2 \in W$. Rearranging gives

$$
u_1 - u_2 = w_2 - w_1.
$$

Because $U$ and $W$ are subspaces, $u_1 - u_2 \in U$ and $w_2 - w_1 \in W$, so their common value lies in $U \cap W = \{0\}$. Hence $u_1 - u_2 = 0$ and $w_2 - w_1 = 0$, giving $u_1 = u_2$ and $w_1 = w_2$.

Conversely, suppose every vector in $U + W$ has a unique decomposition. Let $z \in U \cap W$. Then $z \in U$, $0 \in W$ gives $z = z + 0$, while $0 \in U$, $z \in W$ gives $z = 0 + z$. By uniqueness of decomposition for $z \in U + W$, we must have $z = 0$. Therefore $U \cap W = \{0\}$.

**2. Dimension and concatenated basis.** Suppose $V = U + W$ and $U \cap W = \{0\}$, with bases $(u_1, \ldots, u_r)$ of $U$ and $(w_1, \ldots, w_s)$ of $W$. By the dimension formula for sums of subspaces, $\dim(V) = \dim(U) + \dim(W) - \dim(\{0\}) = r + s$. Moreover, $(u_1, \ldots, u_r, w_1, \ldots, w_s)$ spans $U + W = V$. If $\sum_{i=1}^r \alpha_i u_i + \sum_{j=1}^s \beta_j w_j = 0 = 0 + 0$, part 1 forces $\sum_{i=1}^r \alpha_i u_i = 0$ and $\sum_{j=1}^s \beta_j w_j = 0$; independence of the bases of $U$ and $W$ then forces every $\alpha_i = 0$ and $\beta_j = 0$. Hence the concatenated list is a basis of $V$. $\square$

:::`
  },
  'L05-linear-maps-matrices': {
    lemmaSection: String.raw`### Supporting Lemma: Matrix Multiplication for Composition and Change of Basis

Representing linear maps by matrices turns map composition into matrix multiplication and explains how changing bases conjugates the matrix of a linear endomorphism.

:::lemma Composition Law and Change-of-Basis Formula

Let $V$, $W$, and $U$ be finite-dimensional vector spaces over a field $F$ with ordered bases $\mathcal{B} = (v_1, \ldots, v_n)$ of $V$, $\mathcal{C} = (w_1, \ldots, w_m)$ of $W$, and $\mathcal{D} = (u_1, \ldots, u_p)$ of $U$.
1. For any linear map $T : V \to W$ and any $v \in V$, $[T(v)]_{\mathcal{C}} = [T]_{\mathcal{C} \leftarrow \mathcal{B}}\,[v]_{\mathcal{B}}$.
2. For any linear maps $T : V \to W$ and $S : W \to U$,

$$
[S \circ T]_{\mathcal{D} \leftarrow \mathcal{B}} = [S]_{\mathcal{D} \leftarrow \mathcal{C}}\,[T]_{\mathcal{C} \leftarrow \mathcal{B}}.
$$

3. For any linear endomorphism $T : V \to V$ and any second ordered basis $\mathcal{B}'$ of $V$, the change-of-basis matrix $P = [\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{B}'}$ is invertible with $P^{-1} = [\operatorname{id}_V]_{\mathcal{B}' \leftarrow \mathcal{B}}$, and

$$
[T]_{\mathcal{B}' \leftarrow \mathcal{B}'} = P^{-1} [T]_{\mathcal{B} \leftarrow \mathcal{B}} P.
$$

:::proof

**1. Matrix-vector action.** First note that the coordinate map $[\cdot]_{\mathcal{C}} : W \to F^m$ is linear: if $y = \sum_{i=1}^m c_i w_i$ and $y' = \sum_{i=1}^m c'_i w_i$, then $ay + by' = \sum_{i=1}^m (a c_i + b c'_i) w_i$, so uniqueness of coordinates (Lecture 4) gives $[ay + by']_{\mathcal{C}} = a[y]_{\mathcal{C}} + b[y']_{\mathcal{C}}$. Now write $v = \sum_{j=1}^n x_j v_j \in V$, so $[v]_{\mathcal{B}} = (x_1, \ldots, x_n)^{\mathsf{T}}$. By linearity of $T$ and of $[\cdot]_{\mathcal{C}}$,

$$
[T(v)]_{\mathcal{C}} = \left[\sum_{j=1}^n x_j T(v_j)\right]_{\mathcal{C}} = \sum_{j=1}^n x_j [T(v_j)]_{\mathcal{C}} = [T]_{\mathcal{C} \leftarrow \mathcal{B}}\,[v]_{\mathcal{B}},
$$

since the $j$th column of $[T]_{\mathcal{C} \leftarrow \mathcal{B}}$ is $[T(v_j)]_{\mathcal{C}}$.

**2. Matrix representation of a composition.** Let $e_1, \ldots, e_n$ be the standard basis column vectors of $F^n$, so $[v_j]_{\mathcal{B}} = e_j$. Applying part 1 first to $S$ on $T(v_j) \in W$ and then to $T$ on $v_j \in V$ yields the $j$th column of $[S \circ T]_{\mathcal{D} \leftarrow \mathcal{B}}$:

$$
[(S \circ T)(v_j)]_{\mathcal{D}} = [S(T(v_j))]_{\mathcal{D}} = [S]_{\mathcal{D} \leftarrow \mathcal{C}}\,[T(v_j)]_{\mathcal{C}} = [S]_{\mathcal{D} \leftarrow \mathcal{C}}\,\bigl([T]_{\mathcal{C} \leftarrow \mathcal{B}} e_j\bigr) = \bigl([S]_{\mathcal{D} \leftarrow \mathcal{C}}\,[T]_{\mathcal{C} \leftarrow \mathcal{B}}\bigr) e_j.
$$

Because this equals the $j$th column of $[S]_{\mathcal{D} \leftarrow \mathcal{C}}\,[T]_{\mathcal{C} \leftarrow \mathcal{B}}$ for every $1 \le j \le n$, the two $p \times n$ matrices are equal.

**3. Change of basis.** In any single basis $\mathcal{B}$, $[\operatorname{id}_V(v_j)]_{\mathcal{B}} = [v_j]_{\mathcal{B}} = e_j$, so $[\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{B}} = I_n$, and likewise $[\operatorname{id}_V]_{\mathcal{B}' \leftarrow \mathcal{B}'} = I_n$. Setting $P = [\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{B}'}$ and $Q = [\operatorname{id}_V]_{\mathcal{B}' \leftarrow \mathcal{B}}$, part 2 applied to $\operatorname{id}_V \circ \operatorname{id}_V = \operatorname{id}_V$ gives

$$
PQ = [\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{B}'}[\operatorname{id}_V]_{\mathcal{B}' \leftarrow \mathcal{B}} = [\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{B}} = I_n, \qquad QP = [\operatorname{id}_V]_{\mathcal{B}' \leftarrow \mathcal{B}'} = I_n,
$$

so $P$ is invertible with $P^{-1} = Q$. Applying part 2 twice to $T = \operatorname{id}_V \circ T \circ \operatorname{id}_V$ finally gives

$$
[T]_{\mathcal{B}' \leftarrow \mathcal{B}'} = [\operatorname{id}_V]_{\mathcal{B}' \leftarrow \mathcal{B}}\,[T]_{\mathcal{B} \leftarrow \mathcal{B}}\,[\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{B}'} = P^{-1} [T]_{\mathcal{B} \leftarrow \mathcal{B}} P,
$$

completing the proof. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Non-Commuting Composition and Rank–Nullity over $\mathbb{F}_3$).** Over $F = \mathbb{F}_3$, define linear maps $S, T : \mathbb{F}_3^2 \to \mathbb{F}_3^2$ by

$$
S(x, y) = (x, 2y), \qquad T(x, y) = (x + y, 0).
$$

1. Compute the matrices of $S$, $T$, $S \circ T$, and $T \circ S$ relative to the standard basis $\mathcal{E} = ((1, 0), (0, 1))$, and prove why $S \circ T \ne T \circ S$.
2. Find bases for $\ker(S \circ T)$, $\operatorname{im}(S \circ T)$, $\ker(T \circ S)$, and $\operatorname{im}(T \circ S)$, proving each is a basis, and verify the rank–nullity theorem for both composites.

:::hint

Compute $(S \circ T)(x, y) = S(T(x, y))$ and $(T \circ S)(x, y) = T(S(x, y))$ in $\mathbb{F}_3$ (remembering $2 \equiv -1 \pmod 3$). Then check both formulas directly and by multiplying the $2 \times 2$ matrices over $\mathbb{F}_3$.

:::

:::solution

**Formal Proof.**

**1. Matrix representations and non-commutativity.** Evaluating $S$ and $T$ on the standard basis $e_1 = (1, 0), e_2 = (0, 1)$ over $\mathbb{F}_3$ gives $S(e_1) = (1, 0)$, $S(e_2) = (0, 2)$, $T(e_1) = (1, 0)$, and $T(e_2) = (1, 0)$, so

$$
[S] = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}, \qquad [T] = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}.
$$

Multiplying over $\mathbb{F}_3$ (or evaluating $(S \circ T)(x, y) = S(x + y, 0) = (x + y, 0)$ and $(T \circ S)(x, y) = T(x, 2y) = (x + 2y, 0)$) yields

$$
[S \circ T] = [S][T] = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}, \qquad [T \circ S] = [T][S] = \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}.
$$

Since $(S \circ T)(0, 1) = (1, 0) \ne (2, 0) = (T \circ S)(0, 1)$ in $\mathbb{F}_3^2$, we have $S \circ T \ne T \circ S$ (reflecting that $S$ scales the $y$-coordinate by $2$ before $T$ adds it to $x$ in $T \circ S$, whereas in $S \circ T$ the second coordinate is already zeroed out before $S$ acts).

**2. Kernels, images, and rank–nullity.** For $S \circ T$, $(x, y) \in \ker(S \circ T)$ if and only if $x + y = 0$ in $\mathbb{F}_3$, i.e., $x = 2y$, so $\ker(S \circ T) = \{y(2, 1) : y \in \mathbb{F}_3\}$. Since $(2, 1) \ne (0, 0)$, $((2, 1))$ is a basis of $\ker(S \circ T)$, and $\dim(\ker(S \circ T)) = 1$. Meanwhile, $(S \circ T)(x, y) = (x + y)(1, 0)$ ranges over all scalar multiples of $(1, 0)$, so $((1, 0))$ is a basis of $\operatorname{im}(S \circ T)$ and $\dim(\operatorname{im}(S \circ T)) = 1$. Thus $1 + 1 = 2 = \dim(\mathbb{F}_3^2)$.

For $T \circ S$, $(x, y) \in \ker(T \circ S)$ if and only if $x + 2y = 0$ in $\mathbb{F}_3$, i.e., $x = y$, so $\ker(T \circ S) = \{y(1, 1) : y \in \mathbb{F}_3\}$ has basis $((1, 1))$ and dimension $1$. Similarly, $(T \circ S)(x, y) = (x + 2y)(1, 0)$ has image $\operatorname{span}((1, 0))$ with basis $((1, 0))$ and dimension $1$, verifying $1 + 1 = 2 = \dim(\mathbb{F}_3^2)$. $\square$

:::

**Exercise 2 (Preservation of Linear Independence and Dimension Obstructions).** Let $T : V \to W$ be a linear map between finite-dimensional vector spaces over a field $F$.
1. Prove that $T$ is injective if and only if for every linearly independent list $(v_1, \ldots, v_k)$ in $V$, the image list $(T(v_1), \ldots, T(v_k))$ is linearly independent in $W$.
2. Prove using rank–nullity that if $\dim(V) < \dim(W)$, then $T$ cannot be surjective, and if $\dim(V) > \dim(W)$, then $T$ cannot be injective.

:::hint

For part 1, use the injectivity criterion $\ker(T) = \{0\}$ in both directions (applying $T$ to a linear combination, and testing single-element lists $(v)$ for the converse). For part 2, combine $\dim(\ker(T)) + \dim(\operatorname{im}(T)) = \dim(V)$ with $\dim(\operatorname{im}(T)) \le \dim(W)$ and $\dim(\ker(T)) \ge 0$.

:::

:::solution

**Formal Proof.**

**1. Independence preservation and injectivity.** Suppose $T$ is injective, so $\ker(T) = \{0\}$. Let $(v_1, \ldots, v_k)$ be linearly independent in $V$, and suppose $\sum_{i=1}^k c_i T(v_i) = 0$ for scalars $c_i \in F$. By linearity of $T$, $T\bigl(\sum_{i=1}^k c_i v_i\bigr) = 0$, so $\sum_{i=1}^k c_i v_i \in \ker(T) = \{0\}$. Linear independence of $(v_1, \ldots, v_k)$ forces $c_1 = \cdots = c_k = 0$. Thus $(T(v_1), \ldots, T(v_k))$ is linearly independent in $W$.

Conversely, suppose $T$ maps every linearly independent list in $V$ to a linearly independent list in $W$. Let $v \in \ker(T)$. If $v \ne 0$, then the one-vector list $(v)$ is linearly independent in $V$, so $(T(v)) = (0)$ would be linearly independent in $W$, which is impossible since $1 \cdot 0 = 0$. Hence $v = 0$, so $\ker(T) = \{0\}$ and $T$ is injective.

**2. Dimension obstructions.** By rank–nullity, $\dim(\ker(T)) + \dim(\operatorname{im}(T)) = \dim(V)$. If $\dim(V) < \dim(W)$, then because $\dim(\ker(T)) \ge 0$,

$$
\dim(\operatorname{im}(T)) = \dim(V) - \dim(\ker(T)) \le \dim(V) < \dim(W).
$$

Hence $\operatorname{im}(T) \ne W$ (a surjective map would require $\dim(\operatorname{im}(T)) = \dim(W)$), so $T$ is not surjective.

If $\dim(V) > \dim(W)$, then because $\operatorname{im}(T)$ is a subspace of $W$, $\dim(\operatorname{im}(T)) \le \dim(W)$. Therefore

$$
\dim(\ker(T)) = \dim(V) - \dim(\operatorname{im}(T)) \ge \dim(V) - \dim(W) > 0,
$$

so $\ker(T) \ne \{0\}$ and $T$ is not injective. $\square$

:::

**Exercise 3 (Kernel Inequality for Compositions and Frobenius's Rank Inequality).** Let $T : V \to W$ and $S : W \to U$ be linear maps between finite-dimensional vector spaces over a field $F$.
1. Prove that $\ker(T) \subseteq \ker(S \circ T)$ and $\operatorname{im}(S \circ T) \subseteq \operatorname{im}(S)$.
2. By considering the restricted linear map $T|_{\ker(S \circ T)} : \ker(S \circ T) \to \ker(S)$, prove that

$$
\dim(\ker(S \circ T)) \le \dim(\ker(T)) + \dim(\ker(S)),
$$

and deduce Sylvester's rank inequality: $\dim(\operatorname{im}(S \circ T)) \ge \dim(\operatorname{im}(T)) + \dim(\operatorname{im}(S)) - \dim(W)$.

:::hint

In part 2, check first that if $v \in \ker(S \circ T)$, then $T(v) \in \ker(S)$, so $R = T|_{\ker(S \circ T)}$ indeed maps into $\ker(S)$ with $\ker(R) = \ker(T)$. Apply rank–nullity to $R$, and then substitute rank–nullity for $T$, $S$, and $S \circ T$.

:::

:::solution

**Formal Proof.**

**1. Inclusions.** If $v \in \ker(T)$, then $(S \circ T)(v) = S(T(v)) = S(0) = 0$, so $v \in \ker(S \circ T)$; thus $\ker(T) \subseteq \ker(S \circ T)$. If $u \in \operatorname{im}(S \circ T)$, then $u = (S \circ T)(v) = S(T(v))$ for some $v \in V$, so $u \in \operatorname{im}(S)$ (as $T(v) \in W$); thus $\operatorname{im}(S \circ T) \subseteq \operatorname{im}(S)$.

**2. Sylvester's kernel and rank inequalities.** Let $K = \ker(S \circ T)$. For every $v \in K$, $S(T(v)) = 0$ means $T(v) \in \ker(S)$, so restricting $T$ defines a linear map $R : K \to \ker(S)$ via $R(v) = T(v)$. Since $v \in \ker(R)$ if and only if $v \in K$ and $T(v) = 0$, and $\ker(T) \subseteq K$ by part 1, we have $\ker(R) = \ker(T)$. Applying rank–nullity to $R : K \to \ker(S)$ and using $\operatorname{im}(R) \subseteq \ker(S)$ gives

$$
\dim(\ker(S \circ T)) = \dim(K) = \dim(\ker(R)) + \dim(\operatorname{im}(R)) \le \dim(\ker(T)) + \dim(\ker(S)).
$$

Finally, apply rank–nullity to $S \circ T : V \to U$, $T : V \to W$, and $S : W \to U$ to rewrite nullities in terms of ranks ($\operatorname{rank}(L) = \dim(\operatorname{im}(L))$):

$$
\begin{aligned}
\operatorname{rank}(S \circ T) &= \dim(V) - \dim(\ker(S \circ T)) \\
&\ge \dim(V) - \dim(\ker(T)) - \dim(\ker(S)) \\
&= \operatorname{rank}(T) - \bigl(\dim(W) - \operatorname{rank}(S)\bigr) \\
&= \operatorname{rank}(S) + \operatorname{rank}(T) - \dim(W),
\end{aligned}
$$

establishing Sylvester's inequality. $\square$

:::`
  },
  'L06-bilinear-symplectic-forms': {
    lemmaSection: String.raw`### Supporting Lemma: Double Orthogonal Complement and Subspace Nondegeneracy

Passing to the $B$-orthogonal complement $W^\perp$ reverses subspace inclusions and characterizes precisely when the restriction of a symplectic form to $W$ remains symplectic or when $W$ is maximally isotropic.

:::lemma Double Orthogonal Complement and Subspace Nondegeneracy

Let $(V, B)$ be a finite-dimensional symplectic vector space over a field $F$, and let $W \subseteq V$ be any subspace. Then:
1. $(W^\perp)^\perp = W$.
2. The restricted bilinear form $B|_W : W \times W \to F$ has radical $\operatorname{rad}(B|_W) = W \cap W^\perp$. In particular, $B|_W$ is symplectic on $W$ if and only if $V = W + W^\perp$ and $W \cap W^\perp = \{0\}$.
3. If $W$ is isotropic ($W \subseteq W^\perp$), then $W = W^\perp$ if and only if $\dim(W) = \frac{1}{2}\dim(V)$.

:::proof

**1. Double orthogonal complement.** Let $w \in W$. By definition of $W^\perp$, every $u \in W^\perp$ satisfies $B(u, w) = 0$. Because $B$ is alternating, it is skew-symmetric ($B(w, u) = -B(u, w)$), so $B(w, u) = 0$ for every $u \in W^\perp$, which means $w \in (W^\perp)^\perp$. Thus $W \subseteq (W^\perp)^\perp$.

Applying the orthogonal complement dimension identity $\dim(S) + \dim(S^\perp) = \dim(V)$ first to $S = W$ and then to $S = W^\perp$ gives

$$
\dim\bigl((W^\perp)^\perp\bigr) = \dim(V) - \dim(W^\perp) = \dim(V) - \bigl(\dim(V) - \dim(W)\bigr) = \dim(W).
$$

Because $W$ is a subspace of the finite-dimensional space $(W^\perp)^\perp$ with $\dim(W) = \dim((W^\perp)^\perp)$, we conclude that $(W^\perp)^\perp = W$ (by Lecture 4, any vector outside $W$ would extend a basis of $W$ to a larger independent list).

**2. Radical of the restriction and direct-sum splitting.** Because $B$ is bilinear and satisfies $B(x, x) = 0$ for all $x \in V$, its restriction $B|_W$ is bilinear and alternating on $W$. By definition of the radical of $B|_W$,

$$
\operatorname{rad}(B|_W) = \{w \in W : B(w, u) = 0 \;\forall\, u \in W\} = W \cap W^\perp.
$$

Hence $B|_W$ is nondegenerate (and thus symplectic) on $W$ if and only if $W \cap W^\perp = \{0\}$. Using the sum-of-subspaces dimension formula (Lecture 4) together with $\dim(W) + \dim(W^\perp) = \dim(V)$, we have

$$
\dim(W + W^\perp) = \dim(W) + \dim(W^\perp) - \dim(W \cap W^\perp) = \dim(V) - \dim(W \cap W^\perp).
$$

Therefore $W \cap W^\perp = \{0\}$ holds if and only if $\dim(W + W^\perp) = \dim(V)$, which (since $W + W^\perp \subseteq V$) is equivalent to $V = W + W^\perp$ and $W \cap W^\perp = \{0\}$.

**3. Maximally isotropic criterion.** Suppose $W$ is isotropic, so $W \subseteq W^\perp$. Then $W = W^\perp$ holds if and only if $\dim(W) = \dim(W^\perp)$. Substituting $\dim(W^\perp) = \dim(V) - \dim(W)$ shows that $\dim(W) = \dim(W^\perp)$ is equivalent to $2\dim(W) = \dim(V)$, i.e., $\dim(W) = \frac{1}{2}\dim(V)$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Standard Symplectic Form over $\mathbb{F}_5$ and Isotropic Lines).** Let $V = \mathbb{F}_5^2$ carry the standard symplectic form $B(u, v) = u^T J v$ where $J = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$.
1. Compute $B((1, 2)^T, (3, 1)^T)$ in $\mathbb{F}_5$, and prove directly from the matrix $J$ that $B$ is alternating and nondegenerate on $\mathbb{F}_5^2$.
2. Let $W = \operatorname{span}((1, 0)^T) \subseteq \mathbb{F}_5^2$. Explicitly determine $W^\perp$, verify $W = W^\perp$, and prove more generally that every $1$-dimensional subspace of *any* $2$-dimensional symplectic vector space $(V, B)$ is isotropic and satisfies $L = L^\perp$.

:::hint

In part 1, evaluate $B((x_1, x_2)^T, (y_1, y_2)^T) = x_1 y_2 - x_2 y_1$ modulo $5$, check $B(v, v) = 0$ for every $v \in \mathbb{F}_5^2$, and test $\operatorname{rad}(B) = \{0\}$ by pairing with $(1, 0)^T$ and $(0, 1)^T$. In part 2, for any $L = \operatorname{span}(v)$ with $v \ne 0$, use bilinearity and $B(v, v) = 0$ to show $L \subseteq L^\perp$, then compare dimensions via $\dim(L) + \dim(L^\perp) = 2$.

:::

:::solution

**Formal Proof.**

**1. Evaluation, alternation, and nondegeneracy over $\mathbb{F}_5$.** For $u = (x_1, x_2)^T$ and $v = (y_1, y_2)^T$ in $\mathbb{F}_5^2$,

$$
B(u, v) = \begin{pmatrix} x_1 & x_2 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \begin{pmatrix} y_1 \\ y_2 \end{pmatrix} = x_1 y_2 - x_2 y_1.
$$

For $u = (1, 2)^T$ and $v = (3, 1)^T$, we obtain

$$
B\bigl((1, 2)^T, (3, 1)^T\bigr) = 1 \cdot 1 - 2 \cdot 3 = 1 - 6 = -5 \equiv 0 \pmod 5,
$$

so the pairing equals $[0] \in \mathbb{F}_5$ (the two vectors are $B$-orthogonal over $\mathbb{F}_5$, since $(3, 1)^T = 3(1, 2)^T$ in $\mathbb{F}_5^2$). For every $v = (y_1, y_2)^T \in \mathbb{F}_5^2$, $B(v, v) = y_1 y_2 - y_2 y_1 = 0$, so $B$ is alternating. If $u = (x_1, x_2)^T \in \operatorname{rad}(B)$, then $0 = B(u, (0, 1)^T) = x_1$ and $0 = B(u, (1, 0)^T) = -x_2$, forcing $u = (0, 0)^T$; hence $\operatorname{rad}(B) = \{0\}$ and $B$ is nondegenerate.

**2. Orthogonal complement of $(1, 0)^T$ and $1$-dimensional subspaces.** A vector $w = (w_1, w_2)^T \in \mathbb{F}_5^2$ belongs to $W^\perp$ if and only if $B(w, (1, 0)^T) = 0$, i.e., $w_1 \cdot 0 - w_2 \cdot 1 = -w_2 = 0$, which holds if and only if $w_2 = 0$. Therefore

$$
W^\perp = \{(w_1, 0)^T : w_1 \in \mathbb{F}_5\} = \operatorname{span}((1, 0)^T) = W.
$$

More generally, let $(V, B)$ be any $2$-dimensional symplectic space over a field $F$ and let $L = \operatorname{span}(v)$ be any $1$-dimensional subspace ($v \ne 0$). For arbitrary scalars $\alpha, \beta \in F$, bilinearity and the alternating property $B(v, v) = 0$ give

$$
B(\alpha v, \beta v) = \alpha \beta B(v, v) = 0,
$$

so $L$ is isotropic and $L \subseteq L^\perp$. By the orthogonal complement dimension identity, $\dim(L^\perp) = \dim(V) - \dim(L) = 2 - 1 = 1 = \dim(L)$. Since $L \subseteq L^\perp$ and both subspaces have dimension $1$, we conclude $L = L^\perp$. $\square$

:::

**Exercise 2 (Symmetric vs. Alternating Matrices Over $\mathbb{F}_2$ and General Fields).**
1. Construct an explicit symmetric matrix $A \in \mathbb{F}_2^{2 \times 2}$ whose induced bilinear form $B(u, v) = u^T A v$ on $\mathbb{F}_2^2$ is nondegenerate yet *not* alternating, and prove both claims directly.
2. Prove that for *any* field $F$ (including $\operatorname{char}(F) = 2$) and any matrix $M \in F^{m \times m}$, the bilinear form $B(u, v) = u^T M v$ on $F^m$ is alternating if and only if $M_{ii} = 0$ for all $1 \le i \le m$ and $M_{ij} + M_{ji} = 0$ for all $1 \le i < j \le m$.

:::hint

In part 1, the identity matrix $I_2$ (or $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$—careful, check nondegeneracy!) is symmetric; verify $\det(A) \ne 0$ in $\mathbb{F}_2$ and evaluate $B(e_1, e_1)$. In part 2, expand $B(e_i, e_i)$ and $B(e_i + e_j, e_i + e_j)$ for the forward direction, and expand $B(v, v) = \sum_{i,j} v_i v_j M_{ij}$ by grouping diagonal terms and unordered off-diagonal pairs $\{i, j\}$ ($i < j$) for the converse.

:::

:::solution

**Formal Proof.**

**1. Nondegenerate symmetric non-alternating form over $\mathbb{F}_2$.** Take $A = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} \in \mathbb{F}_2^{2 \times 2}$, which is symmetric ($A^T = A$) and defines $B(u, v) = u_1 v_1 + u_2 v_2$ on $\mathbb{F}_2^2$. If $u = (u_1, u_2)^T \in \operatorname{rad}(B)$, then $0 = B(u, (1, 0)^T) = u_1$ and $0 = B(u, (0, 1)^T) = u_2$, so $u = (0, 0)^T$; hence $B$ is nondegenerate. However, for $e_1 = (1, 0)^T$, $B(e_1, e_1) = 1 \cdot 1 + 0 \cdot 0 = 1 \ne 0$ in $\mathbb{F}_2$, so $B$ is not alternating (even though $B(u, v) = B(v, u) = -B(v, u)$ holds in characteristic $2$).

**2. Matrix characterization of alternating forms.** Let $(e_1, \ldots, e_m)$ be the standard basis of $F^m$, so $M_{ij} = B(e_i, e_j)$.

Suppose first that $B$ is alternating. Evaluating $B(e_i, e_i) = 0$ immediately gives $M_{ii} = 0$ for all $1 \le i \le m$. Moreover, every alternating form is skew-symmetric, so $M_{ij} = B(e_i, e_j) = -B(e_j, e_i) = -M_{ji}$, i.e., $M_{ij} + M_{ji} = 0$ for all $1 \le i < j \le m$.

Conversely, suppose $M_{ii} = 0$ for all $1 \le i \le m$ and $M_{ij} + M_{ji} = 0$ for all $1 \le i < j \le m$. For any $v = (v_1, \ldots, v_m)^T \in F^m$, expanding $B(v, v) = v^T M v$ and grouping pairs $\{i, j\}$ with $i < j$ gives

$$
B(v, v) = \sum_{i=1}^m v_i^2 M_{ii} + \sum_{1 \le i < j \le m} v_i v_j (M_{ij} + M_{ji}) = \sum_{i=1}^m v_i^2 \cdot 0 + \sum_{1 \le i < j \le m} v_i v_j \cdot 0 = 0.
$$

Therefore $B$ is alternating. $\square$

:::

**Exercise 3 (Congruence Transformation of Coordinate Matrices and Even Dimension).** Let $B : V \times V \to F$ be a bilinear form on a finite-dimensional vector space $V$ over a field $F$, with coordinate matrix $J$ in an ordered basis $\mathcal{B}$ and coordinate matrix $J'$ in a second ordered basis $\mathcal{B}'$.
1. Letting $P = [\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{B}'}$ be the change-of-basis matrix, prove that $J' = P^T J P$.
2. Suppose $\operatorname{char}(F) \ne 2$ and $B$ is alternating on an odd-dimensional space ($\dim(V) = 2k + 1$). Using part 1 or $\det(J^T) = \det(-J)$ directly, prove that $B$ cannot be nondegenerate, and explain why the determinant argument fails when $\operatorname{char}(F) = 2$.

:::hint

In part 1, use the coordinate identity $[x]_{\mathcal{B}} = P [x]_{\mathcal{B}'}$ for every $x \in V$ inside $B(u, v) = [u]_{\mathcal{B}}^T J [v]_{\mathcal{B}}$. In part 2, use $J^T = -J$ and $\det(-J) = (-1)^{2k+1}\det(J)$, noting that $1 = -1$ when $\operatorname{char}(F) = 2$.

:::

:::solution

**Formal Proof.**

**1. Congruence formula.** Let $\mathcal{B}' = (v'_1, \ldots, v'_m)$ and $P = [\operatorname{id}_V]_{\mathcal{B} \leftarrow \mathcal{B}'}$. For any $u, v \in V$, the change-of-basis formula gives $[u]_{\mathcal{B}} = P [u]_{\mathcal{B}'}$ and $[v]_{\mathcal{B}} = P [v]_{\mathcal{B}'}$. Substituting into the coordinate expression for $B$ relative to $\mathcal{B}$ yields

$$
[u]_{\mathcal{B}'}^T J' [v]_{\mathcal{B}'} = B(u, v) = [u]_{\mathcal{B}}^T J [v]_{\mathcal{B}} = \bigl(P [u]_{\mathcal{B}'}\bigr)^T J \bigl(P [v]_{\mathcal{B}'}\bigr) = [u]_{\mathcal{B}'}^T (P^T J P) [v]_{\mathcal{B}'}.
$$

Evaluating this identity at the standard basis vectors $[u]_{\mathcal{B}'} = e_i$ and $[v]_{\mathcal{B}'} = e_j$ (i.e., $u = v'_i$ and $v = v'_j$) equates the $(i, j)$-entries of $J'$ and $P^T J P$ for all $1 \le i, j \le m$, so $J' = P^T J P$.

**2. Failure of nondegeneracy in odd dimension when $\operatorname{char}(F) \ne 2$.** Because $B$ is alternating, it is skew-symmetric ($J_{ij} = B(v_i, v_j) = -B(v_j, v_i) = -J_{ji}$), so $J^T = -J$. Since $\dim(V) = m = 2k + 1$ is odd and $\det(J^T) = \det(J)$, we compute

$$
\det(J) = \det(J^T) = \det(-J) = (-1)^{2k+1}\det(J) = -\det(J).
$$

Adding $\det(J)$ to both sides gives $(1 + 1)\det(J) = 0$. When $\operatorname{char}(F) \ne 2$, $1 + 1 \ne 0$ in $F$, which forces $\det(J) = 0$. Hence $J$ is not invertible, so $\operatorname{rad}(B) \ne \{0\}$ and $B$ is not nondegenerate.

When $\operatorname{char}(F) = 2$, however, $-1 = 1$, so $(1 + 1)\det(J) = 0$ holds identically for *every* scalar $\det(J) \in F$ and imposes no constraint on $\det(J)$; establishing that every symplectic space has even dimension over characteristic $2$ instead requires the inductive hyperbolic-plane decomposition (which uses $B(v, v) = 0$ directly rather than skew-symmetry and division by $2$). $\square$

:::`
  },
  'L07-symplectic-group-sp2n': {
    lemmaSection: String.raw`### Supporting Lemma: Block Equations and Transpose Closure of $\operatorname{Sp}(2n, F)$

Writing a $2n \times 2n$ matrix in $n \times n$ blocks relative to the standard symplectic form $J = \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix}$ turns the preservation equation $M^T J M = J$ into explicit quadratic relations on the blocks and reveals that $\operatorname{Sp}(2n, F)$ is closed under taking matrix transposes.

:::lemma Block Characterization and Transpose Closure of $\operatorname{Sp}(2n, F)$

Let $J = \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix} \in F^{2n \times 2n}$ over a field $F$, and write $M \in F^{2n \times 2n}$ in $n \times n$ blocks as $M = \begin{pmatrix} A & B \\ C & D \end{pmatrix}$.
1. $M \in \operatorname{Sp}(2n, F)$ if and only if

$$
A^T C = C^T A, \qquad B^T D = D^T B, \qquad A^T D - C^T B = I_n.
$$

2. For every $M \in \operatorname{Sp}(2n, F)$, we also have $M J M^T = J$, i.e., $M^T \in \operatorname{Sp}(2n, F)$, and equivalently

$$
A B^T = B A^T, \qquad C D^T = D C^T, \qquad A D^T - B C^T = I_n.
$$

:::proof

**1. Block criterion.** Multiplying $M^T$, $J$, and $M$ in $n \times n$ blocks gives

$$
M^T J M = \begin{pmatrix} A^T & C^T \\ B^T & D^T \end{pmatrix} \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix} \begin{pmatrix} A & B \\ C & D \end{pmatrix} = \begin{pmatrix} -C^T & A^T \\ -D^T & B^T \end{pmatrix} \begin{pmatrix} A & B \\ C & D \end{pmatrix} = \begin{pmatrix} A^T C - C^T A & A^T D - C^T B \\ B^T C - D^T A & B^T D - D^T B \end{pmatrix}.
$$

Equating this matrix to $J = \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix}$ yields the three stated conditions from the $(1, 1)$, $(2, 2)$, and $(1, 2)$ blocks, while the $(2, 1)$ block condition $B^T C - D^T A = -I_n$ is equivalent to the $(1, 2)$ condition because $(A^T D - C^T B)^T = D^T A - B^T C = -(B^T C - D^T A)$. Because $M^T J M = J$ automatically implies invertibility of $M$, these three block equations are both necessary and sufficient for $M \in \operatorname{Sp}(2n, F)$.

**2. Transpose closure.** Notice that $J^2 = \begin{pmatrix} -I_n & 0 \\ 0 & -I_n \end{pmatrix} = -I_{2n}$, so $J$ is invertible with $J^{-1} = -J$. Let $M \in \operatorname{Sp}(2n, F)$. Since $\operatorname{Sp}(2n, F)$ is a group, $M^{-1} \in \operatorname{Sp}(2n, F)$, meaning $(M^{-1})^T J M^{-1} = J$. Note also that $(M^{-1})^T$ is the inverse of $M^T$ because $(M^{-1})^T M^T = (M M^{-1})^T = I_{2n}$ and $M^T (M^{-1})^T = (M^{-1} M)^T = I_{2n}$. Taking the inverse of both sides of $(M^{-1})^T J M^{-1} = J$ (using $(XYZ)^{-1} = Z^{-1} Y^{-1} X^{-1}$) gives

$$
M J^{-1} M^T = J^{-1}.
$$

Substituting $J^{-1} = -J$ and multiplying both sides by $-1$ yields $M J M^T = J$. Because $(M^T)^T J M^T = M J M^T = J$, this proves $M^T \in \operatorname{Sp}(2n, F)$. Applying part 1 to $M^T = \begin{pmatrix} A^T & C^T \\ B^T & D^T \end{pmatrix}$ (replacing $A, B, C, D$ with $A^T, C^T, B^T, D^T$) yields $A B^T = B A^T$, $C D^T = D C^T$, and $A D^T - B C^T = I_n$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Testing $\operatorname{Sp}(2, \mathbb{F}_3)$ Membership and Nondegeneracy Obstruction).**
1. Over $F = \mathbb{F}_3$ with $J = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$, determine which of

$$
M_1 = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}, \qquad M_2 = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}
$$

belongs to $\operatorname{Sp}(2, \mathbb{F}_3)$ by computing $M^T J M$ directly and comparing with $\det(M)$ modulo $3$. For every matrix that belongs to $\operatorname{Sp}(2, \mathbb{F}_3)$, derive its inverse directly from the preservation identity $M^{-1} = J^{-1} M^T J$ and verify $M^{-1} M = I_2$ over $\mathbb{F}_3$.
2. Prove rigorously from the definition of nondegeneracy that if $(V, B)$ is a finite-dimensional symplectic vector space and a linear map $T : V \to V$ satisfies $B(Tu, Tv) = B(u, v)$ for all $u, v \in V$, then $T$ must be bijective (so no non-invertible linear map can preserve a nondegenerate bilinear form).

:::hint

In part 1, evaluate all arithmetic modulo $3$ (so $-1 \equiv 2 \pmod 3$). In part 2, suppose $T(u) = 0$ and test $B(u, v) = B(Tu, Tv)$ for arbitrary $v \in V$ to show $u \in \operatorname{rad}(B)$, then invoke equal-dimension invertibility.

:::

:::solution

**Formal Proof.**

**1. Membership and inverse over $\mathbb{F}_3$.** Over $\mathbb{F}_3$, we have $-1 = 2$, so $J = \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}$ and $J^{-1} = -J = \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}$. For $M_1 = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$,

$$
M_1^T J M_1 = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 3 & 4 \\ 2 & 3 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix} = J
$$

in $\mathbb{F}_3^{2 \times 2}$, matching $\det(M_1) = 1 \cdot 2 - 1 \cdot 1 = 1$. Thus $M_1 \in \operatorname{Sp}(2, \mathbb{F}_3)$.

For $M_2 = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$,

$$
M_2^T J M_2 = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix} = 2 J \ne J
$$

in $\mathbb{F}_3^{2 \times 2}$, matching $\det(M_2) = 1 \cdot 2 - 0 = 2 \ne 1$. Hence $M_2 \notin \operatorname{Sp}(2, \mathbb{F}_3)$.

For $M_1$, multiplying $M_1^T J M_1 = J$ on the left by $J^{-1}$ gives $(J^{-1} M_1^T J) M_1 = I_2$, so

$$
M_1^{-1} = J^{-1} M_1^T J = \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix} = \begin{pmatrix} 2 & 2 \\ 2 & 1 \end{pmatrix}
$$

in $\mathbb{F}_3^{2 \times 2}$. Checking directly gives $\begin{pmatrix} 2 & 2 \\ 2 & 1 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 4 & 6 \\ 3 & 4 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2$.

**2. Automatic bijectivity.** Suppose $T : V \to V$ is linear and satisfies $B(Tu, Tv) = B(u, v)$ for all $u, v \in V$. If $u \in \ker(T)$, then $Tu = 0$, so for every $v \in V$,

$$
B(u, v) = B(Tu, Tv) = B(0, Tv) = 0.
$$

Thus $u \in \operatorname{rad}(B)$. Since $B$ is nondegenerate, $\operatorname{rad}(B) = \{0\}$, which forces $u = 0$. Therefore $\ker(T) = \{0\}$, so $T$ is injective; because $\dim(V) < \infty$, any injective linear endomorphism $T : V \to V$ is bijective. $\square$

:::

**Exercise 2 (Symplectic Block Generators).** Let $J = \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix}$ over a field $F$.
1. For any $S \in F^{n \times n}$, prove that the block-triangular matrix $U(S) = \begin{pmatrix} I_n & S \\ 0 & I_n \end{pmatrix}$ belongs to $\operatorname{Sp}(2n, F)$ if and only if $S^T = S$, and compute $U(S)^{-1}$.
2. For any $A \in \mathrm{GL}(n, F)$, prove that $D(A) = \begin{pmatrix} A & 0 \\ 0 & (A^{-1})^T \end{pmatrix}$ belongs to $\operatorname{Sp}(2n, F)$, and prove that the map $A \mapsto D(A)$ is a group homomorphism from $\mathrm{GL}(n, F)$ into $\operatorname{Sp}(2n, F)$ (i.e., $D(AB) = D(A)D(B)$).

:::hint

Use the block characterization from the Supporting Lemma (or direct block multiplication of $M^T J M$). For part 2, remember $(AB)^{-T} = ((AB)^{-1})^T = (B^{-1} A^{-1})^T = (A^{-1})^T (B^{-1})^T$.

:::

:::solution

**Formal Proof.**

**1. Symmetric block-upper-triangular matrices.** Writing $U(S) = \begin{pmatrix} I_n & S \\ 0 & I_n \end{pmatrix}$ in $n \times n$ blocks, direct multiplication gives

$$
U(S)^T J U(S) = \begin{pmatrix} I_n & 0 \\ S^T & I_n \end{pmatrix} \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix} \begin{pmatrix} I_n & S \\ 0 & I_n \end{pmatrix} = \begin{pmatrix} 0 & I_n \\ -I_n & S^T \end{pmatrix} \begin{pmatrix} I_n & S \\ 0 & I_n \end{pmatrix} = \begin{pmatrix} 0 & I_n \\ -I_n & S^T - S \end{pmatrix}.
$$

This equals $J = \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix}$ if and only if $S^T - S = 0$, i.e., $S^T = S$. Since $U(S)U(-S) = \begin{pmatrix} I_n & S - S \\ 0 & I_n \end{pmatrix} = I_{2n} = U(-S)U(S)$, the inverse is $U(S)^{-1} = U(-S) = \begin{pmatrix} I_n & -S \\ 0 & I_n \end{pmatrix}$.

**2. Block-diagonal embedding of $\mathrm{GL}(n, F)$.** Let $A \in \mathrm{GL}(n, F)$. Checking $D(A)^T J D(A)$ directly gives

$$
D(A)^T J D(A) = \begin{pmatrix} A^T & 0 \\ 0 & A^{-1} \end{pmatrix} \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix} \begin{pmatrix} A & 0 \\ 0 & (A^{-1})^T \end{pmatrix} = \begin{pmatrix} 0 & A^T (A^{-1})^T \\ -A^{-1} A & 0 \end{pmatrix} = \begin{pmatrix} 0 & (A^{-1} A)^T \\ -I_n & 0 \end{pmatrix} = \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix} = J,
$$

because $(A^{-1} A)^T = I_n^T = I_n$. Thus $D(A) \in \operatorname{Sp}(2n, F)$ for every $A \in \mathrm{GL}(n, F)$. Furthermore, for any $A, B \in \mathrm{GL}(n, F)$, we have $((AB)^{-1})^T = (B^{-1} A^{-1})^T = (A^{-1})^T (B^{-1})^T$, so

$$
D(AB) = \begin{pmatrix} AB & 0 \\ 0 & ((AB)^{-1})^T \end{pmatrix} = \begin{pmatrix} A & 0 \\ 0 & (A^{-1})^T \end{pmatrix} \begin{pmatrix} B & 0 \\ 0 & (B^{-1})^T \end{pmatrix} = D(A) D(B),
$$

showing that $D$ is a group homomorphism. $\square$

:::

**Exercise 3 (Order of $\operatorname{Sp}(2, \mathbb{F}_q)$ and Determinant Constraint in Higher Dimensions).**
1. Let $F = \mathbb{F}_q$ be a finite field of order $q$. Using $\operatorname{Sp}(2, \mathbb{F}_q) = \operatorname{SL}(2, \mathbb{F}_q)$, prove that $|\operatorname{Sp}(2, \mathbb{F}_q)| = q(q^2 - 1)$ by counting the valid ordered pairs of columns $(c_1, c_2)$ in $\mathbb{F}_q^2$.
2. Prove for every $n \ge 1$ and every field $F$ that every $M \in \operatorname{Sp}(2n, F)$ satisfies $(\det M)^2 = 1$.

:::hint

In part 1, count the choices for a nonzero first column $c_1 \in \mathbb{F}_q^2 \setminus \{0\}$, and for any fixed nonzero $c_1$, interpret $c_1^T J c_2 = 1$ as a non-homogeneous linear equation $a y_2 - b y_1 = 1$ in $(y_1, y_2)$ over $\mathbb{F}_q$. In part 2, take determinants on both sides of $M^T J M = J$, noting $\det(J) \ne 0$ because $J$ is invertible.

:::

:::solution

**Formal Proof.**

**1. Order of $\operatorname{Sp}(2, \mathbb{F}_q)$.** A $2 \times 2$ matrix $M = \begin{pmatrix} c_1 & c_2 \end{pmatrix}$ with columns $c_1 = (a, b)^T$ and $c_2 = (c, d)^T$ belongs to $\operatorname{SL}(2, \mathbb{F}_q) = \operatorname{Sp}(2, \mathbb{F}_q)$ if and only if $\det(M) = ad - bc = 1$.

First, $c_1 = (0, 0)^T$ cannot satisfy $ad - bc = 1$, so $c_1$ can be any nonzero vector in $\mathbb{F}_q^2$; there are $q^2 - 1$ choices for $c_1$.

Next, fix any $c_1 = (a, b)^T \ne (0, 0)^T$, and consider the linear map $\lambda : \mathbb{F}_q^2 \to \mathbb{F}_q$ defined by $\lambda(c, d) = ad - bc$. Because $(a, b) \ne (0, 0)$, at least one of $a$ or $b$ is nonzero, so $\lambda$ is not the zero map; hence $\operatorname{im}(\lambda) = \mathbb{F}_q$ (dimension $1$). By rank–nullity, $\dim(\ker(\lambda)) = 2 - 1 = 1$, so $|\ker(\lambda)| = q^1 = q$. Fixing one particular solution $c_2^{(0)}$ with $\lambda(c_2^{(0)}) = 1$ (e.g., $(0, a^{-1})^T$ if $a \ne 0$, or $(-b^{-1}, 0)^T$ if $b \ne 0$), every solution to $\lambda(c_2) = 1$ has the form $c_2^{(0)} + w$ with $w \in \ker(\lambda)$, giving exactly $q$ valid choices for $c_2$ regardless of $c_1$.

Multiplying the counts gives $|\operatorname{Sp}(2, \mathbb{F}_q)| = (q^2 - 1)q = q(q^2 - 1)$.

**2. Determinant constraint.** Let $M \in \operatorname{Sp}(2n, F)$, so $M^T J M = J$. Taking determinants and using $\det(AB) = \det(A)\det(B)$ together with $\det(M^T) = \det(M)$ yields

$$
\det(M)\det(J)\det(M) = \det(M^T)\det(J)\det(M) = \det(M^T J M) = \det(J).
$$

Because $J \in \mathrm{GL}(2n, F)$ is invertible, $\det(J) \ne 0$ in $F$. Multiplying both sides by $\det(J)^{-1}$ leaves $(\det M)^2 = 1$. $\square$

:::`
  },
  'L08-eigenvalues-without-diagonalization': {
    lemmaSection: String.raw`### Supporting Lemma: Annihilator Divisibility, Shared Roots, and Eigenvector Independence

Before testing whether a matrix is diagonalizable via its minimal polynomial $m_A(t)$, we establish how $m_A(t)$ governs all annihilating polynomials, captures every eigenvalue in $F$, and interacts with eigenvectors across distinct eigenvalues.

:::lemma Annihilator Divisibility, Roots of $m_A$, and Independence of Eigenvectors

Let $A \in F^{n \times n}$ be a square matrix over a field $F$ with minimal polynomial $m_A(t) \in F[t]$ and characteristic polynomial $p_A(t) = \det(tI - A)$.
1. **(Annihilator divisibility.)** For every polynomial $f(t) \in F[t]$, $f(A) = 0$ if and only if $m_A(t)$ divides $f(t)$ in $F[t]$.
2. **(Eigenvalues as roots of $m_A$.)** A scalar $\lambda \in F$ is an eigenvalue of $A$ (equivalently, $p_A(\lambda) = 0$) if and only if $m_A(\lambda) = 0$.
3. **(Linear independence of eigenvectors.)** If $v_1, \ldots, v_k \in F^n$ are eigenvectors of $A$ corresponding to pairwise distinct eigenvalues $\lambda_1, \ldots, \lambda_k \in F$, then $(v_1, \ldots, v_k)$ is linearly independent.

:::proof

**1. Annihilator divisibility.** If $f(t) = q(t) m_A(t)$ for some $q(t) \in F[t]$, then $f(A) = q(A) m_A(A) = q(A) \cdot 0 = 0$.

Conversely, suppose $f(A) = 0$. By Euclidean division of polynomials in $F[t]$, write $f(t) = q(t) m_A(t) + r(t)$ where $q(t), r(t) \in F[t]$ and either $r(t) = 0$ or $\deg(r) < \deg(m_A)$. Evaluating at $A$ yields

$$
r(A) = f(A) - q(A) m_A(A) = 0 - q(A) \cdot 0 = 0.
$$

If $r(t) \ne 0$, dividing $r(t)$ by its nonzero leading coefficient $c \in F$ would yield a monic polynomial $c^{-1} r(t)$ of strictly smaller positive degree than $m_A(t)$ (note $\deg(r) \ge 1$ because a nonzero constant polynomial $r(t) = c$ gives $r(A) = cI \ne 0$) satisfying $(c^{-1} r)(A) = 0$, contradicting the minimality of $\deg(m_A)$. Hence $r(t) = 0$, so $m_A(t)$ divides $f(t)$.

**2. Eigenvalues and roots of $m_A$.** Suppose first that $\lambda \in F$ is an eigenvalue of $A$, and pick $v \in F^n \setminus \{0\}$ with $Av = \lambda v$. By induction on $k \ge 0$, $A^k v = \lambda^k v$ (the base case $k = 0$ is $Iv = v$, and $A^{k+1}v = A(A^k v) = A(\lambda^k v) = \lambda^k(Av) = \lambda^{k+1}v$). Writing $m_A(t) = \sum_{k=0}^d c_k t^k$, we obtain

$$
0 = m_A(A)v = \sum_{k=0}^d c_k A^k v = \left(\sum_{k=0}^d c_k \lambda^k\right) v = m_A(\lambda) v.
$$

Since $v \ne 0$, it follows that $m_A(\lambda) = 0$.

Conversely, suppose $m_A(\lambda) = 0$. By polynomial division by $(t - \lambda)$ in $F[t]$, $m_A(t) = (t - \lambda) q(t) + m_A(\lambda) = (t - \lambda) q(t)$ for some monic $q(t) \in F[t]$ with $\deg(q) = \deg(m_A) - 1 < \deg(m_A)$. (Since $\deg(m_A) \ge 1$ by definition, $\deg(q) \ge 0$ and $q(t) \ne 0$.) By minimality of $\deg(m_A)$, $q(A) \ne 0$, so there exists $u \in F^n$ such that $v = q(A)u \ne 0$. Then

$$
(A - \lambda I)v = (A - \lambda I)q(A)u = m_A(A)u = 0,
$$

so $Av = \lambda v$ with $v \ne 0$, proving that $\lambda$ is an eigenvalue of $A$ (hence $p_A(\lambda) = 0$).

**3. Independence of eigenvectors.** We proceed by induction on $k \ge 1$. For $k = 1$, $v_1 \ne 0$ implies $(v_1)$ is linearly independent. Suppose $k \ge 2$ and the claim holds for $k - 1$. Assume

$$
\sum_{j=1}^k c_j v_j = 0 \qquad (c_1, \ldots, c_k \in F).
$$

Applying $A - \lambda_k I$ to both sides and using $(A - \lambda_k I)v_j = (\lambda_j - \lambda_k)v_j$ eliminates the $j = k$ term:

$$
0 = (A - \lambda_k I)\left(\sum_{j=1}^k c_j v_j\right) = \sum_{j=1}^{k-1} c_j (\lambda_j - \lambda_k) v_j.
$$

By the induction hypothesis, $(v_1, \ldots, v_{k-1})$ is linearly independent, so $c_j (\lambda_j - \lambda_k) = 0$ for every $1 \le j \le k - 1$. Since $\lambda_j \ne \lambda_k$ for all $j < k$, we obtain $c_1 = \cdots = c_{k-1} = 0$. Substituting these back into the original relation leaves $c_k v_k = 0$; since $v_k \ne 0$, we conclude $c_k = 0$ as well. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Diagonalizability over $\mathbb{R}$ vs. $\mathbb{C}$).** Consider the rotation matrix $R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.
1. Compute the characteristic polynomial $p_R(t)$ and prove rigorously what the minimal polynomial $m_R(t)$ is over $\mathbb{R}$ (and over $\mathbb{C}$).
2. Using the minimal-polynomial criterion, prove whether $R$ is diagonalizable over $\mathbb{R}$ and whether $R$ is diagonalizable over $\mathbb{C}$; when it is diagonalizable, exhibit an explicit eigenbasis and diagonal matrix $P^{-1} R P$.

:::hint

Compute $R^2$ directly to find an annihilating quadratic polynomial, and rule out degree-$1$ annihilating polynomials $R - cI = 0$ by inspecting entries. Over $\mathbb{R}$, check whether $t^2 + 1$ has any roots in $\mathbb{R}$; over $\mathbb{C}$, factor $t^2 + 1 = (t - i)(t + i)$.

:::

:::solution

**Formal Proof.**

**1. Characteristic and minimal polynomials.** By direct determinant computation,

$$
p_R(t) = \det(tI_2 - R) = \det \begin{pmatrix} t & 1 \\ -1 & t \end{pmatrix} = t^2 + 1.
$$

Moreover, $R^2 = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I_2$, so $R^2 + I_2 = 0$; thus $f(t) = t^2 + 1$ annihilates $R$. No degree-$1$ monic polynomial $t - c$ can annihilate $R$, because $R - c I_2 = \begin{pmatrix} -c & -1 \\ 1 & -c \end{pmatrix} \ne 0$ for every scalar $c$ (its $(2, 1)$-entry is $1 \ne 0$). Hence $\deg(m_R) \ge 2$, and since $m_R(t)$ is monic of degree at most $2$ and divides $t^2 + 1$, we conclude $m_R(t) = t^2 + 1$ over both $\mathbb{R}$ and $\mathbb{C}$.

**2. Diagonalizability over $\mathbb{R}$ vs. $\mathbb{C}$.** Over $\mathbb{R}$, for every $\lambda \in \mathbb{R}$ we have $m_R(\lambda) = \lambda^2 + 1 \ge 1 > 0$, so $m_R(t)$ has no roots in $\mathbb{R}$ and therefore does not split into linear factors over $\mathbb{R}$. By the minimal-polynomial criterion, $R$ is not diagonalizable over $\mathbb{R}$.

Over $\mathbb{C}$, $m_R(t) = t^2 + 1 = (t - i)(t + i)$ splits into the two distinct linear factors $t - i$ and $t + i$ ($i \ne -i$). By the minimal-polynomial criterion, $R$ is diagonalizable over $\mathbb{C}$. Solving $(R - iI_2)v = 0$ gives $\begin{pmatrix} -i & -1 \\ 1 & -i \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = 0 \implies x = iy$, yielding eigenvector $v_1 = (i, 1)^T$ with $Rv_1 = i v_1$; similarly $(R + iI_2)v = 0$ gives $v_2 = (-i, 1)^T$ with $Rv_2 = -i v_2$. Setting $P = \begin{pmatrix} i & -i \\ 1 & 1 \end{pmatrix}$ (which has $\det(P) = 2i \ne 0$) gives

$$
P^{-1} R P = \frac{1}{2i}\begin{pmatrix} 1 & i \\ -1 & i \end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} i & -i \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix},
$$

confirming diagonalizability over $\mathbb{C}$. $\square$

:::

**Exercise 2 (Non-Similar Matrices Sharing $p_A$, $\operatorname{tr}$, and $\det$).** Over any field $F$, consider the matrices

$$
A_1 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad A_2 = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}.
$$

1. Prove that $p_{A_1}(t) = p_{A_2}(t)$, $\operatorname{tr}(A_1) = \operatorname{tr}(A_2)$, and $\det(A_1) = \det(A_2)$.
2. Compute $m_{A_1}(t)$ and $m_{A_2}(t)$ rigorously, prove that $A_1$ and $A_2$ are not similar over $F$, and prove that $A_2$ is not diagonalizable over any field $F$.

:::hint

For part 2, compute $A_1 - I_2$ and $(A_2 - I_2)^2$, and rule out degree-$1$ annihilators of $A_2$. Then invoke similarity invariance of the minimal polynomial and the minimal-polynomial criterion for diagonalizability.

:::

:::solution

**Formal Proof.**

**1. Equality of $p_A$, $\operatorname{tr}$, and $\det$.** Direct computation gives

$$
p_{A_1}(t) = \det \begin{pmatrix} t - 1 & 0 \\ 0 & t - 1 \end{pmatrix} = (t - 1)^2, \qquad p_{A_2}(t) = \det \begin{pmatrix} t - 1 & -1 \\ 0 & t - 1 \end{pmatrix} = (t - 1)^2.
$$

Likewise, $\operatorname{tr}(A_1) = 1 + 1 = 2 = \operatorname{tr}(A_2)$ and $\det(A_1) = 1 \cdot 1 - 0 = 1 = \det(A_2)$ over every field $F$ (even when $\operatorname{char}(F) = 2$, where $2 = 0$ in $F$ for both traces).

**2. Minimal polynomials, non-similarity, and non-diagonalizability.** For $A_1 = I_2$, the degree-$1$ monic polynomial $t - 1$ satisfies $A_1 - I_2 = 0$, so $m_{A_1}(t) = t - 1$.

For $A_2$, let $N = A_2 - I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \ne 0$, and observe $N^2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = 0$, so $(t - 1)^2$ annihilates $A_2$. For any degree-$1$ monic polynomial $t - c$ ($c \in F$), $A_2 - cI_2 = \begin{pmatrix} 1 - c & 1 \\ 0 & 1 - c \end{pmatrix} \ne 0$ because its $(1, 2)$-entry is $1 \ne 0$. Hence $\deg(m_{A_2}) \ge 2$, forcing $m_{A_2}(t) = (t - 1)^2$.

If $A_2$ were similar to $A_1$, similarity invariance would imply $m_{A_2}(t) = m_{A_1}(t)$, contradicting $\deg(m_{A_2}) = 2 \ne 1 = \deg(m_{A_1})$ (even more directly, $P^{-1} I_2 P = I_2 \ne A_2$ for all $P \in \mathrm{GL}(2, F)$). Finally, because $m_{A_2}(t) = (t - 1)^2$ has a repeated linear factor rather than distinct linear factors over $F$, the minimal-polynomial criterion implies that $A_2$ is not diagonalizable over any field $F$. $\square$

:::

**Exercise 3 (Eigenspace Dimension Bound and Nilpotent Matrices).**
1. Let $A \in F^{n \times n}$ have distinct eigenvalues $\lambda_1, \ldots, \lambda_r \in F$ with eigenspaces $E_{\lambda_j} = \ker(\lambda_j I - A)$. Prove that $\sum_{j=1}^r \dim(E_{\lambda_j}) \le n$, and that equality holds if and only if $A$ is diagonalizable over $F$.
2. Suppose $N \in F^{n \times n}$ is *nilpotent*, meaning $N^k = 0$ for some integer $k \ge 1$. Prove that $m_N(t) = t^d$ for some integer $1 \le d \le k$, deduce that $0$ is the only possible eigenvalue of $N$ in $F$, and prove that $N$ is diagonalizable over $F$ if and only if $N = 0$.

:::hint

In part 1, pick a basis $\mathcal{B}_j$ for each $E_{\lambda_j}$ and adapt the induction proof of eigenvector independence to show that the union $\bigcup_{j=1}^r \mathcal{B}_j$ is linearly independent in $F^n$ (if $\sum_{j=1}^r w_j = 0$ with $w_j \in E_{\lambda_j}$, prove $w_j = 0$ for every $j$). In part 2, use annihilator divisibility ($m_N(t) \mid t^k$) together with unique factorization of $t^k$ in $F[t]$.

:::

:::solution

**Formal Proof.**

**1. Sum of eigenspace dimensions.** For each $1 \le j \le r$, let $\mathcal{B}_j$ be a basis of $E_{\lambda_j}$ (note $\dim(E_{\lambda_j}) \ge 1$ since $\lambda_j$ is an eigenvalue). First prove by induction on $m \ge 1$ that if $w_1 + \cdots + w_m = 0$ with $w_j \in E_{\lambda_j}$ for pairwise distinct $\lambda_j$, then $w_1 = \cdots = w_m = 0$: for $m = 1$ this is immediate; for $m \ge 2$, applying $A - \lambda_m I$ eliminates $w_m$ and gives $\sum_{j=1}^{m-1} (\lambda_j - \lambda_m) w_j = 0$, where $(\lambda_j - \lambda_m) w_j \in E_{\lambda_j}$, so the induction hypothesis gives $(\lambda_j - \lambda_m) w_j = 0$ and hence $w_j = 0$ for all $j < m$, leaving $w_m = 0$.

Now consider any vanishing linear combination of vectors from the disjoint union $\mathcal{B} = \bigcup_{j=1}^r \mathcal{B}_j$ (the sets $\mathcal{B}_j$ are disjoint because if $v \in E_{\lambda_i} \cap E_{\lambda_j}$ for $i \ne j$, then $\lambda_i v = Av = \lambda_j v$ forces $v = 0$, whereas $0 \notin \mathcal{B}_j$). Grouping the linear combination by eigenspaces produces $\sum_{j=1}^r w_j = 0$ with each $w_j \in E_{\lambda_j}$ a linear combination of $\mathcal{B}_j$. By the claim above, every $w_j = 0$; since each $\mathcal{B}_j$ is linearly independent, every coefficient in $\mathcal{B}_j$ is zero. Thus $\mathcal{B}$ is a linearly independent list in $F^n$ of length $\sum_{j=1}^r \dim(E_{\lambda_j})$. By the exchange bound, $\sum_{j=1}^r \dim(E_{\lambda_j}) \le n$. Equality holds if and only if $\mathcal{B}$ has length $n$ and therefore forms a basis of $F^n$ consisting of eigenvectors of $A$, which is equivalent to $A$ being diagonalizable over $F$ (conversely, if $F^n$ has any eigenbasis, grouping by distinct eigenvalues shows $\operatorname{span}(\mathcal{B}) = F^n$, forcing length $n$).

**2. Minimal polynomial and diagonalizability of nilpotent matrices.** Since $N^k = 0$, the polynomial $f(t) = t^k$ annihilates $N$. By annihilator divisibility, $m_N(t)$ divides $t^k$ in $F[t]$. Because $t$ is irreducible (degree $1$) in $F[t]$, any monic divisor of $t^k$ of positive degree must have the form $m_N(t) = t^d$ for some integer $1 \le d \le k$ (if $m_N(t)$ had a non-zero constant term or irreducible factor other than $t$, $t$ would not divide $m_N$, yet any polynomial dividing $t^k$ satisfies $m_N(t) g(t) = t^k$, so any root in an extension or evaluation at $0$—more elementarily, writing $m_N(t) = t^d h(t)$ with $h(0) \ne 0$ and $t^d h(t) g(t) = t^k$ forces $h(t) g(t) = t^{k-d}$, so $h(0) g(0) = 0$ when $k > d$, contradiction unless $k = d$ and $\deg(h) = 0$, i.e., $h(t) = 1$).

By the shared-root property, $\lambda \in F$ is an eigenvalue of $N$ if and only if $m_N(\lambda) = \lambda^d = 0$, which holds if and only if $\lambda = 0$. Finally, by the minimal-polynomial criterion, $N$ is diagonalizable over $F$ if and only if $m_N(t) = t^d$ has distinct linear factors, which holds if and only if $d = 1$, i.e., $m_N(t) = t$, which means $N = 0$. $\square$

:::`
  },
  'L09-complex-inner-products-hilbert': {
    lemmaSection: String.raw`### Supporting Lemma: Parallelogram Law, Polarization Identity, and Adjoint Laws

A complex inner product is completely determined by the norm it induces via the polarization identity. That single identity explains both why norm-preserving linear maps automatically preserve inner products and why adjoints behave cleanly under composition.

:::lemma Parallelogram Law, Complex Polarization, and Adjoint Properties

Let $V$ be a complex inner product space (with $\langle \cdot, \cdot \rangle$ conjugate-linear in the first argument and linear in the second).
1. **(Parallelogram law.)** For all $u, v \in V$,

$$
\|u + v\|^2 + \|u - v\|^2 = 2\|u\|^2 + 2\|v\|^2.
$$

2. **(Complex polarization identity.)** For all $u, v \in V$,

$$
\langle u, v \rangle = \frac{1}{4}\Bigl(\|u + v\|^2 - \|u - v\|^2 - i\|u + iv\|^2 + i\|u - iv\|^2\Bigr).
$$

3. **(Isometries and finite-dimensional adjoints.)** Any linear map $U : V \to V$ satisfying $\|Uv\| = \|v\|$ for all $v \in V$ automatically satisfies $\langle Uu, Uv \rangle = \langle u, v \rangle$ for all $u, v \in V$. Moreover, if $\dim(V) < \infty$, every linear operator $A : V \to V$ has a unique adjoint $A^\dagger : V \to V$, and for any linear operators $A, B : V \to V$, $(AB)^\dagger = B^\dagger A^\dagger$ and $(A^\dagger)^\dagger = A$.

:::proof

**1. Parallelogram law.** Expanding the squared norms by sesquilinearity gives

$$
\|u + v\|^2 = \langle u + v, u + v \rangle = \|u\|^2 + \langle u, v \rangle + \langle v, u \rangle + \|v\|^2,
$$

$$
\|u - v\|^2 = \langle u - v, u - v \rangle = \|u\|^2 - \langle u, v \rangle - \langle v, u \rangle + \|v\|^2.
$$

Adding the two equations cancels $\langle u, v \rangle + \langle v, u \rangle$ and yields $\|u + v\|^2 + \|u - v\|^2 = 2\|u\|^2 + 2\|v\|^2$.

**2. Complex polarization identity.** Subtracting the two expansions from part 1 cancels $\|u\|^2 + \|v\|^2$ and gives

$$
\|u + v\|^2 - \|u - v\|^2 = 2\langle u, v \rangle + 2\langle v, u \rangle.
$$

Next, because $\langle \cdot, \cdot \rangle$ is conjugate-linear in its first argument and linear in its second, $\langle iv, u \rangle = \overline{i}\langle v, u \rangle = -i\langle v, u \rangle$, $\langle u, iv \rangle = i\langle u, v \rangle$, and $\langle iv, iv \rangle = \overline{i}i\langle v, v \rangle = \|v\|^2$. Hence

$$
\|u \pm iv\|^2 = \langle u \pm iv, u \pm iv \rangle = \|u\|^2 \pm i\langle u, v \rangle \mp i\langle v, u \rangle + \|v\|^2.
$$

Subtracting the $-$ expansion from the $+$ expansion gives

$$
\|u + iv\|^2 - \|u - iv\|^2 = 2i\langle u, v \rangle - 2i\langle v, u \rangle.
$$

Multiplying by $-i$ (using $-i \cdot 2i = 2$ and $-i(-2i) = -2$) yields

$$
-i\|u + iv\|^2 + i\|u - iv\|^2 = 2\langle u, v \rangle - 2\langle v, u \rangle.
$$

Adding this to $\|u + v\|^2 - \|u - v\|^2 = 2\langle u, v \rangle + 2\langle v, u \rangle$ cancels $2\langle v, u \rangle$ and leaves $4\langle u, v \rangle$; dividing by $4$ establishes the polarization identity.

**3. Isometries and adjoint properties.** If $U : V \to V$ is linear and satisfies $\|Ux\| = \|x\|$ for every $x \in V$, then for all $u, v \in V$, linearity gives $\|Uu \pm Uv\|^2 = \|U(u \pm v)\|^2 = \|u \pm v\|^2$ and $\|Uu \pm iUv\|^2 = \|U(u \pm iv)\|^2 = \|u \pm iv\|^2$. Substituting these four equalities into part 2 yields $\langle Uu, Uv \rangle = \langle u, v \rangle$.

Now suppose $\dim(V) = d < \infty$. If $d = 0$, $V = \{0\}$ and $A^\dagger = 0$ uniquely. For $d \ge 1$, apply Gram–Schmidt to a basis of $V$ to choose an orthonormal basis $(q_1, \ldots, q_d)$. Define a linear operator $T : V \to V$ by specifying its action on each basis vector $q_r$ as

$$
T(q_r) = \sum_{j=1}^d \overline{\langle q_r, A q_j \rangle}\, q_j \qquad (1 \le r \le d),
$$

and extending linearly to $V$ (valid because $(q_1, \ldots, q_d)$ is a basis). For any $1 \le r, s \le d$, conjugate-linearity in the first argument and orthonormality give

$$
\langle T(q_r), q_s \rangle = \sum_{j=1}^d \overline{\overline{\langle q_r, A q_j \rangle}}\, \langle q_j, q_s \rangle = \sum_{j=1}^d \langle q_r, A q_j \rangle \delta_{js} = \langle q_r, A q_s \rangle.
$$

Expanding arbitrary $u = \sum_{r=1}^d a_r q_r$ and $v = \sum_{s=1}^d b_s q_s$ and applying sesquilinearity gives $\langle T(u), v \rangle = \langle u, A(v) \rangle$ for all $u, v \in V$, proving existence of an adjoint. To prove uniqueness, suppose $T_1, T_2 : V \to V$ both satisfy $\langle T_1 u, v \rangle = \langle u, Av \rangle = \langle T_2 u, v \rangle$ for all $u, v \in V$. Then $\langle (T_1 - T_2)u, v \rangle = 0$ for all $u, v \in V$; setting $v = (T_1 - T_2)u$ yields $\|(T_1 - T_2)u\|^2 = 0$, so $T_1 u = T_2 u$ for all $u \in V$ by positive definiteness. Finally, for all $u, v \in V$,

$$
\langle u, (AB)v \rangle = \langle A^\dagger u, Bv \rangle = \langle B^\dagger A^\dagger u, v \rangle, \qquad \langle A u, v \rangle = \overline{\langle v, A u \rangle} = \overline{\langle A^\dagger v, u \rangle} = \langle u, A^\dagger v \rangle,
$$

so uniqueness of the adjoint yields $(AB)^\dagger = B^\dagger A^\dagger$ and $(A^\dagger)^\dagger = A$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Complex Inner Products, Gram–Schmidt, and Orthogonal Residual).**
1. In $\mathbb{C}^2$ with the standard inner product $\langle u, v \rangle = u^\dagger v$, let $u = (1, i)^T$ and $v = (i, 1)^T$. Compute $\|u\|$, $\|v\|$, $\langle u, v \rangle$, and $\langle v, u \rangle$, verify the Cauchy–Schwarz inequality for $u$ and $v$, and determine rigorously whether $u$ and $v$ are linearly dependent.
2. Over $\mathbb{R}^2$ (with the standard Euclidean inner product), apply the Gram–Schmidt procedure to $v_1 = (1, 1)^T$ and $v_2 = (1, 0)^T$ to construct an orthonormal basis $(q_1, q_2)$, and prove for an arbitrary vector $x = (x_1, x_2)^T \in \mathbb{R}^2$ and its projection $P(x) = q_1 \langle q_1, x \rangle$ onto $\operatorname{span}(v_1)$ that $\langle P(x), x - P(x) \rangle = 0$ and $\|x\|^2 = \|P(x)\|^2 + \|x - P(x)\|^2$.

:::hint

Remember the conjugate in the first argument of $\langle u, v \rangle = \overline{u_1} v_1 + \overline{u_2} v_2$ in $\mathbb{C}^2$, so $\overline{i} = -i$. In part 2, start with $q_1 = \frac{1}{\sqrt{2}}(1, 1)^T$ and subtract $q_1 \langle q_1, v_2 \rangle$ from $v_2$ before normalizing.

:::

:::solution

**Formal Proof.**

**1. Norms, inner product, and Cauchy–Schwarz in $\mathbb{C}^2$.** For $u = (1, i)^T$ and $v = (i, 1)^T$,

$$
\|u\| = \sqrt{|1|^2 + |i|^2} = \sqrt{1 + 1} = \sqrt{2}, \qquad \|v\| = \sqrt{|i|^2 + |1|^2} = \sqrt{2}.
$$

Using conjugate-linearity in the first slot ($\overline{1} = 1$, $\overline{i} = -i$),

$$
\langle u, v \rangle = \overline{1} \cdot i + \overline{i} \cdot 1 = i - i = 0, \qquad \langle v, u \rangle = \overline{\langle u, v \rangle} = 0.
$$

Thus $|\langle u, v \rangle| = 0 \le 2 = \sqrt{2} \cdot \sqrt{2} = \|u\|\,\|v\|$, strictly satisfying Cauchy–Schwarz. Since equality does not hold (and because $\langle u, v \rangle = 0$ with $u, v \ne 0$: if $au + bv = 0$, taking the inner product with $u$ gives $b\langle u, v \rangle + a\|u\|^2 = 2a = 0$, and with $v$ gives $2b = 0$), $u$ and $v$ are orthogonal and linearly independent.

**2. Gram–Schmidt and Pythagorean decomposition in $\mathbb{R}^2$.** Set $w_1 = v_1 = (1, 1)^T$, which has $\|w_1\| = \sqrt{2}$, so $q_1 = \frac{1}{\sqrt{2}}(1, 1)^T$. Next, $\langle q_1, v_2 \rangle = \frac{1}{\sqrt{2}}(1 \cdot 1 + 1 \cdot 0) = \frac{1}{\sqrt{2}}$, so

$$
w_2 = v_2 - q_1 \langle q_1, v_2 \rangle = (1, 0)^T - \frac{1}{2}(1, 1)^T = \left(\frac{1}{2}, -\frac{1}{2}\right)^T.
$$

Its norm is $\|w_2\| = \sqrt{\frac{1}{4} + \frac{1}{4}} = \frac{1}{\sqrt{2}}$, giving $q_2 = \frac{w_2}{\|w_2\|} = \frac{1}{\sqrt{2}}(1, -1)^T$. Note $\langle q_1, q_1 \rangle = \langle q_2, q_2 \rangle = 1$ and $\langle q_1, q_2 \rangle = \frac{1}{2}(1 - 1) = 0$.

For any $x = (x_1, x_2)^T \in \mathbb{R}^2$, we have $\langle q_1, x \rangle = \frac{x_1 + x_2}{\sqrt{2}}$, so $P(x) = \frac{x_1 + x_2}{2}(1, 1)^T$ and $r = x - P(x) = \frac{x_1 - x_2}{2}(1, -1)^T$. Then

$$
\langle P(x), r \rangle = \frac{x_1 + x_2}{2} \cdot \frac{x_1 - x_2}{2} \bigl(1 \cdot 1 + 1 \cdot (-1)\bigr) = 0,
$$

and therefore

$$
\|P(x)\|^2 + \|r\|^2 = \frac{(x_1 + x_2)^2}{4}\cdot 2 + \frac{(x_1 - x_2)^2}{4}\cdot 2 = \frac{(x_1^2 + 2x_1 x_2 + x_2^2) + (x_1^2 - 2x_1 x_2 + x_2^2)}{2} = x_1^2 + x_2^2 = \|x\|^2,
$$

verifying the Pythagorean identity directly. $\square$

:::

**Exercise 2 (Bessel's Inequality for Any Orthonormal List).** Let $(q_1, \ldots, q_k)$ be an orthonormal list in a (possibly infinite-dimensional) complex inner product space $V$.
1. Using the orthogonal projection $P(v) = \sum_{i=1}^k q_i \langle q_i, v \rangle$ onto $W = \operatorname{span}(q_1, \ldots, q_k)$, compute $\|P(v)\|^2$ and prove **Bessel's inequality**:

$$
\sum_{i=1}^k |\langle q_i, v \rangle|^2 \le \|v\|^2 \qquad \forall\, v \in V.
$$

2. Prove that equality holds in Bessel's inequality for a given $v \in V$ if and only if $v \in \operatorname{span}(q_1, \ldots, q_k)$.

:::hint

Expand $\|P(v)\|^2 = \langle P(v), P(v) \rangle$ using $\langle q_i, q_j \rangle = \delta_{ij}$, then combine with $\|v\|^2 = \|P(v)\|^2 + \|v - P(v)\|^2$ and positive definiteness of the norm.

:::

:::solution

**Formal Proof.**

**1. Bessel's inequality.** Fix $v \in V$ and let $P(v) = \sum_{i=1}^k q_i \langle q_i, v \rangle$ and $r = v - P(v)$. Expanding $\|P(v)\|^2 = \langle P(v), P(v) \rangle$ using sesquilinearity and $\langle q_i, q_j \rangle = \delta_{ij}$ gives

$$
\|P(v)\|^2 = \sum_{i=1}^k \sum_{j=1}^k \overline{\langle q_i, v \rangle}\, \langle q_j, v \rangle\, \langle q_i, q_j \rangle = \sum_{i=1}^k |\langle q_i, v \rangle|^2.
$$

By the orthogonal projection theorem, $r = v - P(v)$ is orthogonal to every vector in $W = \operatorname{span}(q_1, \ldots, q_k)$, and in particular $\langle P(v), r \rangle = 0$. Consequently,

$$
\|v\|^2 = \|P(v) + r\|^2 = \|P(v)\|^2 + \|r\|^2 = \sum_{i=1}^k |\langle q_i, v \rangle|^2 + \|v - P(v)\|^2.
$$

Since $\|v - P(v)\|^2 \ge 0$, dropping this non-negative term gives Bessel's inequality $\sum_{i=1}^k |\langle q_i, v \rangle|^2 \le \|v\|^2$.

**2. Equality criterion.** From the identity $\|v\|^2 = \sum_{i=1}^k |\langle q_i, v \rangle|^2 + \|v - P(v)\|^2$, equality holds if and only if $\|v - P(v)\|^2 = 0$, which by positive definiteness holds if and only if $v = P(v)$. If $v = P(v)$, then $v = \sum_{i=1}^k q_i \langle q_i, v \rangle \in \operatorname{span}(q_1, \ldots, q_k)$. Conversely, if $v \in \operatorname{span}(q_1, \ldots, q_k)$, then $v$ is the unique closest vector in $W$ to $v$ (at distance $0$), so the best-approximation property forces $P(v) = v$, yielding equality. $\square$

:::

**Exercise 3 (Finite-Dimensional Riesz Representation and Inner-Product Continuity).**
1. Let $V$ be a finite-dimensional complex inner product space and let $\varphi : V \to \mathbb{C}$ be any linear functional ($\varphi(au + bv) = a\varphi(u) + b\varphi(v)$). Prove that there exists a unique vector $y \in V$ such that $\varphi(v) = \langle y, v \rangle$ for all $v \in V$.
2. Let $(u_n)_{n \ge 1}$ and $(v_n)_{n \ge 1}$ be sequences in any complex inner product space $V$ converging in norm to $u \in V$ and $v \in V$ respectively ($\|u_n - u\| \to 0$ and $\|v_n - v\| \to 0$). Prove that $\langle u_n, v_n \rangle \to \langle u, v \rangle$ in $\mathbb{C}$.

:::hint

In part 1, apply Gram–Schmidt to pick an orthonormal basis $(q_1, \ldots, q_d)$ of $V$ and construct $y = \sum_{j=1}^d \overline{\varphi(q_j)} q_j$. In part 2, split $\langle u_n, v_n \rangle - \langle u, v \rangle = \langle u_n - u, v_n \rangle + \langle u, v_n - v \rangle$, apply the triangle inequality on $\mathbb{C}$ and Cauchy–Schwarz, and show that a convergent sequence $(\|v_n\|)$ is bounded.

:::

:::solution

**Formal Proof.**

**1. Riesz representation in finite dimensions.** If $\dim(V) = 0$, $V = \{0\}$ and $y = 0$ is the unique vector satisfying $\varphi(0) = 0 = \langle 0, 0 \rangle$. Otherwise, apply Gram–Schmidt to a basis of $V$ to obtain an orthonormal basis $(q_1, \ldots, q_d)$. Define

$$
y = \sum_{j=1}^d \overline{\varphi(q_j)}\, q_j \in V.
$$

Any $v \in V$ expands via Parseval's basis expansion as $v = \sum_{k=1}^d c_k q_k$ with $c_k = \langle q_k, v \rangle$. Using conjugate-linearity in the first slot, linearity of $\varphi$, and $\langle q_j, q_k \rangle = \delta_{jk}$, we compute

$$
\langle y, v \rangle = \sum_{j=1}^d \overline{\overline{\varphi(q_j)}}\, \langle q_j, v \rangle = \sum_{j=1}^d \varphi(q_j) \langle q_j, v \rangle = \varphi\left(\sum_{j=1}^d \langle q_j, v \rangle q_j\right) = \varphi(v).
$$

For uniqueness, suppose $y_1, y_2 \in V$ both satisfy $\langle y_1, v \rangle = \varphi(v) = \langle y_2, v \rangle$ for all $v \in V$. Then $\langle y_1 - y_2, v \rangle = 0$ for all $v \in V$; setting $v = y_1 - y_2$ gives $\|y_1 - y_2\|^2 = 0$, so $y_1 = y_2$ by positive definiteness.

**2. Continuity of the inner product.** First observe that because $\|v_n - v\| \to 0$, the reverse triangle inequality $\|v_n\| \le \|v_n - v\| + \|v\|$ shows that $\|v_n\|$ is bounded: there exists $N_0$ such that $\|v_n - v\| < 1$ for all $n \ge N_0$, whence setting $M = \max(\|v_1\|, \ldots, \|v_{N_0}\|, \|v\| + 1)$ gives $\|v_n\| \le M$ for all $n \ge 1$.

Now write $\langle u_n, v_n \rangle - \langle u, v \rangle = \langle u_n - u, v_n \rangle + \langle u, v_n - v \rangle$. Applying the triangle inequality in $\mathbb{C}$ followed by the Cauchy–Schwarz inequality yields

$$
|\langle u_n, v_n \rangle - \langle u, v \rangle| \le |\langle u_n - u, v_n \rangle| + |\langle u, v_n - v \rangle| \le \|u_n - u\|\,\|v_n\| + \|u\|\,\|v_n - v\| \le M\|u_n - u\| + \|u\|\,\|v_n - v\|.
$$

Given any $\varepsilon > 0$, choose $N$ such that $\|u_n - u\| < \frac{\varepsilon}{2(M + 1)}$ and $\|v_n - v\| < \frac{\varepsilon}{2(\|u\| + 1)}$ for all $n \ge N$. Then $|\langle u_n, v_n \rangle - \langle u, v \rangle| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$ for all $n \ge N$, proving $\langle u_n, v_n \rangle \to \langle u, v \rangle$. $\square$

:::`
  },
  'L10-one-qubit-states-measurement': {
    lemmaSection: String.raw`### Supporting Lemma: Orthogonality Criterion for Deterministic Discrimination

Can a single projective measurement distinguish two pure qubit states with certainty? Passing to an orthonormal basis links the outcome probabilities directly to the inner product $\langle \psi \vert \phi \rangle$ and shows that deterministic discrimination is possible if and only if the states are orthogonal.

:::lemma Deterministic Discrimination and Overlap Bound

Let $\lvert \psi \rangle, \lvert \phi \rangle \in \mathbb{C}^2$ be pure qubit states ($\|\psi\| = \|\phi\| = 1$).
1. For any orthonormal basis $\{\lvert u_0 \rangle, \lvert u_1 \rangle\}$ of $\mathbb{C}^2$, writing $\Pr_\psi(j) = |\langle u_j \vert \psi \rangle|^2$ and $\Pr_\phi(j) = |\langle u_j \vert \phi \rangle|^2$, the state overlap satisfies

$$
|\langle \psi \vert \phi \rangle| \le \sqrt{\Pr_\psi(0)\Pr_\phi(0)} + \sqrt{\Pr_\psi(1)\Pr_\phi(1)}.
$$

2. There exists an orthonormal basis $\{\lvert u_0 \rangle, \lvert u_1 \rangle\}$ of $\mathbb{C}^2$ such that $\Pr_\psi(0) = 1$ and $\Pr_\phi(1) = 1$ if and only if $\langle \psi \vert \phi \rangle = 0$.

:::proof

**1. Probability overlap bound.** Because $\{\lvert u_0 \rangle, \lvert u_1 \rangle\}$ is an orthonormal basis of $\mathbb{C}^2$, the orthogonal projection expansion (Lecture 9) expresses $\lvert \phi \rangle$ as

$$
\lvert \phi \rangle = \lvert u_0 \rangle\langle u_0 \vert \phi \rangle + \lvert u_1 \rangle\langle u_1 \vert \phi \rangle.
$$

Taking the inner product with $\lvert \psi \rangle$ (linear in the second argument) gives

$$
\langle \psi \vert \phi \rangle = \langle \psi \vert u_0 \rangle \langle u_0 \vert \phi \rangle + \langle \psi \vert u_1 \rangle \langle u_1 \vert \phi \rangle.
$$

Applying the triangle inequality in $\mathbb{C}$, multiplicativity of modulus, and $|\langle \psi \vert u_j \rangle| = |\overline{\langle u_j \vert \psi \rangle}| = |\langle u_j \vert \psi \rangle| = \sqrt{\Pr_\psi(j)}$ yields

$$
|\langle \psi \vert \phi \rangle| \le |\langle \psi \vert u_0 \rangle|\,|\langle u_0 \vert \phi \rangle| + |\langle \psi \vert u_1 \rangle|\,|\langle u_1 \vert \phi \rangle| = \sqrt{\Pr_\psi(0)\Pr_\phi(0)} + \sqrt{\Pr_\psi(1)\Pr_\phi(1)}.
$$

**2. Deterministic discrimination criterion.** Suppose first that there exists an orthonormal basis $\{\lvert u_0 \rangle, \lvert u_1 \rangle\}$ with $\Pr_\psi(0) = 1$ and $\Pr_\phi(1) = 1$. By probability conservation, $\Pr_\psi(0) + \Pr_\psi(1) = 1$ forces $\Pr_\psi(1) = 0$, and $\Pr_\phi(0) + \Pr_\phi(1) = 1$ forces $\Pr_\phi(0) = 0$. Substituting into part 1 gives

$$
|\langle \psi \vert \phi \rangle| \le \sqrt{1 \cdot 0} + \sqrt{0 \cdot 1} = 0,
$$

whence $\langle \psi \vert \phi \rangle = 0$.

Conversely, suppose $\langle \psi \vert \phi \rangle = 0$. Since $\|\psi\| = \|\phi\| = 1$ and $\langle \psi \vert \phi \rangle = 0$, the pair $\{\lvert \psi \rangle, \lvert \phi \rangle\}$ is an orthonormal list of $2$ vectors in the $2$-dimensional space $\mathbb{C}^2$, hence an orthonormal basis (any orthonormal list is linearly independent, and two linearly independent vectors in $\mathbb{C}^2$ span $\mathbb{C}^2$ by Lecture 4). Taking $\lvert u_0 \rangle = \lvert \psi \rangle$ and $\lvert u_1 \rangle = \lvert \phi \rangle$ gives $\Pr_\psi(0) = |\langle \psi \vert \psi \rangle|^2 = 1$ and $\Pr_\phi(1) = |\langle \phi \vert \phi \rangle|^2 = 1$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Quarter-Cycle Phase and $Y$-Basis Discrimination).** Define the $Y$ basis states

$$
\lvert y_+ \rangle = \frac{\lvert 0 \rangle + i\lvert 1 \rangle}{\sqrt{2}}, \qquad \lvert y_- \rangle = \frac{\lvert 0 \rangle - i\lvert 1 \rangle}{\sqrt{2}}.
$$

1. Prove that $\{\lvert y_+ \rangle, \lvert y_- \rangle\}$ is an orthonormal basis of $\mathbb{C}^2$ (paying careful attention to complex conjugation when forming the bras $\langle y_\pm \rvert$).
2. Compute the Born-rule probabilities for $\lvert y_+ \rangle$ and for $\lvert y_- \rangle$ in both the computational basis $\{\lvert 0 \rangle, \lvert 1 \rangle\}$ and the Hadamard basis $\{\lvert + \rangle, \lvert - \rangle\}$, proving why neither basis distinguishes $\lvert y_+ \rangle$ from $\lvert y_- \rangle$. Then prove that measuring in the $Y$ basis $\{\lvert y_+ \rangle, \lvert y_- \rangle\}$ distinguishes them with probability $1$ and determine the post-measurement states.

:::hint

Remember that $\langle y_+ \rvert = \frac{1}{\sqrt{2}}(\langle 0 \rvert - i\langle 1 \rvert)$ and $\langle y_- \rvert = \frac{1}{\sqrt{2}}(\langle 0 \rvert + i\langle 1 \rvert)$ because the bra is the conjugate transpose of the ket. In part 2, use the Hadamard interference formula or direct overlaps $\langle \pm \vert y_\pm \rangle = (1 \pm i)/2$.

:::

:::solution

**Formal Proof.**

**1. Orthonormality of the $Y$ basis.** In column-vector coordinates, $\lvert y_+ \rangle = \frac{1}{\sqrt{2}}(1, i)^{\mathsf{T}}$ and $\lvert y_- \rangle = \frac{1}{\sqrt{2}}(1, -i)^{\mathsf{T}}$, so their bras are $\langle y_+ \rvert = \frac{1}{\sqrt{2}}(1, -i)$ and $\langle y_- \rvert = \frac{1}{\sqrt{2}}(1, i)$. Direct inner-product computation yields

$$
\langle y_+ \vert y_+ \rangle = \frac{1}{2}\bigl(1 \cdot 1 + (-i)(i)\bigr) = \frac{1 + 1}{2} = 1, \qquad \langle y_- \vert y_- \rangle = \frac{1}{2}\bigl(1 \cdot 1 + (i)(-i)\bigr) = 1,
$$

and

$$
\langle y_+ \vert y_- \rangle = \frac{1}{2}\bigl(1 \cdot 1 + (-i)(-i)\bigr) = \frac{1 - 1}{2} = 0.
$$

Because $\{\lvert y_+ \rangle, \lvert y_- \rangle\}$ consists of two orthonormal vectors, it is linearly independent and hence a basis of the $2$-dimensional space $\mathbb{C}^2$.

**2. Computational, Hadamard, and $Y$-basis probabilities.** For $\lvert y_+ \rangle = \frac{1}{\sqrt{2}}\lvert 0 \rangle + \frac{i}{\sqrt{2}}\lvert 1 \rangle$ and $\lvert y_- \rangle = \frac{1}{\sqrt{2}}\lvert 0 \rangle - \frac{i}{\sqrt{2}}\lvert 1 \rangle$:

In the computational basis $\{\lvert 0 \rangle, \lvert 1 \rangle\}$,

$$
\Pr_{y_+}(0) = \left|\frac{1}{\sqrt{2}}\right|^2 = \frac{1}{2}, \quad \Pr_{y_+}(1) = \left|\frac{i}{\sqrt{2}}\right|^2 = \frac{1}{2}, \qquad \Pr_{y_-}(0) = \left|\frac{1}{\sqrt{2}}\right|^2 = \frac{1}{2}, \quad \Pr_{y_-}(1) = \left|\frac{-i}{\sqrt{2}}\right|^2 = \frac{1}{2}.
$$

In the Hadamard basis $\{\lvert + \rangle, \lvert - \rangle\}$, substituting $a = 1/\sqrt{2}$ and $b = \pm i/\sqrt{2}$ gives $a^* b = \pm i/2$, whose real part is $\operatorname{Re}(a^* b) = 0$ in both cases (equivalently, $|1 + i|^2 = |1 - i|^2 = 2$), so

$$
\Pr_{y_+}(\pm) = \frac{1}{2} \pm \operatorname{Re}\!\left(\frac{i}{2}\right) = \frac{1}{2}, \qquad \Pr_{y_-}(\pm) = \frac{1}{2} \pm \operatorname{Re}\!\left(-\frac{i}{2}\right) = \frac{1}{2}.
$$

Thus both bases yield identical uniform distributions $(1/2, 1/2)$ on $\lvert y_+ \rangle$ and $\lvert y_- \rangle$ and cannot distinguish them.

In the $Y$ basis $\{\lvert y_+ \rangle, \lvert y_- \rangle\}$, however, part 1 gives

$$
\Pr_{y_+}(y_+) = |\langle y_+ \vert y_+ \rangle|^2 = 1, \quad \Pr_{y_+}(y_-) = |\langle y_- \vert y_+ \rangle|^2 = 0,
$$

and $\Pr_{y_-}(y_+) = 0$, $\Pr_{y_-}(y_-) = 1$. Outcome $y_+$ occurs with certainty on $\lvert y_+ \rangle$ (collapsing to $\lvert y_+ \rangle$) and outcome $y_-$ occurs with certainty on $\lvert y_- \rangle$ (collapsing to $\lvert y_- \rangle$), distinguishing the two states deterministically. $\square$

:::

**Exercise 2 (Three-Basis Tomography and Global-Phase Equivalence).** Let $\lvert \psi \rangle = a\lvert 0 \rangle + b\lvert 1 \rangle$ and $\lvert \phi \rangle = c\lvert 0 \rangle + d\lvert 1 \rangle$ be pure qubit states in $\mathbb{C}^2$.
1. Derive explicit formulas for the $Y$-basis probabilities $\Pr_\psi(y_+)$ and $\Pr_\psi(y_-)$ in terms of $\operatorname{Im}(a^* b)$, analogous to the Hadamard-basis formulas.
2. Prove that $\lvert \psi \rangle$ and $\lvert \phi \rangle$ yield identical Born-rule probabilities in all three bases $\{\lvert 0 \rangle, \lvert 1 \rangle\}$, $\{\lvert + \rangle, \lvert - \rangle\}$, and $\{\lvert y_+ \rangle, \lvert y_- \rangle\}$ if and only if $\lvert \phi \rangle = e^{i\theta}\lvert \psi \rangle$ for some $\theta \in \mathbb{R}$.

:::hint

In part 1, compute $\langle y_\pm \vert \psi \rangle = \frac{a \mp i b}{\sqrt{2}}$ and expand $|a \mp i b|^2 = (a^* \pm i b^*)(a \mp i b)$, remembering $\operatorname{Im}(z) = \frac{z - z^*}{2i}$. In part 2, deduce $|a| = |c|$, $|b| = |d|$, and $a^* b = c^* d$, then split into $a = 0$ versus $a \ne 0$.

:::

:::solution

**Formal Proof.**

**1. $Y$-basis interference formula.** Using $\langle y_+ \rvert = \frac{1}{\sqrt{2}}(\langle 0 \rvert - i\langle 1 \rvert)$ and $\langle y_- \rvert = \frac{1}{\sqrt{2}}(\langle 0 \rvert + i\langle 1 \rvert)$, we have

$$
\langle y_+ \vert \psi \rangle = \frac{a - i b}{\sqrt{2}}, \qquad \langle y_- \vert \psi \rangle = \frac{a + i b}{\sqrt{2}}.
$$

Expanding $|a \mp i b|^2 = (a^* \pm i b^*)(a \mp i b) = |a|^2 + |b|^2 \mp i(a^* b - b^* a)$ and using $|a|^2 + |b|^2 = 1$ together with $a^* b - (a^* b)^* = 2i\operatorname{Im}(a^* b)$ yields

$$
\Pr_\psi(y_\pm) = \frac{|a \mp i b|^2}{2} = \frac{1 \mp i \cdot 2i\operatorname{Im}(a^* b)}{2} = \frac{1}{2} \pm \operatorname{Im}(a^* b).
$$

**2. Determination up to global phase.** If $\lvert \phi \rangle = e^{i\theta}\lvert \psi \rangle$ for some $\theta \in \mathbb{R}$, then by global phase invariance $\Pr_\phi(u_j) = \Pr_\psi(u_j)$ in every orthonormal basis, and in particular in the three stated bases.

Conversely, suppose $\lvert \psi \rangle$ and $\lvert \phi \rangle$ produce identical probabilities in all three bases:
- Computational-basis equality gives $|a|^2 = |c|^2$ and $|b|^2 = |d|^2$, hence $|a| = |c|$ and $|b| = |d|$.
- Hadamard-basis equality gives $\frac{1}{2} + \operatorname{Re}(a^* b) = \frac{1}{2} + \operatorname{Re}(c^* d)$, so $\operatorname{Re}(a^* b) = \operatorname{Re}(c^* d)$.
- $Y$-basis equality (by part 1) gives $\frac{1}{2} + \operatorname{Im}(a^* b) = \frac{1}{2} + \operatorname{Im}(c^* d)$, so $\operatorname{Im}(a^* b) = \operatorname{Im}(c^* d)$.

Combining the real and imaginary parts gives $a^* b = c^* d$. Now consider two cases:
- If $a = 0$, then $|c| = |a| = 0$ forces $c = 0$, and $|b| = |d| = 1$. Thus $d/b$ has modulus $1$, so $d = e^{i\theta} b$ for some $\theta \in \mathbb{R}$, giving $\lvert \phi \rangle = d\lvert 1 \rangle = e^{i\theta}(b\lvert 1 \rangle) = e^{i\theta}\lvert \psi \rangle$.
- If $a \ne 0$, then $|c| = |a| > 0$, so $c/a$ has modulus $1$ and we may write $c = e^{i\theta} a$ for some $\theta \in \mathbb{R}$. Substituting $c^* = e^{-i\theta} a^*$ into $c^* d = a^* b$ gives $a^*(e^{-i\theta} d - b) = 0$. Since $a^* \ne 0$, this forces $d = e^{i\theta} b$, and hence $\lvert \phi \rangle = e^{i\theta}a\lvert 0 \rangle + e^{i\theta}b\lvert 1 \rangle = e^{i\theta}\lvert \psi \rangle$. $\square$

:::

**Exercise 3 (Extremal Interference in the Hadamard Basis).** Let $\lvert \psi \rangle = a\lvert 0 \rangle + b\lvert 1 \rangle \in \mathbb{C}^2$ be any pure qubit state ($|a|^2 + |b|^2 = 1$).
1. Prove the sharp bounds

$$
\left|\Pr(+) - \frac{1}{2}\right| \le |ab| \le \frac{1}{2}.
$$

2. Prove that $\Pr(+) = 1$ if and only if $\lvert \psi \rangle = e^{i\theta}\lvert + \rangle$ for some $\theta \in \mathbb{R}$, and $\Pr(+) = 0$ if and only if $\lvert \psi \rangle = e^{i\theta}\lvert - \rangle$ for some $\theta \in \mathbb{R}$.

:::hint

For part 1, use $\Pr(+) - \frac{1}{2} = \operatorname{Re}(a^* b)$, $|\operatorname{Re}(z)| \le |z|$, and $(|a| - |b|)^2 \ge 0$. For part 2, examine the equality conditions in $(|a| - |b|)^2 = 0$ and $|\operatorname{Re}(a^* b)| = |a^* b|$, or apply the Born-rule expansion in the orthonormal basis $\{\lvert + \rangle, \lvert - \rangle\}$.

:::

:::solution

**Formal Proof.**

**1. Interference bounds.** Using the Hadamard-basis probability formula $\Pr(+) = \frac{1}{2} + \operatorname{Re}(a^* b)$, we obtain

$$
\left|\Pr(+) - \frac{1}{2}\right| = |\operatorname{Re}(a^* b)| \le |a^* b| = |a^*|\,|b| = |ab|.
$$

Furthermore, because $(|a| - |b|)^2 \ge 0$ and $|a|^2 + |b|^2 = 1$,

$$
2|ab| \le |a|^2 + |b|^2 = 1 \implies |ab| \le \frac{1}{2}.
$$

Combining both inequalities gives $\left|\Pr(+) - \frac{1}{2}\right| \le |ab| \le \frac{1}{2}$.

**2. Characterization of extremal Hadamard probabilities.** Because $\{\lvert + \rangle, \lvert - \rangle\}$ is an orthonormal basis of $\mathbb{C}^2$, expanding $\lvert \psi \rangle$ in this basis yields

$$
\lvert \psi \rangle = \langle + \vert \psi \rangle \lvert + \rangle + \langle - \vert \psi \rangle \lvert - \rangle,
$$

with $|\langle + \vert \psi \rangle|^2 + |\langle - \vert \psi \rangle|^2 = \Pr(+) + \Pr(-) = 1$.

If $\lvert \psi \rangle = e^{i\theta}\lvert + \rangle$, then $\Pr(+) = |e^{i\theta}\langle + \vert + \rangle|^2 = 1$. Conversely, if $\Pr(+) = 1$, then $\Pr(-) = 1 - \Pr(+) = 0$, so $|\langle - \vert \psi \rangle|^2 = 0$, giving $\langle - \vert \psi \rangle = 0$. The basis expansion therefore reduces to $\lvert \psi \rangle = \langle + \vert \psi \rangle \lvert + \rangle$, and since $|\langle + \vert \psi \rangle|^2 = 1$, we may write $\langle + \vert \psi \rangle = e^{i\theta}$ for some $\theta \in \mathbb{R}$, yielding $\lvert \psi \rangle = e^{i\theta}\lvert + \rangle$.

Symmetrically, if $\lvert \psi \rangle = e^{i\theta}\lvert - \rangle$, then $\Pr(+) = |e^{i\theta}\langle + \vert - \rangle|^2 = 0$. Conversely, if $\Pr(+) = 0$, then $\langle + \vert \psi \rangle = 0$ and $\Pr(-) = 1$, so the basis expansion reduces to $\lvert \psi \rangle = \langle - \vert \psi \rangle \lvert - \rangle = e^{i\theta}\lvert - \rangle$ for some $\theta \in \mathbb{R}$. $\square$

:::`
  },
  'L11-unitary-operators-quantum-gates': {
    lemmaSection: String.raw`### Supporting Lemma: Unitary Group Structure and Eigenvalue Modulus

Unitary operators form a group under matrix multiplication whose spectra lie strictly on the unit circle in $\mathbb{C}$, with Hermitian unitaries pinned even further to involutions with eigenvalues in $\{+1, -1\}$.

:::lemma Group Structure and Spectral Constraints of Unitary Matrices

Let $\mathrm{U}(d) = \{U \in \mathbb{C}^{d \times d} : U^\dagger U = I\}$ denote the set of $d \times d$ unitary matrices.
1. $\mathrm{U}(d)$ is a group under matrix multiplication, and every $U \in \mathrm{U}(d)$ satisfies $|\det(U)| = 1$.
2. Every eigenvalue $\lambda \in \mathbb{C}$ of $U \in \mathrm{U}(d)$ satisfies $|\lambda| = 1$, and eigenvectors of $U$ corresponding to distinct eigenvalues are orthogonal.
3. If $U \in \mathrm{U}(d)$ is also Hermitian ($U^\dagger = U$), then $U^2 = I$ and every eigenvalue of $U$ belongs to $\{+1, -1\}$.

:::proof

**1. Group structure and determinant modulus.** Matrix multiplication on $\mathbb{C}^{d \times d}$ is associative, and $I^\dagger I = I$ shows $I \in \mathrm{U}(d)$. Closure under products holds because if $U, V \in \mathrm{U}(d)$, then

$$
(VU)^\dagger (VU) = U^\dagger (V^\dagger V) U = U^\dagger I U = U^\dagger U = I,
$$

so $VU \in \mathrm{U}(d)$. For any $U \in \mathrm{U}(d)$, we know $U$ is invertible with $U^{-1} = U^\dagger$ and $U U^\dagger = I$, so

$$
(U^{-1})^\dagger U^{-1} = (U^\dagger)^\dagger U^\dagger = U U^\dagger = I,
$$

showing $U^{-1} \in \mathrm{U}(d)$. Hence $\mathrm{U}(d)$ is a group. Furthermore, because $(U^\dagger)_{jk} = \overline{U_{kj}}$, we have $\det(U^\dagger) = \det(\overline{U^T}) = \overline{\det(U^T)} = \overline{\det(U)}$; taking determinants in $U^\dagger U = I$ gives

$$
1 = \det(I) = \det(U^\dagger)\det(U) = \overline{\det(U)}\det(U) = |\det(U)|^2,
$$

so $|\det(U)| = 1$.

**2. Unimodular eigenvalues and orthogonal eigenspaces.** Suppose $Uv = \lambda v$ with $v \in \mathbb{C}^d \setminus \{0\}$ and $\lambda \in \mathbb{C}$. Because $U$ preserves norms,

$$
\|v\|^2 = \|Uv\|^2 = \|\lambda v\|^2 = |\lambda|^2 \|v\|^2.
$$

Since $v \ne 0$, $\|v\|^2 > 0$, so dividing by $\|v\|^2$ yields $|\lambda|^2 = 1$, i.e., $|\lambda| = 1$.

Next suppose $Uv = \lambda v$ and $Uw = \mu w$ with $\lambda \ne \mu$. Because $U$ preserves inner products,

$$
\langle v \vert w \rangle = \langle Uv \vert Uw \rangle = \langle \lambda v \vert \mu w \rangle = \overline{\lambda}\mu \langle v \vert w \rangle.
$$

Multiplying both sides by $\lambda$ and using $\lambda \overline{\lambda} = |\lambda|^2 = 1$ gives $\lambda \langle v \vert w \rangle = \mu \langle v \vert w \rangle$, hence $(\lambda - \mu)\langle v \vert w \rangle = 0$. Since $\lambda \ne \mu$, we conclude $\langle v \vert w \rangle = 0$.

**3. Hermitian unitaries.** Suppose $U \in \mathrm{U}(d)$ satisfies $U^\dagger = U$. Then $U^2 = U^\dagger U = I$. If $Uv = \lambda v$ with $v \ne 0$, applying $U$ again gives

$$
v = I v = U^2 v = U(\lambda v) = \lambda(Uv) = \lambda^2 v,
$$

so $(\lambda^2 - 1)v = 0$. Because $v \ne 0$, $\lambda^2 = 1$, forcing $\lambda \in \{+1, -1\}$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Reversing Gate Order: $ZH\lvert 0 \rangle$ vs. $HZ\lvert 0 \rangle$).**
1. Compute $ZH\lvert 0 \rangle$ and $HZ\lvert 0 \rangle$ explicitly, proving that they are orthogonal unit vectors in $\mathbb{C}^2$ (and verify why $ZH\lvert 0 \rangle \ne HZ\lvert 0 \rangle$ using $ZX = -XZ$ or direct action on $\lvert 0 \rangle$).
2. Prove that measuring $ZH\lvert 0 \rangle$ and $HZ\lvert 0 \rangle$ in the computational basis $\{\lvert 0 \rangle, \lvert 1 \rangle\}$ produces identical outcome probabilities, whereas applying $H$ followed by a computational-basis measurement (equivalently, measuring in $\{\lvert + \rangle, \lvert - \rangle\}$) distinguishes the two output states with probability $1$.

:::hint

In part 1, evaluate $H\lvert 0 \rangle = \lvert + \rangle$ first and then apply $Z$, versus applying $Z\lvert 0 \rangle = \lvert 0 \rangle$ first and then $H$. In part 2, compute $|\langle 0 \vert \psi \rangle|^2$ and $|\langle 1 \vert \psi \rangle|^2$ for both states, then compute $H(ZH\lvert 0 \rangle)$ and $H(HZ\lvert 0 \rangle)$ using $H^2 = I$ and $HZH = X$.

:::

:::solution

**Formal Proof.**

**1. Explicit states and orthogonality.** Acting step by step from right to left gives

$$
ZH\lvert 0 \rangle = Z\lvert + \rangle = Z\left(\frac{\lvert 0 \rangle + \lvert 1 \rangle}{\sqrt{2}}\right) = \frac{Z\lvert 0 \rangle + Z\lvert 1 \rangle}{\sqrt{2}} = \frac{\lvert 0 \rangle - \lvert 1 \rangle}{\sqrt{2}} = \lvert - \rangle,
$$

whereas

$$
HZ\lvert 0 \rangle = H(Z\lvert 0 \rangle) = H\lvert 0 \rangle = \frac{\lvert 0 \rangle + \lvert 1 \rangle}{\sqrt{2}} = \lvert + \rangle.
$$

Taking norms and inner products gives $\|\lvert - \rangle\|^2 = \frac{1 + 1}{2} = 1$, $\|\lvert + \rangle\|^2 = 1$, and $\langle + \vert - \rangle = \frac{1 - 1}{2} = 0$, so $ZH\lvert 0 \rangle$ and $HZ\lvert 0 \rangle$ are orthogonal unit vectors (and hence distinct). (Equivalently, using $HZH = X$ and $H^2 = I$, $ZH = (HXH)H = HX$, so $ZH\lvert 0 \rangle = HX\lvert 0 \rangle = H\lvert 1 \rangle = \lvert - \rangle \ne \lvert + \rangle = HZ\lvert 0 \rangle$.)

**2. Measurement distinguishability.** In the computational basis $\{\lvert 0 \rangle, \lvert 1 \rangle\}$,

$$
\Pr_{-}(0) = |\langle 0 \vert - \rangle|^2 = \left|\frac{1}{\sqrt{2}}\right|^2 = \frac{1}{2}, \qquad \Pr_{-}(1) = |\langle 1 \vert - \rangle|^2 = \left|-\frac{1}{\sqrt{2}}\right|^2 = \frac{1}{2},
$$

and

$$
\Pr_{+}(0) = |\langle 0 \vert + \rangle|^2 = \frac{1}{2}, \qquad \Pr_{+}(1) = |\langle 1 \vert + \rangle|^2 = \frac{1}{2},
$$

so a computational-basis measurement yields the exact same distribution $(1/2, 1/2)$ on both states.

Applying $H$ to both outputs (and using $H^2 = I$ or $H\lvert \pm \rangle = \lvert 0 \rangle, \lvert 1 \rangle$) gives

$$
H(ZH\lvert 0 \rangle) = H\lvert - \rangle = \lvert 1 \rangle, \qquad H(HZ\lvert 0 \rangle) = H\lvert + \rangle = \lvert 0 \rangle.
$$

Measuring the $H$-transformed states in the computational basis therefore produces outcome $1$ with probability $1$ for $ZH\lvert 0 \rangle$ and outcome $0$ with probability $1$ for $HZ\lvert 0 \rangle$ (which, since $\langle 0 \vert H = \langle + \rvert$ and $\langle 1 \vert H = \langle - \rvert$, has the exact same Born-rule probabilities as measuring directly in the orthonormal basis $\{\lvert + \rangle, \lvert - \rangle\}$). $\square$

:::

**Exercise 2 (Unitary Change of Measurement Basis and Spectral Decomposition of $X, Z$).**
1. Let $U \in \mathbb{C}^{d \times d}$ be unitary and let $\{\lvert e_0 \rangle, \ldots, \lvert e_{d-1} \rangle\}$ be an orthonormal basis of $\mathbb{C}^d$. Prove that $\{\lvert u_j \rangle = U\lvert e_j \rangle\}_{j=0}^{d-1}$ is an orthonormal basis of $\mathbb{C}^d$, and prove that for every unit vector $\lvert \psi \rangle \in \mathbb{C}^d$, measuring $\lvert \psi \rangle$ in $\{\lvert u_j \rangle\}$ produces the exact same probabilities $|\langle u_j \vert \psi \rangle|^2$ as measuring $U^\dagger\lvert \psi \rangle$ in $\{\lvert e_j \rangle\}$.
2. Determine all eigenvalues and an orthonormal eigenbasis for both $Z$ and $X$, proving via $HZH = X$ how $H$ maps the eigenbasis of $Z$ to the eigenbasis of $X$.

:::hint

In part 1, use $\langle U e_j \vert U e_k \rangle = \langle e_j \vert e_k \rangle$ and $(U\lvert e_j \rangle)^\dagger \lvert \psi \rangle = \langle e_j \vert U^\dagger \lvert \psi \rangle$. In part 2, start from $Z\lvert 0 \rangle = \lvert 0 \rangle$ and $Z\lvert 1 \rangle = -\lvert 1 \rangle$, then multiply on the left by $H$ and use $H^2 = I$.

:::

:::solution

**Formal Proof.**

**1. Basis-change duality for unitary measurements.** Because $U$ preserves inner products,

$$
\langle u_j \vert u_k \rangle = \langle U e_j \vert U e_k \rangle = \langle e_j \vert e_k \rangle = \delta_{jk} \qquad (0 \le j, k \le d - 1).
$$

Being an orthonormal list of $d$ vectors in the $d$-dimensional space $\mathbb{C}^d$, $\{\lvert u_0 \rangle, \ldots, \lvert u_{d-1} \rangle\}$ is linearly independent and spans $\mathbb{C}^d$, hence is an orthonormal basis. Moreover, by the adjoint property $(U^\dagger)^\dagger = U$ (since $\langle U x \vert y \rangle = \langle x \vert U^\dagger y \rangle$), for every $\lvert \psi \rangle \in \mathbb{C}^d$ and every $0 \le j \le d - 1$,

$$
\langle u_j \vert \psi \rangle = \langle U e_j \vert \psi \rangle = \langle e_j \vert U^\dagger \psi \rangle.
$$

Taking squared moduli yields $|\langle u_j \vert \psi \rangle|^2 = |\langle e_j \vert (U^\dagger \psi) \rangle|^2$, proving that measuring $\lvert \psi \rangle$ in $\{\lvert u_j \rangle\}$ has the exact same outcome probabilities as applying $U^\dagger$ to $\lvert \psi \rangle$ and measuring in $\{\lvert e_j \rangle\}$.

**2. Eigenbases of $Z$ and $X$.** Directly from $Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, we have $Z\lvert 0 \rangle = (+1)\lvert 0 \rangle$ and $Z\lvert 1 \rangle = (-1)\lvert 1 \rangle$, so $\{\lvert 0 \rangle, \lvert 1 \rangle\}$ is an orthonormal eigenbasis of $Z$ with eigenvalues $+1$ and $-1$ (the sole eigenvalues since $p_Z(t) = (t - 1)(t + 1)$).

Using $X = HZH$ and $H^2 = I$, acting on $H\lvert 0 \rangle = \lvert + \rangle$ and $H\lvert 1 \rangle = \lvert - \rangle$ gives

$$
X\lvert + \rangle = (HZH)(H\lvert 0 \rangle) = HZ(H^2\lvert 0 \rangle) = HZ\lvert 0 \rangle = H\lvert 0 \rangle = (+1)\lvert + \rangle,
$$

and

$$
X\lvert - \rangle = (HZH)(H\lvert 1 \rangle) = HZ\lvert 1 \rangle = H(-\lvert 1 \rangle) = (-1)\lvert - \rangle.
$$

Because $H$ is unitary, part 1 shows that $\{H\lvert 0 \rangle, H\lvert 1 \rangle\} = \{\lvert + \rangle, \lvert - \rangle\}$ is an orthonormal basis of $\mathbb{C}^2$, and therefore an orthonormal eigenbasis of $X$ with eigenvalues $+1$ and $-1$. $\square$

:::

**Exercise 3 (Exact Algebraic Parameterization of $\mathrm{U}(2)$).** Prove that a $2 \times 2$ complex matrix $U \in \mathbb{C}^{2 \times 2}$ is unitary ($U^\dagger U = I_2$) if and only if there exist $\alpha \in \mathbb{R}$ and $a, b \in \mathbb{C}$ with $|a|^2 + |b|^2 = 1$ such that

$$
U = e^{i\alpha} \begin{pmatrix} a & -\overline{b} \\ b & \overline{a} \end{pmatrix}.
$$

:::hint

For the forward direction, recall $|\det(U)| = 1$, write $\det(U) = e^{2i\alpha}$ for some $\alpha \in \mathbb{R}$, set $V = e^{-i\alpha} U$, verify $V \in \mathrm{U}(2)$ and $\det(V) = 1$, and equate $V^{-1} = V^\dagger$ using the $2 \times 2$ adjugate inverse formula.

:::

:::solution

**Formal Proof.**

**Reverse direction.** Suppose $U = e^{i\alpha} \begin{pmatrix} a & -\overline{b} \\ b & \overline{a} \end{pmatrix}$ with $\alpha \in \mathbb{R}$ and $|a|^2 + |b|^2 = 1$. Since $\overline{e^{i\alpha}} = e^{-i\alpha}$, taking the conjugate transpose gives $U^\dagger = e^{-i\alpha} \begin{pmatrix} \overline{a} & \overline{b} \\ -b & a \end{pmatrix}$. Multiplying out gives

$$
U^\dagger U = e^{-i\alpha} e^{i\alpha} \begin{pmatrix} \overline{a} & \overline{b} \\ -b & a \end{pmatrix} \begin{pmatrix} a & -\overline{b} \\ b & \overline{a} \end{pmatrix} = \begin{pmatrix} |a|^2 + |b|^2 & -\overline{a}\overline{b} + \overline{b}\overline{a} \\ -ba + ab & |b|^2 + |a|^2 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2,
$$

so $U$ is unitary.

**Forward direction.** Suppose $U \in \mathbb{C}^{2 \times 2}$ is unitary. By the Supporting Lemma, $|\det(U)| = 1$, so $\det(U)$ lies on the unit circle in $\mathbb{C}$ and may be written as $\det(U) = e^{i\gamma}$ for some $\gamma \in \mathbb{R}$. Set $\alpha = \gamma/2 \in \mathbb{R}$ and define $V = e^{-i\alpha} U = \begin{pmatrix} a & c \\ b & d \end{pmatrix}$. Then

$$
V^\dagger V = (e^{i\alpha} U^\dagger)(e^{-i\alpha} U) = U^\dagger U = I_2, \qquad \det(V) = (e^{-i\alpha})^2 \det(U) = e^{-i\gamma} e^{i\gamma} = 1.
$$

Because $V$ is unitary, $V^{-1} = V^\dagger = \begin{pmatrix} \overline{a} & \overline{b} \\ \overline{c} & \overline{d} \end{pmatrix}$. On the other hand, since $\det(V) = ad - bc = 1$, direct multiplication shows that $\begin{pmatrix} d & -c \\ -b & a \end{pmatrix} \begin{pmatrix} a & c \\ b & d \end{pmatrix} = (ad - bc)I_2 = I_2$, so by uniqueness of matrix inverses, $V^{-1} = \begin{pmatrix} d & -c \\ -b & a \end{pmatrix}$. Equating $V^{-1}$ and $V^\dagger$ entrywise gives $d = \overline{a}$ and $c = -\overline{b}$, so $V = \begin{pmatrix} a & -\overline{b} \\ b & \overline{a} \end{pmatrix}$. Finally, the $(1, 1)$-entry of $V^\dagger V = I_2$ gives $|a|^2 + |b|^2 = 1$, and $U = e^{i\alpha} V$ has the desired form. $\square$

:::`
  },
  'L12-multi-qubit-systems-entanglement': {
    lemmaSection: String.raw`### Supporting Lemma: Tensor-Product Inner Products and Local Unitarity

Extending single-qubit Hilbert geometry to composite systems relies on two structural identities: the inner product of product vectors factors across subsystems, and tensoring local unitaries produces a unitary operator on the composite space.

:::lemma Inner Product Factorization and Tensor-Product Operator Laws

Let $\mathcal{H}_A = \mathbb{C}^{d_A}$ and $\mathcal{H}_B = \mathbb{C}^{d_B}$ have orthonormal bases $\{\lvert i \rangle_A\}_{i=0}^{d_A - 1}$ and $\{\lvert j \rangle_B\}_{j=0}^{d_B - 1}$, so that $\{\lvert i \rangle_A \otimes \lvert j \rangle_B\}$ is an orthonormal basis of $\mathcal{H}_A \otimes \mathcal{H}_B$.
1. For all vectors $\lvert \alpha_1 \rangle, \lvert \alpha_2 \rangle \in \mathcal{H}_A$ and $\lvert \beta_1 \rangle, \lvert \beta_2 \rangle \in \mathcal{H}_B$,

$$
\langle \alpha_1 \otimes \beta_1 \vert \alpha_2 \otimes \beta_2 \rangle = \langle \alpha_1 \vert \alpha_2 \rangle\,\langle \beta_1 \vert \beta_2 \rangle.
$$

In particular, $\|\alpha \otimes \beta\| = \|\alpha\|\,\|\beta\|$, so tensoring two unit vectors yields a unit vector.
2. For all linear operators $A_1, A_2$ on $\mathcal{H}_A$ and $B_1, B_2$ on $\mathcal{H}_B$,

$$
(A_1 \otimes B_1)(A_2 \otimes B_2) = (A_1 A_2) \otimes (B_1 B_2), \qquad (A_1 \otimes B_1)^\dagger = A_1^\dagger \otimes B_1^\dagger.
$$

Consequently, if $U$ is unitary on $\mathcal{H}_A$ and $V$ is unitary on $\mathcal{H}_B$, then $U \otimes V$ is unitary on $\mathcal{H}_A \otimes \mathcal{H}_B$.

:::proof

**1. Factorization of inner products.** Expand $\lvert \alpha_r \rangle = \sum_{i=0}^{d_A - 1} \alpha_{r, i} \lvert i \rangle_A$ and $\lvert \beta_r \rangle = \sum_{j=0}^{d_B - 1} \beta_{r, j} \lvert j \rangle_B$ for $r \in \{1, 2\}$. By definition of the tensor product,

$$
\lvert \alpha_r \rangle \otimes \lvert \beta_r \rangle = \sum_{i=0}^{d_A - 1} \sum_{j=0}^{d_B - 1} \alpha_{r, i}\beta_{r, j} (\lvert i \rangle_A \otimes \lvert j \rangle_B).
$$

Because $\{\lvert i \rangle_A \otimes \lvert j \rangle_B\}$ is an orthonormal basis of $\mathcal{H}_A \otimes \mathcal{H}_B$, evaluating the inner product in this basis gives

$$
\begin{aligned}
\langle \alpha_1 \otimes \beta_1 \vert \alpha_2 \otimes \beta_2 \rangle &= \sum_{i=0}^{d_A - 1} \sum_{j=0}^{d_B - 1} \overline{\alpha_{1, i} \beta_{1, j}}\,\alpha_{2, i}\beta_{2, j} \\
&= \left(\sum_{i=0}^{d_A - 1} \overline{\alpha_{1, i}} \alpha_{2, i}\right)\left(\sum_{j=0}^{d_B - 1} \overline{\beta_{1, j}} \beta_{2, j}\right) = \langle \alpha_1 \vert \alpha_2 \rangle\,\langle \beta_1 \vert \beta_2 \rangle.
\end{aligned}
$$

Setting $\lvert \alpha_1 \rangle = \lvert \alpha_2 \rangle = \lvert \alpha \rangle$ and $\lvert \beta_1 \rangle = \lvert \beta_2 \rangle = \lvert \beta \rangle$ yields $\|\alpha \otimes \beta\|^2 = \|\alpha\|^2 \|\beta\|^2$, hence $\|\alpha \otimes \beta\| = \|\alpha\|\,\|\beta\|$.

**2. Composition, adjoint, and unitarity of tensor-product operators.** For any basis vector $\lvert i \rangle_A \otimes \lvert j \rangle_B$ of $\mathcal{H}_A \otimes \mathcal{H}_B$, the definition of the tensor product of linear operators gives

$$
(A_1 \otimes B_1)(A_2 \otimes B_2)(\lvert i \rangle_A \otimes \lvert j \rangle_B) = (A_1 \otimes B_1)\bigl((A_2 \lvert i \rangle_A) \otimes (B_2 \lvert j \rangle_B)\bigr) = (A_1 A_2 \lvert i \rangle_A) \otimes (B_1 B_2 \lvert j \rangle_B),
$$

which equals $\bigl((A_1 A_2) \otimes (B_1 B_2)\bigr)(\lvert i \rangle_A \otimes \lvert j \rangle_B)$. Because two linear operators that agree on a basis are equal, $(A_1 \otimes B_1)(A_2 \otimes B_2) = (A_1 A_2) \otimes (B_1 B_2)$.

Next, for all basis vectors $\lvert i \rangle_A \otimes \lvert j \rangle_B$ and $\lvert k \rangle_A \otimes \lvert \ell \rangle_B$, part 1 yields

$$
\begin{aligned}
\bigl\langle i_A \otimes j_B \bigm\vert (A_1 \otimes B_1)(k_A \otimes \ell_B) \bigr\rangle &= \langle i_A \vert A_1 k_A \rangle\,\langle j_B \vert B_1 \ell_B \rangle \\
&= \langle A_1^\dagger i_A \vert k_A \rangle\,\langle B_1^\dagger j_B \vert \ell_B \rangle = \bigl\langle (A_1^\dagger \otimes B_1^\dagger)(i_A \otimes j_B) \bigm\vert k_A \otimes \ell_B \bigr\rangle,
\end{aligned}
$$

writing $i_A = \lvert i \rangle_A$ and $j_B = \lvert j \rangle_B$ for brevity. By sesquilinearity, this identity extends to all pairs of vectors in $\mathcal{H}_A \otimes \mathcal{H}_B$; by uniqueness of the adjoint (Lecture 9), $(A_1 \otimes B_1)^\dagger = A_1^\dagger \otimes B_1^\dagger$. Finally, if $U^\dagger U = I_{d_A}$ and $V^\dagger V = I_{d_B}$, then

$$
(U \otimes V)^\dagger (U \otimes V) = (U^\dagger \otimes V^\dagger)(U \otimes V) = (U^\dagger U) \otimes (V^\dagger V) = I_{d_A} \otimes I_{d_B} = I_{d_A d_B},
$$

where $(I_{d_A} \otimes I_{d_B})(\lvert i \rangle_A \otimes \lvert j \rangle_B) = \lvert i \rangle_A \otimes \lvert j \rangle_B$, so $U \otimes V$ is unitary. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (An Entangled Superposition with Uniform Computational Outcomes).** Consider the two-qubit state

$$
\lvert \psi \rangle = \frac{\lvert 00 \rangle + \lvert 01 \rangle + \lvert 10 \rangle - \lvert 11 \rangle}{2} \in \mathbb{C}^2 \otimes \mathbb{C}^2.
$$

1. Write the $2 \times 2$ coefficient table $M$ of $\lvert \psi \rangle$, verify normalization, compute $\det(M)$, and prove that $\lvert \psi \rangle$ is entangled and achieves the maximum possible value of $|\det(M)|$ among all normalized two-qubit pure states.
2. Compute the computational-basis Born-rule probabilities $\Pr(00), \Pr(01), \Pr(10), \Pr(11)$ for $\lvert \psi \rangle$ (explaining why uniform outcome probabilities in one basis do not imply separability), and find explicit single-qubit unitaries $U, V \in \mathbb{C}^{2 \times 2}$ such that $(U \otimes V)\lvert \Phi^+ \rangle = \lvert \psi \rangle$, verifying your formula via $U M_{\Phi^+} V^{\mathsf{T}}$.

:::hint

In part 1, verify $\det(M) = -1/2$ and recall the upper bound $|\det(M)| \le 1/2$. In part 2, compare $M = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ with $M_{\Phi^+} = \frac{1}{\sqrt{2}} I_2$ using the Hadamard matrix $H$.

:::

:::solution

**Formal Proof.**

**1. Coefficient table, entanglement, and maximality.** In the ordered basis $\lvert 00 \rangle, \lvert 01 \rangle, \lvert 10 \rangle, \lvert 11 \rangle$, the coefficient table of $\lvert \psi \rangle$ is

$$
M = \frac{1}{2} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}.
$$

The sum of squared amplitude moduli is $\sum_{i, j \in \{0, 1\}} |M_{ij}|^2 = \frac{1}{4}(1 + 1 + 1 + 1) = 1$, so $\lvert \psi \rangle$ is normalized. Its determinant is

$$
\det(M) = \frac{1}{2}\cdot\left(-\frac{1}{2}\right) - \frac{1}{2}\cdot\frac{1}{2} = -\frac{1}{4} - \frac{1}{4} = -\frac{1}{2} \ne 0.
$$

By the determinant criterion for two-qubit separability, $\lvert \psi \rangle$ is not a product state and is therefore entangled. Moreover, $|\det(M)| = 1/2$ attains the global maximum $1/2$ proven for normalized two-qubit pure states.

**2. Computational probabilities and local unitary equivalence to $\lvert \Phi^+ \rangle$.** By the Born rule in the orthonormal basis $\{\lvert 00 \rangle, \lvert 01 \rangle, \lvert 10 \rangle, \lvert 11 \rangle\}$,

$$
\Pr(00) = \left|\frac{1}{2}\right|^2 = \frac{1}{4}, \quad \Pr(01) = \left|\frac{1}{2}\right|^2 = \frac{1}{4}, \quad \Pr(10) = \left|\frac{1}{2}\right|^2 = \frac{1}{4}, \quad \Pr(11) = \left|-\frac{1}{2}\right|^2 = \frac{1}{4}.
$$

Every outcome is equally likely (indeed, the marginal probabilities are $\Pr_A(0) = \Pr_A(1) = 1/2$ and $\Pr_B(0) = \Pr_B(1) = 1/2$, matching the product state $\lvert ++ \rangle$ in the computational basis!), yet $\lvert \psi \rangle$ is maximally entangled because the sign on $\lvert 11 \rangle$ encodes a relative phase detectable in rotated bases (such as measuring in $\{\lvert + \rangle, \lvert - \rangle\}$ on the first qubit and $\{\lvert 0 \rangle, \lvert 1 \rangle\}$ on the second, where $\lvert \psi \rangle = \frac{1}{\sqrt{2}}(\lvert +0 \rangle + \lvert -1 \rangle)$ yields zero probability for $\lvert +1 \rangle$ and $\lvert -0 \rangle$).

Setting $U = H = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ and $V = I_2$ (both unitary), the local-unitary table law gives

$$
U M_{\Phi^+} V^{\mathsf{T}} = H \left(\frac{1}{\sqrt{2}} I_2\right) I_2^{\mathsf{T}} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = M,
$$

confirming $(H \otimes I)\lvert \Phi^+ \rangle = \lvert \psi \rangle$. $\square$

:::

**Exercise 2 (Bell Basis Orthonormality and Entangling Circuit).** Define the four Bell states

$$
\lvert \Phi^\pm \rangle = \frac{\lvert 00 \rangle \pm \lvert 11 \rangle}{\sqrt{2}}, \qquad \lvert \Psi^\pm \rangle = \frac{\lvert 01 \rangle \pm \lvert 10 \rangle}{\sqrt{2}}.
$$

1. Prove that the two-qubit gate $\mathcal{E} = \mathrm{CNOT}(H \otimes I)$ is unitary and maps the computational basis $\{\lvert 00 \rangle, \lvert 01 \rangle, \lvert 10 \rangle, \lvert 11 \rangle\}$ bijectively onto $\{\lvert \Phi^+ \rangle, \lvert \Psi^+ \rangle, \lvert \Phi^- \rangle, \lvert \Psi^- \rangle\}$.
2. Deduce that the four Bell states form an orthonormal basis of $\mathbb{C}^2 \otimes \mathbb{C}^2$, and prove via the determinant criterion that all four Bell states are maximally entangled (with $|\det(M)| = 1/2$).

:::hint

In part 1, use the Supporting Lemma to verify unitarity of $H \otimes I$ and recall that $\mathrm{CNOT}$ permutes $\{\lvert 00 \rangle, \lvert 01 \rangle, \lvert 10 \rangle, \lvert 11 \rangle\}$ (swapping $\lvert 10 \rangle \leftrightarrow \lvert 11 \rangle$) so it is unitary, making the product $\mathrm{CNOT}(H \otimes I)$ unitary; then evaluate $\mathcal{E}\lvert ij \rangle$ for all four pairs $(i, j) \in \{0, 1\}^2$.

:::

:::solution

**Formal Proof.**

**1. Unitarity of $\mathcal{E}$ and image of the computational basis.** Because $H$ and $I$ are unitary on $\mathbb{C}^2$, part 2 of the Supporting Lemma guarantees that $H \otimes I$ is unitary on $\mathbb{C}^2 \otimes \mathbb{C}^2$. Moreover, $\mathrm{CNOT}$ maps the orthonormal basis $(\lvert 00 \rangle, \lvert 01 \rangle, \lvert 10 \rangle, \lvert 11 \rangle)$ to $(\lvert 00 \rangle, \lvert 01 \rangle, \lvert 11 \rangle, \lvert 10 \rangle)$, so its columns are an orthonormal basis of $\mathbb{C}^2 \otimes \mathbb{C}^2$ and $\mathrm{CNOT}$ is unitary. Since a product of unitary matrices is unitary, $\mathcal{E} = \mathrm{CNOT}(H \otimes I)$ is unitary.

Evaluating $\mathcal{E}$ on each computational basis vector using $(H \otimes I)(\lvert i \rangle \otimes \lvert j \rangle) = (H\lvert i \rangle) \otimes \lvert j \rangle$ and $\mathrm{CNOT}\lvert a b \rangle = \lvert a,\, b \oplus a \rangle$ yields:

$$
\begin{aligned}
\mathcal{E}\lvert 00 \rangle &= \mathrm{CNOT}\left(\frac{\lvert 00 \rangle + \lvert 10 \rangle}{\sqrt{2}}\right) = \frac{\lvert 00 \rangle + \lvert 11 \rangle}{\sqrt{2}} = \lvert \Phi^+ \rangle, \\
\mathcal{E}\lvert 01 \rangle &= \mathrm{CNOT}\left(\frac{\lvert 01 \rangle + \lvert 11 \rangle}{\sqrt{2}}\right) = \frac{\lvert 01 \rangle + \lvert 10 \rangle}{\sqrt{2}} = \lvert \Psi^+ \rangle, \\
\mathcal{E}\lvert 10 \rangle &= \mathrm{CNOT}\left(\frac{\lvert 00 \rangle - \lvert 10 \rangle}{\sqrt{2}}\right) = \frac{\lvert 00 \rangle - \lvert 11 \rangle}{\sqrt{2}} = \lvert \Phi^- \rangle, \\
\mathcal{E}\lvert 11 \rangle &= \mathrm{CNOT}\left(\frac{\lvert 01 \rangle - \lvert 11 \rangle}{\sqrt{2}}\right) = \frac{\lvert 01 \rangle - \lvert 10 \rangle}{\sqrt{2}} = \lvert \Psi^- \rangle.
\end{aligned}
$$

**2. Orthonormal basis and entanglement.** Because $\mathcal{E}$ is unitary, it preserves inner products, so the images of the orthonormal basis $\{\lvert 00 \rangle, \lvert 01 \rangle, \lvert 10 \rangle, \lvert 11 \rangle\}$ satisfy $\langle \mathcal{E} u \vert \mathcal{E} v \rangle = \langle u \vert v \rangle$ and therefore form an orthonormal list of $4$ vectors in the $4$-dimensional space $\mathbb{C}^2 \otimes \mathbb{C}^2$, hence an orthonormal basis.

The coefficient tables of the four Bell states are

$$
M_{\Phi^\pm} = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 0 \\ 0 & \pm 1 \end{pmatrix}, \qquad M_{\Psi^\pm} = \frac{1}{\sqrt{2}}\begin{pmatrix} 0 & 1 \\ \pm 1 & 0 \end{pmatrix},
$$

which satisfy $\det(M_{\Phi^\pm}) = \pm 1/2$ and $\det(M_{\Psi^\pm}) = \mp 1/2$. In all four cases $|\det(M)| = 1/2 \ne 0$, proving that all four Bell states are maximally entangled. $\square$

:::

**Exercise 3 (Product-State Characterization via Factoring Measurement Statistics).** Prove that a normalized two-qubit pure state $\lvert \psi \rangle \in \mathbb{C}^2 \otimes \mathbb{C}^2$ is a product state ($\lvert \psi \rangle = \lvert \alpha \rangle \otimes \lvert \beta \rangle$) if and only if for *every* pair of single-qubit orthonormal bases $\{\lvert u_0 \rangle, \lvert u_1 \rangle\}$ and $\{\lvert v_0 \rangle, \lvert v_1 \rangle\}$ of $\mathbb{C}^2$, the joint outcome probabilities $\Pr(i, j) = |\langle u_i \otimes v_j \vert \psi \rangle|^2$ in the product basis $\{\lvert u_i \rangle \otimes \lvert v_j \rangle\}_{i, j \in \{0, 1\}}$ factor as

$$
\Pr(i, j) = \Pr_A(i)\,\Pr_B(j) \qquad (i, j \in \{0, 1\}),
$$

where $\Pr_A(i) = \Pr(i, 0) + \Pr(i, 1)$ and $\Pr_B(j) = \Pr(0, j) + \Pr(1, j)$.

:::hint

For the forward direction, use inner-product factorization $\langle u_i \otimes v_j \vert \alpha \otimes \beta \rangle = \langle u_i \vert \alpha \rangle\,\langle v_j \vert \beta \rangle$ and probability conservation on each qubit. For the reverse direction, argue by contraposition: assume $\det(M) \ne 0$ for the coefficient table $M$ of $\lvert \psi \rangle$, fix $\{\lvert u_0 \rangle, \lvert u_1 \rangle\} = \{\lvert 0 \rangle, \lvert 1 \rangle\}$, and choose $\lvert v_1 \rangle = (-\overline{M_{01}}, \overline{M_{00}})^{\mathsf{T}} / \sqrt{|M_{00}|^2 + |M_{01}|^2}$ orthogonal to $\lvert v_0 \rangle = (M_{00}, M_{01})^{\mathsf{T}} / \sqrt{|M_{00}|^2 + |M_{01}|^2}$ so that $\Pr(0, 1) = 0$ while $\Pr_A(0) > 0$ and $\Pr_B(1) > 0$.

:::

:::solution

**Formal Proof.**

**Forward direction.** Suppose $\lvert \psi \rangle = \lvert \alpha \rangle \otimes \lvert \beta \rangle$ with $\|\alpha\| = \|\beta\| = 1$. Let $\{\lvert u_0 \rangle, \lvert u_1 \rangle\}$ and $\{\lvert v_0 \rangle, \lvert v_1 \rangle\}$ be any orthonormal bases of $\mathbb{C}^2$. By part 1 of the Supporting Lemma,

$$
\Pr(i, j) = |\langle u_i \otimes v_j \vert \alpha \otimes \beta \rangle|^2 = |\langle u_i \vert \alpha \rangle\,\langle v_j \vert \beta \rangle|^2 = |\langle u_i \vert \alpha \rangle|^2\,|\langle v_j \vert \beta \rangle|^2.
$$

Summing over $j \in \{0, 1\}$ and using probability conservation $|\langle v_0 \vert \beta \rangle|^2 + |\langle v_1 \vert \beta \rangle|^2 = \|\beta\|^2 = 1$ gives $\Pr_A(i) = |\langle u_i \vert \alpha \rangle|^2$. Symmetrically, $\Pr_B(j) = |\langle v_j \vert \beta \rangle|^2$. Therefore $\Pr(i, j) = \Pr_A(i)\,\Pr_B(j)$ for all $i, j \in \{0, 1\}$.

**Reverse direction (by contraposition).** Suppose $\lvert \psi \rangle = \sum_{a, b \in \{0, 1\}} M_{ab} \lvert ab \rangle$ is entangled, so by the determinant criterion its coefficient table $M$ satisfies $\det(M) = M_{00}M_{11} - M_{01}M_{10} \ne 0$. In particular, the top row $(M_{00}, M_{01})$ cannot be $(0, 0)$ (otherwise $\det(M) = 0$), so $N = \sqrt{|M_{00}|^2 + |M_{01}|^2} > 0$.

Choose $\{\lvert u_0 \rangle, \lvert u_1 \rangle\} = \{\lvert 0 \rangle, \lvert 1 \rangle\}$ and define

$$
\lvert v_0 \rangle = \frac{1}{N} \begin{pmatrix} M_{00} \\ M_{01} \end{pmatrix}, \qquad \lvert v_1 \rangle = \frac{1}{N} \begin{pmatrix} -\overline{M_{01}} \\ \overline{M_{00}} \end{pmatrix}.
$$

Direct calculation gives $\langle v_0 \vert v_0 \rangle = \frac{|M_{00}|^2 + |M_{01}|^2}{N^2} = 1$, $\langle v_1 \vert v_1 \rangle = 1$, and $\langle v_0 \vert v_1 \rangle = \frac{-\overline{M_{00}}\,\overline{M_{01}} + \overline{M_{01}}\,\overline{M_{00}}}{N^2} = 0$, so $\{\lvert v_0 \rangle, \lvert v_1 \rangle\}$ is an orthonormal basis of $\mathbb{C}^2$. Writing $\lvert v_j \rangle = v_{j, 0}\lvert 0 \rangle + v_{j, 1}\lvert 1 \rangle$, the amplitude on $\lvert i \rangle \otimes \lvert v_j \rangle$ is

$$
\langle i \otimes v_j \vert \psi \rangle = \sum_{b \in \{0, 1\}} \overline{v_{j, b}}\, M_{ib}.
$$

Evaluating for $(i, j) = (0, 1), (0, 0), (1, 1)$ gives:

$$
\begin{aligned}
\langle 0 \otimes v_1 \vert \psi \rangle &= \frac{1}{N}\bigl(-M_{01} M_{00} + M_{00} M_{01}\bigr) = 0 \implies \Pr(0, 1) = 0, \\
\langle 0 \otimes v_0 \vert \psi \rangle &= \frac{1}{N}\bigl(\overline{M_{00}} M_{00} + \overline{M_{01}} M_{01}\bigr) = N > 0 \implies \Pr(0, 0) = N^2 > 0, \\
\langle 1 \otimes v_1 \vert \psi \rangle &= \frac{1}{N}\bigl(-M_{01} M_{10} + M_{00} M_{11}\bigr) = \frac{\det(M)}{N} \ne 0 \implies \Pr(1, 1) = \frac{|\det(M)|^2}{N^2} > 0.
\end{aligned}
$$

Consequently, $\Pr_A(0) = \Pr(0, 0) + \Pr(0, 1) = N^2 > 0$ and $\Pr_B(1) = \Pr(0, 1) + \Pr(1, 1) = |\det(M)|^2 / N^2 > 0$, whence

$$
\Pr(0, 1) = 0 \ne \Pr_A(0)\,\Pr_B(1) > 0.
$$

Thus if $\lvert \psi \rangle$ is entangled, probability factorization fails for this choice of bases. Contrapositively, universal factorization forces $\lvert \psi \rangle$ to be a product state. $\square$

:::`
  }
};
