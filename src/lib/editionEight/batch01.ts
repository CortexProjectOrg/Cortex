export const EDITION_EIGHT_BATCH_01: Record<string, { theory: string }> = {
  'L01-sets-maps-proofs': {
    theory: String.raw`### A map has a domain and a codomain

A set records which elements belong to it. Given sets $A$ and $B$, the Cartesian product $A \times B$ consists of all ordered pairs $(a, b)$ with $a \in A$ and $b \in B$. A map relates each input in its domain $A$ to a single output in its codomain $B$, and we distinguish maps by whether distinct inputs can collide and whether every target element is attained.

:::definition Function, Image, and Map Properties

Let $A$ and $B$ be sets. A **function** (or **map**) $f : A \to B$ is a rule assigning to each element $a \in A$ a unique element $f(a) \in B$, called the value of $f$ at $a$. Here $A$ is the **domain**, $B$ is the **codomain**, and the **image** of $f$ is the subset

$$
f(A) = \{b \in B : \exists\, a \in A \text{ such that } f(a) = b\} \subseteq B.
$$

The map $f : A \to B$ is:
- **injective** (one-to-one) if for all $a, a' \in A$, $f(a) = f(a')$ implies $a = a'$ (each $b \in B$ has at most one preimage);
- **surjective** (onto) if for every $b \in B$ there exists $a \in A$ with $f(a) = b$, equivalently $f(A) = B$ (each $b \in B$ has at least one preimage);
- **bijective** if it is both injective and surjective (each $b \in B$ has exactly one preimage).

:::

Changing either the domain or the codomain changes the map itself: restricting the codomain to $f(A)$ always makes a map surjective without changing injectivity, whereas shrinking the domain can remove collisions.

### Inverses and composition

Maps with compatible codomain and domain can be chained together, and identity maps act as neutral elements for this operation.

:::definition Composition and Two-Sided Inverse

Given maps $f : A \to B$ and $g : B \to C$, their **composition** $g \circ f : A \to C$ is defined by $(g \circ f)(a) = g(f(a))$ for all $a \in A$. The identity map $\operatorname{id}_A : A \to A$ on any set $A$ sends every element to itself via $\operatorname{id}_A(a) = a$.

A map $h : B \to A$ is a **two-sided inverse** of $f : A \to B$ if

$$
h \circ f = \operatorname{id}_A \qquad \text{and} \qquad f \circ h = \operatorname{id}_B.
$$

:::

Requiring both equations $h \circ f = \operatorname{id}_A$ and $f \circ h = \operatorname{id}_B$ characterizes bijections completely and forces the inverse map to be unique.

:::theorem Inverse Criterion for Maps

A map $f : A \to B$ has a two-sided inverse $h : B \to A$ if and only if $f$ is bijective. Moreover, when a two-sided inverse exists, it is unique (denoted $f^{-1}$).

:::proof

**Forward direction.** Suppose $h : B \to A$ satisfies $h \circ f = \operatorname{id}_A$ and $f \circ h = \operatorname{id}_B$. To prove injectivity, suppose $f(a) = f(a')$ for some $a, a' \in A$. Applying $h$ to both sides yields

$$
a = \operatorname{id}_A(a) = (h \circ f)(a) = h(f(a)) = h(f(a')) = (h \circ f)(a') = \operatorname{id}_A(a') = a'.
$$

To prove surjectivity, take any $b \in B$ and set $a = h(b) \in A$. Then

$$
f(a) = f(h(b)) = (f \circ h)(b) = \operatorname{id}_B(b) = b,
$$

so $b$ has preimage $a$. Hence $f$ is both injective and surjective, i.e., bijective.

**Reverse direction.** Suppose $f : A \to B$ is bijective. For each $b \in B$, surjectivity guarantees at least one $a \in A$ with $f(a) = b$, and injectivity guarantees at most one (if $f(a) = b = f(a')$, then $a = a'$). Define $h : B \to A$ by letting $h(b)$ be this unique element $a \in A$ satisfying $f(a) = b$. Then for every $b \in B$, $(f \circ h)(b) = f(h(b)) = b = \operatorname{id}_B(b)$ by definition of $h$. Furthermore, for any $a \in A$, let $b = f(a)$; since $a$ is an element of $A$ with $f(a) = b$, uniqueness of the preimage forces $h(b) = a$, so $(h \circ f)(a) = h(f(a)) = a = \operatorname{id}_A(a)$. Thus $h$ is a two-sided inverse of $f$.

**Uniqueness.** Suppose $h_1, h_2 : B \to A$ are both two-sided inverses of $f$. For every $b \in B$, using $f \circ h_2 = \operatorname{id}_B$ and $h_1 \circ f = \operatorname{id}_A$,

$$
h_1(b) = h_1(\operatorname{id}_B(b)) = h_1(f(h_2(b))) = (h_1 \circ f)(h_2(b)) = \operatorname{id}_A(h_2(b)) = h_2(b).
$$

Therefore $h_1 = h_2$. $\square$

:::

:::

In the interactive practice widget, notice how a map between finite sets of equal size can fail injectivity and surjectivity together, whereas between sets of unequal sizes one of the two must fail.`
  },

  'L02-groups-modular-arithmetic': {
    theory: String.raw`### Monoids and groups

Groups capture reversible composition. Integer addition, permutations, and modular arithmetic provide concrete examples before more specialized applications.

:::definition Monoid, Group, and Abelian Group

A **binary operation** on a set $G$ is a map $G \times G \to G$, written $(a, b) \mapsto a \cdot b$ (or simply $ab$). A **monoid** is a pair $(G, \cdot)$ satisfying:
1. **Associativity:** $(ab)c = a(bc)$ for all $a, b, c \in G$.
2. **Identity:** there exists an element $e \in G$ such that $ea = ae = a$ for all $a \in G$.

A **group** is a monoid $(G, \cdot)$ in which every element $a \in G$ has a **two-sided inverse** $b \in G$ satisfying $ab = ba = e$. A group is **abelian** if it is also commutative: $ab = ba$ for all $a, b \in G$.

:::

Notice that closure under the operation is built into specifying a map $G \times G \to G$, and associativity does not imply commutativity. The group axioms immediately pin down uniqueness of the identity and inverses, as well as the reversal rule for inverting a product.

:::theorem Uniqueness of Identity and Inverses, and Product Inversion

Let $G$ be a group. Then:
1. The identity element $e \in G$ is unique.
2. Each $a \in G$ has a unique two-sided inverse, denoted $a^{-1}$, and $(a^{-1})^{-1} = a$.
3. For all $a, b \in G$, $(ab)^{-1} = b^{-1}a^{-1}$.

:::proof

**1. Uniqueness of the identity.** If $e$ and $e'$ are both two-sided identities in $G$, then $e = ee' = e'$.

**2. Uniqueness of inverses and double inversion.** Suppose $b, c \in G$ are both two-sided inverses of $a$. Using associativity and the identity property,

$$
b = be = b(ac) = (ba)c = ec = c.
$$

Because $a^{-1}a = e = aa^{-1}$, the element $a$ satisfies the inverse equations for $a^{-1}$, so uniqueness of inverses gives $(a^{-1})^{-1} = a$.

**3. Inverse of a product.** Multiplying $ab$ by $b^{-1}a^{-1}$ on both sides gives

$$
(ab)(b^{-1}a^{-1}) = a(bb^{-1})a^{-1} = aea^{-1} = aa^{-1} = e,
$$

and

$$
(b^{-1}a^{-1})(ab) = b^{-1}(a^{-1}a)b = b^{-1}eb = b^{-1}b = e.
$$

By uniqueness of the inverse of $ab$, we conclude that $(ab)^{-1} = b^{-1}a^{-1}$. $\square$

:::

:::

### Residue classes

Fix an integer modulus $n \ge 2$. Write $a \equiv b \pmod n$ when $n$ divides $a - b$. Congruence modulo $n$ partitions $\mathbb Z$ into $n$ **residue classes** $[a]_n = \{b \in \mathbb Z : b \equiv a \pmod n\}$, written simply as $[a]$ when $n$ is clear, forming the set $\mathbb Z/n\mathbb Z = \{[0], [1], \ldots, [n-1]\}$.

Addition $[a] + [b] = [a+b]$ and multiplication $[a] \cdot [b] = [ab]$ on $\mathbb Z/n\mathbb Z$ are well-defined: if $a \equiv a' \pmod n$ and $b \equiv b' \pmod n$, so that $a' - a = kn$ and $b' - b = \ell n$ for integers $k, \ell$, then

$$
(a' + b') - (a + b) = (k + \ell)n \qquad \text{and} \qquad a'b' - ab = (a + kn)(b + \ell n) - ab = n(kb + \ell a + k\ell n)
$$

are both multiples of $n$. Under addition, $\mathbb Z/n\mathbb Z$ is an abelian group with identity $[0]$ and additive inverse $-[a] = [-a]$. Under multiplication, however, not every nonzero residue class need be invertible when $n$ is composite.

:::definition Units Modulo $n$

For an integer $n \ge 2$, a residue class $[a] \in \mathbb Z/n\mathbb Z$ is a **unit** modulo $n$ if there exists $[u] \in \mathbb Z/n\mathbb Z$ such that $[a][u] = [1]$, equivalently $au \equiv 1 \pmod n$. The set of all units modulo $n$ is denoted $(\mathbb Z/n\mathbb Z)^\times$.

:::

Bézout's identity links divisibility in $\mathbb Z$ directly to modular multiplicative inverses.

:::theorem Criterion for Units via Bézout's Identity

Let $n \ge 2$ and $a \in \mathbb Z$. Then $[a] \in \mathbb Z/n\mathbb Z$ is a unit if and only if $\gcd(a, n) = 1$. Moreover, $(\mathbb Z/n\mathbb Z)^\times$ is an abelian group under multiplication modulo $n$.

:::proof

First recall **Bézout's identity**: for any integers $a, n$ not both zero, there exist integers $u, v$ such that $\gcd(a, n) = ua + vn$. Indeed, the set $S = \{xa + yn > 0 : x, y \in \mathbb Z\}$ is nonempty (it contains $|n| > 0$), so by the well-ordering principle it has a smallest element $d = u_0 a + v_0 n > 0$. Dividing $a = qd + r$ with $0 \le r < d$ yields $r = (1 - q u_0)a + (-q v_0)n$; minimality of $d$ in $S$ forces $r = 0$, so $d \mid a$, and likewise $d \mid n$. Any positive common divisor $c$ of $a$ and $n$ divides $u_0 a + v_0 n = d$, so $d = \gcd(a, n)$.

**Forward direction.** Suppose $[a]$ is a unit, so $au \equiv 1 \pmod n$ for some $u \in \mathbb Z$. Then $au - 1 = kn$ for some $k \in \mathbb Z$, i.e., $ua + (-k)n = 1$. Every positive common divisor $c$ of $a$ and $n$ must divide $ua - kn = 1$, forcing $c = 1$; thus $\gcd(a, n) = 1$.

**Reverse direction.** Suppose $\gcd(a, n) = 1$. By Bézout's identity there exist integers $u, v$ with $ua + vn = 1$. Reducing modulo $n$ gives $au \equiv 1 \pmod n$, so $[a][u] = [u][a] = [1]$ and $[a]$ is a unit.

**Group structure.** Multiplication on $\mathbb Z/n\mathbb Z$ inherits associativity and commutativity from $\mathbb Z$, and $[1] \cdot [1] = [1]$ shows $[1] \in (\mathbb Z/n\mathbb Z)^\times$ is the multiplicative identity. If $[a], [b] \in (\mathbb Z/n\mathbb Z)^\times$ have inverses $[u], [w]$, then

$$
([a][b])([w][u]) = [a]([b][w])[u] = [a][1][u] = [1],
$$

so $[a][b] \in (\mathbb Z/n\mathbb Z)^\times$ (closure). Finally, $[u]$ has inverse $[a]$, so $[u] \in (\mathbb Z/n\mathbb Z)^\times$ as well. $\square$

:::

:::

When the modulus is a prime $p$, every nonzero residue class is a unit, yielding Fermat's little theorem.

:::theorem Fermat's Little Theorem

Let $p$ be a prime integer and $a \in \mathbb Z$. If $p \nmid a$ (equivalently $\gcd(a, p) = 1$), then

$$
a^{p-1} \equiv 1 \pmod p.
$$

Consequently, $a^p \equiv a \pmod p$ for every integer $a \in \mathbb Z$.

:::proof

Suppose $p \nmid a$, so $\gcd(a, p) = 1$ and $[a] \in (\mathbb Z/p\mathbb Z)^\times$. Define left multiplication $L_a : (\mathbb Z/p\mathbb Z)^\times \to (\mathbb Z/p\mathbb Z)^\times$ by $L_a([x]) = [a][x]$. Because $[a]$ has multiplicative inverse $[a]^{-1} \in (\mathbb Z/p\mathbb Z)^\times$, the map $L_{a^{-1}}$ satisfies $L_{a^{-1}} \circ L_a = \operatorname{id}$ and $L_a \circ L_{a^{-1}} = \operatorname{id}$; by Lecture 1, $L_a$ is a bijection.

Since $p$ is prime, the elements of $(\mathbb Z/p\mathbb Z)^\times$ are precisely $[1], [2], \ldots, [p-1]$. Because $L_a$ permutes this finite set, the product of all image elements equals the product of all elements of $(\mathbb Z/p\mathbb Z)^\times$ (by associativity and commutativity of multiplication):

$$
\prod_{k=1}^{p-1} ([a][k]) = \prod_{k=1}^{p-1} [k].
$$

Factoring out the $p - 1$ copies of $[a]$ on the left gives

$$
[a]^{p-1} \left(\prod_{k=1}^{p-1} [k]\right) = [1] \left(\prod_{k=1}^{p-1} [k]\right).
$$

Each $[k]$ ($1 \le k \le p - 1$) belongs to the group $(\mathbb Z/p\mathbb Z)^\times$, so their product $P = \prod_{k=1}^{p-1} [k]$ is also a unit. Multiplying both sides by $P^{-1}$ yields $[a]^{p-1} = [1]$, that is, $a^{p-1} \equiv 1 \pmod p$.

Finally, for any $a \in \mathbb Z$: if $p \nmid a$, multiplying $a^{p-1} \equiv 1 \pmod p$ by $a$ gives $a^p \equiv a \pmod p$; if $p \mid a$, then $a \equiv 0 \pmod p$ and $a^p \equiv 0 \equiv a \pmod p$. $\square$

:::

:::

Explore modular orbits in the clock widget to compare how additive steps generate cyclic orbits while multiplicative units form the reversible subgroup.`
  },

  'L03-finite-fields-gf2-gfp': {
    theory: String.raw`### Field axioms

A field combines additive and multiplicative group structures from Lecture 2 through distributivity, allowing exact addition, subtraction, multiplication, and division by any nonzero scalar.

:::definition Field, Zero Divisors, and Characteristic

A **field** is a set $F$ equipped with two binary operations, addition $+$ and multiplication $\cdot$, containing distinct identity elements $0 \ne 1$, such that:
1. $(F, +)$ is an abelian group with identity $0$ (additive inverse of $a$ written $-a$).
2. $(F \setminus \{0\}, \cdot)$ is an abelian group with identity $1$ (multiplicative inverse of $a \ne 0$ written $a^{-1}$).
3. Multiplication distributes over addition: $a \cdot (b + c) = a \cdot b + a \cdot c$ for all $a, b, c \in F$ (and by commutativity $(b + c) \cdot a = b \cdot a + c \cdot a$).

In a commutative ring with $1$ (such as $\mathbb Z/n\mathbb Z$), a nonzero element $a \ne 0$ is a **zero divisor** if there exists $b \ne 0$ with $ab = 0$. The **characteristic** of $F$, written $\operatorname{char}(F)$, is the least positive integer $k$ such that $k \cdot 1 = \underbrace{1 + \cdots + 1}_{k \text{ terms}} = 0$, or $0$ if no such $k$ exists.

:::

The field axioms forbid zero divisors and constrain positive characteristics to be prime.

:::theorem Elementary Field Laws and Absence of Zero Divisors

In any field $F$:
1. $a \cdot 0 = 0 \cdot a = 0$ and $(-1) \cdot a = -a$ for every $a \in F$.
2. $F$ has no zero divisors: if $ab = 0$ with $a, b \in F$, then $a = 0$ or $b = 0$.
3. If $\operatorname{char}(F) > 0$, then $\operatorname{char}(F)$ is prime.

:::proof

**1. Multiplication by $0$ and $-1$.** Since $0 = 0 + 0$, distributivity yields $a \cdot 0 = a \cdot (0 + 0) = a \cdot 0 + a \cdot 0$. Adding $-(a \cdot 0)$ to both sides in $(F, +)$ gives $0 = a \cdot 0$, and $0 \cdot a = a \cdot 0 = 0$. Next, $a + (-1) \cdot a = (1 + (-1)) \cdot a = 0 \cdot a = 0$, so by uniqueness of additive inverses in $(F, +)$, $(-1) \cdot a = -a$.

**2. No zero divisors.** Suppose $ab = 0$ and $a \ne 0$. Since $(F \setminus \{0\}, \cdot)$ is a group, $a$ has an inverse $a^{-1} \in F \setminus \{0\}$. Multiplying on the left gives

$$
b = 1 \cdot b = (a^{-1} a) b = a^{-1}(ab) = a^{-1} \cdot 0 = 0.
$$

**3. Primality of positive characteristic.** Let $k = \operatorname{char}(F) > 0$. Because $1 \ne 0$ in a field, $k \ge 2$. Suppose for contradiction that $k = rs$ for integers $1 < r, s < k$. Distributing the sum of $r$ ones over $s$ ones gives $(r \cdot 1)(s \cdot 1) = (rs) \cdot 1 = k \cdot 1 = 0$. Since $F$ has no zero divisors, either $r \cdot 1 = 0$ or $s \cdot 1 = 0$, contradicting the minimality of $k$. Thus $k$ is prime. $\square$

:::

:::

### Prime fields

For prime moduli, modular arithmetic satisfies all field axioms. For composite moduli, zero divisors obstruct division.

:::definition Prime Field $\mathbb F_p$

For a prime integer $p$, the **prime field** $\mathbb F_p = \mathrm{GF}(p)$ is the set $\mathbb Z/p\mathbb Z = \{[0], [1], \ldots, [p-1]\}$ equipped with modular addition $[a] + [b] = [a + b]$ and modular multiplication $[a] \cdot [b] = [ab]$.

:::

:::theorem Prime Criterion for $\mathbb Z/n\mathbb Z$ and $\mathbb F_2$ Bitwise Equivalence

Let $n \ge 2$ be an integer. The modular arithmetic system $\mathbb Z/n\mathbb Z$ is a field if and only if $n$ is prime. When $n = p$ is prime, $\mathbb F_p = \mathbb Z/p\mathbb Z$ has characteristic $p$. In particular, for $p = 2$, arithmetic on $\{0, 1\}$ agrees with bitwise XOR and AND:

$$
a + b \equiv a \oplus b \pmod 2, \qquad a \cdot b \equiv a \land b \pmod 2 \qquad \forall\, a, b \in \mathbb F_2.
$$

:::proof

For every $n \ge 2$, $(\mathbb Z/n\mathbb Z, +)$ is an abelian group with identity $[0]$ (Lecture 2), $[0] \ne [1]$ because $n \nmid 1$, and multiplication is associative, commutative, unital with identity $[1]$, and distributive over addition because these laws hold in $\mathbb Z$ and pass to residue classes.

**Forward direction.** Suppose $\mathbb Z/n\mathbb Z$ is a field. If $n$ were composite, then $n = ab$ with integers $1 < a, b < n$, so $[a] \ne [0]$ and $[b] \ne [0]$ yet $[a] \cdot [b] = [n] = [0]$, producing nonzero zero divisors in violation of the previous theorem. Thus $n$ is prime.

**Reverse direction.** Suppose $n = p$ is prime. Every nonzero element $[a] \in (\mathbb Z/p\mathbb Z) \setminus \{[0]\}$ satisfies $p \nmid a$, hence $\gcd(a, p) = 1$. By the unit criterion of Lecture 2, $[a]$ has a multiplicative inverse in $\mathbb Z/p\mathbb Z$. Moreover, the product of two nonzero elements $[a], [b]$ is nonzero (if $[a][b] = [0]$, multiplying by $[a]^{-1}$ forces $[b] = [0]$), so $((\mathbb Z/p\mathbb Z) \setminus \{[0]\}, \cdot)$ is closed and forms an abelian group. Thus $\mathbb F_p$ is a field. Since $k \cdot [1] = [k] = [0]$ holds for $k > 0$ precisely when $p \mid k$, the least positive such $k$ is $p$, so $\operatorname{char}(\mathbb F_p) = p$.

Finally, for $p = 2$ and $a, b \in \{0, 1\}$, checking all four input pairs $(0,0), (0,1), (1,0), (1,1)$ directly confirms that $a + b \bmod 2$ equals $a \oplus b$ and $ab \bmod 2$ equals $a \land b$. $\square$

:::

:::

In $\mathbb F_2$, every element is its own additive inverse ($a + a = 0$, so $-1 = 1$), whereas in odd characteristic $-1$ and $1$ are distinct; never transfer a characteristic-two simplification to another field without checking it. Finite fields also exist with $p^k$ elements for every prime power $p^k$ ($k > 1$): these are constructed using irreducible polynomials over $\mathbb F_p$, not as $\mathbb Z/p^k\mathbb Z$ (which has zero divisors such as $[p]$).`
  },

  'L04-vector-spaces-finite-fields': {
    theory: String.raw`### Linear combinations and subspaces

A vector space over a field $F$ equips an abelian group of vectors with scalar scaling from $F$. Working over a finite field $\mathbb F_q$ keeps the exact algebraic rules of vector spaces while making vector counts finite.

:::definition Vector Space, Subspace, and Linear Combination

A **vector space** over a field $F$ is a set $V$ with vector addition $+ : V \times V \to V$ and scalar multiplication $F \times V \to V$ such that $(V, +)$ is an abelian group (with identity $0_V$, written $0$) and for all $u, v \in V$ and $c, d \in F$:

$$
c(u + v) = cu + cv, \qquad (c + d)v = cv + dv, \qquad (cd)v = c(dv), \qquad 1_F v = v.
$$

(Note that $0_F v = (0_F + 0_F)v = 0_F v + 0_F v$ implies $0_F v = 0_V$, and $c 0_V = 0_V$ similarly.)

A **linear combination** of vectors $v_1, \ldots, v_k \in V$ is any vector $\sum_{i=1}^k a_i v_i$ with $a_i \in F$. The **span** $\operatorname{span}(v_1, \ldots, v_k)$ is the set of all such linear combinations (with $\operatorname{span}(\emptyset) = \{0\}$). A subset $W \subseteq V$ is a **subspace** if $0 \in W$ and $W$ is closed under vector addition and scalar multiplication.

:::

Whenever $U, W \subseteq V$ are subspaces, both the intersection $U \cap W$ and the sum $U + W = \{u + w : u \in U,\; w \in W\}$ are again subspaces of $V$, and every span $\operatorname{span}(v_1, \ldots, v_k)$ is a subspace.

### Independence and bases

A basis turns an abstract vector space into coordinate tuples without losing linear structure.

:::definition Linear Independence, Basis, and Dimension

A list of vectors $(v_1, \ldots, v_k)$ in $V$ is **linearly independent** if

$$
\sum_{i=1}^k a_i v_i = 0 \quad (a_i \in F) \qquad \Longrightarrow \qquad a_1 = a_2 = \cdots = a_k = 0.
$$

It is a **basis** of $V$ if it is linearly independent and spans $V$ ($\operatorname{span}(v_1, \ldots, v_k) = V$); by convention, the empty list is a basis of $\{0\}$. A vector space $V$ is **finite-dimensional** if it has a finite basis, and its **dimension** $\dim(V)$ is the length of any basis of $V$.

:::

Two fundamental theorems justify calling $\dim(V)$ well-defined, count vectors over finite fields, and relate the dimensions of intersecting subspaces.

:::theorem Basis Coordinate Bijection, Dimension Invariance, and Finite-Field Counting

Let $V$ be a vector space over a field $F$ with a finite basis $(v_1, \ldots, v_d)$.
1. The coordinate map $\Phi : F^d \to V$ defined by $\Phi(a_1, \ldots, a_d) = \sum_{i=1}^d a_i v_i$ is a bijection. Consequently, if $|F| = q < \infty$, then $|V| = q^d$.
2. Every linearly independent list in $V$ has length at most $d$. In particular, every basis of $V$ has exactly $d$ elements, so $\dim(V) = d$ is well-defined.

:::proof

**1. Coordinate bijection and counting.** Because $(v_1, \ldots, v_d)$ spans $V$, every $v \in V$ is of the form $\Phi(a_1, \ldots, a_d)$, so $\Phi$ is surjective. If $\Phi(a_1, \ldots, a_d) = \Phi(b_1, \ldots, b_d)$, then $\sum_{i=1}^d (a_i - b_i) v_i = 0$; linear independence forces $a_i - b_i = 0$ for every $i$, so $(a_1, \ldots, a_d) = (b_1, \ldots, b_d)$ and $\Phi$ is injective. Thus $\Phi$ is a bijection (Lecture 1). When $|F| = q$, $F^d$ has $q^d$ tuples, so $|V| = q^d$.

**2. Exchange bound and dimension invariance.** Let $(w_1, \ldots, w_m)$ be any linearly independent list in $V$. We prove by induction on $r \in \{0, 1, \ldots, m\}$ that $r \le d$ and, after possibly reordering $v_1, \ldots, v_d$, the list $(w_1, \ldots, w_r, v_{r+1}, \ldots, v_d)$ spans $V$. For $r = 0$, $0 \le d$ and $(v_1, \ldots, v_d)$ spans $V$.

Assume the claim holds for $r - 1 < m$. Then $(w_1, \ldots, w_{r-1}, v_r, \ldots, v_d)$ spans $V$, so we may write

$$
w_r = \sum_{i=1}^{r-1} \alpha_i w_i + \sum_{j=r}^d \beta_j v_j
$$

for scalars $\alpha_i, \beta_j \in F$. Not all $\beta_j$ ($r \le j \le d$) can be zero: otherwise $w_r - \sum_{i=1}^{r-1} \alpha_i w_i = 0$, contradicting the linear independence of $(w_1, \ldots, w_m)$. In particular, at least one index $j \ge r$ exists, so $r \le d$. Reordering $v_r, \ldots, v_d$ if necessary, assume $\beta_r \ne 0$. Since $F$ is a field, $\beta_r^{-1}$ exists and

$$
v_r = \beta_r^{-1}\left(w_r - \sum_{i=1}^{r-1} \alpha_i w_i - \sum_{j=r+1}^d \beta_j v_j\right).
$$

Substituting this expression for $v_r$ into any linear combination of $(w_1, \ldots, w_{r-1}, v_r, \ldots, v_d)$ rewrites it as a linear combination of $(w_1, \ldots, w_r, v_{r+1}, \ldots, v_d)$, which therefore spans $V$. Taking $r = m$ gives $m \le d$. Finally, if $(w_1, \ldots, w_m)$ is another basis of $V$, symmetry yields both $m \le d$ and $d \le m$, hence $m = d$. $\square$

:::

:::

Notice that dimension $d$ counts basis vectors, not elements of $V$ (which is $q^d$ over $\mathbb F_q$), and row reduction over $F$ must use field arithmetic in $F$.

:::theorem Dimension of a Sum of Subspaces

Let $U$ and $W$ be finite-dimensional subspaces of a vector space $V$ over a field $F$. Then $U \cap W$ and $U + W$ are finite-dimensional, and

$$
\dim(U + W) = \dim(U) + \dim(W) - \dim(U \cap W).
$$

:::proof

First note that if $(y_1, \ldots, y_t)$ is linearly independent in a finite-dimensional subspace $S$ and $y \in S \setminus \operatorname{span}(y_1, \ldots, y_t)$, then $(y_1, \ldots, y_t, y)$ remains independent: if $c y + \sum_{i=1}^t c_i y_i = 0$ with $c \ne 0$, then $y = -\sum_{i=1}^t (c^{-1}c_i) y_i \in \operatorname{span}(y_1, \ldots, y_t)$, a contradiction. Since any independent list in $U \cap W \subseteq U$ has length at most $\dim(U)$ by the previous theorem, greedily adjoining vectors outside the current span must terminate at a basis $(x_1, \ldots, x_k)$ of $U \cap W$, with $k = \dim(U \cap W)$.

By the same greedy extension, extend $(x_1, \ldots, x_k)$ to a basis $(x_1, \ldots, x_k, u_1, \ldots, u_r)$ of $U$ and separately to a basis $(x_1, \ldots, x_k, w_1, \ldots, w_s)$ of $W$, so $\dim(U) = k + r$ and $\dim(W) = k + s$. We claim that

$$
\mathcal B = (x_1, \ldots, x_k, u_1, \ldots, u_r, w_1, \ldots, w_s)
$$

is a basis of $U + W$. Every $z = u + w \in U + W$ lies in $\operatorname{span}(\mathcal B)$ upon expanding $u \in U$ and $w \in W$ in their respective bases. To check linear independence, suppose

$$
\sum_{i=1}^k \alpha_i x_i + \sum_{j=1}^r \beta_j u_j + \sum_{\ell=1}^s \gamma_\ell w_\ell = 0.
$$

Rearranging gives

$$
\sum_{\ell=1}^s \gamma_\ell w_\ell = -\sum_{i=1}^k \alpha_i x_i - \sum_{j=1}^r \beta_j u_j.
$$

The left-hand side lies in $W$ and the right-hand side lies in $U$, so this vector belongs to $U \cap W = \operatorname{span}(x_1, \ldots, x_k)$. Hence $\sum_{\ell=1}^s \gamma_\ell w_\ell = \sum_{i=1}^k \delta_i x_i$ for some $\delta_i \in F$, or $\sum_{\ell=1}^s \gamma_\ell w_\ell - \sum_{i=1}^k \delta_i x_i = 0$. Since $(x_1, \ldots, x_k, w_1, \ldots, w_s)$ is a basis of $W$, every $\gamma_\ell = 0$. Substituting $\gamma_\ell = 0$ into the original relation leaves $\sum_{i=1}^k \alpha_i x_i + \sum_{j=1}^r \beta_j u_j = 0$; since $(x_1, \ldots, x_k, u_1, \ldots, u_r)$ is a basis of $U$, every $\alpha_i = 0$ and $\beta_j = 0$ as well.

Therefore $\mathcal B$ is a basis of $U + W$, giving $\dim(U + W) = k + r + s = (k + r) + (k + s) - k = \dim(U) + \dim(W) - \dim(U \cap W)$. $\square$

:::

:::

:::theorem Lemma: Nullspace Basis Invariance Under Elementary Row Operations

Let $A \in F^{M \times n}$ be a matrix over a field $F$, and let $R \in F^{M \times n}$ be obtained from $A$ by any finite sequence of elementary row operations (swapping two rows, multiplying a row by a nonzero scalar $c \in F \setminus \{0\}$, or adding a scalar multiple of one row to another, as used in Gaussian elimination over $F$). Then the homogeneous systems $A v = 0$ and $R v = 0$ have the exact same solution subspace in $F^n$, so any basis for $\{v \in F^n : R v = 0\}$ read off from free pivot columns is a basis for $\ker(A)$.

:::proof

Each elementary row operation multiplies $A$ on the left by an elementary $M \times M$ matrix $E$ that is invertible over $F$: swapping two rows is self-inverse ($E^2 = I$), scaling row $i$ by $c \ne 0$ has inverse scaling row $i$ by $c^{-1}$, and adding $c$ times row $i$ to row $j \ne i$ has inverse adding $-c$ times row $i$ to row $j$. Writing $R = E_k \cdots E_1 A$ with $E = E_k \cdots E_1$ invertible, any $v \in F^n$ satisfying $A v = 0$ immediately satisfies $R v = E(Av) = 0$; conversely, $R v = 0$ implies $A v = E^{-1}(R v) = 0$. Hence $\{v \in F^n : A v = 0\} = \{v \in F^n : R v = 0\}$. Once $R$ is reduced to row-echelon form, setting each free variable to $1$ and all other free variables to $0$ uniquely determines the pivot variables by back-substitution, producing linearly independent solutions whose count equals the number of free columns and spans the solution space. $\square$

:::

:::

In the two interactive views, compare how subspaces close under scaling and addition while bases supply exact coordinates.`
  },

  'L05-linear-maps-matrices': {
    theory: String.raw`### Linear maps

Linear maps are defined independently of coordinates as structure-preserving functions between vector spaces over the same field $F$.

:::definition Linear Map, Kernel, and Image

Let $V$ and $W$ be vector spaces over a field $F$. A map $T : V \to W$ is **linear** if

$$
T(au + bv) = aT(u) + bT(v) \qquad \forall\, u, v \in V,\; a, b \in F.
$$

Its **kernel** (null space) and **image** (range) are the subsets

$$
\ker(T) = \{v \in V : T(v) = 0\}, \qquad \operatorname{im}(T) = \{T(v) : v \in V\} \subseteq W.
$$

:::

Setting $a = b = 0$ gives $T(0) = 0$, and linearity immediately guarantees that $\ker(T) \subseteq V$ and $\operatorname{im}(T) \subseteq W$ are subspaces.

### Matrix representation

Once bases are chosen for finite-dimensional spaces, linear maps become matrices and map composition becomes matrix multiplication.

:::definition Matrix of a Linear Map

Let $T : V \to W$ be linear, with ordered bases $\mathcal B = (v_1, \ldots, v_n)$ of $V$ and $\mathcal C = (w_1, \ldots, w_m)$ of $W$. Writing $[u]_{\mathcal C} \in F^m$ for the unique coordinate column vector of $u \in W$ relative to $\mathcal C$ (Lecture 4), the **matrix representation** $[T]_{\mathcal C \leftarrow \mathcal B} \in F^{m \times n}$ is the $m \times n$ matrix whose $j$th column is $[T(v_j)]_{\mathcal C}$.

:::

By linearity, for any $v = \sum_{j=1}^n x_j v_j \in V$, we have $[T(v)]_{\mathcal C} = [T]_{\mathcal C \leftarrow \mathcal B} [v]_{\mathcal B}$. For a composition $V \xrightarrow{T} W \xrightarrow{S} U$ over one field $F$ using the same intermediate basis $\mathcal C$ of $W$ and a basis $\mathcal D$ of $U$, column-by-column expansion gives $[S \circ T]_{\mathcal D \leftarrow \mathcal B} = [S]_{\mathcal D \leftarrow \mathcal C} [T]_{\mathcal C \leftarrow \mathcal B}$, matching the right-to-left order $(S \circ T)(v) = S(T(v))$. A change of basis alters the representing matrix without altering the underlying linear map.

### Rank and nullity

For a linear map out of a finite-dimensional space, the dimensions of its kernel (nullity) and image (rank) sum to the dimension of the domain.

:::theorem Rank-Nullity Theorem and Finite-Dimensional Bijectivity

Let $T : V \to W$ be a linear map on a finite-dimensional vector space $V$ over a field $F$. Then:
1. $\dim(\ker(T)) + \dim(\operatorname{im}(T)) = \dim(V)$.
2. $T$ is injective if and only if $\ker(T) = \{0\}$.
3. If $\dim(V) = \dim(W) < \infty$ (in particular, for an endomorphism $T : V \to V$), then $T$ is injective if and only if $T$ is surjective, if and only if $T$ is bijective.

:::proof

**1. Rank-nullity.** Since $\ker(T)$ is a subspace of the finite-dimensional space $V$, it has a finite basis $(u_1, \ldots, u_k)$ with $k = \dim(\ker(T)) \le \dim(V)$. Extending this linearly independent list by adjoining vectors outside the current span (Lecture 4) produces a basis $(u_1, \ldots, u_k, v_1, \ldots, v_r)$ of $V$, so $\dim(V) = k + r$. We prove that $(T(v_1), \ldots, T(v_r))$ is a basis of $\operatorname{im}(T)$.

- **Spanning:** Any $w \in \operatorname{im}(T)$ equals $T(x)$ for some $x = \sum_{i=1}^k a_i u_i + \sum_{j=1}^r b_j v_j \in V$. Since $T(u_i) = 0$, linearity gives $w = \sum_{j=1}^r b_j T(v_j)$.
- **Independence:** Suppose $\sum_{j=1}^r c_j T(v_j) = 0$. By linearity, $T\bigl(\sum_{j=1}^r c_j v_j\bigr) = 0$, so $\sum_{j=1}^r c_j v_j \in \ker(T)$. Expanding in the basis of $\ker(T)$ gives $\sum_{j=1}^r c_j v_j = \sum_{i=1}^k d_i u_i$, or $\sum_{j=1}^r c_j v_j - \sum_{i=1}^k d_i u_i = 0$. Because $(u_1, \ldots, u_k, v_1, \ldots, v_r)$ is a basis of $V$, every $c_j = 0$.

Hence $\dim(\operatorname{im}(T)) = r$ and $\dim(\ker(T)) + \dim(\operatorname{im}(T)) = k + r = \dim(V)$.

**2. Injectivity criterion.** If $T$ is injective and $v \in \ker(T)$, then $T(v) = 0 = T(0)$ implies $v = 0$, so $\ker(T) = \{0\}$. Conversely, if $\ker(T) = \{0\}$ and $T(u) = T(v)$, then $T(u - v) = T(u) - T(v) = 0$, so $u - v \in \ker(T) = \{0\}$ and $u = v$.

**3. Equal-dimension equivalence.** Suppose $\dim(V) = \dim(W) = n < \infty$. Because $\operatorname{im}(T)$ is a subspace of $W$, $\dim(\operatorname{im}(T)) \le n$, with equality if and only if $\operatorname{im}(T) = W$ (if $\operatorname{im}(T) \subsetneq W$, adjoining any $w \in W \setminus \operatorname{im}(T)$ to a basis of $\operatorname{im}(T)$ yields a larger independent list in $W$, forcing $\dim(\operatorname{im}(T)) < n$). By part 1, $\dim(\operatorname{im}(T)) = n - \dim(\ker(T))$, so $\dim(\operatorname{im}(T)) = n$ (surjectivity) holds if and only if $\dim(\ker(T)) = 0$ (injectivity). $\square$

:::

:::

Over a finite field $\mathbb F_q$, this invertibility equivalence lets us count the exact size of the general linear group $\mathrm{GL}(n, \mathbb F_q)$ of invertible $n \times n$ matrices over $\mathbb F_q$.

:::theorem Order of $\mathrm{GL}(n, \mathbb F_q)$

For every prime-power field $\mathbb F_q$ and integer $n \ge 1$,

$$
|\mathrm{GL}(n, \mathbb F_q)| = \prod_{i=0}^{n-1} (q^n - q^i).
$$

:::proof

An $n \times n$ matrix $A \in \mathbb F_q^{n \times n}$ represents a linear endomorphism $T_A : \mathbb F_q^n \to \mathbb F_q^n$ in the standard basis $(e_1, \ldots, e_n)$, sending $e_j$ to the $j$th column $c_j$ of $A$. By the previous theorem, $A$ is invertible if and only if $T_A$ is bijective, which holds if and only if $(c_1, \ldots, c_n)$ is a basis of $\mathbb F_q^n$. Moreover, any $n$ linearly independent vectors in the $n$-dimensional space $\mathbb F_q^n$ automatically span $\mathbb F_q^n$ (otherwise adjoining a vector outside their span would yield $n + 1$ independent vectors, violating Lecture 4).

We therefore count ordered linearly independent lists $(c_1, \ldots, c_n)$ in $\mathbb F_q^n$. Suppose $0 \le i \le n - 1$ and $i$ linearly independent columns $c_1, \ldots, c_i$ have already been chosen. Their span $W_i = \operatorname{span}(c_1, \ldots, c_i)$ has dimension $i$, so by the finite-field counting theorem (Lecture 4), $|W_i| = q^i$ out of $|\mathbb F_q^n| = q^n$ vectors. Adding $c_{i+1}$ preserves linear independence if and only if $c_{i+1} \notin W_i$ (as proved in Lecture 4). Regardless of the earlier choices, there are exactly $q^n - q^i$ valid choices for $c_{i+1}$. Multiplying across $i = 0, \ldots, n - 1$ yields $\prod_{i=0}^{n-1} (q^n - q^i)$. $\square$

:::

:::

:::theorem Lemma: Matrix Rank Dimension Bound and Product Inequality

For any matrices $A \in F^{m \times n}$ and $B \in F^{n \times p}$ over a field $F$, defining $\operatorname{rank}(A) = \dim(\operatorname{im}(T_A))$ for the linear map $T_A(x) = Ax$:
1. $\operatorname{rank}(A) \le \min(m, n)$.
2. $\operatorname{rank}(AB) \le \min\bigl(\operatorname{rank}(A), \operatorname{rank}(B)\bigr)$.

:::proof

**1. Dimension bound.** By rank–nullity on $T_A : F^n \to F^m$, $\operatorname{rank}(A) = n - \dim(\ker(T_A)) \le n$. Meanwhile $\operatorname{im}(T_A)$ is a subspace of $F^m$, so by L04 $\operatorname{rank}(A) \le \dim(F^m) = m$. Combining both gives $\operatorname{rank}(A) \le \min(m, n)$.

**2. Product rank inequality.** For any $y \in F^p$, $(AB)y = A(By) \in \operatorname{im}(T_A)$, so $\operatorname{im}(T_{AB}) \subseteq \operatorname{im}(T_A)$ and thus $\operatorname{rank}(AB) \le \operatorname{rank}(A)$. On the other hand, $T_{AB} = T_A|_{\operatorname{im}(T_B)} \circ T_B$, so $\operatorname{im}(T_{AB})$ is the image of the restricted linear map $T_A : \operatorname{im}(T_B) \to F^m$. Applying rank–nullity to that restriction yields $\operatorname{rank}(AB) = \dim(\operatorname{im}(T_B)) - \dim\bigl(\ker(T_A) \cap \operatorname{im}(T_B)\bigr) \le \dim(\operatorname{im}(T_B)) = \operatorname{rank}(B)$. Taking the minimum completes the proof. $\square$

:::

:::

Use the plane-map explorer to inspect how the kernel and image respond when a $2 \times 2$ transformation is invertible versus singular.`
  },

  'L06-bilinear-symplectic-forms': {
    theory: String.raw`### Bilinearity

Bilinear forms compare pairs of vectors in a coordinate-independent way. Separating nondegeneracy from the alternating condition clarifies symplectic geometry over both real and finite fields.

:::definition Bilinear Form, Radical, and Nondegeneracy

Let $V$ be a vector space over a field $F$. A **bilinear form** on $V$ is a map $B : V \times V \to F$ that is linear in each argument separately: for all $u, u', v, v' \in V$ and $a, b \in F$,

$$
B(au + bu', v) = aB(u, v) + bB(u', v), \qquad B(u, av + bv') = aB(u, v) + bB(u, v').
$$

Relative to a finite basis $\mathcal B = (e_1, \ldots, e_m)$ of $V$, the **coordinate matrix** $J \in F^{m \times m}$ has entries $J_{ij} = B(e_i, e_j)$, so that $B(u, v) = [u]_{\mathcal B}^T J [v]_{\mathcal B}$.

The **radical** of $B$ is $\operatorname{rad}(B) = \{u \in V : B(u, v) = 0 \;\forall\, v \in V\}$, and $B$ is **nondegenerate** if $\operatorname{rad}(B) = \{0\}$.

:::

When $V$ is finite-dimensional, nondegeneracy is equivalent to invertibility of the coordinate matrix $J$: indeed, the map $\Phi : V \to F^m$ given by $\Phi(u) = (B(u, e_1), \ldots, B(u, e_m))^T = J^T [u]_{\mathcal B}$ is linear with $\ker(\Phi) = \operatorname{rad}(B)$. By Lecture 5, since $\dim(V) = \dim(F^m) = m$, $\operatorname{rad}(B) = \{0\}$ holds if and only if $J^T$ is invertible, which is equivalent to $J$ being invertible (as $(A B)^T = B^T A^T$).

### Alternating forms

Symplectic geometry pairs nondegeneracy with vanishing self-pairings.

:::definition Alternating Form, Symplectic Form, and $B$-Orthogonal Complement

A bilinear form $B : V \times V \to F$ is:
- **alternating** if $B(v, v) = 0$ for every $v \in V$;
- **symplectic** if it is both alternating and nondegenerate.

Given a subspace $W \subseteq V$, its **$B$-orthogonal complement** is $W^\perp = \{w \in V : B(w, u) = 0 \;\forall\, u \in W\}$.

:::

Over fields of characteristic different from $2$, alternating and skew-symmetric forms coincide, whereas in characteristic $2$ the diagonal condition $B(v, v) = 0$ is strictly stronger than $B(u, v) = -B(v, u)$.

:::theorem Skew-Symmetry of Alternating Forms

Every alternating bilinear form $B : V \times V \to F$ is skew-symmetric: $B(u, v) = -B(v, u)$ for all $u, v \in V$. Conversely, a skew-symmetric bilinear form is alternating whenever $\operatorname{char}(F) \ne 2$, whereas in $\operatorname{char}(F) = 2$ skew-symmetry coincides with symmetry and does not imply alternation.

:::proof

For any $u, v \in V$, bilinearity and $B(x, x) = 0$ yield

$$
0 = B(u + v, u + v) = B(u, u) + B(u, v) + B(v, u) + B(v, v) = B(u, v) + B(v, u),
$$

whence $B(u, v) = -B(v, u)$.

Conversely, assume $B(u, v) = -B(v, u)$ for all $u, v \in V$. Setting $u = v$ gives $B(v, v) = -B(v, v)$, so $(1 + 1)B(v, v) = 0$. If $\operatorname{char}(F) \ne 2$, then $1 + 1 \ne 0$ is invertible in $F$, forcing $B(v, v) = 0$. If $\operatorname{char}(F) = 2$, then $-1 = 1$, so skew-symmetry reduces to $B(u, v) = B(v, u)$; for example, on $\mathbb F_2$ the bilinear form $B(x, y) = xy$ satisfies $B(x, y) = B(y, x)$ yet $B(1, 1) = 1 \ne 0$. $\square$

:::

:::

Every finite-dimensional symplectic vector space decomposes orthogonally into hyperbolic planes, forcing its dimension to be even and putting $B$ into standard block form.

:::theorem Existence of a Symplectic Basis and Even Dimension

Let $V$ be a finite-dimensional vector space over a field $F$ equipped with a symplectic form $B$. Then $\dim(V) = 2n$ is even, and $V$ admits a **symplectic basis** $(e_1, \ldots, e_n, f_1, \ldots, f_n)$ satisfying

$$
B(e_i, e_j) = 0, \qquad B(f_i, f_j) = 0, \qquad B(e_i, f_j) = \delta_{ij} \qquad (1 \le i, j \le n).
$$

In this basis, $B$ has the coordinate matrix

$$
J = \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix}.
$$

:::proof

We argue by strong induction on $m = \dim(V)$. If $m = 0$, $V = \{0\}$ has $n = 0$ and the empty basis satisfies the claim vacuously.

Now assume $m \ge 1$ and choose a nonzero vector $e_1 \in V$. Since $B$ is nondegenerate, $e_1 \notin \operatorname{rad}(B)$, so there exists $v \in V$ with $c = B(e_1, v) \ne 0$. Setting $f_1 = c^{-1} v$ gives $B(e_1, f_1) = 1$, while alternation gives $B(e_1, e_1) = B(f_1, f_1) = 0$ and $B(f_1, e_1) = -1$. The vectors $e_1$ and $f_1$ are linearly independent: if $\alpha e_1 + \beta f_1 = 0$, pairing with $f_1$ gives $\alpha B(e_1, f_1) = \alpha = 0$, and pairing with $e_1$ gives $\beta B(f_1, e_1) = -\beta = 0$. In particular, $m \ge 2$.

Let $H = \operatorname{span}(e_1, f_1)$ and $H^\perp = \{w \in V : B(w, e_1) = B(w, f_1) = 0\}$. We show that $V = H + H^\perp$ and $H \cap H^\perp = \{0\}$:
- For any $x \in V$, set $h = B(x, f_1)e_1 - B(x, e_1)f_1 \in H$ and $w = x - h$. Direct bilinearity gives

$$
B(w, e_1) = B(x, e_1) - B(x, f_1)B(e_1, e_1) + B(x, e_1)B(f_1, e_1) = B(x, e_1) - B(x, e_1) = 0,
$$

and $B(w, f_1) = B(x, f_1) - B(x, f_1)B(e_1, f_1) + B(x, e_1)B(f_1, f_1) = 0$, so $w \in H^\perp$ and $x = h + w$.
- If $z = \alpha e_1 + \beta f_1 \in H \cap H^\perp$, then $0 = B(z, f_1) = \alpha$ and $0 = B(z, e_1) = -\beta$, so $z = 0$.

By the sum-of-subspaces dimension formula (Lecture 4), $\dim(H^\perp) = \dim(V) - \dim(H) = m - 2$. Moreover, the restriction $B|_{H^\perp}$ is alternating (inherited from $B$) and nondegenerate on $H^\perp$: if $u \in H^\perp$ satisfies $B(u, w) = 0$ for all $w \in H^\perp$, then for every $x = h + w \in H + H^\perp = V$ we have $B(u, x) = B(u, h) + B(u, w) = 0$, whence $u \in \operatorname{rad}(B) = \{0\}$.

By the induction hypothesis applied to $(H^\perp, B|_{H^\perp})$, $\dim(H^\perp) = 2(n - 1)$ is even (so $m = 2n$) and $H^\perp$ admits a symplectic basis $(e_2, \ldots, e_n, f_2, \ldots, f_n)$. Combining $(e_1, e_2, \ldots, e_n, f_1, f_2, \ldots, f_n)$ spans $H + H^\perp = V$ with $2n = \dim(V)$ vectors, hence forms a basis of $V$ (otherwise, if dependent, removing a dependent vector would span $V$ with fewer than $\dim(V)$ vectors, contradicting Lecture 4). Because $e_1, f_1 \in H$ are $B$-orthogonal to all $e_j, f_j \in H^\perp$ ($j \ge 2$), all required pairings hold, and evaluating $B$ on the ordered basis produces $J = \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix}$. $\square$

:::

:::

:::theorem Lemma: Symplectic Orthogonal Complement Dimension and Isotropic Bound

Let $(V, B)$ be a finite-dimensional symplectic vector space over a field $F$, and let $W \subseteq V$ be any subspace. Then:
1. $\dim(W) + \dim(W^\perp) = \dim(V)$.
2. If $W$ is **isotropic** ($B(u, v) = 0$ for all $u, v \in W$, equivalently $W \subseteq W^\perp$), then $\dim(W) \le \frac{1}{2}\dim(V)$.

:::proof

**1. Orthogonal complement dimension.** Let $V^\ast$ and $W^\ast$ denote the dual vector spaces of linear functionals $V \to F$ and $W \to F$ ($\dim V^\ast = \dim V$ and $\dim W^\ast = \dim W$ by dual coordinate bases from L04–L05). Define the linear map $\Theta_W : V \to W^\ast$ sending $v \in V$ to the restricted functional $\Theta_W(v)(w) = B(v, w)$ for $w \in W$. By definition of $W^\perp$, $v \in \ker(\Theta_W)$ iff $B(v, w) = 0$ for all $w \in W$, so $\ker(\Theta_W) = W^\perp$.

To prove $\Theta_W$ is surjective onto $W^\ast$, first observe that the full pairing map $\Theta_V : V \to V^\ast$ has $\ker(\Theta_V) = \operatorname{rad}(B) = \{0\}$ (by nondegeneracy of $B$); since $\dim V = \dim V^\ast < \infty$, $\Theta_V$ is bijective by L05. Next, given any $\varphi \in W^\ast$, extend a basis $(w_1, \dots, w_k)$ of $W$ to a basis $(w_1, \dots, w_k, u_1, \dots, u_r)$ of $V$ (L04) and extend $\varphi$ to $\tilde{\varphi} \in V^\ast$ by setting $\tilde{\varphi}(u_j) = 0$. Since $\Theta_V$ is surjective, there exists $v \in V$ with $\Theta_V(v) = \tilde{\varphi}$, whence $\Theta_W(v) = \tilde{\varphi}|_W = \varphi$. Thus $\operatorname{im}(\Theta_W) = W^\ast$, and rank–nullity (L05) yields

$$
\dim(W^\perp) + \dim(W) = \dim\ker(\Theta_W) + \dim\operatorname{im}(\Theta_W) = \dim(V).
$$

**2. Isotropic dimension bound.** If $W$ is isotropic, then every $u \in W$ satisfies $B(u, w) = 0$ for all $w \in W$, meaning $W \subseteq W^\perp$ and hence $\dim(W) \le \dim(W^\perp)$. Adding $\dim(W)$ to both sides gives $2\dim(W) \le \dim(W) + \dim(W^\perp) = \dim(V)$, so $\dim(W) \le \frac{1}{2}\dim(V)$. $\square$

:::

:::

In the coordinate diagram, note how the block structure of $J$ pairs each $e_i$ exclusively with $f_i$ while leaving every other pair orthogonal.`
  },

  'L07-symplectic-group-sp2n': {
    theory: String.raw`### Preservation law

In a symplectic basis (Lecture 6), a symplectic form on $F^{2n}$ is given by $B(u, v) = u^T J v$, where $J$ is an invertible alternating matrix—canonically $J = \begin{pmatrix} 0 & I_n \\ -I_n & 0 \end{pmatrix}$. The symplectic group consists of the linear transformations that preserve this pairing.

:::definition The Symplectic Group $\operatorname{Sp}(2n, F)$

Let $J \in \operatorname{GL}(2n, F)$ be a nondegenerate alternating matrix over a field $F$. The **symplectic group** is

$$
\operatorname{Sp}(2n, F) = \{M \in \operatorname{GL}(2n, F) : M^T J M = J\}.
$$

:::

The matrix equation $M^T J M = J$ characterizes form-preserving maps, automatically forces invertibility, and closes $\operatorname{Sp}(2n, F)$ into a subgroup of $\operatorname{GL}(2n, F)$.

:::theorem Symplectic Preservation Criterion and Group Structure

Let $B(u, v) = u^T J v$ on $F^{2n}$ with $J \in \operatorname{GL}(2n, F)$ nondegenerate and alternating.
1. A matrix $M \in F^{2n \times 2n}$ satisfies $B(Mu, Mv) = B(u, v)$ for all $u, v \in F^{2n}$ if and only if $M^T J M = J$. Any such $M$ is automatically invertible with $M^{-1} = J^{-1} M^T J$.
2. $\operatorname{Sp}(2n, F)$ is a group under matrix multiplication.

:::proof

**1. Coordinate preservation and automatic invertibility.** For all $u, v \in F^{2n}$,

$$
B(Mu, Mv) = (Mu)^T J (Mv) = u^T (M^T J M) v.
$$

If $M^T J M = J$, then $B(Mu, Mv) = u^T J v = B(u, v)$. Conversely, if $B(Mu, Mv) = B(u, v)$ for all $u, v$, evaluating on the standard basis vectors $u = \mathbf e_i$, $v = \mathbf e_j$ equates the $(i, j)$-entries of $M^T J M$ and $J$, giving $M^T J M = J$.

Suppose $M^T J M = J$. Multiplying on the left by $J^{-1}$ gives $(J^{-1} M^T J) M = I_{2n}$. If $Mx = 0$, multiplying on the left by $J^{-1} M^T J$ yields $x = 0$, so $M$ has trivial kernel and is invertible by Lecture 5, with $M^{-1} = J^{-1} M^T J$.

**2. Group axioms.** Matrix multiplication is associative, and $I_{2n}^T J I_{2n} = J$, so $I_{2n} \in \operatorname{Sp}(2n, F)$. If $M, N \in \operatorname{Sp}(2n, F)$, then $MN \in \operatorname{GL}(2n, F)$ and

$$
(MN)^T J (MN) = N^T (M^T J M) N = N^T J N = J,
$$

so $MN \in \operatorname{Sp}(2n, F)$. Finally, for $M \in \operatorname{Sp}(2n, F)$, multiplying $M^T J M = J$ on the left by $(M^{-1})^T$ and on the right by $M^{-1}$ gives $J = (M^{-1})^T J M^{-1}$, so $M^{-1} \in \operatorname{Sp}(2n, F)$. $\square$

:::

:::

### Symplectic planes

In dimension two, preserving the standard symplectic form reduces completely to having determinant one, whereas in higher even dimensions $2n \ge 4$ preserving volume is strictly weaker than preserving the symplectic form.

:::theorem Characterization of $\operatorname{Sp}(2, F)$ and Failure of Determinant Sufficiency for $2n \ge 4$

Let $F$ be any field.
1. For $n = 1$ and $J = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$, every $2 \times 2$ matrix $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in F^{2 \times 2}$ satisfies $M^T J M = (\det M) J$. Consequently,

$$
\operatorname{Sp}(2, F) = \operatorname{SL}(2, F) = \{M \in F^{2 \times 2} : \det M = 1\}.
$$

2. For every $n \ge 2$, there exist matrices $M \in \operatorname{GL}(2n, F)$ with $\det M = 1$ such that $M \notin \operatorname{Sp}(2n, F)$.

:::proof

**1. Dimension two.** Direct matrix multiplication yields

$$
M^T J M = \begin{pmatrix} a & c \\ b & d \end{pmatrix} \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} -c & a \\ -d & b \end{pmatrix} \begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} 0 & ad - bc \\ -(ad - bc) & 0 \end{pmatrix} = (\det M) J.
$$

Comparing the $(1, 2)$-entries shows $M^T J M = J$ if and only if $\det M = 1$ (which also ensures $M \in \operatorname{GL}(2, F)$ by part 1 of the previous theorem, with $M^{-1} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$).

**2. Higher even dimensions ($n \ge 2$).** In the symplectic basis $(e_1, \ldots, e_n, f_1, \ldots, f_n)$ of Lecture 6, define $M$ by

$$
M e_1 = e_2, \qquad M e_2 = -e_1, \qquad M e_j = e_j \quad (j \ge 3), \qquad M f_k = f_k \quad (1 \le k \le n).
$$

On $\operatorname{span}(e_1, e_2)$ the matrix block is $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ of determinant $1$, and on all remaining basis vectors $M$ acts as the identity, so $\det M = 1$ over every field $F$ (over $\mathbb F_2$, $-1 = 1$, so $M$ simply swaps $e_1$ and $e_2$). However,

$$
B(M e_1, M f_1) = B(e_2, f_1) = 0 \ne 1 = B(e_1, f_1),
$$

so $M \notin \operatorname{Sp}(2n, F)$. $\square$

:::

:::

More generally, because $M^T J M$ is alternating whenever $J$ is alternating, the matrix equation $M^T J M = J$ imposes $n(2n - 1)$ quadratic equations on the entries of $M$, reducing to the single determinant equation only when $n = 1$.`
  },

  'L08-eigenvalues-without-diagonalization': {
    theory: String.raw`### Eigenvalues and characteristic polynomials

Not every square matrix can be diagonalized, even over an algebraically closed field. Nevertheless, eigenvalues, characteristic polynomials, traces, determinants, and minimal polynomials still constrain the action of a linear operator.

:::definition Eigenvalue, Eigenvector, and Characteristic Polynomial

Let $A \in F^{n \times n}$ be a square matrix over a field $F$. A scalar $\lambda \in F$ is an **eigenvalue** of $A$ if there exists a nonzero vector $v \in F^n \setminus \{0\}$ such that $Av = \lambda v$; any such $v$ is an **eigenvector** for $\lambda$, and $E_\lambda = \ker(\lambda I - A)$ is the corresponding **eigenspace**.

The **characteristic polynomial** of $A$ is

$$
p_A(t) = \det(tI - A) \in F[t],
$$

a monic polynomial of degree $n$ in the indeterminate $t$. The **algebraic multiplicity** of $\lambda \in F$ is its multiplicity as a root of $p_A(t)$.

:::

The characteristic polynomial detects every eigenvalue inside the base field $F$, though its roots may only appear after extending $F$.

:::theorem Eigenvalue Criterion via the Characteristic Polynomial

For $A \in F^{n \times n}$ and $\lambda \in F$, $\lambda$ is an eigenvalue of $A$ if and only if $p_A(\lambda) = \det(\lambda I - A) = 0$.

:::proof

By definition, $\lambda$ is an eigenvalue of $A$ if and only if $(\lambda I - A)v = 0$ has a nonzero solution $v \in F^n \setminus \{0\}$, which means $\ker(\lambda I - A) \ne \{0\}$. By Lecture 5, an $n \times n$ matrix has a nontrivial kernel if and only if it is not invertible, which holds if and only if $\det(\lambda I - A) = 0$, i.e., $p_A(\lambda) = 0$. $\square$

:::

:::

### Similarity invariants

Matrices $A, B \in F^{n \times n}$ are **similar** if $B = P^{-1}AP$ for some $P \in \mathrm{GL}(n, F)$—equivalently, they represent the same linear endomorphism of $F^n$ in two choices of basis (Lecture 5). Similarity preserves the characteristic polynomial, determinant, and trace $\operatorname{tr}(A) = \sum_{i=1}^n A_{ii}$.

:::definition Minimal Polynomial

For $A \in F^{n \times n}$, the **minimal polynomial** $m_A(t) \in F[t]$ is the unique monic polynomial of least positive degree satisfying $m_A(A) = 0$.

:::

Existence of a nonzero annihilating polynomial follows from Lecture 4: the vector space $F^{n \times n}$ has dimension $n^2$, so the $n^2 + 1$ matrices $I, A, A^2, \ldots, A^{n^2}$ are linearly dependent. Dividing a minimal-degree nonzero annihilating polynomial by its leading coefficient gives a monic $m_A(t)$, and uniqueness holds because if $m_1, m_2$ were two distinct monic annihilators of minimal degree, $m_1 - m_2$ would be a nonzero annihilator of strictly smaller degree.

:::theorem Similarity Invariance of $p_A$, $\det$, $\operatorname{tr}$, and $m_A$

If $B = P^{-1}AP$ with $A \in F^{n \times n}$ and $P \in \mathrm{GL}(n, F)$, then

$$
p_B(t) = p_A(t), \qquad \det(B) = \det(A), \qquad \operatorname{tr}(B) = \operatorname{tr}(A), \qquad m_B(t) = m_A(t).
$$

Moreover, expanding $p_A(t) = t^n - \operatorname{tr}(A)t^{n-1} + \cdots + (-1)^n \det(A)$ shows that over any field extension where $p_A(t) = \prod_{i=1}^n (t - \lambda_i)$ splits, $\operatorname{tr}(A) = \sum_{i=1}^n \lambda_i$ and $\det(A) = \prod_{i=1}^n \lambda_i$, counted with algebraic multiplicity.

:::proof

**Characteristic polynomial and determinant.** Using $tI = P^{-1}(tI)P$ and multiplicativity of the determinant,

$$
p_B(t) = \det(tI - P^{-1}AP) = \det\bigl(P^{-1}(tI - A)P\bigr) = \det(P^{-1})\det(tI - A)\det(P) = \det(tI - A) = p_A(t),
$$

since $\det(P^{-1})\det(P) = \det(I) = 1$. Evaluating $p_B(0) = p_A(0)$ gives $(-1)^n \det(B) = (-1)^n \det(A)$, so $\det(B) = \det(A)$.

**Trace.** First observe that for any $X, Y \in F^{n \times n}$,

$$
\operatorname{tr}(XY) = \sum_{i=1}^n (XY)_{ii} = \sum_{i=1}^n \sum_{j=1}^n X_{ij} Y_{ji} = \sum_{j=1}^n \sum_{i=1}^n Y_{ji} X_{ij} = \operatorname{tr}(YX).
$$

Applying this with $X = P^{-1}A$ and $Y = P$ yields $\operatorname{tr}(B) = \operatorname{tr}((P^{-1}A)P) = \operatorname{tr}(P(P^{-1}A)) = \operatorname{tr}(A)$.

**Minimal polynomial.** For every polynomial $f(t) = \sum_{k=0}^d c_k t^k \in F[t]$, we have $f(P^{-1}AP) = P^{-1}f(A)P$, so $f(B) = 0$ if and only if $f(A) = 0$. Hence $B$ and $A$ have the same minimal polynomial.

**Trace and determinant from roots.** In the Leibniz expansion $p_A(t) = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^n (t\delta_{i,\sigma(i)} - A_{i,\sigma(i)})$, every non-identity permutation $\sigma \ne \operatorname{id}$ fixes at most $n - 2$ indices and thus contributes degree at most $n - 2$ in $t$. The leading terms $t^n$ and $t^{n-1}$ come solely from $\sigma = \operatorname{id}$, namely $\prod_{i=1}^n (t - A_{ii}) = t^n - \operatorname{tr}(A)t^{n-1} + \cdots$, while the constant term is $p_A(0) = \det(-A) = (-1)^n\det(A)$. Equating coefficients with $\prod_{i=1}^n (t - \lambda_i) = t^n - (\sum_{i=1}^n \lambda_i)t^{n-1} + \cdots + (-1)^n \prod_{i=1}^n \lambda_i$ gives both identities without integer division. $\square$

:::

:::

Equal characteristic polynomials, traces, and determinants do not guarantee similarity. The minimal polynomial resolves whether a matrix is diagonalizable over $F$.

:::theorem Minimal-Polynomial Criterion for Diagonalizability

A matrix $A \in F^{n \times n}$ is diagonalizable over $F$ (similar to a diagonal matrix in $F^{n \times n}$, equivalently $F^n$ admits a basis of eigenvectors of $A$) if and only if its minimal polynomial $m_A(t)$ splits into distinct linear factors over $F$:

$$
m_A(t) = \prod_{j=1}^r (t - \lambda_j) \qquad \text{with distinct } \lambda_1, \ldots, \lambda_r \in F.
$$

:::proof

**Forward direction.** Suppose $F^n$ has a basis $(v_1, \ldots, v_n)$ of eigenvectors of $A$, and let $\{\lambda_1, \ldots, \lambda_r\} \subseteq F$ be the set of distinct eigenvalues occurring on this basis. Define $q(t) = \prod_{j=1}^r (t - \lambda_j)$. For each basis vector $v_k$ with $Av_k = \lambda_j v_k$, the factor $(A - \lambda_j I)$ annihilates $v_k$, and since factors $(A - \lambda_s I)$ commute, $q(A)v_k = 0$. Since $(v_1, \ldots, v_n)$ spans $F^n$, $q(A) = 0$. Dividing $q(t)$ by the monic polynomial $m_A(t)$ in $F[t]$ gives $q(t) = s(t)m_A(t) + r(t)$ with $\deg(r) < \deg(m_A)$. Then $r(A) = q(A) - s(A)m_A(A) = 0$, forcing $r(t) = 0$ by minimality of $\deg(m_A)$. Hence $m_A(t)$ divides $q(t)$ and must split into distinct linear factors over $F$ (and every $\lambda_j$ appears, since omitting $(t - \lambda_j)$ would fail to annihilate an eigenvector with eigenvalue $\lambda_j$).

**Reverse direction.** Suppose $m_A(t) = \prod_{j=1}^r (t - \lambda_j)$ with distinct scalars $\lambda_1, \ldots, \lambda_r \in F$. Define the Lagrange polynomials

$$
L_j(t) = \prod_{\substack{1 \le s \le r \\ s \ne j}} \frac{t - \lambda_s}{\lambda_j - \lambda_s} \in F[t] \qquad (1 \le j \le r),
$$

which are well-defined because $\lambda_j - \lambda_s \ne 0$ for $s \ne j$. Note that $L_j(\lambda_k) = \delta_{jk}$. Thus $P(t) = \sum_{j=1}^r L_j(t) - 1$ has degree at most $r - 1$ yet vanishes at the $r$ distinct points $\lambda_1, \ldots, \lambda_r$, so $P(t) \equiv 0$, i.e., $\sum_{j=1}^r L_j(t) = 1$.

Substituting $A$ gives $\sum_{j=1}^r L_j(A) = I$, so every $v \in F^n$ decomposes as $v = \sum_{j=1}^r v_j$ with $v_j = L_j(A)v$. Because $(t - \lambda_j)L_j(t)$ is a scalar multiple of $m_A(t)$, we have $(A - \lambda_j I)v_j = (A - \lambda_j I)L_j(A)v = 0$, so $v_j \in E_{\lambda_j} = \ker(A - \lambda_j I)$. Hence $F^n = E_{\lambda_1} + \cdots + E_{\lambda_r}$.

Finally, let $\mathcal B_j$ be a basis of $E_{\lambda_j}$ for each $j$. Their union spans $F^n$. To check linear independence, suppose $\sum_{j=1}^r w_j = 0$ with $w_j \in E_{\lambda_j}$. Since $Aw_j = \lambda_j w_j$, applying $L_k(A)$ gives $L_k(A)w_j = L_k(\lambda_j)w_j = \delta_{kj}w_j$, so

$$
0 = L_k(A)\left(\sum_{j=1}^r w_j\right) = w_k
$$

for every $k$. Thus $\bigcup_{j=1}^r \mathcal B_j$ is an eigenbasis of $F^n$, so $A$ is diagonalizable over $F$. $\square$

:::

:::

In positive characteristic, identities that divide by integers (such as reconstructing invariants from Newton sums of traces) require care, whereas the minimal-polynomial criterion above holds verbatim over every field.`
  },

  'L09-complex-inner-products-hilbert': {
    theory: String.raw`### Complex inner products

Inner products add geometric structure—lengths, angles, and orthogonal projections—to vector spaces over $\mathbb R$ or $\mathbb C$. Following standard mathematical-physics convention for Hermitian sesquilinear forms, we take the inner product to be conjugate-linear in its first argument and linear in its second.

:::definition Complex Inner Product, Norm, and Adjoint

Let $V$ be a vector space over $\mathbb C$. A **complex inner product** on $V$ is a map $\langle \cdot, \cdot \rangle : V \times V \to \mathbb C$ satisfying for all $u, v, w \in V$ and $a, b \in \mathbb C$:
1. **Linearity in the second argument:** $\langle u, av + bw \rangle = a\langle u, v \rangle + b\langle u, w \rangle$.
2. **Conjugate symmetry:** $\langle u, v \rangle = \overline{\langle v, u \rangle}$ (which implies conjugate-linearity in the first argument: $\langle au + bw, v \rangle = \overline{a}\langle u, v \rangle + \overline{b}\langle w, v \rangle$).
3. **Positive definiteness:** $\langle v, v \rangle \in \mathbb R$ with $\langle v, v \rangle \ge 0$, and $\langle v, v \rangle = 0$ if and only if $v = 0$.

The induced **norm** is $\|v\| = \sqrt{\langle v, v \rangle}$. On $\mathbb C^n$, the standard inner product is $\langle u, v \rangle = u^\dagger v = \sum_{i=1}^n \overline{u_i} v_i$. In Dirac notation, a **ket** $\lvert v \rangle$ denotes a column vector $v \in \mathbb C^n$, its **bra** $\langle v \rvert = v^\dagger$ is the conjugate-transpose row vector, and $\langle u \vert v \rangle = \langle u, v \rangle$. For a linear operator $A : V \to V$ on a finite-dimensional inner product space, its **adjoint** $A^\dagger$ satisfies $\langle u, Av \rangle = \langle A^\dagger u, v \rangle$ for all $u, v \in V$ (in an orthonormal basis, $(A^\dagger)_{ij} = \overline{A_{ji}}$).

:::

Without complex conjugation in the first slot, a complex bilinear form such as $\sum_i u_i v_i$ fails positivity (for instance, $(1, i) \cdot (1, i) = 0$). Positivity yields the Cauchy–Schwarz inequality and triangle inequality.

:::theorem Cauchy–Schwarz and Triangle Inequalities

For all vectors $u, v$ in a complex inner product space $V$:
1. $|\langle u, v \rangle| \le \|u\|\,\|v\|$, with equality if and only if $u$ and $v$ are linearly dependent.
2. $\|u + v\| \le \|u\| + \|v\|$.

:::proof

**1. Cauchy–Schwarz.** If $u = 0$, then $\langle 0, v \rangle = 0 = \|0\|\,\|v\|$ and $\{0, v\}$ is linearly dependent. Now suppose $u \ne 0$, so $\|u\| > 0$, and set

$$
w = v - \frac{\langle u, v \rangle}{\|u\|^2} u.
$$

Linearity in the second slot gives

$$
\langle u, w \rangle = \langle u, v \rangle - \frac{\langle u, v \rangle}{\|u\|^2} \langle u, u \rangle = \langle u, v \rangle - \langle u, v \rangle = 0,
$$

and conjugate symmetry gives $\langle w, u \rangle = 0$. Expanding $\|v\|^2 = \left\langle \frac{\langle u, v \rangle}{\|u\|^2} u + w,\; \frac{\langle u, v \rangle}{\|u\|^2} u + w \right\rangle$ eliminates the cross terms and leaves

$$
\|v\|^2 = \frac{|\langle u, v \rangle|^2}{\|u\|^4} \|u\|^2 + \|w\|^2 = \frac{|\langle u, v \rangle|^2}{\|u\|^2} + \|w\|^2.
$$

Since $\|w\|^2 \ge 0$, multiplying by $\|u\|^2 > 0$ gives $|\langle u, v \rangle|^2 \le \|u\|^2 \|v\|^2$, and taking non-negative square roots establishes $|\langle u, v \rangle| \le \|u\|\,\|v\|$. Equality holds if and only if $\|w\|^2 = 0$, i.e., $v = \frac{\langle u, v \rangle}{\|u\|^2} u$, which (for $u \ne 0$) holds if and only if $u$ and $v$ are linearly dependent.

**2. Triangle inequality.** Expanding the squared norm and applying Cauchy–Schwarz to $\operatorname{Re}\langle u, v \rangle \le |\langle u, v \rangle|$ gives

$$
\|u + v\|^2 = \|u\|^2 + \langle u, v \rangle + \overline{\langle u, v \rangle} + \|v\|^2 = \|u\|^2 + 2\operatorname{Re}\langle u, v \rangle + \|v\|^2 \le \|u\|^2 + 2\|u\|\,\|v\| + \|v\|^2 = (\|u\| + \|v\|)^2.
$$

Taking non-negative square roots yields $\|u + v\| \le \|u\| + \|v\|$. $\square$

:::

:::

### Orthogonality and projections

Orthonormal bases diagonalize projections and allow any linearly independent list to be converted into an orthonormal frame.

:::definition Orthogonality, Orthonormal Sets, and Orthogonal Projection

Two vectors $u, v \in V$ are **orthogonal** if $\langle u, v \rangle = 0$. A list $(q_1, \ldots, q_k)$ is **orthonormal** if $\langle q_i, q_j \rangle = \delta_{ij}$ for all $1 \le i, j \le k$. The **orthogonal projection** of $v \in V$ onto $W = \operatorname{span}(q_1, \ldots, q_k)$ is

$$
P(v) = \sum_{i=1}^k q_i \langle q_i, v \rangle,
$$

which for unit $q$ in Dirac notation is the rank-one operator $\lvert q \rangle\langle q \rvert$.

:::

:::theorem Orthogonal Projection, Best Approximation, and Gram–Schmidt

Let $(q_1, \ldots, q_k)$ be an orthonormal list in $V$ and $W = \operatorname{span}(q_1, \ldots, q_k)$.
1. For every $v \in V$, the residual $r = v - P(v)$ is orthogonal to every $w \in W$, $\|v\|^2 = \|P(v)\|^2 + \|r\|^2$, and $P(v)$ is the unique closest vector in $W$ to $v$.
2. (**Gram–Schmidt.**) Given any linearly independent list $(v_1, \ldots, v_m)$ in $V$, the inductive construction

$$
w_j = v_j - \sum_{i=1}^{j-1} q_i \langle q_i, v_j \rangle, \qquad q_j = \frac{w_j}{\|w_j\|} \qquad (1 \le j \le m)
$$

is well-defined ($w_j \ne 0$ at every step) and produces an orthonormal list $(q_1, \ldots, q_m)$ with $\operatorname{span}(q_1, \ldots, q_j) = \operatorname{span}(v_1, \ldots, v_j)$ for every $1 \le j \le m$.

:::proof

**1. Projection and best approximation.** For each $1 \le j \le k$, orthonormality gives

$$
\langle q_j, r \rangle = \langle q_j, v \rangle - \sum_{i=1}^k \langle q_j, q_i \rangle \langle q_i, v \rangle = \langle q_j, v \rangle - \langle q_j, v \rangle = 0.
$$

By conjugate-linearity in the first argument, $\langle w, r \rangle = 0$ for all $w \in W$. In particular $\langle P(v), r \rangle = 0$, so $\|v\|^2 = \|P(v) + r\|^2 = \|P(v)\|^2 + \|r\|^2$. For any $w \in W$, since $P(v) - w \in W$ is orthogonal to $r = v - P(v)$,

$$
\|v - w\|^2 = \|(v - P(v)) + (P(v) - w)\|^2 = \|r\|^2 + \|P(v) - w\|^2 \ge \|r\|^2 = \|v - P(v)\|^2,
$$

with equality if and only if $w = P(v)$.

**2. Gram–Schmidt by induction on $j$.** For $j = 1$, $w_1 = v_1 \ne 0$ by linear independence, so $q_1 = v_1 / \|v_1\|$ has unit norm and spans $\operatorname{span}(v_1)$. Assume $1 < j \le m$ and $(q_1, \ldots, q_{j-1})$ is orthonormal with $\operatorname{span}(q_1, \ldots, q_{j-1}) = \operatorname{span}(v_1, \ldots, v_{j-1})$. By part 1, $w_j$ is orthogonal to $q_1, \ldots, q_{j-1}$. If $w_j = 0$, then $v_j \in \operatorname{span}(q_1, \ldots, q_{j-1}) = \operatorname{span}(v_1, \ldots, v_{j-1})$, contradicting linear independence of $(v_1, \ldots, v_m)$. Hence $w_j \ne 0$, so $q_j = w_j / \|w_j\|$ is defined, has unit norm, and remains orthogonal to $q_1, \ldots, q_{j-1}$. Because $q_j$ is a linear combination of $v_j, q_1, \ldots, q_{j-1}$ and $v_j = \|w_j\| q_j + \sum_{i=1}^{j-1} \langle q_i, v_j \rangle q_i$, we obtain $\operatorname{span}(q_1, \ldots, q_j) = \operatorname{span}(v_1, \ldots, v_j)$. $\square$

:::

:::

### Completeness

In finite dimensions, inner-product spaces automatically allow taking limits of Cauchy sequences; in infinite dimensions, completeness must be assumed explicitly. Inner products in this geometric sense use $\mathbb R$ or $\mathbb C$, not finite fields, which lack positivity and order.

:::definition Cauchy Sequence and Hilbert Space

A sequence $(v_k)_{k \ge 1}$ in an inner product space $V$ is **Cauchy** if for every $\varepsilon > 0$ there exists an index $N$ such that $\|v_j - v_k\| < \varepsilon$ for all $j, k \ge N$. A **Hilbert space** is an inner product space that is **complete** in its induced norm: every Cauchy sequence in $V$ converges to a limit in $V$.

:::

:::theorem Completeness of Finite-Dimensional Inner Product Spaces

Every finite-dimensional complex (or real) inner product space $V$ is a Hilbert space.

:::proof

If $\dim(V) = 0$, $V = \{0\}$ is trivially complete. Otherwise, apply Gram–Schmidt to a basis of $V$ to obtain an orthonormal basis $(q_1, \ldots, q_d)$ of $V$. For any $v = \sum_{j=1}^d c_j q_j \in V$, orthonormality gives $\|v\|^2 = \sum_{j=1}^d |c_j|^2$.

Let $(v^{(k)})_{k \ge 1}$ be a Cauchy sequence in $V$, expanded as $v^{(k)} = \sum_{j=1}^d c_j^{(k)} q_j$. For each coordinate $1 \le j \le d$ and all $k, \ell \ge 1$,

$$
|c_j^{(k)} - c_j^{(\ell)}| \le \sqrt{\sum_{i=1}^d |c_i^{(k)} - c_i^{(\ell)}|^2} = \|v^{(k)} - v^{(\ell)}\|.
$$

Hence each scalar sequence $(c_j^{(k)})_{k \ge 1}$ is Cauchy in $\mathbb C$ (or $\mathbb R$) and therefore converges to a scalar $c_j$. Setting $v = \sum_{j=1}^d c_j q_j \in V$, we obtain

$$
\|v^{(k)} - v\|^2 = \sum_{j=1}^d |c_j^{(k)} - c_j|^2 \longrightarrow 0 \qquad (k \to \infty),
$$

so $v^{(k)} \to v$ in $V$. $\square$

:::

:::

:::theorem Lemma: Parseval's Identity for Finite Orthonormal Bases

Let $(q_1, \dots, q_d)$ be an orthonormal basis of a finite-dimensional complex inner product space $V$. Then every $u, v \in V$ expand uniquely as $u = \sum_{j=1}^d \langle q_j, u \rangle q_j$ and $v = \sum_{j=1}^d \langle q_j, v \rangle q_j$, and satisfy **Parseval's identity**:

$$
\langle u, v \rangle = \sum_{j=1}^d \overline{\langle q_j, u \rangle} \, \langle q_j, v \rangle, \qquad \|v\|^2 = \sum_{j=1}^d |\langle q_j, v \rangle|^2.
$$

:::proof

Since $\operatorname{span}(q_1, \dots, q_d) = V$, every vector $v \in V$ equals its orthogonal projection onto $V$, so subtracting $P(v) = \sum_{j=1}^d \langle q_j, v \rangle q_j$ leaves residual $r = v - P(v)$ orthogonal to every $q_j$ and hence orthogonal to $V$ itself; in particular $\langle r, r \rangle = 0$, forcing $r = 0$ by positive definiteness and proving $v = \sum_{j=1}^d \langle q_j, v \rangle q_j$ (and similarly for $u$). Substituting both expansions into $\langle u, v \rangle$ and using sesquilinearity alongside $\langle q_i, q_j \rangle = \delta_{ij}$ gives

$$
\langle u, v \rangle = \sum_{i=1}^d \sum_{j=1}^d \overline{\langle q_i, u \rangle}\,\langle q_j, v \rangle\,\langle q_i, q_j \rangle = \sum_{j=1}^d \overline{\langle q_j, u \rangle}\,\langle q_j, v \rangle.
$$

Setting $u = v$ immediately yields $\|v\|^2 = \langle v, v \rangle = \sum_{j=1}^d |\langle q_j, v \rangle|^2$. $\square$

:::

:::

:::theorem Lemma: Finite-Dimensional Hermitian Spectral Theorem

Let $V$ be a finite-dimensional complex inner product space of dimension $d \ge 1$, and let $A : V \to V$ be a Hermitian operator ($\langle u, A v \rangle = \langle A u, v \rangle$ for all $u, v \in V$, i.e. $A = A^\dagger$). Then:
1. Every eigenvalue of $A$ is real, and eigenvectors corresponding to distinct eigenvalues are orthogonal.
2. $V$ admits an orthonormal basis $(e_1, \dots, e_d)$ consisting of eigenvectors of $A$: $A e_j = \lambda_j e_j$ with $\lambda_j \in \mathbb{R}$. If additionally $\langle v, A v \rangle \ge 0$ for all $v \in V$ (positive semidefinite), then $\lambda_j \ge 0$ for every $j$.

:::proof

**1. Reality and orthogonality.** If $A u = \lambda u$ with $u \ne 0$, then $\lambda \|u\|^2 = \langle u, A u \rangle = \langle A u, u \rangle = \overline{\lambda}\|u\|^2$; since $\|u\|^2 > 0$, $\lambda = \overline{\lambda} \in \mathbb{R}$ (and if $\langle u, A u \rangle \ge 0$, then $\lambda = \langle u, Au \rangle / \|u\|^2 \ge 0$). If $A u = \lambda u$ and $A w = \mu w$ with $\lambda \ne \mu$, then $\lambda \langle w, u \rangle = \langle w, Au \rangle = \langle Aw, u \rangle = \mu \langle w, u \rangle$, so $(\lambda - \mu)\langle w, u \rangle = 0$ and $\langle w, u \rangle = 0$.

**2. Existence of an orthonormal eigenbasis by induction on $d = \dim V$.** First verify that $A$ always has at least one eigenvector when $d \ge 1$: pick any nonzero vector $x \in V$. Since $\dim V = d$, the $d + 1$ vectors $x, Ax, \dots, A^d x$ are linearly dependent over $\mathbb{C}$ (L04), so $q(A)x = 0$ for some nonzero polynomial $q(t) \in \mathbb{C}[t]$ of degree $m \ge 1$. By the Fundamental Theorem of Algebra, $q(t) = c \prod_{r=1}^m (t - \mu_r)$ with $c \ne 0$ and $\mu_r \in \mathbb{C}$, so

$$
(A - \mu_1 I)\cdots(A - \mu_m I) x = 0.
$$

Not every factor $(A - \mu_r I)$ can be injective (otherwise the composition applied to $x \ne 0$ would remain nonzero). Hence $\ker(A - \mu_r I) \ne \{0\}$ for some $r$, yielding a unit eigenvector $e_1 \in V$ ($\|e_1\| = 1$) with $A e_1 = \lambda_1 e_1$ ($\lambda_1 = \mu_r \in \mathbb{R}$ by part 1).

If $d = 1$, $(e_1)$ is already an orthonormal eigenbasis. For $d > 1$, let $W = \{w \in V : \langle e_1, w \rangle = 0\} = (\operatorname{span}(e_1))^\perp$. By orthogonal projection, $V = \operatorname{span}(e_1) \oplus W$, so $\dim W = d - 1$ (L04). Moreover, $W$ is $A$-invariant: for every $w \in W$,

$$
\langle e_1, A w \rangle = \langle A e_1, w \rangle = \lambda_1 \langle e_1, w \rangle = 0 \implies A w \in W.
$$

Restricting $A$ to $W$ defines a Hermitian operator $A|_W : W \to W$. By the induction hypothesis, $W$ has an orthonormal eigenbasis $(e_2, \dots, e_d)$ of $A|_W$ (hence of $A$), and adjoining $e_1 \perp W$ produces an orthonormal eigenbasis $(e_1, e_2, \dots, e_d)$ of $V$. $\square$

:::

:::

Use the interactive projection practice to verify that subtracting the projection leaves an orthogonal residual.`
  },

  'L10-one-qubit-states-measurement': {
    theory: String.raw`### Normalize the amplitudes

A qubit lives in the two-dimensional complex Hilbert space $\mathbb C^2$ (Lecture 9). Relative phase between computational-basis components does not alter probabilities in the computational basis itself, yet becomes observable once we rotate to a superposition basis.

:::definition Pure Qubit State, Computational Basis, and Hadamard Basis

On $\mathbb C^2$, define the **computational basis** $\lvert 0 \rangle = (1, 0)^{\mathsf T}$ and $\lvert 1 \rangle = (0, 1)^{\mathsf T}$, and the **Hadamard basis**

$$
\lvert + \rangle = \frac{\lvert 0 \rangle + \lvert 1 \rangle}{\sqrt{2}}, \qquad \lvert - \rangle = \frac{\lvert 0 \rangle - \lvert 1 \rangle}{\sqrt{2}}.
$$

A **pure qubit state** is a unit vector $\lvert \psi \rangle = a\lvert 0 \rangle + b\lvert 1 \rangle \in \mathbb C^2$ satisfying the normalization condition

$$
\langle \psi \vert \psi \rangle = |a|^2 + |b|^2 = 1.
$$

Two unit vectors $\lvert \psi \rangle$ and $e^{i\theta}\lvert \psi \rangle$ ($\theta \in \mathbb R$) are said to differ by a **global phase**.

:::

The Hadamard gate $H$ maps $\lvert 0 \rangle \mapsto \lvert + \rangle$ and $\lvert 1 \rangle \mapsto \lvert - \rangle$, and the accompanying gate widget illustrates real-amplitude combinations generated from $\lvert 0 \rangle$.

### Project onto the outcome state

Projective measurement connects amplitudes in any orthonormal basis to outcome probabilities and post-measurement conditional states via the Born rule.

:::definition Rank-One Projective Measurement and the Born Rule

Let $\{\lvert u_0 \rangle, \lvert u_1 \rangle\}$ be an orthonormal basis of $\mathbb C^2$ and let $\lvert \psi \rangle \in \mathbb C^2$ be a pure qubit state. A **rank-one projective measurement** in this basis produces outcome $j \in \{0, 1\}$ with probability given by the **Born rule**,

$$
\Pr(j) = |\langle u_j \vert \psi \rangle|^2,
$$

and, conditioned on observing an outcome $j$ with $\Pr(j) > 0$, collapses the state onto the normalized projection

$$
\frac{\lvert u_j \rangle\langle u_j \vert \psi \rangle}{\|\lvert u_j \rangle\langle u_j \vert \psi \rangle\|} = \frac{\langle u_j \vert \psi \rangle}{|\langle u_j \vert \psi \rangle|} \lvert u_j \rangle,
$$

which agrees with $\lvert u_j \rangle$ up to a global phase.

:::

The Born rule guarantees valid probabilities in every orthonormal basis, proves that global phase is physically unobservable, and reveals how relative phase creates interference in another basis.

:::theorem Probability Conservation, Global Phase Invariance, and Basis Interference

Let $\lvert \psi \rangle = a\lvert 0 \rangle + b\lvert 1 \rangle \in \mathbb C^2$ satisfy $|a|^2 + |b|^2 = 1$.
1. For every orthonormal basis $\{\lvert u_0 \rangle, \lvert u_1 \rangle\}$ of $\mathbb C^2$, $\Pr(0) \ge 0$, $\Pr(1) \ge 0$, and $\Pr(0) + \Pr(1) = 1$.
2. Replacing $\lvert \psi \rangle$ by $e^{i\theta}\lvert \psi \rangle$ ($\theta \in \mathbb R$) leaves $\Pr(j)$ unchanged in every orthonormal basis.
3. In the computational basis, $\Pr(0) = |a|^2$ and $\Pr(1) = |b|^2$; in the Hadamard basis $\{\lvert + \rangle, \lvert - \rangle\}$,

$$
\Pr(+) = \frac{|a + b|^2}{2} = \frac{1}{2} + \operatorname{Re}(a^*b), \qquad \Pr(-) = \frac{|a - b|^2}{2} = \frac{1}{2} - \operatorname{Re}(a^*b).
$$

:::proof

**1. Probability conservation.** Clearly $|\langle u_j \vert \psi \rangle|^2 \ge 0$. Because $\{\lvert u_0 \rangle, \lvert u_1 \rangle\}$ is an orthonormal basis of $\mathbb C^2$, the orthogonal projection theorem of Lecture 9 expands $\lvert \psi \rangle$ identically as

$$
\lvert \psi \rangle = \lvert u_0 \rangle\langle u_0 \vert \psi \rangle + \lvert u_1 \rangle\langle u_1 \vert \psi \rangle.
$$

Computing the squared norm using $\langle u_0 \vert u_1 \rangle = 0$ and $\|u_0\| = \|u_1\| = 1$ yields

$$
1 = \|\psi\|^2 = |\langle u_0 \vert \psi \rangle|^2 + |\langle u_1 \vert \psi \rangle|^2 = \Pr(0) + \Pr(1).
$$

**2. Global phase invariance.** By linearity in the second argument of the inner product, $\langle u_j \vert (e^{i\theta}\psi) \rangle = e^{i\theta}\langle u_j \vert \psi \rangle$. Because $|e^{i\theta}| = 1$,

$$
|\langle u_j \vert (e^{i\theta}\psi) \rangle|^2 = |e^{i\theta}|^2 |\langle u_j \vert \psi \rangle|^2 = |\langle u_j \vert \psi \rangle|^2.
$$

**3. Computational and Hadamard basis probabilities.** In the computational basis, $\langle 0 \vert \psi \rangle = a$ and $\langle 1 \vert \psi \rangle = b$, giving $\Pr(0) = |a|^2$ and $\Pr(1) = |b|^2$. For the Hadamard basis, direct calculation gives $\langle \pm \vert \pm \rangle = (1 + 1)/2 = 1$ and $\langle + \vert - \rangle = (1 - 1)/2 = 0$, so $\{\lvert + \rangle, \lvert - \rangle\}$ is orthonormal. Taking inner products with $\langle \pm \rvert = (\langle 0 \rvert \pm \langle 1 \rvert)/\sqrt{2}$ gives

$$
\langle + \vert \psi \rangle = \frac{a + b}{\sqrt{2}}, \qquad \langle - \vert \psi \rangle = \frac{a - b}{\sqrt{2}}.
$$

Expanding $|a \pm b|^2 = (a^* \pm b^*)(a \pm b) = |a|^2 + |b|^2 \pm (a^*b + b^*a) = 1 \pm 2\operatorname{Re}(a^*b)$ gives

$$
\Pr(\pm) = \frac{|a \pm b|^2}{2} = \frac{1 \pm 2\operatorname{Re}(a^*b)}{2} = \frac{1}{2} \pm \operatorname{Re}(a^*b).
$$

Each outcome includes the interference term $\pm \operatorname{Re}(a^*b)$ with opposite sign. $\square$

:::

:::

Consequently, two states with identical computational-basis statistics (such as $\lvert + \rangle$ and $\lvert - \rangle$) can produce completely opposite probabilities in a rotated measurement basis.`
  },

  'L11-unitary-operators-quantum-gates': {
    theory: String.raw`### Orthonormal columns preserve inner products

Quantum gates are linear operators on complex Hilbert space that preserve normalization and inner products (Lectures 9 and 10), ensuring that probabilities remain conserved and every gate operation is reversible.

:::definition Unitary Operator

A square complex matrix $U \in \mathbb C^{d \times d}$ is **unitary** if $U^\dagger U = I$, where $U^\dagger$ is the conjugate transpose of $U$.

:::

Unitarity, orthonormality of columns, inner-product preservation, and invertibility via the adjoint are all equivalent.

:::theorem Equivalence of Unitarity, Orthonormal Columns, and Inner-Product Preservation

Let $U \in \mathbb C^{d \times d}$ have columns $u_1, \ldots, u_d \in \mathbb C^d$. The following four conditions are equivalent:
1. $U$ is unitary ($U^\dagger U = I$).
2. The columns $(u_1, \ldots, u_d)$ form an orthonormal basis of $\mathbb C^d$.
3. $U$ preserves inner products: $\langle Uv \vert Uw \rangle = \langle v \vert w \rangle$ for all $v, w \in \mathbb C^d$ (in particular, $\|Uv\| = \|v\|$, so unit states map to unit states).
4. $U$ is invertible with $U^{-1} = U^\dagger$ (in particular, $U U^\dagger = I$).

:::proof

**(1) $\iff$ (2).** The $(j, k)$-entry of $U^\dagger U$ is the product of the $j$th row $u_j^\dagger$ of $U^\dagger$ and the $k$th column $u_k$ of $U$, namely $\langle u_j \vert u_k \rangle$. Thus $U^\dagger U = I$ if and only if $\langle u_j \vert u_k \rangle = \delta_{jk}$ for all $1 \le j, k \le d$. An orthonormal list of $d$ vectors is automatically linearly independent (if $\sum_{k=1}^d c_k u_k = 0$, taking the inner product with $u_j$ yields $c_j = 0$) and hence a basis of the $d$-dimensional space $\mathbb C^d$ (Lecture 4 and Lecture 5).

**(1) $\implies$ (3).** Using $(Uv)^\dagger = v^\dagger U^\dagger$, for all $v, w \in \mathbb C^d$,

$$
\langle Uv \vert Uw \rangle = (Uv)^\dagger (Uw) = v^\dagger (U^\dagger U) w = v^\dagger I w = v^\dagger w = \langle v \vert w \rangle.
$$

Setting $v = w$ gives $\|Uv\|^2 = \|v\|^2$.

**(3) $\implies$ (1).** Evaluating $\langle U\mathbf e_j \vert U\mathbf e_k \rangle = \langle \mathbf e_j \vert \mathbf e_k \rangle = \delta_{jk}$ on the standard basis vectors $\mathbf e_1, \ldots, \mathbf e_d$ yields $\langle u_j \vert u_k \rangle = \delta_{jk}$, i.e., $U^\dagger U = I$.

**(1) $\iff$ (4).** If $U^\dagger U = I$, then $Ux = 0$ implies $x = U^\dagger U x = 0$, so $U$ is invertible by Lecture 5. Multiplying $U^\dagger U = I$ on the right by $U^{-1}$ gives $U^\dagger = U^{-1}$, hence $U U^\dagger = I$. Conversely, $U^{-1} = U^\dagger$ implies $U^\dagger U = I$. $\square$

:::

:::

### Use X, Z, and H as state transformations

Three fundamental single-qubit gates illustrate bit flips, phase flips, basis changes, and non-commuting gate order.

:::definition Elementary Single-Qubit Gates ($X$, $Z$, and $H$)

In the computational basis $\{\lvert 0 \rangle, \lvert 1 \rangle\}$, define the bit-flip $X$, phase-flip $Z$, and Hadamard $H$ gates by

$$
X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \qquad H = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}.
$$

In a circuit that applies $U$ first and then $V$ to a state $\lvert \psi \rangle$, the resulting state is $V(U\lvert \psi \rangle) = (VU)\lvert \psi \rangle$.

:::

:::theorem Properties, Gate Actions, and Conjugation Identities of $X, Z, H$

The matrices $X, Z, H$ are unitary and Hermitian involutions ($U^\dagger = U$ and $U^2 = I$). They act on the computational basis by

$$
X\lvert 0 \rangle = \lvert 1 \rangle, \quad X\lvert 1 \rangle = \lvert 0 \rangle, \qquad Z\lvert 0 \rangle = \lvert 0 \rangle, \quad Z\lvert 1 \rangle = -\lvert 1 \rangle, \qquad H\lvert 0 \rangle = \lvert + \rangle, \quad H\lvert 1 \rangle = \lvert - \rangle,
$$

and satisfy the conjugation and anticommutation relations

$$
HXH = Z, \qquad HZH = X, \qquad ZX = -XZ.
$$

Furthermore, the product $VU$ of any two unitary matrices $U, V \in \mathbb C^{d \times d}$ is unitary.

:::proof

All three matrices are real and symmetric, so $X^\dagger = X$, $Z^\dagger = Z$, and $H^\dagger = H$. Direct multiplication gives

$$
X^2 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}^2 = I, \qquad Z^2 = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}^2 = I, \qquad H^2 = \frac{1}{2} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2} \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = I,
$$

so $U^\dagger U = U^2 = I$ for $U \in \{X, Z, H\}$. Multiplying the column vectors $\lvert 0 \rangle = (1, 0)^{\mathsf T}$ and $\lvert 1 \rangle = (0, 1)^{\mathsf T}$ yields the stated actions on $\lvert 0 \rangle$ and $\lvert 1 \rangle$. Next,

$$
HX = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}, \qquad HXH = \frac{1}{2} \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = Z.
$$

Conjugating both sides by $H$ and using $H^2 = I$ gives $HZH = H(HXH)H = X$. Direct multiplication also shows $ZX = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = -XZ$, confirming that gate order matters. Finally, if $U, V \in \mathbb C^{d \times d}$ are unitary, then

$$
(VU)^\dagger (VU) = U^\dagger (V^\dagger V) U = U^\dagger I U = U^\dagger U = I,
$$

so gate composition preserves unitarity. $\square$

:::

:::

Always track the intermediate state through each gate before simplifying a matrix product in reverse circuit order.`
  },

  'L12-multi-qubit-systems-entanglement': {
    theory: String.raw`### Expand products in a fixed basis order

Composite quantum systems live in the tensor product of their subsystem Hilbert spaces. For two qubits, organizing the four basis amplitudes into a $2 \times 2$ table turns separability into a rank-one determinant test.

:::definition Two-Qubit Tensor Product, Coefficient Table, and Entanglement

Let $\mathcal H_A = \mathbb C^{d_A}$ and $\mathcal H_B = \mathbb C^{d_B}$ have orthonormal bases $\{\lvert i \rangle_A\}_{i=0}^{d_A - 1}$ and $\{\lvert j \rangle_B\}_{j=0}^{d_B - 1}$. Their **tensor product** $\mathcal H_A \otimes \mathcal H_B$ is the Hilbert space with orthonormal basis $\{\lvert i \rangle_A \otimes \lvert j \rangle_B\}$, so $\dim(\mathcal H_A \otimes \mathcal H_B) = \dim(\mathcal H_A)\,\dim(\mathcal H_B)$. For $\lvert \alpha \rangle = \sum_i \alpha_i \lvert i \rangle_A$ and $\lvert \beta \rangle = \sum_j \beta_j \lvert j \rangle_B$, their tensor product is $\lvert \alpha \rangle \otimes \lvert \beta \rangle = \sum_{i, j} \alpha_i \beta_j (\lvert i \rangle_A \otimes \lvert j \rangle_B)$.

For two qubits ($\mathbb C^2 \otimes \mathbb C^2$), fix the basis order $\lvert 00 \rangle, \lvert 01 \rangle, \lvert 10 \rangle, \lvert 11 \rangle$, where the first bit indexes the first qubit. Any normalized two-qubit pure state $\lvert \psi \rangle = \sum_{i, j \in \{0, 1\}} M_{ij} \lvert ij \rangle$ ($\sum_{i, j} |M_{ij}|^2 = 1$) is represented by its **coefficient table**

$$
M = \begin{pmatrix} M_{00} & M_{01} \\ M_{10} & M_{11} \end{pmatrix}.
$$

We call $\lvert \psi \rangle$ a **product state** (or **separable**) if $\lvert \psi \rangle = \lvert \alpha \rangle \otimes \lvert \beta \rangle$ for single-qubit pure states $\lvert \alpha \rangle, \lvert \beta \rangle \in \mathbb C^2$, and **entangled** otherwise.

:::

A two-qubit pure state factors if and only if its $2 \times 2$ coefficient table has determinant zero.

:::theorem Determinant Criterion for Two-Qubit Separability

A normalized two-qubit pure state $\lvert \psi \rangle = \sum_{i, j \in \{0, 1\}} M_{ij} \lvert ij \rangle$ is a product state if and only if $\det(M) = M_{00}M_{11} - M_{01}M_{10} = 0$ (equivalently, $\operatorname{rank}(M) = 1$).

:::proof

**Forward direction.** Suppose $\lvert \psi \rangle = (a\lvert 0 \rangle + b\lvert 1 \rangle) \otimes (c\lvert 0 \rangle + d\lvert 1 \rangle)$ with $|a|^2 + |b|^2 = |c|^2 + |d|^2 = 1$. Expanding in the ordered basis gives

$$
M = \begin{pmatrix} ac & ad \\ bc & bd \end{pmatrix} = \begin{pmatrix} a \\ b \end{pmatrix} \begin{pmatrix} c & d \end{pmatrix},
$$

and therefore $\det(M) = (ac)(bd) - (ad)(bc) = 0$.

**Reverse direction.** Suppose $\det(M) = M_{00}M_{11} - M_{01}M_{10} = 0$ and $\sum_{i, j} |M_{ij}|^2 = 1$. Since $M \ne 0$, at least one row of $M$ is nonzero. Assume first that the top row $(M_{00}, M_{01}) \ne (0, 0)$ (if the top row vanishes, the bottom row $(M_{10}, M_{11})$ is nonzero and $\lvert \psi \rangle = \lvert 1 \rangle \otimes (M_{10}\lvert 0 \rangle + M_{11}\lvert 1 \rangle)$ immediately).

- If $M_{00} \ne 0$, set $\lambda = M_{10} / M_{00}$; then $\det(M) = 0$ gives $\lambda M_{01} = M_{10} M_{01} / M_{00} = M_{11}$, so $(M_{10}, M_{11}) = \lambda(M_{00}, M_{01})$.
- If $M_{00} = 0$, then $M_{01} \ne 0$ and $\det(M) = 0$ forces $M_{10}M_{01} = 0$, so $M_{10} = 0$. Setting $\lambda = M_{11}/M_{01}$ again gives $(M_{10}, M_{11}) = \lambda(M_{00}, M_{01})$.

In both cases, $M = \begin{pmatrix} 1 \\ \lambda \end{pmatrix} \begin{pmatrix} M_{00} & M_{01} \end{pmatrix}$. Let $N_1 = \sqrt{1 + |\lambda|^2} > 0$ and $N_2 = \sqrt{|M_{00}|^2 + |M_{01}|^2} > 0$. Because

$$
1 = \sum_{i, j} |M_{ij}|^2 = (1 + |\lambda|^2)(|M_{00}|^2 + |M_{01}|^2) = N_1^2 N_2^2,
$$

we have $N_1 N_2 = 1$. Defining the unit kets $\lvert \alpha \rangle = \frac{1}{N_1}(\lvert 0 \rangle + \lambda\lvert 1 \rangle)$ and $\lvert \beta \rangle = \frac{1}{N_2}(M_{00}\lvert 0 \rangle + M_{01}\lvert 1 \rangle)$ gives $\lvert \alpha \rangle \otimes \lvert \beta \rangle = \lvert \psi \rangle$. $\square$

:::

:::

### Build a Bell state

Because separate single-qubit unitaries cannot change the rank of $M$, creating entanglement requires a two-qubit entangling gate such as controlled-NOT.

:::definition Local Unitaries, $\mathrm{CNOT}$, and the Bell State $\lvert \Phi^+ \rangle$

The **controlled-NOT** gate $\mathrm{CNOT}$ (first qubit as control, second as target) acts on computational basis states by

$$
\mathrm{CNOT}\lvert ij \rangle = \lvert i,\, j \oplus i \rangle \qquad (i, j \in \{0, 1\})
$$

and extends linearly to $\mathbb C^2 \otimes \mathbb C^2$ (permuting the orthonormal basis by swapping $\lvert 10 \rangle \leftrightarrow \lvert 11 \rangle$, hence unitary by Lecture 11). For single-qubit unitaries $U, V \in \mathbb C^{2 \times 2}$, the **local unitary** operator $U \otimes V$ acts linearly by $(U \otimes V)(\lvert \alpha \rangle \otimes \lvert \beta \rangle) = (U\lvert \alpha \rangle) \otimes (V\lvert \beta \rangle)$.

The **Bell state** $\lvert \Phi^+ \rangle$ is defined by

$$
\lvert \Phi^+ \rangle = \mathrm{CNOT}\bigl((H \otimes I)\lvert 00 \rangle\bigr) = \frac{\lvert 00 \rangle + \lvert 11 \rangle}{\sqrt{2}}.
$$

:::

:::theorem Local Unitary Action and Entanglement of $\lvert \Phi^+ \rangle$

1. If $\lvert \psi \rangle$ has coefficient table $M$ and $U, V \in \mathbb C^{2 \times 2}$, then $(U \otimes V)\lvert \psi \rangle$ has coefficient table $U M V^{\mathsf T}$. When $U$ and $V$ are unitary, they preserve $\operatorname{rank}(M)$ and $|\det(M)|$, so no local unitary $U \otimes V$ can map a product state to an entangled state.
2. The Bell state $\lvert \Phi^+ \rangle = (\lvert 00 \rangle + \lvert 11 \rangle)/\sqrt{2}$ is entangled, with $|\det(M_{\Phi^+})| = 1/2$, the maximum value attainable by any normalized two-qubit pure state.

:::proof

**1. Transformation of the coefficient table.** Expanding $\lvert \psi \rangle = \sum_{a, b \in \{0, 1\}} M_{ab} \lvert ab \rangle$ and applying $U \otimes V$ linearly gives

$$
(U \otimes V)\lvert \psi \rangle = \sum_{a, b \in \{0, 1\}} M_{ab} (U\lvert a \rangle) \otimes (V\lvert b \rangle) = \sum_{i, j, a, b \in \{0, 1\}} U_{ia} M_{ab} V_{jb} \lvert ij \rangle.
$$

The $(i, j)$-entry of the transformed table is $\sum_{a, b} U_{ia} M_{ab} (V^{\mathsf T})_{bj} = (UMV^{\mathsf T})_{ij}$. When $U$ and $V$ are unitary, they are invertible (Lecture 11) and satisfy

$$
1 = \det(I) = \det(U^\dagger U) = \det(\overline{U^T})\det(U) = \overline{\det(U)}\det(U) = |\det(U)|^2,
$$

so $|\det(U)| = |\det(V)| = 1$. Multiplying determinants yields

$$
|\det(UMV^{\mathsf T})| = |\det(U)|\,|\det(M)|\,|\det(V^{\mathsf T})| = |\det(M)|.
$$

Thus if $\lvert \psi \rangle$ is a product state ($\det(M) = 0$), $(U \otimes V)\lvert \psi \rangle$ also satisfies $\det(UMV^{\mathsf T}) = 0$ and remains a product state (equivalently, multiplying on the left and right by invertible matrices preserves matrix rank).

**2. Entanglement and maximality of $\lvert \Phi^+ \rangle$.** Acting with $H \otimes I$ on $\lvert 00 \rangle$ gives $\lvert + \rangle \otimes \lvert 0 \rangle = (\lvert 00 \rangle + \lvert 10 \rangle)/\sqrt{2}$, and $\mathrm{CNOT}$ fixes $\lvert 00 \rangle$ while sending $\lvert 10 \rangle \mapsto \lvert 11 \rangle$, producing $\lvert \Phi^+ \rangle = (\lvert 00 \rangle + \lvert 11 \rangle)/\sqrt{2}$. Its coefficient table is $M_{\Phi^+} = \frac{1}{\sqrt{2}} I_2$, which has $\det(M_{\Phi^+}) = 1/2 \ne 0$, proving that $\lvert \Phi^+ \rangle$ is entangled.

Finally, for any normalized two-qubit state with coefficient table $M$, let $r_0 = (M_{00}, M_{01})^{\mathsf T}$, $r_1 = (M_{10}, M_{11})^{\mathsf T}$, and $r_1^\perp = (-\overline{M_{11}}, \overline{M_{10}})^{\mathsf T} \in \mathbb C^2$ (so $\|r_1^\perp\| = \|r_1\|$). Applying the Cauchy–Schwarz inequality (Lecture 9) gives

$$
|\det(M)| = |M_{00}M_{11} - M_{01}M_{10}| = |\langle r_1^\perp, r_0 \rangle| \le \|r_0\|\,\|r_1\| \le \frac{\|r_0\|^2 + \|r_1\|^2}{2} = \frac{1}{2},
$$

using $2\|r_0\|\,\|r_1\| \le \|r_0\|^2 + \|r_1\|^2$ and $\|r_0\|^2 + \|r_1\|^2 = \sum_{i, j} |M_{ij}|^2 = 1$. Hence $|\det(M_{\Phi^+})| = 1/2$ is maximal. $\square$

:::

:::

More generally, the eigenvalues of $M M^\dagger$ are the squared singular values of $M$, which give the Schmidt weights displayed in the widget.`
  }
};
