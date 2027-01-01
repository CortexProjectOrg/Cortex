import type { EditionNineContentUpgrade } from './types';

export const EDITION_NINE_BATCH_09: Record<string, EditionNineContentUpgrade> = {
  'L97-cost-models-asymptotics': {
    lemmaSection: String.raw`### Supporting Lemma: Bit-Length Bounds for Products and Iterated Squaring

Before comparing unit-cost arithmetic loops against bit-complexity runtime, we formalize how integer multiplication and repeated squaring expand canonical binary length $n_2(N)$.

:::lemma Bit-Length Bounds for Integer Products and Iterated Squaring

Let $x, y \in \mathbb{Z}_{\ge 1}$ have canonical binary lengths $n_2(x)$ and $n_2(y)$.

1. **Product bit-length bound:** $n_2(x) + n_2(y) - 1 \le n_2(xy) \le n_2(x) + n_2(y)$.
2. **Iterated squaring blowup:** Fix an integer $x \ge 2$ and define the sequence $x_0 = x$, $x_k = x_{k-1}^2$ for $k \ge 1$. Then for every $k \ge 0$, $x_k = x^{2^k}$ and
   $$
   2^k\bigl(n_2(x) - 1\bigr) + 1 \le n_2(x_k) \le 2^k n_2(x).
   $$
   In particular, $n_2(x_k) = \Theta(2^k n_2(x))$ and $n_2(x_k) \ge 2^k + 1$, so any bit-complexity algorithm that writes $x_k$ executes at least $2^k(n_2(x) - 1) + 1 = \Omega(2^k n_2(x))$ bit operations.

:::proof

**Part 1.** Since $x, y \ge 1$, the definition of canonical binary length gives
$$
2^{n_2(x) - 1} \le x < 2^{n_2(x)} \qquad \text{and} \qquad 2^{n_2(y) - 1} \le y < 2^{n_2(y)}.
$$
Because all terms are positive, multiplying these inequalities yields
$$
2^{n_2(x) + n_2(y) - 2} \le xy < 2^{n_2(x) + n_2(y)}.
$$
Taking base-$2$ logarithms (which is strictly increasing on $(0, \infty)$) gives
$$
n_2(x) + n_2(y) - 2 \le \log_2(xy) < n_2(x) + n_2(y).
$$
Since both endpoints are integers, any real number $u$ satisfying $A \le u < B$ for integers $A < B$ satisfies $A \le \lfloor u \rfloor \le B - 1$. Applying this with $u = \log_2(xy)$ and adding $1$ produces
$$
n_2(x) + n_2(y) - 1 \le \lfloor \log_2(xy) \rfloor + 1 = n_2(xy) \le n_2(x) + n_2(y).
$$

**Part 2.** We first show $x_k = x^{2^k}$ by induction on $k \ge 0$. For $k = 0$, $x_0 = x = x^{2^0}$. Assuming $x_{k-1} = x^{2^{k-1}}$ for $k \ge 1$, we obtain $x_k = x_{k-1}^2 = (x^{2^{k-1}})^2 = x^{2 \cdot 2^{k-1}} = x^{2^k}$.

Next, raising $2^{n_2(x) - 1} \le x < 2^{n_2(x)}$ to the positive power $2^k$ (preserving strict inequality because $t \mapsto t^{2^k}$ is strictly increasing on $(0, \infty)$) gives
$$
2^{2^k(n_2(x) - 1)} \le x_k < 2^{2^k n_2(x)}.
$$
Taking base-$2$ logarithms yields
$$
2^k\bigl(n_2(x) - 1\bigr) \le \log_2(x_k) < 2^k n_2(x).
$$
Because both bounds are integers, the floor satisfies $2^k(n_2(x) - 1) \le \lfloor \log_2(x_k) \rfloor \le 2^k n_2(x) - 1$, and adding $1$ yields
$$
2^k\bigl(n_2(x) - 1\bigr) + 1 \le n_2(x_k) \le 2^k n_2(x).
$$
Since $x \ge 2$, we have $n_2(x) = \lfloor \log_2 x \rfloor + 1 \ge 2$, so $n_2(x) - 1 \ge 1$ and $n_2(x) - 1 \ge \frac{1}{2}n_2(x)$. Substituting these estimates into the lower bound gives both $n_2(x_k) \ge 2^k + 1$ and $\frac{1}{2} \cdot 2^k n_2(x) < n_2(x_k) \le 2^k n_2(x)$, so $n_2(x_k) = \Theta(2^k n_2(x))$. Finally, in the bit-complexity model each bit written costs $1$ unit of time, so producing all $n_2(x_k)$ output bits requires at least $n_2(x_k) \ge 2^k(n_2(x) - 1) + 1 = \Omega(2^k n_2(x))$ bit operations. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Output-Size Lower Bound for Binary Enumeration).** Let $N \ge 2$ be given in canonical binary of length $n = n_2(N)$, and suppose an algorithm in the bit-complexity model explicitly writes the canonical binary representation of every integer $k \in \{1, 2, \dots, N\}$. Prove that the total number of output bits $B(N) = \sum_{k=1}^N n_2(k)$ satisfies $B(N) \ge \frac{1}{4} N n \ge 2^{n-3} n$, and deduce formally from the definition of $O(\cdot)$ that no such algorithm can run in time $O(n^c)$ for any constant $c \ge 1$.

:::hint
Restrict the sum $B(N)$ to integers $k \ge \lceil N/2 \rceil$, bound $n_2(k)$ from below using $N \ge 2^{n-1}$, and compare $2^{n-3} n$ against $n^c$ using a binomial coefficient $\binom{n}{m}$ for $m = \lceil c \rceil + 1$.
:::

:::solution
**Formal Proof.**
Since $n = n_2(N) \ge 2$ (as $N \ge 2$), the binary length bound gives $N \ge 2^{n-1}$. Every integer $k$ satisfying $\lceil N/2 \rceil \le k \le N$ satisfies
$$
k \ge \frac{N}{2} \ge 2^{n-2},
$$
so $n_2(k) = \lfloor \log_2 k \rfloor + 1 \ge (n - 2) + 1 = n - 1$. Because $n \ge 2$, we have $n - 1 \ge \frac{1}{2}n$. Moreover, the interval $\{\lceil N/2 \rceil, \dots, N\}$ contains $N - \lceil N/2 \rceil + 1 \ge \frac{N}{2}$ integers. Since every term $n_2(k)$ is positive,
$$
B(N) = \sum_{k=1}^N n_2(k) \ge \sum_{k=\lceil N/2 \rceil}^{N} n_2(k) \ge \frac{N}{2} (n - 1) \ge \frac{N}{2} \cdot \frac{n}{2} = \frac{1}{4} N n \ge \frac{1}{4} 2^{n-1} n = 2^{n-3} n.
$$
In the bit-complexity model, writing one bit takes $1$ unit of time, so the runtime $T(n)$ on input $N$ satisfies $T(n) \ge B(N) \ge 2^{n-3} n$.

Now suppose for contradiction that $T(n) = O(n^c)$ for some $c \ge 1$, so there exist constants $C > 0$ and $n_0 \ge 1$ such that $T(n) \le C n^c$ for all $n \ge n_0$. Let $m = \lceil c \rceil + 1 \in \mathbb{Z}_{\ge 2}$. For every $n \ge m$, each factor $\frac{n - j}{m - j}$ ($0 \le j \le m - 1$) satisfies $\frac{n - j}{m - j} \ge \frac{n}{m}$ (since $j/n \le j/m$ implies $1 - j/n \ge 1 - j/m > 0$). By the binomial theorem,
$$
2^n = (1 + 1)^n \ge \binom{n}{m} = \prod_{j=0}^{m-1} \frac{n - j}{m - j} \ge \left(\frac{n}{m}\right)^m.
$$
Hence for all $n \ge \max(n_0, m)$,
$$
2^{n-3} n \ge \frac{n^{m+1}}{8 m^m} \ge \frac{n^{c + 2}}{8 m^m}.
$$
Choosing $n = \max\bigl(n_0, m, \lceil 8 C m^m \rceil + 1\bigr)$ gives $\frac{n^2}{8 m^m} > C$, and therefore $T(n) \ge 2^{n-3} n > C n^c$, contradicting $T(n) \le C n^c$. Thus no algorithm explicitly listing $1, \dots, N$ can run in time $O(n^c)$. $\square$
:::

**Exercise 2 (Polynomial Encoding Equivalence and Runtime Pullback).** Let $\mathcal{I}$ be a problem domain.

1. Prove that polynomial encoding equivalence (denoted $E_1 \equiv_{\mathrm{p}} E_2$) is an equivalence relation on the set of encodings of $\mathcal{I}$ (reflexive, symmetric, and transitive).
2. Suppose $E_1 \equiv_{\mathrm{p}} E_2$, an algorithm $A_1$ solves a problem on $\mathcal{I}$ in at most $C_1 (|E_1(x)| + 1)^d$ steps for constants $C_1, d \ge 1$, and a translator $F$ computes $E_1(x)$ from $E_2(x)$ in at most $C_2 (|E_2(x)| + 1)^c$ steps for constants $C_2, c \ge 1$. Prove that executing $F$ and then $A_1$ solves the problem on encoding $E_2$ in time polynomial in $|E_2(x)|$, deriving an explicit upper bound.

:::hint
For transitivity, write the polynomial bounds explicitly as $p(m) \le A(m + 1)^a$ and $q(m) \le B(m + 1)^b$, and apply monotonicity of $m \mapsto (m + 1)^a$. For the second part, combine the translation bound with the runtime of $A_1$ on $E_1(x)$.
:::

:::solution
**Formal Proof.**
**Part 1.** *Reflexivity:* For any encoding $E$, taking $p(m) = q(m) = m$ gives $|E(x)| \le p(|E(x)|)$ for all $x \in \mathcal{I}$, so $E \equiv_{\mathrm{p}} E$.

*Symmetry:* If $E_1 \equiv_{\mathrm{p}} E_2$ via polynomials $p, q$ with $|E_2(x)| \le p(|E_1(x)|)$ and $|E_1(x)| \le q(|E_2(x)|)$, then reversing the roles of $p$ and $q$ shows $E_2 \equiv_{\mathrm{p}} E_1$.

*Transitivity:* Suppose $E_1 \equiv_{\mathrm{p}} E_2$ with $|E_2(x)| \le p_1(|E_1(x)|)$ and $|E_1(x)| \le q_1(|E_2(x)|)$, and $E_2 \equiv_{\mathrm{p}} E_3$ with $|E_3(x)| \le p_2(|E_2(x)|)$ and $|E_2(x)| \le q_2(|E_3(x)|)$. Any polynomial $p(m) = \sum_{j=0}^d a_j m^j$ satisfies $p(m) \le A (m + 1)^d$ for $m \ge 0$ with $A = \sum_{j=0}^d |a_j| + 1 \ge 1$, and $m \mapsto A(m+1)^d$ is monotonically nondecreasing on $[0, \infty)$. Let $p_1(m) \le A_1(m + 1)^{a_1}$ and $p_2(m) \le A_2(m + 1)^{a_2}$ with $A_1, A_2, a_1, a_2 \ge 1$. Then for every $x \in \mathcal{I}$,
$$
|E_3(x)| \le p_2\bigl(|E_2(x)|\bigr) \le A_2\bigl(|E_2(x)| + 1\bigr)^{a_2} \le A_2\bigl(A_1(|E_1(x)| + 1)^{a_1} + 1\bigr)^{a_2} \le A_2(A_1 + 1)^{a_2}\bigl(|E_1(x)| + 1\bigr)^{a_1 a_2},
$$
which is a polynomial $P(|E_1(x)|)$ in $|E_1(x)|$. Symmetrically, bounding $q_1$ and $q_2$ by nondecreasing polynomials $B_1(m + 1)^{b_1}$ and $B_2(m + 1)^{b_2}$ yields $|E_1(x)| \le B_1(B_2 + 1)^{b_1}(|E_3(x)| + 1)^{b_1 b_2} = Q(|E_3(x)|)$. Thus $E_1 \equiv_{\mathrm{p}} E_3$.

**Part 2.** Since $E_1 \equiv_{\mathrm{p}} E_2$, there exist constants $B \ge 1$ and $b \ge 1$ such that $|E_1(x)| \le B(|E_2(x)| + 1)^b$ for all $x \in \mathcal{I}$. (In fact, since $F$ runs in at most $C_2(|E_2(x)| + 1)^c$ steps, $|E_1(x)|$ is also bounded by $C_2(|E_2(x)| + 1)^c$ in a unit-write model.) Running $F(E_2(x))$ takes at most $C_2(|E_2(x)| + 1)^c$ steps, and running $A_1(E_1(x))$ takes at most
$$
C_1\bigl(|E_1(x)| + 1\bigr)^d \le C_1\bigl(B(|E_2(x)| + 1)^b + 1\bigr)^d \le C_1(B + 1)^d \bigl(|E_2(x)| + 1\bigr)^{bd}
$$
steps. Writing $m = |E_2(x)|$ and $k = \max(c, bd)$, the combined runtime is at most
$$
C_2(m + 1)^c + C_1(B + 1)^d (m + 1)^{bd} \le \bigl(C_2 + C_1(B + 1)^d\bigr)(m + 1)^k = O\bigl(m^k\bigr),
$$
so the combined algorithm runs in polynomial time in $|E_2(x)|$. $\square$
:::

**Exercise 3 (Asymptotic Calculus and Polylogarithmic Dominance).** Using the formal definitions of $O(\cdot)$ and $\Omega(\cdot)$ for functions $T, f : \mathbb{Z}_{\ge 1} \to \mathbb{R}_{\ge 0}$:

1. Prove that if $T_1(n) = O(f_1(n))$ and $T_2(n) = O(f_2(n))$, then $T_1(n) + T_2(n) = O(\max(f_1(n), f_2(n)))$ and $T_1(n) T_2(n) = O(f_1(n) f_2(n))$.
2. Prove that for every real $c > 0$ and every $\varepsilon > 0$, $(\log_2 n)^c = O(n^\varepsilon)$ whereas $n^\varepsilon$ is not $O((\log_2 n)^c)$.

:::hint
In Part 1, take the maximum of the two threshold indices $n_1, n_2$. In Part 2, set $m = \lceil c \rceil$ and apply the power-series lower bound $e^x > x^m / m!$ for $x = \varepsilon \ln n > 0$.
:::

:::solution
**Formal Proof.**
**Part 1.** By hypothesis there exist $C_1, C_2 > 0$ and $n_1, n_2 \ge 1$ such that $T_1(n) \le C_1 f_1(n)$ for all $n \ge n_1$ and $T_2(n) \le C_2 f_2(n)$ for all $n \ge n_2$. Set $n_0 = \max(n_1, n_2)$. For every $n \ge n_0$, both inequalities hold simultaneously, and since $f_1(n), f_2(n) \le \max(f_1(n), f_2(n))$ and $C_1, C_2 > 0$,
$$
T_1(n) + T_2(n) \le C_1 f_1(n) + C_2 f_2(n) \le (C_1 + C_2)\max\bigl(f_1(n), f_2(n)\bigr).
$$
Taking $C_+ = C_1 + C_2 > 0$ gives $T_1(n) + T_2(n) = O(\max(f_1(n), f_2(n)))$. Similarly, since $T_1(n), T_2(n) \ge 0$, for all $n \ge n_0$ we have
$$
T_1(n) T_2(n) \le \bigl(C_1 f_1(n)\bigr)\bigl(C_2 f_2(n)\bigr) = (C_1 C_2) f_1(n) f_2(n),
$$
so taking $C_\times = C_1 C_2 > 0$ proves $T_1(n) T_2(n) = O(f_1(n) f_2(n))$.

**Part 2.** Fix $c > 0$ and $\varepsilon > 0$, and let $m = \lceil c \rceil \in \mathbb{Z}_{\ge 1}$. For every $n \ge 3$, we have $\ln n > \ln e = 1$, so $(\ln n)^c \le (\ln n)^m$. Applying the Maclaurin series $e^x = \sum_{j=0}^\infty \frac{x^j}{j!}$ at $x = \varepsilon \ln n > 0$, where every term is strictly positive, gives
$$
n^\varepsilon = e^{\varepsilon \ln n} > \frac{(\varepsilon \ln n)^m}{m!} = \frac{\varepsilon^m}{m!} (\ln n)^m \ge \frac{\varepsilon^m}{m!} (\ln n)^c.
$$
Since $\log_2 n = \frac{\ln n}{\ln 2}$, rearranging yields for all $n \ge 3$,
$$
(\log_2 n)^c = \frac{(\ln n)^c}{(\ln 2)^c} \le \frac{m!}{\varepsilon^m (\ln 2)^c} n^\varepsilon.
$$
Setting $C = \frac{m!}{\varepsilon^m (\ln 2)^c} > 0$ and $n_0 = 3$ establishes $(\log_2 n)^c = O(n^\varepsilon)$.

To see that $n^\varepsilon$ is not $O((\log_2 n)^c)$, apply the upper bound just proved with $\varepsilon / 2 > 0$ in place of $\varepsilon$: there exists $C' > 0$ such that $(\log_2 n)^c \le C' n^{\varepsilon/2}$ for all $n \ge 3$. Consequently, for all $n \ge 3$,
$$
\frac{n^\varepsilon}{(\log_2 n)^c} \ge \frac{1}{C'} n^{\varepsilon / 2}.
$$
If there existed $K > 0$ and $n_1 \ge 1$ with $n^\varepsilon \le K (\log_2 n)^c$ for all $n \ge n_1$, then choosing $n = \max\bigl(3, n_1, \lceil (2 K C')^{2/\varepsilon} \rceil\bigr)$ would yield $n^{\varepsilon/2} \ge 2 K C'$ and thus $n^\varepsilon \ge 2 K (\log_2 n)^c > K (\log_2 n)^c$, a contradiction. $\square$
:::`
  },

  'L98-np-completeness-reductions': {
    lemmaSection: String.raw`### Supporting Lemma: Inclusion of P in NP, Pullback Closure, and Witness Enumeration

The main reduction theorem in this lecture relies on the inclusion $\mathrm{P} \subseteq \mathrm{NP}$ and the fact that $\mathrm{NP}$ problems can be verified across polynomial-time reductions and decided by exhaustive witness search. We establish those three structural properties directly from the verifier definition.

:::lemma Inclusion $\mathrm{P} \subseteq \mathrm{NP}$, Pullback Closure of $\mathrm{NP}$ Under $\le_{\mathrm{p}}$, and Exponential Decidability

Let $\Sigma = \{0, 1\}$.

1. **Inclusion $\mathrm{P} \subseteq \mathrm{NP}$:** Every language $L \in \mathrm{P}$ belongs to $\mathrm{NP}$.
2. **Pullback closure of $\mathrm{NP}$:** If $A \le_{\mathrm{p}} B$ and $B \in \mathrm{NP}$, then $A \in \mathrm{NP}$.
3. **Witness-enumeration bound:** If $L \in \mathrm{NP}$ with witness-length polynomial $p(|x|)$ and polynomial-time verifier $V$, then $L$ is decidable by a deterministic algorithm running in time $O\bigl(2^{p(|x|) + 1} (|x| + p(|x|) + 1)^d\bigr) = 2^{O(|x|^k)}$ for constants $d, k \ge 1$.

:::proof

**Part 1.** Let $L \in \mathrm{P}$, and let $D$ be a deterministic polynomial-time algorithm deciding $L$. Define the polynomial $p(n) = 0$ and the verifier $V(x, w) = D(x)$ (which ignores $w$ and outputs $D(x)$ in deterministic polynomial time in $|x| + |w|$). For every $x \in \Sigma^*$: if $x \in L$, taking the empty witness $w = \varepsilon$ satisfies $|w| = 0 \le p(|x|)$ and $V(x, \varepsilon) = D(x) = 1$; conversely, if some $w$ satisfies $|w| \le 0$ and $V(x, w) = 1$, then $D(x) = 1$, so $x \in L$. Thus $L \in \mathrm{NP}$.

**Part 2.** Let $f : \Sigma^* \to \Sigma^*$ compute $A \le_{\mathrm{p}} B$ in time at most $c_1(|x| + 1)^{d_1}$, and let $B \in \mathrm{NP}$ have witness-length polynomial $p_B(m) \le c_2(m + 1)^{d_2}$ and verifier $V_B(y, w)$ running in time at most $c_3(|y| + |w| + 1)^{d_3}$ (with $c_1, c_2, c_3, d_1, d_2, d_3 \ge 1$). Since $f$ takes at most $c_1(|x| + 1)^{d_1}$ steps, its output length satisfies $|f(x)| \le c_1(|x| + 1)^{d_1}$. Define the polynomial
$$
p_A(n) = c_2\bigl(c_1(n + 1)^{d_1} + 1\bigr)^{d_2}
$$
and the verifier $V_A$ on input $(x, w)$ as follows: compute $y = f(x)$; if $|w| > p_B(|y|)$, reject and output $0$; otherwise output $V_B(y, w)$. (Note that $|y| = |f(x)| \le c_1(|x| + 1)^{d_1}$, so any witness with $|w| \le p_B(|y|)$ automatically satisfies $|w| \le p_A(|x|)$.)

Computing $y = f(x)$ takes at most $c_1(|x| + 1)^{d_1}$ steps, checking $|w| \le p_B(|y|)$ takes time polynomial in $|x| + |w|$, and when $|w| \le p_B(|y|)$ running $V_B(f(x), w)$ takes at most
$$
c_3\bigl(|f(x)| + |w| + 1\bigr)^{d_3} \le c_3\bigl(c_1(|x| + 1)^{d_1} + p_A(|x|) + 1\bigr)^{d_3} = O\bigl((|x| + 1)^{d_1 d_2 d_3}\bigr)
$$
steps, so $V_A$ runs in deterministic polynomial time in $|x| + |w|$. Finally, for every $x \in \Sigma^*$:
- If $x \in A$, then $f(x) \in B$, so there exists $w$ with $|w| \le p_B(|f(x)|) \le p_A(|x|)$ and $V_B(f(x), w) = 1$, hence $V_A(x, w) = 1$.
- Conversely, if there exists $w$ with $|w| \le p_A(|x|)$ and $V_A(x, w) = 1$, then by construction of $V_A$ we have both $|w| \le p_B(|f(x)|)$ and $V_B(f(x), w) = 1$, so $f(x) \in B$ and hence $x \in A$.

Therefore $A \in \mathrm{NP}$.

**Part 3.** Let $L \in \mathrm{NP}$ with witness bound $p(n) \le c n^k + c$ ($c, k \ge 1$) and verifier $V(x, w)$ running in time at most $C(|x| + |w| + 1)^d$. On input $x$ of length $n = |x|$, a deterministic decider $D$ computes $B = p(n)$ and iterates over every binary string $w \in \Sigma^*$ of length $0 \le |w| \le B$, outputting $1$ as soon as $V(x, w) = 1$, and outputting $0$ if no candidate accepts. By definition of $\mathrm{NP}$, $D(x) = 1$ if and only if $x \in L$. The total number of candidate strings $w$ is
$$
\sum_{\ell=0}^{B} 2^\ell = 2^{B+1} - 1 < 2^{p(n) + 1},
$$
and each invocation of $V(x, w)$ takes at most $C(n + p(n) + 1)^d$ steps (with $O(p(n))$ overhead to increment the candidate string). Hence $D$ terminates in time $O\bigl(2^{p(n) + 1}(n + p(n) + 1)^d\bigr) = 2^{O(n^k)}$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Exact Equivalence of the Tseitin OR Gadget and Clause Padding).** Consider the three-clause gadget for a Boolean OR gate $z = x \lor y$:
$$
G_{\mathrm{OR}}(x, y, z) = (\neg x \lor z) \land (\neg y \lor z) \land (x \lor y \lor \neg z).
$$

1. Prove that for every assignment $(x, y, z) \in \{0, 1\}^3$, $G_{\mathrm{OR}}(x, y, z) = 1$ if and only if $z = x \lor y$, explicitly analyzing each implication direction in terms of the individual clauses.
2. Suppose a clause $C$ has $1$ or $2$ literals, and define its padded $3$-literal form $\mathrm{pad}_3(C)$ by repeating an existing literal (namely $(\ell \lor \ell \lor \ell)$ for $C = (\ell)$, and $(\ell_1 \lor \ell_2 \lor \ell_2)$ for $C = (\ell_1 \lor \ell_2)$). Prove that $C$ and $\mathrm{pad}_3(C)$ take the exact same truth value under every Boolean assignment, and deduce that converting a CNF formula with $m$ clauses of length at most $3$ into $3$-CNF via $\mathrm{pad}_3$ preserves satisfiability and takes $O(m)$ time.

:::hint
In Part 1, split into the two cases $x \lor y = 1$ and $x \lor y = 0$ for the ($\Rightarrow$) direction, and verify all three clauses when $z = x \lor y$ for ($\Leftarrow$). In Part 2, use idempotence $a \lor a = a$ of Boolean disjunction.
:::

:::solution
**Formal Proof.**
**Part 1.** ($\Rightarrow$) Assume $G_{\mathrm{OR}}(x, y, z) = 1$, so all three clauses evaluate to $1$.
- If $x \lor y = 1$, then at least one of $x = 1$ or $y = 1$ holds. If $x = 1$, then $\neg x = 0$, so satisfaction of $(\neg x \lor z)$ forces $z = 1$. If $y = 1$, then $\neg y = 0$, so satisfaction of $(\neg y \lor z)$ forces $z = 1$. In both subcases, $z = 1 = x \lor y$.
- If $x \lor y = 0$, then $x = 0$ and $y = 0$, so satisfaction of $(x \lor y \lor \neg z)$ forces $\neg z = 1$, i.e., $z = 0 = x \lor y$.

($\Leftarrow$) Assume $z = x \lor y$.
- If $z = 1$, then both $(\neg x \lor z)$ and $(\neg y \lor z)$ have true literal $z = 1$, and because $x \lor y = 1$, the clause $(x \lor y \lor \neg z)$ has at least one of $x = 1$ or $y = 1$.
- If $z = 0$, then $x = y = 0$, so $\neg x = 1$ satisfies $(\neg x \lor z)$, $\neg y = 1$ satisfies $(\neg y \lor z)$, and $\neg z = 1$ satisfies $(x \lor y \lor \neg z)$.

Hence $G_{\mathrm{OR}}(x, y, z) = 1 \iff z = x \lor y$.

**Part 2.** For any Boolean value $a \in \{0, 1\}$, disjunction is idempotent ($a \lor a = a$) and associative. Therefore, under every assignment $\alpha$:
- For a unit clause $C = (\ell)$, $\alpha(\ell \lor \ell \lor \ell) = (\alpha(\ell) \lor \alpha(\ell)) \lor \alpha(\ell) = \alpha(\ell) = \alpha(C)$.
- For a two-literal clause $C = (\ell_1 \lor \ell_2)$, $\alpha(\ell_1 \lor \ell_2 \lor \ell_2) = \alpha(\ell_1) \lor (\alpha(\ell_2) \lor \alpha(\ell_2)) = \alpha(\ell_1) \lor \alpha(\ell_2) = \alpha(C)$.

Replacing each clause $C_j$ ($1 \le j \le m$) of length $1$ or $2$ in a CNF formula $\Phi = \bigwedge_{j=1}^m C_j$ by $\mathrm{pad}_3(C_j)$ leaves the truth value of every clause unchanged under every assignment $\alpha$. Thus $\alpha$ satisfies $\Phi$ if and only if $\alpha$ satisfies the padded $3$-CNF formula $\Phi'$, and scanning each of the $m$ clauses to duplicate a literal at most twice takes $O(m)$ time. $\square$
:::

**Exercise 2 (Complements, $\mathrm{coNP}$, and $\mathrm{NP}$-Completeness).** Define the complement of a language $L \subseteq \Sigma^*$ by $\overline{L} = \Sigma^* \setminus L$, and define the complexity class $\mathrm{coNP} = \{ L \subseteq \Sigma^* : \overline{L} \in \mathrm{NP} \}$.

1. Prove that if $A \le_{\mathrm{p}} B$, then $\overline{A} \le_{\mathrm{p}} \overline{B}$.
2. Prove that $\mathrm{P} \subseteq \mathrm{NP} \cap \mathrm{coNP}$.
3. Prove that if any $\mathrm{NP}$-complete language $B$ belongs to $\mathrm{coNP}$, then $\mathrm{NP} = \mathrm{coNP}$.

:::hint
For Part 1, check the equivalence $x \in \overline{A} \iff f(x) \in \overline{B}$ for the same reduction function $f$. For Part 3, use Part 1 and pullback closure of $\mathrm{NP}$ to show $\mathrm{NP} \subseteq \mathrm{coNP}$, then apply complementation to deduce the reverse inclusion.
:::

:::solution
**Formal Proof.**
**Part 1.** Since $A \le_{\mathrm{p}} B$, there exists a deterministic polynomial-time computable function $f : \Sigma^* \to \Sigma^*$ such that for all $x \in \Sigma^*$, $x \in A \iff f(x) \in B$. Taking logical negations of both sides gives
$$
x \notin A \iff f(x) \notin B, \qquad \text{that is,} \qquad x \in \overline{A} \iff f(x) \in \overline{B},
$$
for all $x \in \Sigma^*$. Since $f$ is unchanged and computable in deterministic polynomial time, $f$ witnesses $\overline{A} \le_{\mathrm{p}} \overline{B}$.

**Part 2.** If $L \in \mathrm{P}$, let $D$ be a deterministic polynomial-time decider for $L$. Then $D'(x) = 1 - D(x)$ runs in the same polynomial time and satisfies $D'(x) = 1 \iff D(x) = 0 \iff x \notin L \iff x \in \overline{L}$, so $\overline{L} \in \mathrm{P}$. Because $\mathrm{P} \subseteq \mathrm{NP}$ (Supporting Lemma, Part 1), we have both $L \in \mathrm{NP}$ and $\overline{L} \in \mathrm{NP}$ (i.e., $L \in \mathrm{coNP}$). Therefore $\mathrm{P} \subseteq \mathrm{NP} \cap \mathrm{coNP}$.

**Part 3.** Suppose $B$ is $\mathrm{NP}$-complete and $B \in \mathrm{coNP}$, so $\overline{B} \in \mathrm{NP}$. Let $L \in \mathrm{NP}$ be arbitrary. Since $B$ is $\mathrm{NP}$-hard, $L \le_{\mathrm{p}} B$. By Part 1, $\overline{L} \le_{\mathrm{p}} \overline{B}$. Because $\overline{B} \in \mathrm{NP}$, the pullback closure of $\mathrm{NP}$ under $\le_{\mathrm{p}}$ (Supporting Lemma, Part 2) implies $\overline{L} \in \mathrm{NP}$, which by definition means $L \in \mathrm{coNP}$. As $L \in \mathrm{NP}$ was arbitrary, $\mathrm{NP} \subseteq \mathrm{coNP}$.

Conversely, let $M \in \mathrm{coNP}$ be arbitrary. Then $\overline{M} \in \mathrm{NP}$. Using the inclusion $\mathrm{NP} \subseteq \mathrm{coNP}$ just proved, we obtain $\overline{M} \in \mathrm{coNP}$, meaning $\overline{\overline{M}} = M \in \mathrm{NP}$. Hence $\mathrm{coNP} \subseteq \mathrm{NP}$, establishing $\mathrm{NP} = \mathrm{coNP}$. $\square$
:::

**Exercise 3 (Splitting Long CNF Clauses into 3-CNF).** Let $C = (\ell_1 \lor \ell_2 \lor \dots \lor \ell_k)$ be a clause of length $k \ge 4$ over Boolean variables $X$. Introduce $k - 3$ fresh Boolean variables $y_1, \dots, y_{k-3} \notin X$, and define the $3$-CNF formula
$$
\Gamma_C = (\ell_1 \lor \ell_2 \lor y_1) \land \left(\bigwedge_{i=2}^{k-3} (\neg y_{i-1} \lor \ell_{i+1} \lor y_i)\right) \land (\neg y_{k-3} \lor \ell_{k-1} \lor \ell_k)
$$
(where the middle conjunction is empty when $k = 4$).

1. Prove that an assignment $\alpha : X \to \{0, 1\}$ satisfies $C$ if and only if $\alpha$ can be extended to an assignment $\hat{\alpha} : X \cup \{y_1, \dots, y_{k-3}\} \to \{0, 1\}$ satisfying $\Gamma_C$.
2. Deduce that any CNF formula $\Phi$ with $L$ total literal occurrences reduces in polynomial time to an equisatisfiable $3$-CNF formula $\Phi'$ with at most $L$ three-literal clauses.

:::hint
For ($\Rightarrow$) in Part 1, pick an index $r \in \{1, \dots, k\}$ with $\alpha(\ell_r) = 1$ and set $y_i = 1$ for $i \le r - 2$ and $y_i = 0$ for $i \ge r - 1$. For ($\Leftarrow$), assume $\alpha(C) = 0$ and prove by induction that every $y_i$ is forced to $1$, contradicting the last clause.
:::

:::solution
**Formal Proof.**
**Part 1.** ($\Rightarrow$) Suppose $\alpha$ satisfies $C$, so there exists at least one index $r \in \{1, \dots, k\}$ such that $\alpha(\ell_r) = 1$. Extend $\alpha$ to $\hat{\alpha}$ by setting, for each $1 \le i \le k - 3$,
$$
\hat{\alpha}(y_i) = \begin{cases} 1, & \text{if } i \le r - 2, \\ 0, & \text{if } i \ge r - 1. \end{cases}
$$
We verify every clause of $\Gamma_C$:
- First clause $(\ell_1 \lor \ell_2 \lor y_1)$: if $r \in \{1, 2\}$, then $\alpha(\ell_1) = 1$ or $\alpha(\ell_2) = 1$; if $r \ge 3$, then $1 \le r - 2$ so $\hat{\alpha}(y_1) = 1$.
- Middle clause $i$ ($2 \le i \le k - 3$, when $k \ge 5$), $(\neg y_{i-1} \lor \ell_{i+1} \lor y_i)$: if $r \le i$, then $i - 1 \ge r - 1$, so $\hat{\alpha}(y_{i-1}) = 0$ and $\neg y_{i-1}$ evaluates to $1$; if $r = i + 1$, then $\alpha(\ell_{i+1}) = 1$; if $r \ge i + 2$, then $i \le r - 2$, so $\hat{\alpha}(y_i) = 1$.
- Last clause $(\neg y_{k-3} \lor \ell_{k-1} \lor \ell_k)$: if $r \le k - 2$, then $k - 3 \ge r - 1$, so $\hat{\alpha}(y_{k-3}) = 0$ and $\neg y_{k-3}$ evaluates to $1$; if $r \in \{k - 1, k\}$, then $\alpha(\ell_{k-1}) = 1$ or $\alpha(\ell_k) = 1$.

Thus $\hat{\alpha}$ satisfies $\Gamma_C$.

($\Leftarrow$) Conversely, suppose $\hat{\alpha}$ extends $\alpha$ and satisfies $\Gamma_C$. Assume for contradiction that $\alpha(C) = 0$, so $\alpha(\ell_1) = \alpha(\ell_2) = \dots = \alpha(\ell_k) = 0$. From the first clause $(\ell_1 \lor \ell_2 \lor y_1)$, $\alpha(\ell_1) = \alpha(\ell_2) = 0$ forces $\hat{\alpha}(y_1) = 1$. Proceeding by induction on $i = 2, \dots, k - 3$: assuming $\hat{\alpha}(y_{i-1}) = 1$, we have $\hat{\alpha}(\neg y_{i-1}) = 0$ and $\alpha(\ell_{i+1}) = 0$, so $(\neg y_{i-1} \lor \ell_{i+1} \lor y_i)$ forces $\hat{\alpha}(y_i) = 1$. Hence $\hat{\alpha}(y_{k-3}) = 1$. Then in the last clause $(\neg y_{k-3} \lor \ell_{k-1} \lor \ell_k)$, all three literals evaluate to $0$, contradicting that $\hat{\alpha}$ satisfies $\Gamma_C$. Therefore $\alpha(C) = 1$.

**Part 2.** Given $\Phi = \bigwedge_{j=1}^m C_j$ where clause $C_j$ has $k_j \ge 1$ literals ($\sum_{j=1}^m k_j = L$), replace each clause with $k_j \in \{1, 2\}$ by its padded form $\mathrm{pad}_3(C_j)$ ($1$ clause), keep each $3$-literal clause unchanged ($1$ clause), and replace each clause with $k_j \ge 4$ by $\Gamma_{C_j}$ ($k_j - 2$ clauses) using disjoint fresh variables for distinct clauses. Because the fresh variable blocks are disjoint across clauses, an assignment to $X$ extends to a satisfying assignment of $\Phi'$ if and only if it satisfies each $C_j$ simultaneously, i.e., satisfies $\Phi$. Since $\max(1, k_j - 2) \le k_j$ for every $k_j \ge 1$, the resulting $3$-CNF formula $\Phi'$ has at most $\sum_{j=1}^m k_j = L$ clauses, introduces at most $L$ fresh variables, and is constructed in time polynomial in the encoding length of $\Phi$. $\square$
:::`
  },

  'L99-randomized-complexity-amplification': {
    lemmaSection: String.raw`### Supporting Lemma: Exponential Moment Bound and Hoeffding Concentration

Majority-vote error reduction for $\mathrm{BPP}$ hinges on an exponential tail bound for sums of independent bounded random variables. We prove Hoeffding's moment-generating estimate and both one-sided concentration inequalities from Markov's inequality and Taylor's theorem.

:::lemma Hoeffding's Moment-Generating Bound and One-Sided Tail Inequalities

Let $Y_1, \dots, Y_m$ be mutually independent random variables taking values in $[0, 1]$ with means $p_i = \mathbb{E}[Y_i]$, and let $\overline{Y} = \frac{1}{m}\sum_{i=1}^m Y_i$ have expectation $\mu = \mathbb{E}[\overline{Y}] = \frac{1}{m}\sum_{i=1}^m p_i$.

1. For every $i \in \{1, \dots, m\}$ and every $s \in \mathbb{R}$,
   $$
   \mathbb{E}\bigl[e^{s(Y_i - p_i)}\bigr] \le \exp\left(\frac{s^2}{8}\right).
   $$
2. For every $\gamma > 0$,
   $$
   \Pr[\overline{Y} - \mu \le -\gamma] \le \exp(-2m\gamma^2) \qquad \text{and} \qquad \Pr[\overline{Y} - \mu \ge \gamma] \le \exp(-2m\gamma^2).
   $$

:::proof

**Part 1.** Fix $i \in \{1, \dots, m\}$ and write $Y = Y_i$, $p = p_i \in [0, 1]$. For $s = 0$, both sides equal $1$. Assume $s \neq 0$. Since $y \mapsto e^{sy}$ is convex on $\mathbb{R}$ and every $y \in [0, 1]$ can be written as the convex combination $y = (1 - y)\cdot 0 + y \cdot 1$, we have
$$
e^{sy} \le (1 - y)e^{0} + y e^{s} = 1 - y + y e^s \qquad \forall y \in [0, 1].
$$
Evaluating at $y = Y$, taking expectations (using $\mathbb{E}[Y] = p$), and multiplying by $e^{-sp}$ gives
$$
\mathbb{E}\bigl[e^{s(Y - p)}\bigr] \le e^{-sp}(1 - p + p e^s) = \exp\bigl(\psi(s)\bigr),
$$
where $\psi(s) = -sp + \ln(1 - p + p e^s)$ (note $1 - p + p e^s > 0$ for all $s \in \mathbb{R}$ and $p \in [0, 1]$). Differentiating $\psi$ twice with respect to $s$ gives
$$
\psi'(s) = -p + \frac{p e^s}{1 - p + p e^s}, \qquad \psi''(s) = \frac{p e^s(1 - p)}{(1 - p + p e^s)^2} = q(s)\bigl(1 - q(s)\bigr),
$$
where $q(s) = \frac{p e^s}{1 - p + p e^s} \in [0, 1]$. For all $q \in [0, 1]$, $q(1 - q) = \frac{1}{4} - (q - \frac{1}{2})^2 \le \frac{1}{4}$, so $\psi''(\xi) \le \frac{1}{4}$ for every $\xi \in \mathbb{R}$. Since $\psi(0) = 0$ and $\psi'(0) = -p + p = 0$, Taylor's theorem with Lagrange remainder guarantees the existence of $\xi$ between $0$ and $s$ such that
$$
\psi(s) = \psi(0) + \psi'(0)s + \frac{1}{2}\psi''(\xi)s^2 = \frac{1}{2}\psi''(\xi)s^2 \le \frac{s^2}{8},
$$
which establishes $\mathbb{E}[e^{s(Y_i - p_i)}] \le \exp(s^2 / 8)$.

**Part 2.** For any $t > 0$, the event $\overline{Y} - \mu \le -\gamma$ is equivalent to $\exp\bigl(-t\sum_{i=1}^m (Y_i - p_i)\bigr) \ge \exp(t m \gamma)$. Applying Markov's inequality to the nonnegative random variable $\exp\bigl(-t\sum_{i=1}^m (Y_i - p_i)\bigr)$, factoring the expectation by mutual independence of $Y_1, \dots, Y_m$, and applying Part 1 with $s = -t$ to each factor gives
$$
\Pr[\overline{Y} - \mu \le -\gamma] \le e^{-t m \gamma} \mathbb{E}\left[\prod_{i=1}^m e^{-t(Y_i - p_i)}\right] = e^{-t m \gamma} \prod_{i=1}^m \mathbb{E}\bigl[e^{-t(Y_i - p_i)}\bigr] \le \exp\left(-t m \gamma + \frac{m t^2}{8}\right).
$$
Setting $t = 4\gamma > 0$ minimizes the quadratic exponent $-t m \gamma + m t^2 / 8$ and gives $-4m\gamma^2 + 2m\gamma^2 = -2m\gamma^2$, so $\Pr[\overline{Y} - \mu \le -\gamma] \le \exp(-2m\gamma^2)$. Applying the exact same argument to $\exp\bigl(t\sum_{i=1}^m (Y_i - p_i)\bigr) \ge \exp(t m \gamma)$ with $s = t = 4\gamma > 0$ yields the upper-tail inequality $\Pr[\overline{Y} - \mu \ge \gamma] \le \exp(-2m\gamma^2)$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (One-Sided AND-Amplification for $\mathrm{coRP}$).** Suppose a probabilistic polynomial-time algorithm $M$ has one-sided error on a language $L$: for every $x \in L$, $\Pr[M(x) = 1] = 1$; for every $x \notin L$, $\Pr[M(x) = 1] \le 1 - \frac{1}{q(|x|)}$, where $q(n) \ge 2$ is a polynomial. Let $M^{(m)}(x)$ execute $m$ independent trials $M_1(x), \dots, M_m(x)$ with fresh random bits and output $1$ if and only if $\bigwedge_{i=1}^m (M_i(x) = 1)$.

1. Prove that $M^{(m)}$ never falsely rejects any $x \in L$, and that for every $x \notin L$, $\Pr[M^{(m)}(x) = 1] \le \exp(-m / q(|x|))$.
2. Deduce that for any polynomial $p(n) \ge 1$, choosing $m(|x|) = \lceil p(|x|) q(|x|) \ln 2 \rceil$ yields a polynomial-time randomized algorithm with zero false negatives and false-positive probability at most $2^{-p(|x|)}$.

:::hint
Use the union bound (or complement probability) for $x \in L$, independence across trials for $x \notin L$, and the elementary inequality $1 - u \le e^{-u}$ valid for all $u \in \mathbb{R}$.
:::

:::solution
**Formal Proof.**
**Part 1.** Suppose $x \in L$. Each trial satisfies $\Pr[M_i(x) = 1] = 1$, so $\Pr[M_i(x) = 0] = 0$. Since $M^{(m)}(x) = 0$ occurs if and only if at least one trial outputs $0$, the union bound yields
$$
\Pr[M^{(m)}(x) = 0] = \Pr\left[\bigcup_{i=1}^m \{M_i(x) = 0\}\right] \le \sum_{i=1}^m \Pr[M_i(x) = 0] = 0,
$$
hence $\Pr[M^{(m)}(x) = 1] = 1$.

Now suppose $x \notin L$. Because the $m$ trials use fresh independent random bits, the events $\{M_i(x) = 1\}$ are mutually independent, and each occurs with probability at most $1 - 1/q(|x|)$. Using the standard inequality $1 - u \le e^{-u}$ (since $e^{-u} - (1 - u)$ has minimum $0$ at $u = 0$), we obtain
$$
\Pr[M^{(m)}(x) = 1] = \prod_{i=1}^m \Pr[M_i(x) = 1] \le \left(1 - \frac{1}{q(|x|)}\right)^m \le \exp\left(-\frac{m}{q(|x|)}\right).
$$

**Part 2.** Setting $m = \lceil p(|x|) q(|x|) \ln 2 \rceil$ gives $m / q(|x|) \ge p(|x|) \ln 2$, so for all $x \notin L$,
$$
\Pr[M^{(m)}(x) = 1] \le \exp\bigl(-p(|x|) \ln 2\bigr) = 2^{-p(|x|)}.
$$
Because both $p(|x|)$ and $q(|x|)$ are polynomials in $|x|$, $m(|x|)$ is bounded by a polynomial in $|x|$. Running $M$ independently $m(|x|)$ times and computing the conjunction therefore takes polynomial time in $|x|$. $\square$
:::

**Exercise 2 (Inclusions and Complement Closure Among Randomized Classes).** Prove the following structural inclusions directly from the definitions of $\mathrm{P}$, $\mathrm{RP}$, $\mathrm{coRP}$, $\mathrm{ZPP}$, and $\mathrm{BPP}$:

1. $\mathrm{P} \subseteq \mathrm{ZPP} \subseteq \mathrm{RP} \cap \mathrm{coRP}$ and $\mathrm{RP} \cup \mathrm{coRP} \subseteq \mathrm{BPP}$.
2. Both $\mathrm{BPP}$ and $\mathrm{ZPP}$ are closed under complement (if $L \in \mathrm{BPP}$ then $\overline{L} \in \mathrm{BPP}$, and similarly for $\mathrm{ZPP}$).
3. If $L \in \mathrm{RP}$ is decided by a machine $M$ consuming $r(|x|)$ random bits ($r$ a polynomial), then there exists a deterministic polynomial-time verifier $V(x, w)$ such that $x \in L \iff \exists w \in \{0, 1\}^{r(|x|)}\, (V(x, w) = 1)$.

:::hint
To prove $\mathrm{RP} \subseteq \mathrm{BPP}$, observe that an $\mathrm{RP}$ machine's $1/2$ acceptance threshold on yes instances does not yet meet $\mathrm{BPP}$'s $2/3$ threshold—amplify using $m = 2$ independent OR-repetitions! For Part 3, treat the random bit string $w$ as the deterministic witness.
:::

:::solution
**Formal Proof.**
**Part 1.** *$\mathrm{P} \subseteq \mathrm{ZPP}$:* Any deterministic polynomial-time decider $D$ for $L \in \mathrm{P}$ uses $0$ random bits, outputs $\mathbf{1}_{x \in L}$ with probability $1$, and has worst-case (hence expected) polynomial runtime, so $L \in \mathrm{ZPP}$.

*$\mathrm{ZPP} \subseteq \mathrm{RP} \cap \mathrm{coRP}$:* Let $L \in \mathrm{ZPP}$ have zero-error decider $M$ with expected runtime $T(|x|)$ bounded by a polynomial. Run $M(x)$ with a step budget of $2T(|x|)$; by Markov's inequality on its nonnegative runtime $R$, $\Pr[R > 2T(|x|)] \le \frac{\mathbb{E}[R]}{2T(|x|)} \le \frac{1}{2}$. If $M$ halts within $2T(|x|)$ steps, output its exact result; if it times out, outputting $0$ gives a polynomial-time machine that never errs when $x \notin L$ and outputs $1$ with probability at least $1/2$ when $x \in L$ (so $L \in \mathrm{RP}$), whereas outputting $1$ on timeout gives $L \in \mathrm{coRP}$.

*$\mathrm{RP} \cup \mathrm{coRP} \subseteq \mathrm{BPP}$:* If $L \in \mathrm{RP}$ is decided by $M$, define $M^{(2)}(x)$ to run $M$ independently twice and output $1$ iff at least one run outputs $1$. If $x \notin L$, $\Pr[M^{(2)}(x) = 0] = 1 \ge 2/3$; if $x \in L$, $\Pr[M^{(2)}(x) = 1] = 1 - \Pr[M(x) = 0]^2 \ge 1 - (1/2)^2 = 3/4 \ge 2/3$. Thus $L \in \mathrm{BPP}$. Symmetrically, if $L \in \mathrm{coRP}$ has decider $M$, running $M$ independently twice and outputting $1$ iff both runs output $1$ gives $\Pr[M^{(2)}(x) = 1] = 1 \ge 2/3$ for $x \in L$ and $\Pr[M^{(2)}(x) = 0] \ge 1 - (1/2)^2 = 3/4 \ge 2/3$ for $x \notin L$, so $L \in \mathrm{BPP}$.

**Part 2.** If $L \in \mathrm{BPP}$ is witnessed by $M$, define $M'(x) = 1 - M(x)$. For every $x$,
$$
\Pr\bigl[M'(x) = \mathbf{1}_{x \in \overline{L}}\bigr] = \Pr\bigl[1 - M(x) = 1 - \mathbf{1}_{x \in L}\bigr] = \Pr\bigl[M(x) = \mathbf{1}_{x \in L}\bigr] \ge \frac{2}{3},
$$
and $M'$ runs in the same polynomial time as $M$, so $\overline{L} \in \mathrm{BPP}$. Similarly, if $L \in \mathrm{ZPP}$ is solved by $M$, then $M'(x) = 1 - M(x)$ outputs $\mathbf{1}_{x \in \overline{L}}$ with probability $1$ and has the same polynomial expected runtime as $M$, so $\overline{L} \in \mathrm{ZPP}$.

**Part 3.** Let $M(x; w)$ denote the deterministic execution of $M$ on input $x$ using fixed random tape string $w \in \{0, 1\}^{r(|x|)}$, and define $V(x, w) = 1$ if $|w| = r(|x|)$ and $M(x; w) = 1$, and $V(x, w) = 0$ otherwise. Because $M$ runs in polynomial time, $V$ is a deterministic polynomial-time verifier. If $x \in L$, then $\Pr_{w}[M(x; w) = 1] \ge 1/2 > 0$, so at least one string $w \in \{0, 1\}^{r(|x|)}$ satisfies $V(x, w) = 1$. Conversely, if $x \notin L$, then $\Pr_{w}[M(x; w) = 1] = 0$, and since $w$ is drawn uniformly from the finite set $\{0, 1\}^{r(|x|)}$, every $w \in \{0, 1\}^{r(|x|)}$ satisfies $M(x; w) = 0$, so no $w$ gives $V(x, w) = 1$. $\square$
:::

**Exercise 3 (Inverse-Polynomial Advantage Amplification and Necessity of Independent Randomness).** Let $L \subseteq \{0, 1\}^*$.

1. Suppose a probabilistic polynomial-time algorithm $M$ satisfies $\Pr[M(x) = \mathbf{1}_{x \in L}] \ge \frac{1}{2} + \frac{1}{q(|x|)}$ for all $x$, where $q(n) \ge 2$ is a polynomial. Using Hoeffding's inequality, prove that taking the majority vote of $m(|x|) = 2 \bigl\lceil q(|x|)^2 (|x| + 2) \ln 2 \bigr\rceil + 1$ independent runs reduces the error probability to at most $2^{-(|x|+2)} \le 1/4$ for every $x \in \{0, 1\}^*$ in polynomial time, placing $L \in \mathrm{BPP}$.
2. Prove by constructing an explicit language $L$ and randomized polynomial-time machine $M$ that if all $m$ calls reuse the same random bit string $R$, majority voting fails to amplify success probability even when $M$ achieves success probability $3/4 \ge 2/3$ per call.

:::hint
In Part 1, verify both that $m(|x|)$ is odd and that $2 m(|x|) \gamma^2 \ge (|x| + 2) \ln 2$ with $\gamma = 1/q(|x|)$. In Part 2, take $L = \{0, 1\}^*$ and let $M(x; R)$ read two random bits $R \in \{0, 1\}^2$.
:::

:::solution
**Formal Proof.**
**Part 1.** Set $\gamma = \frac{1}{q(|x|)} \in (0, 1/2]$ and $m = 2\bigl\lceil q(|x|)^2 (|x| + 2) \ln 2 \bigr\rceil + 1$. By construction, $m$ is an odd positive integer (so majority vote never encounters a tie) bounded by a polynomial in $|x|$, and
$$
m > 2 q(|x|)^2 (|x| + 2) \ln 2 = \frac{2(|x| + 2)\ln 2}{\gamma^2} > \frac{(|x| + 2)\ln 2}{2\gamma^2},
$$
so $2m\gamma^2 > (|x| + 2)\ln 2$ for every $x \in \{0, 1\}^*$ (including $|x| = 0$). Applying the Supporting Lemma (Part 2) to the independent indicator variables $Y_i = \mathbf{1}_{M_i(x) = \mathbf{1}_{x \in L}}$ with $\mu = \mathbb{E}[\overline{Y}] \ge \frac{1}{2} + \gamma$,
$$
\Pr[\text{majority wrong}] = \Pr\left[\overline{Y} \le \frac{1}{2}\right] \le \Pr[\overline{Y} - \mu \le -\gamma] \le \exp(-2m\gamma^2) \le \exp\bigl(-(|x| + 2)\ln 2\bigr) = 2^{-(|x|+2)} \le \frac{1}{4}.
$$
Hence the majority algorithm succeeds with probability at least $3/4 \ge 2/3$ on every input $x \in \{0, 1\}^*$, and executing $m(|x|)$ independent runs of $M$ takes polynomial time in $|x|$, placing $L \in \mathrm{BPP}$.

**Part 2.** Take $L = \{0, 1\}^*$ and define $M(x; R)$ using $R = (r_1, r_2) \in \{0, 1\}^2$ uniformly distributed over the four strings $\{00, 01, 10, 11\}$ by setting
$$
M(x; R) = \begin{cases} 0, & \text{if } R = 00, \\ 1, & \text{if } R \in \{01, 10, 11\}. \end{cases}
$$
For every $x \in L$, a single run satisfies $\Pr_R[M(x; R) = 1] = \frac{3}{4} \ge \frac{2}{3}$. Now suppose $m \ge 1$ runs are executed using the same random string $R$. Whenever $R = 00$ (which occurs with probability $1/4$), every run outputs $0$, so the majority vote outputs $0 \neq \mathbf{1}_{x \in L}$. Hence for every odd $m \ge 1$, the reused-randomness majority vote has error probability $1/4$ rather than decaying exponentially in $m$. $\square$
:::`
  },

  'L100-space-complexity-reachability': {
    lemmaSection: String.raw`### Supporting Lemma: Simple-Path Length Bound and Sequential Divide-and-Conquer Recurrence

Midpoint reachability and Savitch's theorem rest on two quantitative pillars: first, any reachable vertex is reachable by a simple path of at most $N - 1$ edges, and second, reusing working memory sequentially across recursive subcalls yields additive space growth alongside multiplicative time growth.

:::lemma Cycle-Removal Simple-Path Bound and Sequential Recursion Cost

Let $G = (V, E)$ be a directed graph with $N = |V| \ge 1$ vertices.

1. **Simple-path length bound:** If there is a directed walk from $s \in V$ to $t \in V$ in $G$, then there exists a simple directed path (repeating no vertex) from $s$ to $t$ of length at most $N - 1$ edges.
2. **Sequential space-time recurrence:** Suppose a recursive procedure $\mathrm{Reach}(u, v, k)$ uses at most $b \ge 1$ working bits per call frame and, for each $k \ge 1$, makes at most $2N$ sequential recursive calls at level $k - 1$ (reclaiming all working bits of each subcall before starting the next) with at most $c_0 b$ local bit operations outside subcalls. Then the peak working space $S(k)$ and step count $T(k)$ satisfy
   $$
   S(k) \le (k + 1)b, \qquad T(k) \le (2N)^k \bigl(T(0) + c_0 b\bigr) \qquad \forall k \ge 0.
   $$

:::proof

**Part 1.** Let $\mathcal{W}$ be the nonempty set of all finite directed walks from $s$ to $t$ in $G$. By the well-ordering principle applied to the nonnegative integer edge counts of walks in $\mathcal{W}$, there exists a minimum-length walk
$$
W^* = (v_0, v_1, \dots, v_\ell) \in \mathcal{W}
$$
with $v_0 = s$, $v_\ell = t$, and $(v_r, v_{r+1}) \in E$ for all $0 \le r < \ell$. Suppose for contradiction that $W^*$ visits some vertex more than once, so there exist indices $0 \le i < j \le \ell$ with $v_i = v_j$. Form the shortened vertex sequence
$$
W' = (v_0, \dots, v_i, v_{j+1}, \dots, v_\ell).
$$
Every consecutive pair in $W'$ is an edge of $G$: for $r < i$ or $r \ge j + 1$ this follows from $W^*$, and if $j < \ell$ then $(v_i, v_{j+1}) = (v_j, v_{j+1}) \in E$ (while if $j = \ell$, $W'$ terminates at $v_i = v_\ell = t$). Moreover $W'$ starts at $v_0 = s$ (if $i = 0$ then $v_i = v_0 = s$) and ends at $t$, so $W' \in \mathcal{W}$, yet its edge count is $\ell - (j - i) < \ell$, contradicting the minimality of $\ell$. Thus $v_0, v_1, \dots, v_\ell$ are $\ell + 1$ pairwise distinct vertices of $V$. Since $|V| = N$, we obtain $\ell + 1 \le N$, i.e., $\ell \le N - 1$.

**Part 2.** We prove $S(k) \le (k + 1)b$ by induction on $k \ge 0$. At $k = 0$, no recursive calls are made, so only the base frame is allocated, giving $S(0) \le b = (0 + 1)b$. For $k \ge 1$, assuming $S(k - 1) \le kb$, while any level-$(k-1)$ subcall executes the active stack contains the level-$k$ frame ($b$ bits) plus at most $S(k - 1)$ bits for that subcall; because each subcall's workspace is reclaimed before launching the next subcall, peak simultaneous working space satisfies
$$
S(k) \le b + S(k - 1) \le b + k b = (k + 1)b.
$$

For the step count $T(k)$, the recurrence gives $T(k) \le 2N \cdot T(k - 1) + c_0 b$ for all $k \ge 1$. Expanding by induction on $k \ge 0$ yields
$$
T(k) \le (2N)^k T(0) + c_0 b \sum_{j=0}^{k-1} (2N)^j.
$$
Because $N \ge 1$, we have $2N \ge 2$ and hence $2N - 1 \ge 1$. Summing the finite geometric series gives
$$
\sum_{j=0}^{k-1} (2N)^j = \frac{(2N)^k - 1}{2N - 1} \le (2N)^k - 1 < (2N)^k.
$$
Substituting this upper bound yields $T(k) \le (2N)^k T(0) + (2N)^k c_0 b = (2N)^k (T(0) + c_0 b)$ for all $k \ge 0$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Tightness of the Path-Length Budget and Termination).** Let $R_k(u, v)$ be the bounded-length reachability predicate on a directed graph $G = (V, E)$ with $N = |V| \ge 2$ vertices.

1. Prove that for every $N \ge 2$, the directed path graph $P_N$ on vertices $\{0, 1, \dots, N-1\}$ with edges $(i, i+1)$ ($0 \le i \le N-2$) has $t = N - 1$ reachable from $s = 0$, yet $R_k(0, N - 1)$ is false whenever $k < \lceil \log_2(N - 1) \rceil$ (for $N \ge 3$). Evaluate the exact minimum $k$ needed for $N = 8$, explicitly showing why $k = 2$ fails while $k = 3$ succeeds.
2. Consider replacing $R_k(u, v)$ by the unbounded recursive definition $R(u, v) \equiv (u = v) \lor ((u, v) \in E) \lor \bigvee_{w \in V} (R(u, w) \land R(w, v))$ evaluated directly without a depth parameter. Prove that this recursion fails to terminate on the $2$-vertex graph $V = \{0, 1\}$, $E = \{(1, 0)\}$ for input $(s, t) = (0, 1)$.

:::hint
In Part 1, recall that $R_k(u, v)$ holds if and only if there is a directed walk of at most $2^k$ edges from $u$ to $v$, and note the unique walk in $P_N$ from $0$ to $N-1$. In Part 2, trace the very first midpoint choice $w = 0$.
:::

:::solution
**Formal Proof.**
**Part 1.** In the directed path $P_N$, every vertex $i \in \{0, \dots, N-2\}$ has out-degree $1$ with sole outgoing edge $(i, i+1)$, and vertex $N-1$ has out-degree $0$. Consequently, starting from $0$, the unique vertex reached after $d$ edges ($0 \le d \le N - 1$) is vertex $d$, and no walk of length strictly greater than $N - 1$ starts at $0$. Hence the unique directed walk from $0$ to $N - 1$ in $P_N$ has length exactly $N - 1$.

By the reachability characterization proved in the lecture, $R_k(0, N - 1)$ holds if and only if there exists a directed walk from $0$ to $N - 1$ of at most $2^k$ edges. Since the only such walk has length $N - 1$, $R_k(0, N - 1)$ holds if and only if $2^k \ge N - 1$. For $N \ge 3$, taking base-$2$ logarithms gives $k \ge \log_2(N - 1)$, and because $k$ is an integer, $k \ge \lceil \log_2(N - 1) \rceil$. Thus every $k < \lceil \log_2(N - 1) \rceil$ has $2^k < N - 1$ and makes $R_k(0, N - 1)$ false. For $N = 8$, the path has $N - 1 = 7$ edges: $k = 2$ covers walks of at most $2^2 = 4 < 7$ edges and returns false, whereas $k = 3$ covers $2^3 = 8 \ge 7$ edges and returns true. (Note that $k_0 = \lceil \log_2 N \rceil$ always satisfies $2^{k_0} \ge N > N - 1$, and matches $\lceil \log_2(N - 1) \rceil$ whenever $N \neq 2^r + 1$.)

**Part 2.** On the $2$-vertex directed graph $V = \{0, 1\}$, $E = \{(1, 0)\}$ with input $(s, t) = (0, 1)$, the base conditions $0 = 1$ and $(0, 1) \in E$ both fail. Consequently, evaluating $R(0, 1)$ enters the disjunction over $w \in \{0, 1\}$ and begins at $w = 0$ by testing $R(0, 0) \land R(0, 1)$. The left conjunct $R(0, 0)$ immediately evaluates to true by the base case $0 = 0$, so the evaluation proceeds to the right conjunct $R(0, 1)$—re-entering the exact same call with identical arguments $(0, 1)$. By induction, the call stack grows infinitely without returning. (Even if the candidate order begins with $w = 1$ first, evaluating $R(0, 1) \land R(1, 1)$ immediately re-invokes $R(0, 1)$ on the left conjunct.) A finite level budget $k$ provides the strictly decreasing variant $k \mapsto k - 1$ needed to guarantee termination. $\square$
:::

**Exercise 2 (Path Witness Extraction and $\mathrm{NL} \subseteq \mathrm{DSPACE}(\log^2 n)$).** Consider a directed graph $G = (V, E)$ with $N = |V| \ge 1$ and $k_0 = \lceil \log_2 N \rceil$.

1. Given a write-only output tape (whose cells do not count toward working space), design a recursive procedure $\mathrm{PrintWalk}(u, v, k)$ using $\mathrm{Reach}$ that, whenever $R_{k_0}(s, t)$ holds, outputs a valid sequence of vertices forming a directed walk from $s$ to $t$ while still using only $O(\log^2 N)$ bits of working space. Prove both correctness and the $O(\log^2 N)$ space bound.
2. Define $\mathrm{NL} = \mathrm{NSPACE}(\lceil \log_2 n \rceil)$. Prove carefully from Savitch's theorem why $\mathrm{NL} \subseteq \mathrm{DSPACE}(\log^2 n)$ holds even though the input length $n$ is measured in bits rather than vertices $N$.

:::hint
In Part 1, print $s$ once at the outset, and let $\mathrm{PrintWalk}(u, v, k)$ output the suffix vertices after $u$ (emitting $v$ if $k = 0$ and $u \neq v$, and emitting nothing if $u = v$). In Part 2, count the total number of configurations $N$ of an $O(\log n)$-space nondeterministic machine.
:::

:::solution
**Formal Proof.**
**Part 1.** First test $\mathrm{Reach}(s, t, k_0)$; if false, reject and halt. Otherwise output $s$ to the write-only output tape and call $\mathrm{PrintWalk}(s, t, k_0)$, defined as follows for inputs $(u, v, k)$ satisfying $R_k(u, v)$:
- If $k = 0$: if $u = v$, return without writing; if $u \neq v$ (so $(u, v) \in E$), write $v$ and return.
- If $k \ge 1$: iterate over $w \in V$ in fixed order; call $\mathrm{Reach}(u, w, k - 1)$ and (if true) $\mathrm{Reach}(w, v, k - 1)$ sequentially in reclaimed workspace. For the first $w$ where both return true, recursively invoke $\mathrm{PrintWalk}(u, w, k - 1)$, reclaim its workspace, and then recursively invoke $\mathrm{PrintWalk}(w, v, k - 1)$.

*Correctness:* We prove by induction on $k \ge 0$ that whenever $R_k(u, v)$ holds, $\mathrm{PrintWalk}(u, v, k)$ writes a finite vertex sequence $w_1, \dots, w_r$ ($r \ge 0$) such that $u, w_1, \dots, w_r$ is a valid directed walk from $u$ to $v$ (with $r = 0$ permitted when $u = v$). At $k = 0$, $R_0(u, v)$ means $u = v$ or $(u, v) \in E$: if $u = v$, emitting nothing leaves the $0$-edge walk $(u)$ from $u$ to $u$; if $u \neq v$, emitting $v$ gives $(u, v) \in E$, a valid $1$-edge walk from $u$ to $v$. For $k \ge 1$, since $R_k(u, v)$ holds, at least one $w \in V$ satisfies both $R_{k-1}(u, w)$ and $R_{k-1}(w, v)$, so the loop finds the first such $w$. By the induction hypothesis, $\mathrm{PrintWalk}(u, w, k-1)$ writes suffix $A$ forming a valid walk $u \leadsto w$, and $\mathrm{PrintWalk}(w, v, k-1)$ writes suffix $B$ forming a valid walk $w \leadsto v$. Their concatenation $u, A, B$ is therefore a valid directed walk from $u$ to $v$. Printing $s$ once before $\mathrm{PrintWalk}(s, t, k_0)$ outputs a valid directed walk from $s$ to $t$.

*Space bound:* Each frame of $\mathrm{PrintWalk}$ stores $(u, v, w, k, \text{phase})$ in $b = O(\log N)$ bits. During the search for $w$, calling $\mathrm{Reach}$ at level $k - 1$ uses $O(k \log N)$ bits and is reclaimed before any recursive call to $\mathrm{PrintWalk}$. Because the two calls $\mathrm{PrintWalk}(u, w, k - 1)$ and $\mathrm{PrintWalk}(w, v, k - 1)$ run sequentially and reclaim all lower-level bits between them, the Supporting Lemma (Part 2) gives peak working space $S(k_0) \le (k_0 + 1) b = O(\log^2 N)$ bits.

**Part 2.** Let $L \in \mathrm{NL}$, decided by a nondeterministic Turing machine $M$ visiting at most $c_0 \log_2 n$ work-tape cells on any input $x$ of bit length $n \ge 2$. Since $s(n) = \lceil \log_2 n \rceil$ is space-constructible (computable in $O(\log n)$ space by counting input length in binary), Savitch's theorem directly applies with $s(n) = \lceil \log_2 n \rceil \ge \log_2 n$: each configuration $C = (q, h_{\mathrm{in}}, h_{\mathrm{work}}, W)$ uses $O(1)$ bits for state $q$, $\lceil \log_2 n \rceil$ bits for input head $h_{\mathrm{in}}$, $O(\log \log n)$ bits for work head(s) $h_{\mathrm{work}}$, and $O(\log n)$ bits for work-tape contents $W$, totaling $O(\log n)$ bits. Hence the implicit configuration graph $G_{M, x}$ has $N \le 2^{c \log_2 n} = n^c$ vertices for a constant $c > 0$. Running midpoint reachability on $G_{M, x}$ with $k_0 = \lceil \log_2 N \rceil = O(\log n)$ uses $O(\log^2 N) = O(\log^2 n)$ bits of deterministic work-tape space, proving $\mathrm{NL} \subseteq \mathrm{DSPACE}(\log^2 n)$. $\square$
:::

**Exercise 3 (Closure Properties of $\mathrm{DSPACE}$ and Containment $\mathrm{P} \subseteq \mathrm{PSPACE}$).** Let $s : \mathbb{Z}_{\ge 1} \to \mathbb{Z}_{\ge 1}$ be a space bound.

1. Prove that $\mathrm{DSPACE}(s(n))$ and $\mathrm{PSPACE}$ are closed under complement ($L \in \mathrm{DSPACE}(s(n)) \implies \overline{L} \in \mathrm{DSPACE}(s(n))$) and finite union.
2. Prove that every deterministic algorithm running in worst-case time $T(n) \ge 1$ uses at most $O(T(n))$ work-tape cells, and deduce that $\mathrm{P} \subseteq \mathrm{PSPACE}$.
3. Prove that any language $L \subseteq \{0, 1\}^*$ admitting a polynomial-length witness bound $p(n)$ and deterministic polynomial-time verifier $V(x, w)$ belongs to $\mathrm{PSPACE}$.

:::hint
For Part 1, modify a deterministic decider without increasing visited work-tape cells; for union, reset or reuse the same work tape sequentially. For Part 2, track the maximum displacement of a work-tape head over $T(n)$ steps. For Part 3, deterministically iterate over all candidate strings $w$ of length at most $p(|x|)$ in reused workspace.
:::

:::solution
**Formal Proof.**
**Part 1.** Suppose $L \in \mathrm{DSPACE}(s(n))$ is decided by a deterministic Turing machine $M$ visiting $O(s(n))$ work-tape cells and halting on every input $x$. (If $M$ could loop forever on some input without exceeding $c s(n)$ cells, one may add a step counter up to the total number of distinct configurations $2^{c' s(n)}$, requiring $O(s(n))$ work-tape bits, to guarantee halting in all cases.) Define $M'$ to simulate $M(x)$ identically and invert its final decision ($1 \mapsto 0$, $0 \mapsto 1$). Then $M'$ decides $\overline{L}$ using the exact same $O(s(n))$ work-tape cells, so $\overline{L} \in \mathrm{DSPACE}(s(n))$. Because $\mathrm{PSPACE} = \bigcup_{c \ge 1} \mathrm{DSPACE}(n^c)$, closure of each $\mathrm{DSPACE}(n^c)$ under complement implies closure of $\mathrm{PSPACE}$ under complement.

For union, if $L_1 \in \mathrm{DSPACE}(s_1(n))$ and $L_2 \in \mathrm{DSPACE}(s_2(n))$ have halting deciders $M_1, M_2$, a machine $M_\cup(x)$ runs $M_1(x)$ on the work tape; if $M_1(x) = 1$, it halts and outputs $1$; otherwise it erases the used work-tape cells back to the start and runs $M_2(x)$, outputting $M_2(x)$. Reusing the work tape uses $O(\max(s_1(n), s_2(n)))$ space. In particular, if $L_1, L_2 \in \mathrm{PSPACE}$ with $s_1(n) = n^{c_1}$ and $s_2(n) = n^{c_2}$, then $L_1 \cup L_2 \in \mathrm{DSPACE}(n^{\max(c_1, c_2)}) \subseteq \mathrm{PSPACE}$.

**Part 2.** Let $M$ be a deterministic Turing machine running in worst-case time $T(n)$ on inputs of length $n$. Starting from blank work tapes, in each computation step a tape head moves at most $1$ cell left or right and writes at most $1$ symbol on each work tape. Hence after $T(n)$ steps, each work-tape head has visited at most $T(n) + 1 = O(T(n))$ cells. Thus any deterministic time-$T(n)$ language lies in $\mathrm{DSPACE}(T(n))$. If $L \in \mathrm{P}$, then $T(n) \le C n^d + C$ for constants $C, d \ge 1$, so $T(n) = O(n^d)$ and $L \in \mathrm{DSPACE}(n^d) \subseteq \mathrm{PSPACE}$.

**Part 3.** Let $L$ have witness-length polynomial $p(n)$ and deterministic verifier $V(x, w)$ running in time at most $C(|x| + |w| + 1)^d$. On input $x$ of length $n$, construct a deterministic machine $D$ that maintains a counter/candidate string $w \in \{0, 1\}^*$ of length at most $p(n)$ on a dedicated work tape ($O(p(n))$ cells) and enumerates all strings $w$ of length $0 \le |w| \le p(n)$ in lexicographic order. For each candidate $w$, $D$ simulates $V(x, w)$ on a separate workspace tape: by Part 2, because $V(x, w)$ runs in time $O((n + p(n) + 1)^d)$, each simulation visits at most $O((n + p(n) + 1)^d)$ work-tape cells. After each simulation, $D$ erases the simulation tape before testing the next candidate $w$, outputting $1$ if any $w$ yields $V(x, w) = 1$ and $0$ otherwise. Total work-tape space is $O(p(n) + (n + p(n) + 1)^d)$, which is polynomial in $n$, placing $L \in \mathrm{PSPACE}$. $\square$
:::`
  },

  'L101-quantum-queries-phase-kickback': {
    lemmaSection: String.raw`### Supporting Lemma: Unitarity of Bit Oracles and Walsh-Hadamard Orthogonality

To make phase kickback and single-query interference mathematically self-contained, we first verify directly that every Boolean bit oracle $U_f$ defines a valid unitary operator and establish the character orthogonality and Parseval identities for the Walsh-Hadamard transform on $\mathbb{F}_2^n$.

:::lemma Unitarity of $U_f$, Character Orthogonality on $\mathbb{F}_2^n$, and Walsh-Hadamard Parseval Identity

Let $f : \{0, 1\}^n \to \{0, 1\}$ be any Boolean function, and define the Walsh-Hadamard coefficients of $(-1)^f$ by
$$
\widehat{f}(z) = \frac{1}{2^n} \sum_{x \in \{0, 1\}^n} (-1)^{f(x) \oplus x \cdot z} \qquad \bigl(z \in \{0, 1\}^n\bigr).
$$

1. **Bit-oracle unitarity:** The $(n+1)$-qubit linear operator $U_f$ defined on computational basis states by $U_f |x\rangle|b\rangle = |x\rangle|b \oplus f(x)\rangle$ satisfies $U_f^2 = I_{2^{n+1}}$ and $U_f^\dagger = U_f$; hence $U_f$ is unitary.
2. **Character orthogonality:** For every $w \in \{0, 1\}^n$,
   $$
   \frac{1}{2^n} \sum_{x \in \{0, 1\}^n} (-1)^{w \cdot x} = \delta_{w, 0^n}.
   $$
3. **Inversion and Parseval identity:** For every $x \in \{0, 1\}^n$, $(-1)^{f(x)} = \sum_{z \in \{0, 1\}^n} \widehat{f}(z)(-1)^{x \cdot z}$, and $\sum_{z \in \{0, 1\}^n} |\widehat{f}(z)|^2 = 1$.

:::proof

**Part 1.** For every computational basis state $|x\rangle|b\rangle$ ($x \in \{0, 1\}^n$, $b \in \{0, 1\}$), since $f(x) \oplus f(x) \equiv 0 \pmod 2$,
$$
U_f^2 |x\rangle|b\rangle = U_f |x\rangle|b \oplus f(x)\rangle = |x\rangle\bigl((b \oplus f(x)) \oplus f(x)\bigr) = |x\rangle|b\rangle.
$$
By linearity over the basis $\{|x\rangle|b\rangle\}$, $U_f^2 = I_{2^{n+1}}$. Moreover, for any two basis states $|x\rangle|b\rangle$ and $|x'\rangle|b'\rangle$,
$$
\langle x'|\langle b'| U_f |x\rangle|b\rangle = \langle x'|x\rangle \langle b' | b \oplus f(x)\rangle = \delta_{x', x}\delta_{b', b \oplus f(x)}.
$$
Because $b' = b \oplus f(x) \iff b = b' \oplus f(x')$ whenever $x = x'$, the matrix of $U_f$ in the computational basis is real and symmetric, so $U_f^\dagger = U_f$. Combining both identities gives $U_f^\dagger U_f = U_f^2 = I_{2^{n+1}} = U_f U_f^\dagger$, proving $U_f$ is unitary.

**Part 2.** If $w = 0^n$, then $w \cdot x = 0$ for every $x \in \{0, 1\}^n$, so the sum equals $\frac{1}{2^n}\sum_{x \in \{0, 1\}^n} 1 = 1$. Now suppose $w \neq 0^n$. Choose an index $j \in \{1, \dots, n\}$ with $w_j = 1$, and let $e^{(j)} \in \{0, 1\}^n$ denote the vector with $1$ in coordinate $j$ and $0$ elsewhere. The involution $x \mapsto x \oplus e^{(j)}$ is a bijection on $\{0, 1\}^n$ satisfying
$$
w \cdot \bigl(x \oplus e^{(j)}\bigr) \equiv w \cdot x + w \cdot e^{(j)} = (w \cdot x) \oplus w_j = (w \cdot x) \oplus 1 \pmod 2.
$$
Writing $S = \sum_{x \in \{0, 1\}^n} (-1)^{w \cdot x}$, reindexing the sum by $x \mapsto x \oplus e^{(j)}$ yields
$$
S = \sum_{x \in \{0, 1\}^n} (-1)^{w \cdot (x \oplus e^{(j)})} = \sum_{x \in \{0, 1\}^n} -(-1)^{w \cdot x} = -S,
$$
which forces $2S = 0$ and hence $S = 0$. Dividing by $2^n$ gives $\delta_{w, 0^n}$.

**Part 3.** Using Part 2 with $w = x \oplus x'$ and exchanging summation order,
$$
\sum_{z \in \{0, 1\}^n} \widehat{f}(z) (-1)^{x \cdot z} = \sum_{x' \in \{0, 1\}^n} (-1)^{f(x')} \left(\frac{1}{2^n}\sum_{z \in \{0, 1\}^n} (-1)^{(x \oplus x') \cdot z}\right) = \sum_{x' \in \{0, 1\}^n} (-1)^{f(x')} \delta_{x, x'} = (-1)^{f(x)}.
$$
Similarly, expanding $|\widehat{f}(z)|^2 = \widehat{f}(z)^2$ (since $\widehat{f}(z) \in \mathbb{R}$) and applying Part 2 to the inner sum over $z$ gives
$$
\sum_{z \in \{0, 1\}^n} |\widehat{f}(z)|^2 = \frac{1}{2^n} \sum_{x, x' \in \{0, 1\}^n} (-1)^{f(x) \oplus f(x')} \left(\frac{1}{2^n}\sum_{z \in \{0, 1\}^n} (-1)^{(x \oplus x') \cdot z}\right) = \frac{1}{2^n}\sum_{x \in \{0, 1\}^n} (-1)^{f(x) \oplus f(x)} = 1,
$$
establishing the Parseval identity. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Effect of the Target State $|+\rangle$ and General Ancilla States).** Consider the single-query circuit from the lecture: prepare $|0^n\rangle \otimes |\phi\rangle$, apply $H^{\otimes n} \otimes I$, query $U_f$ once, apply $H^{\otimes n} \otimes I$, and measure the $n$-qubit input register in the computational basis. Suppose the target qubit is initialized in an arbitrary normalized state $|\phi\rangle = c_+ |+\rangle + c_- |-\rangle$ ($|c_+|^2 + |c_-|^2 = 1$).

1. Derive the exact joint $(n+1)$-qubit state immediately before measurement in terms of $c_+$, $c_-$, $|0^n\rangle$, $|+\rangle$, $|-\rangle$, and the Walsh-Hadamard coefficients $\widehat{f}(z) = \frac{1}{2^n}\sum_{x \in \{0, 1\}^n} (-1)^{f(x) \oplus x \cdot z}$.
2. Prove that for any Boolean function $f$, measuring the input register yields outcome $z \in \{0, 1\}^n$ with probability $P(z) = |c_+|^2 \delta_{z, 0^n} + |c_-|^2 |\widehat{f}(z)|^2$, and specialize to $|\phi\rangle = |+\rangle$ ($c_+ = 1, c_- = 0$) to prove that $0^n$ is observed with probability $1$, yielding zero information about $f$.

:::hint
Check $U_f(|x\rangle \otimes |+\rangle)$ directly from $X|+\rangle = |+\rangle$ before expanding $U_f$ by linearity on $c_+ |+\rangle + c_- |-\rangle$, and use orthogonality $\langle + | - \rangle = 0$ when computing measurement probabilities.
:::

:::solution
**Formal Proof.**
**Part 1.** First evaluate $U_f$ on $|x\rangle \otimes |+\rangle$: since $|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle)$, linearity gives
$$
U_f\bigl(|x\rangle \otimes |+\rangle\bigr) = \frac{1}{\sqrt{2}}\bigl(|x\rangle|0 \oplus f(x)\rangle + |x\rangle|1 \oplus f(x)\rangle\bigr) = |x\rangle \otimes |+\rangle
$$
in both cases $f(x) = 0$ and $f(x) = 1$ (since $X|+\rangle = |+\rangle$). By phase kickback, $U_f(|x\rangle \otimes |-\rangle) = (-1)^{f(x)}|x\rangle \otimes |-\rangle$.

Applying $H^{\otimes n} \otimes I$ to $|0^n\rangle \otimes |\phi\rangle$ produces $\left(\frac{1}{2^{n/2}}\sum_{x \in \{0,1\}^n}|x\rangle\right) \otimes (c_+ |+\rangle + c_- |-\rangle)$. Applying $U_f$ by linearity yields
$$
c_+ \left(\frac{1}{2^{n/2}}\sum_{x \in \{0,1\}^n}|x\rangle\right) \otimes |+\rangle + c_- \left(\frac{1}{2^{n/2}}\sum_{x \in \{0,1\}^n}(-1)^{f(x)}|x\rangle\right) \otimes |-\rangle.
$$
Now apply $H^{\otimes n} \otimes I$. Since $(H^{\otimes n})^2 = I_{2^n}$, the first term returns $H^{\otimes n}(H^{\otimes n}|0^n\rangle) = |0^n\rangle$, while expanding $H^{\otimes n}|x\rangle = \frac{1}{2^{n/2}}\sum_{z \in \{0,1\}^n}(-1)^{x \cdot z}|z\rangle$ in the second term gives the joint pre-measurement state
$$
|\Psi_{\mathrm{out}}\rangle = c_+ |0^n\rangle \otimes |+\rangle + c_- \left(\sum_{z \in \{0, 1\}^n} \widehat{f}(z)|z\rangle\right) \otimes |-\rangle.
$$

**Part 2.** Measuring the $n$-qubit input register in the computational basis corresponds to the orthogonal projectors $\Pi_z = |z\rangle\langle z| \otimes I_2$ for $z \in \{0, 1\}^n$. Applying $\Pi_z$ to $|\Psi_{\mathrm{out}}\rangle$ gives
$$
\Pi_z |\Psi_{\mathrm{out}}\rangle = c_+ \delta_{z, 0^n} |0^n\rangle \otimes |+\rangle + c_- \widehat{f}(z) |z\rangle \otimes |-\rangle.
$$
Because $\langle + | - \rangle = \frac{1}{2}(1 - 1) = 0$, the two components $|z\rangle \otimes |+\rangle$ and $|z\rangle \otimes |-\rangle$ are mutually orthogonal unit vectors. Hence
$$
P(z) = \bigl\|\Pi_z |\Psi_{\mathrm{out}}\rangle\bigr\|_2^2 = |c_+|^2 \delta_{z, 0^n} + |c_-|^2 |\widehat{f}(z)|^2.
$$
(Note $\sum_z P(z) = |c_+|^2 + |c_-|^2 \sum_z |\widehat{f}(z)|^2 = |c_+|^2 + |c_-|^2 = 1$ by the Parseval identity.) When $|\phi\rangle = |+\rangle$, we have $c_+ = 1$ and $c_- = 0$, so $|\Psi_{\mathrm{out}}\rangle = |0^n\rangle \otimes |+\rangle$ and $P(0^n) = 1$ for every $f : \{0, 1\}^n \to \{0, 1\}$, revealing no information whatsoever about $f$. $\square$
:::

**Exercise 2 (Affine Boolean Functions $f(x) = (s \cdot x) \oplus c$).** Suppose $f : \{0, 1\}^n \to \{0, 1\}$ is promised to have the affine form $f(x) = (s \cdot x) \oplus c \pmod 2$ for unknown $s \in \{0, 1\}^n$ and $c \in \{0, 1\}$.

1. Prove that the single-query Bernstein-Vazirani circuit with target $|-\rangle$ still outputs $s$ with probability $1$, and show why measuring this final state gives zero information about $c$.
2. Prove that any deterministic classical query algorithm determining the full pair $(s, c)$ requires at least $n + 1$ queries, whereas $2$ quantum queries recover $(s, c)$ with probability $1$.

:::hint
In Part 1, factor $(-1)^c$ out as a global phase $(-1)^c |s\rangle \otimes |-\rangle$. In Part 2, represent a transcript of $q \le n$ queries as an affine linear map $\mathbb{F}_2^{n+1} \to \mathbb{F}_2^q$, and use a second query on $|0^n\rangle|0\rangle$ quantumly.
:::

:::solution
**Formal Proof.**
**Part 1.** Substituting $f(x) = (s \cdot x) \oplus c$ into the amplitude of $|z\rangle$ in $|\psi_{\mathrm{out}}\rangle$ gives
$$
\widehat{f}(z) = \frac{1}{2^n}\sum_{x \in \{0, 1\}^n} (-1)^{(s \cdot x) \oplus c \oplus (x \cdot z)} = (-1)^c \cdot \frac{1}{2^n}\sum_{x \in \{0, 1\}^n} (-1)^{(s \oplus z) \cdot x} = (-1)^c \delta_{s, z}
$$
by character orthogonality (Supporting Lemma, Part 2). Hence the pre-measurement state of the $(n+1)$-qubit system is $(-1)^c |s\rangle \otimes |-\rangle$. Measuring the input register returns $s$ with probability $|(-1)^c|^2 = 1$, and because $(-1)^c$ is a global phase independent of $z$ and the measurement basis, the outcome distribution is identical for $c = 0$ and $c = 1$, revealing no information about $c$.

**Part 2.** Suppose a deterministic classical algorithm makes $q \le n$ queries. Fix the query transcript obtained when every query returns $0$: the queries are fixed vectors $x^{(1)}, \dots, x^{(q)} \in \mathbb{F}_2^n$ (even if the algorithm is adaptive, along the all-zero answer branch the sequence of queries is uniquely determined). Define the $\mathbb{F}_2$-linear map $T : \mathbb{F}_2^{n+1} \to \mathbb{F}_2^q$ by
$$
T(s, c) = \bigl((s \cdot x^{(1)}) \oplus c,\; \dots,\; (s \cdot x^{(q)}) \oplus c\bigr).
$$
Since $|\mathbb{F}_2^{n+1}| = 2^{n+1} > 2^q = |\mathbb{F}_2^q|$ whenever $q \le n$ (equivalently $\dim \ker T \ge (n + 1) - q \ge 1$), by the pigeonhole principle there exist two distinct secrets $(s, c) \neq (s', c')$ with $T(s, c) = T(s', c')$. (In fact, choosing any nonzero $(u, b) \in \ker T$ yields $(s, c) = (0^n, 0)$ and $(s', c') = (u, b)$, both of which return $0$ on every query $x^{(1)}, \dots, x^{(q)}$.) Because a deterministic algorithm receives the exact same all-zero transcript for both $(s, c)$ and $(s', c')$, it must fail on at least one of them. Thus at least $n + 1$ classical queries are required.

Quantumly, $2$ queries suffice with certainty: first run the Bernstein-Vazirani circuit with target $|-\rangle$ to measure $s$ with probability $1$ (Part 1); second, prepare $|0^n\rangle|0\rangle$, apply $U_f$ once to obtain $|0^n\rangle|0 \oplus f(0^n)\rangle = |0^n\rangle|c\rangle$, and measure the target qubit in the computational basis to read $c = f(0^n)$ with probability $1$. $\square$
:::

**Exercise 3 (Randomized Classical Queries vs. Quantum Exactness for Deutsch-Jozsa).** Consider the Deutsch-Jozsa promise on $f : \{0, 1\}^n \to \{0, 1\}$ ($n \ge 1$): either $f$ is constant or $f$ is balanced ($|\{x : f(x) = 0\}| = 2^{n-1}$).

1. Prove that for any target error $\varepsilon \in (0, 1/2)$, a randomized classical algorithm making $q = \lceil \log_2(1/\varepsilon) \rceil + 1$ uniformly random queries solves Deutsch-Jozsa with zero error on constant functions and error probability at most $\varepsilon$ on balanced functions.
2. Using an averaging (minimax) argument over the uniform mixture of constant and balanced functions, prove that any $1$-query randomized classical algorithm must have worst-case error probability at least $1/2$ (and hence $q \ge 2$ is necessary even with randomness, in contrast to $1$ exact quantum query).

:::hint
In Part 1, sample $X_1, \dots, X_q \in \{0, 1\}^n$ independently and uniformly, and output "constant" iff all $q$ queried values $f(X_j)$ agree. In Part 2, compare the distribution over $f(x_1)$ under a random constant function vs. a uniform balanced function.
:::

:::solution
**Formal Proof.**
**Part 1.** Let the randomized algorithm draw $X_1, \dots, X_q \in \{0, 1\}^n$ independently and uniformly at random, query $f(X_1), \dots, f(X_q)$, output "constant" if $f(X_1) = f(X_2) = \dots = f(X_q)$, and output "balanced" otherwise.
- If $f$ is constant, then $f(X_1) = \dots = f(X_q)$ holds with probability $1$, so the algorithm outputs "constant" with probability $1$ (error $0$).
- If $f$ is balanced, then in each independent draw $\Pr[f(X_j) = 0] = \frac{2^{n-1}}{2^n} = \frac{1}{2}$ and $\Pr[f(X_j) = 1] = \frac{1}{2}$. By independence, $\Pr[\forall j,\, f(X_j) = 0] = 2^{-q}$ and $\Pr[\forall j,\, f(X_j) = 1] = 2^{-q}$. Because these two events are disjoint, the false-"constant" error probability is
  $$
  \Pr\bigl[f(X_1) = \dots = f(X_q)\bigr] = 2^{-q} + 2^{-q} = 2^{-(q-1)}.
  $$
Choosing $q = \lceil \log_2(1/\varepsilon) \rceil + 1$ guarantees $q - 1 \ge \log_2(1/\varepsilon)$ and hence error probability $2^{-(q-1)} \le \varepsilon$.

**Part 2.** Consider the following input distribution $\mathcal{D}$ over valid Deutsch-Jozsa functions: flip an unbiased coin; with probability $1/2$ pick $f$ uniformly from the two constant functions $\{f \equiv 0, f \equiv 1\}$, and with probability $1/2$ pick $f$ uniformly from all $\binom{2^n}{2^{n-1}}$ balanced functions. Fix any deterministic $1$-query algorithm $A$, which queries a single fixed input $x_1 \in \{0, 1\}^n$ and outputs $A(b) \in \{\text{const}, \text{bal}\}$ based solely on the bit $b = f(x_1)$.

For any $x_1 \in \{0, 1\}^n$, under the constant component of $\mathcal{D}$ we have $\Pr[f(x_1) = 0] = \Pr[f(x_1) = 1] = 1/2$, and under the uniform balanced component, by symmetry across $\{0, 1\}^n$ (half of all balanced functions have $f(x_1) = 0$ and half have $f(x_1) = 1$), we again have $\Pr[f(x_1) = 0] = \Pr[f(x_1) = 1] = 1/2$. Therefore, conditioned on observing $f(x_1) = b$ for either $b \in \{0, 1\}$, Bayes' rule gives posterior probability $1/2$ that $f$ is constant and $1/2$ that $f$ is balanced. Consequently, whether $A(b)$ outputs $\text{const}$ or $\text{bal}$, its conditional error probability given $f(x_1) = b$ is $1/2$, so
$$
\Pr_{f \sim \mathcal{D}}\bigl[A \text{ errs on } f\bigr] = \frac{1}{2}.
$$
Every $1$-query randomized algorithm $R$ is a probability distribution over deterministic $1$-query algorithms $A$. By linearity of expectation, $\mathbb{E}_{f \sim \mathcal{D}}[\Pr_R[R \text{ errs on } f]] = \frac{1}{2}$. Because the maximum over all valid inputs $f$ is at least the expectation over $\mathcal{D}$, there exists at least one valid function $f$ on which $R$ errs with probability at least $1/2$. $\square$
:::`
  },

  'L102-grover-search-query-bounds': {
    lemmaSection: String.raw`### Supporting Lemma: Pure-State Distinguishability and Euclidean Distance Bound

The BBBV hybrid lower bound converts a gap between measurement outcome probabilities of two quantum states $|\psi\rangle$ and $|\phi\rangle$ into a lower bound on their Euclidean distance $\||\psi\rangle - |\phi\rangle\|_2$. We prove this rank-two spectral distinguishability inequality from first principles.

:::lemma Pure-State Measurement Distinguishability and Euclidean Distance Inequality

Let $|\psi\rangle$ and $|\phi\rangle$ be unit vectors in a finite-dimensional Hilbert space $\mathcal{H}$, and let $\Pi$ be any orthogonal projector ($\Pi^\dagger = \Pi = \Pi^2$).

1. **Rank-two spectrum:** On $\mathcal{V} = \mathrm{span}\{|\psi\rangle, |\phi\rangle\}$, the Hermitian operator $\Delta = |\psi\rangle\langle\psi| - |\phi\rangle\langle\phi|$ has eigenvalues $\pm\sqrt{1 - |\langle\psi|\phi\rangle|^2}$ (and acts as $0$ on $\mathcal{V}^\perp$).
2. **Projector trace bound:** $\bigl|\langle\psi|\Pi|\psi\rangle - \langle\phi|\Pi|\phi\rangle\bigr| \le \sqrt{1 - |\langle\psi|\phi\rangle|^2}$.
3. **Euclidean distance bound:** $\sqrt{1 - |\langle\psi|\phi\rangle|^2} \le \bigl\||\psi\rangle - |\phi\rangle\bigr\|_2$, and hence $\bigl|\langle\psi|\Pi|\psi\rangle - \langle\phi|\Pi|\phi\rangle\bigr| \le \bigl\||\psi\rangle - |\phi\rangle\bigr\|_2$.

:::proof

**Part 1.** By the Cauchy-Schwarz inequality, $c = |\langle\psi|\phi\rangle| \in [0, 1]$. Choose a real phase $\alpha$ so that $\langle\psi|e^{i\alpha}\phi\rangle = c$ (setting $\alpha = 0$ if $\langle\psi|\phi\rangle = 0$, and $e^{i\alpha} = \overline{\langle\psi|\phi\rangle}/c$ otherwise), and write $|\tilde{\phi}\rangle = e^{i\alpha}|\phi\rangle$. Because $|\tilde{\phi}\rangle\langle\tilde{\phi}| = |\phi\rangle\langle\phi|$, we have $\Delta = |\psi\rangle\langle\psi| - |\tilde{\phi}\rangle\langle\tilde{\phi}|$.

If $c = 1$, then $\||\psi\rangle - |\tilde{\phi}\rangle\|_2^2 = 2 - 2\operatorname{Re}\langle\psi|\tilde{\phi}\rangle = 0$, so $|\psi\rangle = |\tilde{\phi}\rangle$, $\Delta = 0$, and all eigenvalues are $0 = \pm\sqrt{1 - 1^2}$, proving all three parts with equality $0 \le \||\psi\rangle - |\phi\rangle\|_2$.

Assume now $c < 1$, and set $s = \sqrt{1 - c^2} > 0$. Define $|e_\perp\rangle = \frac{|\tilde{\phi}\rangle - c|\psi\rangle}{s}$. Direct computation shows
$$
\langle\psi|e_\perp\rangle = \frac{\langle\psi|\tilde{\phi}\rangle - c\langle\psi|\psi\rangle}{s} = \frac{c - c}{s} = 0,
$$
$$
\langle e_\perp|e_\perp\rangle = \frac{\langle\tilde{\phi}|\tilde{\phi}\rangle - 2c\operatorname{Re}\langle\psi|\tilde{\phi}\rangle + c^2\langle\psi|\psi\rangle}{s^2} = \frac{1 - 2c^2 + c^2}{1 - c^2} = 1,
$$
so $\{|\psi\rangle, |e_\perp\rangle\}$ is an orthonormal basis of $\mathcal{V} = \mathrm{span}\{|\psi\rangle, |\phi\rangle\}$ in which $|\psi\rangle = \binom{1}{0}$ and $|\tilde{\phi}\rangle = \binom{c}{s}$. Hence the restriction $\Delta|_{\mathcal{V}}$ has matrix
$$
\Delta|_{\mathcal{V}} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \end{pmatrix} - \begin{pmatrix} c \\ s \end{pmatrix}\begin{pmatrix} c & s \end{pmatrix} = \begin{pmatrix} 1 - c^2 & -cs \\ -cs & -s^2 \end{pmatrix} = s\begin{pmatrix} s & -c \\ -c & -s \end{pmatrix}.
$$
Its characteristic polynomial is $\lambda^2 - s^2(s^2 + c^2) = \lambda^2 - s^2 = 0$, so $\Delta|_{\mathcal{V}}$ has eigenvalues $\pm s = \pm\sqrt{1 - |\langle\psi|\phi\rangle|^2}$ with orthonormal eigenvectors $|v_+\rangle, |v_-\rangle \in \mathcal{V}$. For every $|w\rangle \in \mathcal{V}^\perp$, $\langle\psi|w\rangle = \langle\tilde{\phi}|w\rangle = 0$, so $\Delta|w\rangle = 0$.

**Part 2.** Using the spectral decomposition $\Delta = s|v_+\rangle\langle v_+| - s|v_-\rangle\langle v_-|$, cyclicity of the trace yields
$$
\langle\psi|\Pi|\psi\rangle - \langle\phi|\Pi|\phi\rangle = \operatorname{Tr}(\Pi \Delta) = s\langle v_+|\Pi|v_+\rangle - s\langle v_-|\Pi|v_-\rangle.
$$
Because $\Pi$ is an orthogonal projector, $I - \Pi$ is also an orthogonal projector, so for every unit vector $|v\rangle$,
$$
\langle v|\Pi|v\rangle = \bigl\|\Pi|v\rangle\bigr\|_2^2 \ge 0 \qquad \text{and} \qquad 1 - \langle v|\Pi|v\rangle = \bigl\|(I - \Pi)|v\rangle\bigr\|_2^2 \ge 0.
$$
Thus $\langle v_+|\Pi|v_+\rangle, \langle v_-|\Pi|v_-\rangle \in [0, 1]$, which implies $\langle v_+|\Pi|v_+\rangle - \langle v_-|\Pi|v_-\rangle \in [-1, 1]$ and therefore
$$
\bigl|\langle\psi|\Pi|\psi\rangle - \langle\phi|\Pi|\phi\rangle\bigr| \le s = \sqrt{1 - |\langle\psi|\phi\rangle|^2}.
$$

**Part 3.** Since $|\langle\psi|\phi\rangle| \ge \operatorname{Re}\langle\psi|\phi\rangle$ and $|\operatorname{Re}\langle\psi|\phi\rangle| \le |\langle\psi|\phi\rangle| \le 1$ gives $1 + \operatorname{Re}\langle\psi|\phi\rangle \le 2$, we obtain
$$
1 - |\langle\psi|\phi\rangle|^2 \le 1 - \bigl(\operatorname{Re}\langle\psi|\phi\rangle\bigr)^2 = \bigl(1 - \operatorname{Re}\langle\psi|\phi\rangle\bigr)\bigl(1 + \operatorname{Re}\langle\psi|\phi\rangle\bigr) \le 2\bigl(1 - \operatorname{Re}\langle\psi|\phi\rangle\bigr) = \bigl\||\psi\rangle - |\phi\rangle\bigr\|_2^2.
$$
Taking nonnegative square roots of both sides yields $\sqrt{1 - |\langle\psi|\phi\rangle|^2} \le \bigl\||\psi\rangle - |\phi\rangle\bigr\|_2$, and combining with Part 2 finishes the proof. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Classical Query Lower Bound for Unstructured Search).** Suppose a hidden singleton mark $x^* \in \{0, 1, \dots, N - 1\}$ ($N \ge 2$) is tested via classical membership queries $\mathbf{1}_{x = x^*}$.

1. Fix any deterministic strategy making $q \le N$ queries (possibly adaptively) and outputting a final candidate $\hat{x} \in \{0, \dots, N - 1\}$. Prove that when $x^*$ is drawn uniformly from $\{0, \dots, N - 1\}$, the probability that $x^*$ appears among the $q$ queried indices is at most $q / N$ (and equals $q / N$ when $q$ distinct indices are tested), and the probability that $\hat{x} = x^*$ is at most $\min(1, (q + 1)/N)$.
2. Using Yao's averaging principle (viewing any randomized $q$-query algorithm as a probability distribution over deterministic $q$-query algorithms), prove that any randomized classical query algorithm satisfying $\Pr[\hat{x} = x^*] \ge 2/3$ for every $x^* \in \{0, \dots, N - 1\}$ must make $q \ge \frac{2}{3}N - 1 = \Omega(N)$ queries.

:::hint
In Part 1, observe that until the marked index is queried, every oracle answer is $0$, so the algorithm follows a single fixed branch of queried indices $S$. In Part 2, average the worst-case success bound over a uniform choice of $x^*$.
:::

:::solution
**Formal Proof.**
**Part 1.** Consider the execution of the deterministic strategy when every query receives the answer $0$. Because the strategy is deterministic, the answers $(0, \dots, 0)$ fix a unique sequence of queried indices $y_1, y_2, \dots, y_q$ and a unique final output $y_{q+1}$. Let $S = \{y_1, \dots, y_q\}$ be the set of indices queried along this all-zero branch; clearly $|S| \le q$, with $|S| = q$ whenever the $q$ queried indices are distinct.

For any mark $x^* \notin S$, every query made during the run tests an index in $S$ and therefore receives answer $0$, so $x^*$ is never found during the $q$ queries and the algorithm reaches the end of the all-zero branch and outputs $\hat{x} = y_{q+1}$. Hence:
- $x^*$ is among the queried indices if and only if $x^* \in S$, which occurs under uniform $x^* \in \{0, \dots, N - 1\}$ with probability $|S|/N \le q/N$ (and exactly $q/N$ when $|S| = q$).
- $\hat{x} = x^*$ occurs only if $x^* \in S \cup \{y_{q+1}\}$. Because $|S \cup \{y_{q+1}\}| \le |S| + 1 \le q + 1$, the probability that $\hat{x} = x^*$ is at most $\min(1, (q + 1)/N)$.

**Part 2.** Let $R$ be a randomized $q$-query algorithm such that $\Pr_R[R(x^*) = x^*] \ge 2/3$ for every $x^* \in \{0, \dots, N - 1\}$. Any randomized algorithm using finitely many random bits (or bounded query depth $q$ over finite input space) is a convex combination $\sum_j p_j D_j$ ($p_j \ge 0$, $\sum_j p_j = 1$) of deterministic $q$-query strategies $D_j$. Averaging over uniform $x^* \in \{0, \dots, N - 1\}$ and applying Part 1 to each $D_j$ yields
$$
\frac{2}{3} \le \frac{1}{N} \sum_{x^* = 0}^{N - 1} \Pr_R[R(x^*) = x^*] = \sum_j p_j \left(\frac{1}{N} \sum_{x^* = 0}^{N - 1} \mathbf{1}_{D_j(x^*) = x^*}\right) \le \sum_j p_j \frac{q + 1}{N} = \frac{q + 1}{N}.
$$
Rearranging gives $q + 1 \ge \frac{2}{3} N$, i.e., $q \ge \frac{2}{3}N - 1 = \Omega(N)$. $\square$
:::

**Exercise 2 (Inversion About the Mean, Exact Peak, and Overshooting in Grover's Algorithm).** Recall $O_M = I - 2\sum_{x \in M}|x\rangle\langle x|$, $D = 2|s\rangle\langle s| - I$, and $G = D O_M$ for $0 < |M| < N$.

1. Prove that $O_M$ and $D$ are Hermitian reflections ($O_M^\dagger = O_M$, $O_M^2 = I$, $D^\dagger = D$, $D^2 = I$), and prove that on an arbitrary state $|\psi\rangle = \sum_{x=0}^{N-1} \alpha_x |x\rangle$ with mean amplitude $\bar{\alpha} = \frac{1}{N}\sum_{x=0}^{N-1} \alpha_x$, the diffusion operator acts as inversion about the mean: $D|\psi\rangle = \sum_{x=0}^{N-1} (2\bar{\alpha} - \alpha_x)|x\rangle$.
2. Evaluate $\theta$ and $P_r = \sin^2((2r + 1)\theta)$ for $N = 4$, $|M| = 1$ at $r = 1$ and $r = 2$. Then prove in general that for any $0 < |M| \le N/4$, setting $r^* = \lfloor \pi/(4\theta) \rfloor$ gives a strict decrease on the very next step: $P_{r^* + 1} < P_{r^*}$.

:::hint
In Part 1, compute $\langle s|\psi\rangle$ directly from $|s\rangle = \frac{1}{\sqrt{N}}\sum_x |x\rangle$. In Part 2, write $(2r^* + 1)\theta = \frac{\pi}{2} + \delta$ with $\delta \in (-\theta, \theta]$ and verify $|\delta| < \delta + 2\theta \le 3\theta \le \pi/2$.
:::

:::solution
**Formal Proof.**
**Part 1.** Since $O_M$ is diagonal in the computational basis with diagonal entries $\pm 1 \in \mathbb{R}$, we have $O_M^\dagger = O_M$ and $O_M^2 = I_N$. Similarly, $D^\dagger = (2|s\rangle\langle s| - I)^\dagger = 2|s\rangle\langle s| - I = D$, and using $\langle s|s\rangle = 1$,
$$
D^2 = (2|s\rangle\langle s| - I)^2 = 4|s\rangle\langle s|s\rangle\langle s| - 4|s\rangle\langle s| + I = 4|s\rangle\langle s| - 4|s\rangle\langle s| + I = I_N.
$$
For $|\psi\rangle = \sum_{x=0}^{N-1} \alpha_x |x\rangle$, we compute
$$
\langle s|\psi\rangle = \frac{1}{\sqrt{N}} \sum_{x=0}^{N-1} \alpha_x = \sqrt{N}\,\bar{\alpha},
$$
and therefore
$$
D|\psi\rangle = 2\langle s|\psi\rangle |s\rangle - |\psi\rangle = 2\sqrt{N}\,\bar{\alpha} \left(\frac{1}{\sqrt{N}}\sum_{x=0}^{N-1}|x\rangle\right) - \sum_{x=0}^{N-1}\alpha_x |x\rangle = \sum_{x=0}^{N-1} (2\bar{\alpha} - \alpha_x)|x\rangle.
$$

**Part 2.** For $N = 4$ and $|M| = 1$, $\sin\theta = \sqrt{1/4} = 1/2$ with $\theta \in (0, \pi/2)$, so $\theta = \pi/6$. At $r = 1$, $P_1 = \sin^2(3 \cdot \pi/6) = \sin^2(\pi/2) = 1$. At $r = 2$, $P_2 = \sin^2(5 \cdot \pi/6) = (1/2)^2 = 1/4$.

In general, for $0 < |M| \le N/4$, we have $0 < \sin\theta \le 1/2$, so $\theta \in (0, \pi/6]$. By definition of $r^* = \lfloor \pi/(4\theta) \rfloor$,
$$
\frac{\pi}{4\theta} - 1 < r^* \le \frac{\pi}{4\theta} \implies \frac{\pi}{2} - \theta < (2r^* + 1)\theta \le \frac{\pi}{2} + \theta.
$$
Writing $\delta = (2r^* + 1)\theta - \frac{\pi}{2}$, we have $\delta \in (-\theta, \theta]$, so $|\delta| \le \theta$. At step $r^* + 1$, the angle is $(2r^* + 3)\theta = \frac{\pi}{2} + \delta + 2\theta$. Because $\delta > -\theta$ and $\theta \le \pi/6$,
$$
0 \le |\delta| \le \theta < \delta + 2\theta \le 3\theta \le \frac{\pi}{2}.
$$
Using $\sin^2(\frac{\pi}{2} + u) = \cos^2 u$ and the fact that $u \mapsto \cos^2 u$ is strictly decreasing on $[0, \pi/2]$, we obtain
$$
P_{r^* + 1} = \cos^2(\delta + 2\theta) < \cos^2(|\delta|) = P_{r^*}. \qquad \square
$$
:::

**Exercise 3 (Parameterized BBBV Threshold and General Advantage Bound).** Consider the BBBV hybrid framework of the lecture, except suppose the quantum algorithm outputs the unique marked item $x$ with probability $q_x \ge \frac{1}{2} + \gamma$ for some parameter $\gamma \in (0, 1/2]$ on every singleton oracle $O_x$ ($x \in \{0, \dots, N - 1\}$). Let $\tau \in (0, \frac{1}{2} + \gamma)$ be any cutoff parameter.

1. Prove that at most $K(\tau) = \lceil 1/\tau \rceil - 1$ addresses $x \in \{0, \dots, N - 1\}$ can satisfy $q_\varnothing(x) > \tau$.
2. Applying the hybrid telescoping bound and the Supporting Lemma, prove that whenever $N > K(\tau)$, the query count $r$ satisfies
   $$
   r \ge \frac{1}{2}\left(\frac{1}{2} + \gamma - \tau\right)\sqrt{N - K(\tau)},
   $$
   and specialize $\tau = 1/2$ to obtain $r \ge \frac{\gamma}{2}\sqrt{N - 1}$ for all $N \ge 2$.

:::hint
In Part 1, note that if $m$ addresses satisfy $q_\varnothing(x) > \tau$, then $m \tau < \sum_{x=0}^{N-1} q_\varnothing(x) = 1$, forcing $m < 1/\tau$. In Part 2, compare the sum over the $N - K(\tau)$ remaining addresses with $4r^2$.
:::

:::solution
**Formal Proof.**
**Part 1.** Let $A = \{x \in \{0, \dots, N - 1\} : q_\varnothing(x) > \tau\}$ and $m = |A|$. Because the measurement projectors $\Pi_x$ satisfy $\sum_{x=0}^{N-1} \Pi_x = I$ and $|\psi_\varnothing\rangle$ is a unit vector, $\sum_{x=0}^{N-1} q_\varnothing(x) = 1$ with $q_\varnothing(x) \ge 0$ for all $x$. Summing over $A$ gives
$$
m\tau < \sum_{x \in A} q_\varnothing(x) \le \sum_{x=0}^{N-1} q_\varnothing(x) = 1
$$
(strict inequality holds if $m \ge 1$, while if $m = 0$ then $m \le \lceil 1/\tau \rceil - 1$ holds immediately since $1/\tau > 0 \implies \lceil 1/\tau \rceil \ge 1$). Thus $m < 1/\tau$. Because $m$ is an integer, $m < 1/\tau \iff m \le \lceil 1/\tau \rceil - 1 = K(\tau)$.

**Part 2.** For every address $x \notin A$, we have $q_\varnothing(x) \le \tau$ and $q_x \ge \frac{1}{2} + \gamma$, so
$$
|q_x - q_\varnothing(x)| \ge \frac{1}{2} + \gamma - \tau > 0.
$$
By the Supporting Lemma (Part 3) applied to $|\psi_x\rangle, |\psi_\varnothing\rangle$ and $\Pi_x$,
$$
\bigl\||\psi_x\rangle - |\psi_\varnothing\rangle\bigr\|_2 \ge \bigl|\langle\psi_x|\Pi_x|\psi_x\rangle - \langle\psi_\varnothing|\Pi_x|\psi_\varnothing\rangle\bigr| = |q_x - q_\varnothing(x)| \ge \frac{1}{2} + \gamma - \tau.
$$
There are at least $N - K(\tau)$ addresses $x \notin A$. Summing squared distances over all $x \in \{0, \dots, N - 1\}$ and combining with the BBBV hybrid bound $\sum_{x=0}^{N-1} \||\psi_x\rangle - |\psi_\varnothing\rangle\|_2^2 \le 4r^2$ gives
$$
\bigl(N - K(\tau)\bigr)\left(\frac{1}{2} + \gamma - \tau\right)^2 \le \sum_{x \notin A} \bigl\||\psi_x\rangle - |\psi_\varnothing\rangle\bigr\|_2^2 \le 4r^2.
$$
Dividing by $4$ and taking nonnegative square roots yields $r \ge \frac{1}{2}\bigl(\frac{1}{2} + \gamma - \tau\bigr)\sqrt{N - K(\tau)}$. When $\tau = 1/2$, we have $K(1/2) = \lceil 2 \rceil - 1 = 1$, giving $r \ge \frac{\gamma}{2}\sqrt{N - 1}$ for all $N \ge 2$. $\square$
:::`
  },

  'L103-quantum-phase-estimation': {
    lemmaSection: String.raw`### Supporting Lemma: Trigonometric Envelope and Cyclic Grid-Arc Distance

The $4/\pi^2$ peak probability bound and precision tail of Quantum Phase Estimation depend on two analytic ingredients: a two-sided linear envelope for $\sin u$ on $[0, \pi/2]$, and an exact parametrization of the wrapped fractional distance $\delta_y = \varphi - y/N \pmod 1$ along the cyclic grid $\mathbb{Z}_N$.

:::lemma Linear Sine Envelope and Cyclic Grid-Arc Partition on $\mathbb{Z}_N$

1. **Sine envelope:** For all $u \in \mathbb{R}$, $|\sin u| \le |u|$; and for all $u \in [0, \pi/2]$, $\sin u \ge \frac{2}{\pi} u$.
2. **Cyclic grid-arc distances:** Fix $N \in \mathbb{Z}_{\ge 2}$ and $\varphi \in [0, 1)$. For each $y \in \{0, \dots, N - 1\}$, let $\delta_y \in (-1/2, 1/2]$ denote the unique representative modulo $1$ of $\varphi - y/N$, and let $b \in \{0, \dots, N - 1\}$ minimize $|\delta_y|$ (so $\eta = N\delta_b \in (-1/2, 1/2]$). For every integer step $1 \le \ell \le \lfloor (N - 1)/2 \rfloor$, setting $y_+ = (b + \ell) \bmod N$ and $y_- = (b - \ell) \bmod N$ gives two distinct indices with
   $$
   N|\delta_{y_+}| = \ell - \eta, \qquad N|\delta_{y_-}| = \ell + \eta,
   $$
   so $\min(N|\delta_{y_+}|, N|\delta_{y_-}|) = \ell - |\eta| \ge \ell - \frac{1}{2}$ and $\max(N|\delta_{y_+}|, N|\delta_{y_-}|) = \ell + |\eta| \ge \ell$. When $N$ is even and $\ell = N/2$, the single antipodal index $y_* = (b + N/2) \bmod N$ satisfies $N|\delta_{y_*}| = \frac{N}{2} - |\eta| \ge \ell - \frac{1}{2}$.

:::proof

**Part 1.** For $u \ge 0$, define $h(u) = u - \sin u$. Then $h(0) = 0$ and $h'(u) = 1 - \cos u \ge 0$ for all $u \ge 0$, so $h(u) \ge 0$, i.e., $\sin u \le u$. Since $\sin(-u) = -\sin u$, replacing $u$ by $|u|$ yields $|\sin u| \le |u|$ for every $u \in \mathbb{R}$.

Next, define $g(u) = \sin u - \frac{2}{\pi} u$ on $[0, \pi/2]$. Note that $g(0) = 0$ and $g(\pi/2) = 1 - 1 = 0$. Its derivative $g'(u) = \cos u - \frac{2}{\pi}$ is strictly decreasing on $[0, \pi/2]$ with $g'(0) = 1 - \frac{2}{\pi} > 0$ and $g'(\pi/2) = -\frac{2}{\pi} < 0$, so $g$ has a unique critical point $u^* = \arccos(2/\pi) \in (0, \pi/2)$: $g$ is strictly increasing on $[0, u^*]$ and strictly decreasing on $[u^*, \pi/2]$. Consequently, for every $u \in [0, \pi/2]$,
$$
g(u) \ge \min\bigl(g(0), g(\pi/2)\bigr) = 0 \implies \sin u \ge \frac{2}{\pi} u.
$$

**Part 2.** Since $\eta = N\delta_b \in (-1/2, 1/2]$ represents $N\varphi - b \pmod N$, we have
$$
N\varphi - (b + \ell) \equiv \eta - \ell \pmod N, \qquad N\varphi - (b - \ell) \equiv \eta + \ell \pmod N.
$$
Suppose first that $1 \le \ell \le \lfloor (N - 1)/2 \rfloor$, so $2\ell \le N - 1 < N$, which ensures $y_+ \neq y_-$. Because $\ell \le \frac{N-1}{2}$ and $\eta \in (-1/2, 1/2]$, we have
$$
-\frac{N}{2} = -\frac{1}{2} - \frac{N - 1}{2} < \eta - \ell \le \frac{1}{2} - 1 = -\frac{1}{2} < 0,
$$
$$
0 < \frac{1}{2} = -\frac{1}{2} + 1 < \eta + \ell \le \frac{1}{2} + \frac{N - 1}{2} = \frac{N}{2}.
$$
Dividing by $N$, both $\frac{\eta - \ell}{N}$ and $\frac{\eta + \ell}{N}$ lie inside the canonical wrapped interval $(-1/2, 1/2]$. By uniqueness of the modulo-$1$ representative in $(-1/2, 1/2]$, it follows that
$$
N\delta_{y_+} = \eta - \ell < 0 \implies N|\delta_{y_+}| = \ell - \eta, \qquad N\delta_{y_-} = \eta + \ell > 0 \implies N|\delta_{y_-}| = \ell + \eta.
$$
Since $|\eta| \le 1/2$, one of $\ell - \eta$ and $\ell + \eta$ equals $\ell - |\eta| \ge \ell - 1/2$ and the other equals $\ell + |\eta| \ge \ell$.

Finally, if $N$ is even and $\ell = N/2$, then $y_+ = y_- = y_* = (b + N/2) \bmod N$, and $N\varphi - (b + N/2) \equiv \eta - N/2 \equiv \eta + N/2 \pmod N$. Specifically:
- if $\eta = 0$, then $\eta - N/2 = -N/2 \equiv N/2 \pmod N$, so $N\delta_{y_*} = N/2$ and $N|\delta_{y_*}| = N/2 = \frac{N}{2} - |\eta|$;
- if $\eta \in (0, 1/2]$, then $\eta - N/2 \in (-N/2, -N/2 + 1/2] \subseteq (-N/2, N/2]$, giving $N|\delta_{y_*}| = \frac{N}{2} - \eta = \frac{N}{2} - |\eta|$;
- if $\eta \in (-1/2, 0)$, then $\eta + N/2 \in (N/2 - 1/2, N/2) \subseteq (-N/2, N/2]$, giving $N|\delta_{y_*}| = \frac{N}{2} + \eta = \frac{N}{2} - |\eta|$.

In every case, $N|\delta_{y_*}| = \frac{N}{2} - |\eta| \ge \ell - \frac{1}{2}$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Resolution vs. Repeated-$U$ Query Cost Scaling).** Suppose Quantum Phase Estimation uses $m \ge 1$ control qubits ($N = 2^m$), and each controlled-$U^{2^j}$ gate ($0 \le j \le m - 1$) is implemented by $2^j$ sequential controlled calls to $U$.

1. Derive the exact formulas for the phase grid spacing $\Delta\varphi(m) = 2^{-m}$ and total controlled-$U$ call count $Q(m) = \sum_{j=0}^{m-1} 2^j$, and evaluate both explicitly for $m = 3$ and $m = 4$.
2. Prove that halving the worst-case grid-rounding distance $\frac{1}{2}\Delta\varphi(m)$ from precision $\varepsilon$ to $\varepsilon/2$ increments $m$ by $1$ and multiplies the repeated-$U$ call count by $\frac{Q(m+1)}{Q(m)} = 2 + \frac{1}{2^m - 1} > 2$, forcing $Q(m) = \Omega(1/\varepsilon)$ sequential calls to $U$ to resolve $\varphi$ within grid error $\varepsilon = 2^{-(m+1)}$.

:::hint
Sum the finite geometric progression $\sum_{j=0}^{m-1} 2^j$ in Part 1, and compare $\frac{2^{m+1} - 1}{2^m - 1}$ with $2$ directly in Part 2.
:::

:::solution
**Formal Proof.**
**Part 1.** With $m$ control qubits, the $N = 2^m$ grid points $\{y/2^m : 0 \le y \le 2^m - 1\}$ divide $[0, 1)$ into equal subintervals of width $\Delta\varphi(m) = 1/N = 2^{-m}$. Implementing controlled-$U^{2^j}$ for $j = 0, 1, \dots, m - 1$ via $2^j$ sequential controlled-$U$ calls requires total calls
$$
Q(m) = \sum_{j=0}^{m-1} 2^j = \frac{2^m - 1}{2 - 1} = 2^m - 1.
$$
Evaluating at $m = 3$ and $m = 4$:
- For $m = 3$: $N = 8$, grid spacing $\Delta\varphi(3) = 1/8$, and query count $Q(3) = 2^3 - 1 = 7$.
- For $m = 4$: $N = 16$, grid spacing $\Delta\varphi(4) = 1/16$, and query count $Q(4) = 2^4 - 1 = 15$.

**Part 2.** The maximum cyclic distance from any $\varphi \in [0, 1)$ to its nearest grid point $b / 2^m$ is $\frac{1}{2}\Delta\varphi(m) = 2^{-(m+1)}$. Requiring $2^{-(m+1)} \le \varepsilon$ and then halving $\varepsilon$ to $\varepsilon/2$ requires $2^{-(m'+1)} \le \varepsilon/2 = 2^{-1} \cdot 2^{-(m+1)}$, so the threshold integer $m$ increases to $m' = m + 1$. For any $m \ge 1$, the query count ratio is
$$
\frac{Q(m + 1)}{Q(m)} = \frac{2^{m+1} - 1}{2^m - 1} = \frac{2(2^m - 1) + 1}{2^m - 1} = 2 + \frac{1}{2^m - 1} > 2.
$$
Expressing $Q(m)$ in terms of the worst-case grid-rounding bound $\varepsilon = 2^{-(m+1)}$ gives $2^m = \frac{1}{2\varepsilon}$ and hence
$$
Q(m) = 2^m - 1 = \frac{1}{2\varepsilon} - 1 \ge \frac{1}{4\varepsilon} \qquad \text{for all } \varepsilon \le \frac{1}{4} \; (m \ge 1),
$$
proving that repeated-application QPE requires $\Omega(1/\varepsilon)$ sequential calls to $U$. $\square$
:::

**Exercise 2 (General-$N$ Unitarity of $F_N$ and Explicit $3$-Qubit Circuit Factorization).** For any integer $N \ge 2$, define $F_N$ on $\mathbb{C}^N$ by $F_N|x\rangle = \frac{1}{\sqrt{N}}\sum_{y=0}^{N-1} e^{2\pi i x y / N}|y\rangle$.

1. Prove directly from the finite geometric sum of $N$-th roots of unity that $F_N^\dagger F_N = I_N$ for every integer $N \ge 2$.
2. For $m = 3$ ($N = 8$) and any $y = 4y_2 + 2y_1 + y_0$ ($y_j \in \{0, 1\}$), prove algebraically the tensor-product identity
   $$
   F_8 |y_2 y_1 y_0\rangle = \frac{1}{2\sqrt{2}}\bigl(|0\rangle + e^{2\pi i(0.y_0)}|1\rangle\bigr) \otimes \bigl(|0\rangle + e^{2\pi i(0.y_1 y_0)}|1\rangle\bigr) \otimes \bigl(|0\rangle + e^{2\pi i(0.y_2 y_1 y_0)}|1\rangle\bigr),
   $$
   and verify how $3$ Hadamards, $3$ controlled-$R_d$ gates ($R_d = \mathrm{diag}(1, e^{2\pi i / 2^d})$), and $1$ SWAP gate implement $F_8$ (and hence $F_8^\dagger$ by reversing and conjugating).

:::hint
In Part 1, compute the matrix entry $\langle x'| F_N^\dagger F_N |x\rangle$ as an inner product of columns of $F_N$. In Part 2, expand $x = 4x_2 + 2x_1 + x_0$ and drop multiples of $2\pi i$ in $e^{2\pi i x y / 8}$.
:::

:::solution
**Formal Proof.**
**Part 1.** For any computational basis indices $x, x' \in \{0, \dots, N - 1\}$,
$$
\langle x' | F_N^\dagger F_N | x \rangle = (F_N |x'\rangle)^\dagger (F_N |x\rangle) = \frac{1}{N} \sum_{y=0}^{N-1} e^{2\pi i (x - x') y / N}.
$$
Let $\omega = e^{2\pi i (x - x') / N}$. If $x = x'$, then $\omega = 1$ and the sum is $\frac{1}{N} \sum_{y=0}^{N-1} 1 = 1$. If $x \neq x'$, then $1 \le |x - x'| \le N - 1$, so $\omega \neq 1$, while $\omega^N = e^{2\pi i (x - x')} = 1$. Summing the finite geometric progression yields
$$
\frac{1}{N}\sum_{y=0}^{N-1} \omega^y = \frac{1}{N} \cdot \frac{1 - \omega^N}{1 - \omega} = \frac{1 - 1}{N(1 - \omega)} = 0.
$$
Hence $\langle x' | F_N^\dagger F_N | x \rangle = \delta_{x', x}$ for all $x, x'$, proving $F_N^\dagger F_N = I_N$ (and since $F_N$ is finite-dimensional, $F_N F_N^\dagger = I_N$ as well).

**Part 2.** Write $x = 4x_2 + 2x_1 + x_0$ and $y = 4y_2 + 2y_1 + y_0$. Dividing $xy$ by $8$ and dropping integer parts (since $e^{2\pi i k} = 1$ for $k \in \mathbb{Z}$) gives
$$
\frac{xy}{8} \equiv x_2\left(\frac{y_0}{2}\right) + x_1\left(\frac{y_1}{2} + \frac{y_0}{4}\right) + x_0\left(\frac{y_2}{2} + \frac{y_1}{4} + \frac{y_0}{8}\right) \pmod 1,
$$
which equals $x_2(0.y_0) + x_1(0.y_1 y_0) + x_0(0.y_2 y_1 y_0) \pmod 1$. Summing independently over $x_2, x_1, x_0 \in \{0, 1\}$ factors $F_8|y_2 y_1 y_0\rangle$ as
$$
F_8 |y_2 y_1 y_0\rangle = \frac{1}{2\sqrt{2}} \sum_{x_2, x_1, x_0 \in \{0, 1\}} e^{2\pi i [x_2(0.y_0) + x_1(0.y_1 y_0) + x_0(0.y_2 y_1 y_0)]} |x_2\rangle |x_1\rangle |x_0\rangle
= \frac{1}{2\sqrt{2}}\bigl(|0\rangle + e^{2\pi i(0.y_0)}|1\rangle\bigr) \otimes \bigl(|0\rangle + e^{2\pi i(0.y_1 y_0)}|1\rangle\bigr) \otimes \bigl(|0\rangle + e^{2\pi i(0.y_2 y_1 y_0)}|1\rangle\bigr).
$$
Starting from $|y_2\rangle|y_1\rangle|y_0\rangle$ (wire $2$ top, wire $0$ bottom):
1. Apply $H$ to wire $2$ (giving $\frac{1}{\sqrt{2}}(|0\rangle + e^{2\pi i(0.y_2)}|1\rangle)$), followed by $R_2$ controlled by $y_1$ and $R_3$ controlled by $y_0$, producing $\frac{1}{\sqrt{2}}(|0\rangle + e^{2\pi i(0.y_2 y_1 y_0)}|1\rangle)$ on wire $2$ while leaving wires $1, 0$ in $|y_1\rangle|y_0\rangle$.
2. Apply $H$ to wire $1$, followed by $R_2$ controlled by $y_0$, producing $\frac{1}{\sqrt{2}}(|0\rangle + e^{2\pi i(0.y_1 y_0)}|1\rangle)$ on wire $1$.
3. Apply $H$ to wire $0$, producing $\frac{1}{\sqrt{2}}(|0\rangle + e^{2\pi i(0.y_0)}|1\rangle)$ on wire $0$.
4. Apply one SWAP gate between wires $2$ and $0$ to reverse the bit-reversed output into $F_8|y_2 y_1 y_0\rangle$.

This uses $3$ Hadamards, $3$ controlled-$R_d$ gates ($3(3-1)/2 = 3$), and $\lfloor 3/2 \rfloor = 1$ SWAP gate. Taking the Hermitian conjugate reverses the gate sequence and replaces $R_d$ by $R_d^\dagger = \mathrm{diag}(1, e^{-2\pi i / 2^d})$, implementing $F_8^\dagger$ with the exact same gate count. $\square$
:::

**Exercise 3 (Superposition Collapse and Tightness of the $4/\pi^2$ Peak Bound).** Let $U$ have orthonormal eigenbasis $\{|u_k\rangle\}$ with $U|u_k\rangle = e^{2\pi i \varphi_k}|u_k\rangle$ ($\varphi_k \in [0, 1)$), and run $m$-qubit QPE ($N = 2^m$) on an initial target state $|\psi\rangle = \sum_k c_k |u_k\rangle$ ($\sum_k |c_k|^2 = 1$).

1. Write the exact pre-measurement joint state, and prove that if measuring the control register returns an outcome $y \in \{0, \dots, N - 1\}$ with $P(y) > 0$, the normalized post-measurement state of the target register is $|\psi_{\mathrm{post}}(y)\rangle = \frac{1}{\sqrt{P(y)}} \sum_k c_k \alpha_y(\varphi_k) |u_k\rangle$ (where $\alpha_y(\varphi) = \frac{1}{N}\sum_{x=0}^{N-1} e^{2\pi i x(\varphi - y/N)}$). Prove that if all eigenphases $\varphi_k = a_k/N$ are distinct exact $m$-bit grid points, observing $y = a_{k_0}$ leaves the target register in $|u_{k_0}\rangle$ (up to global phase).
2. For a single eigenstate with off-grid midpoint phase $\varphi = \frac{b + 1/2}{N}$ ($b \in \{0, \dots, N - 1\}$), compute $P(b)$ and $P((b+1)\bmod N)$ explicitly and prove that $\lim_{N \to \infty} P(b) = \frac{4}{\pi^2}$, establishing that $4/\pi^2$ is the sharpest universal lower bound for the nearest grid point.

:::hint
In Part 1, apply the projection postulate with projector $|y\rangle\langle y| \otimes I$. In Part 2, substitute $\delta_b = \frac{1}{2N}$ into $P(y) = \frac{\sin^2(\pi N \delta_y)}{N^2 \sin^2(\pi \delta_y)}$ and use $\lim_{u \to 0} \frac{\sin u}{u} = 1$.
:::

:::solution
**Formal Proof.**
**Part 1.** Applying the QPE circuit to $\frac{1}{\sqrt{N}}\sum_{x=0}^{N-1}|x\rangle \otimes \sum_k c_k |u_k\rangle$ acts linearly on each eigenstate $|u_k\rangle$, producing the joint state
$$
|\Psi_{\mathrm{QPE}}\rangle = \sum_{y=0}^{N-1} |y\rangle \otimes \left(\sum_k c_k \alpha_y(\varphi_k) |u_k\rangle\right).
$$
Projecting onto outcome $y$ via $\Pi_y = |y\rangle\langle y| \otimes I$ gives the unnormalized state $|y\rangle \otimes \sum_k c_k \alpha_y(\varphi_k) |u_k\rangle$, whose squared norm is $P(y) = \sum_k |c_k|^2 |\alpha_y(\varphi_k)|^2$ by orthonormality of $\{|u_k\rangle\}$. Dividing by $\sqrt{P(y)} > 0$ yields the normalized post-measurement target state
$$
|\psi_{\mathrm{post}}(y)\rangle = \frac{1}{\sqrt{P(y)}} \sum_k c_k \alpha_y(\varphi_k) |u_k\rangle.
$$
When every $\varphi_k = a_k/N$ is a distinct $m$-bit grid phase, $\alpha_y(a_k/N) = \delta_{y, a_k}$. Thus if $y = a_{k_0}$ is observed (which occurs with probability $P(a_{k_0}) = |c_{k_0}|^2 > 0$), only the $k = k_0$ term survives, giving $|\psi_{\mathrm{post}}(a_{k_0})\rangle = \frac{c_{k_0}}{|c_{k_0}|}|u_{k_0}\rangle$, equal to $|u_{k_0}\rangle$ up to the unit-modulus global phase $c_{k_0}/|c_{k_0}|$.

**Part 2.** For $\varphi = \frac{b + 1/2}{N}$, the cyclic phase offsets at $y = b$ and $y' = (b + 1) \bmod N$ are $\delta_b = \frac{1}{2N}$ and $\delta_{y'} = -\frac{1}{2N}$ (both in $(-1/2, 1/2]$ since $N = 2^m \ge 2$). Substituting into the QPE probability formula gives $|\sin(\pi N \delta_b)| = |\sin(\pi N \delta_{y'})| = |\sin(\pi/2)| = 1$ and $|\sin(\pi \delta_b)| = |\sin(\pi \delta_{y'})| = \sin\bigl(\frac{\pi}{2N}\bigr)$, so
$$
P(b) = P\bigl((b + 1) \bmod N\bigr) = \frac{1}{N^2 \sin^2\bigl(\frac{\pi}{2N}\bigr)}.
$$
Writing $u_N = \frac{\pi}{2N} \to 0$ as $N \to \infty$ (with $N = 2^m$), we have $N \sin\bigl(\frac{\pi}{2N}\bigr) = \frac{\pi}{2} \cdot \frac{\sin u_N}{u_N} \to \frac{\pi}{2}$. Therefore
$$
\lim_{N \to \infty} P(b) = \frac{1}{(\pi/2)^2} = \frac{4}{\pi^2}.
$$
(Moreover, since $\sin u < u$ for $u > 0$, $P(b) > 4/\pi^2$ strictly for every finite $N$, while approaching $4/\pi^2$ arbitrarily closely as $m \to \infty$.) $\square$
:::`
  },

  'L104-quantum-order-finding': {
    lemmaSection: String.raw`### Supporting Lemma: Unitarity of Modular Multiplication, Order Divisibility, and Grid Separation

Before encoding modular multiplication into Quantum Phase Estimation and recovering the period $r$ via continued fractions, we establish why $M_a$ is a valid unitary operator, characterize every exponent yielding $1 \pmod N$, and prove that choosing $Q \ge N^2$ leaves at most one candidate fraction $s/r$ within distance $1/(2Q)$ of the measured grid point.

:::lemma Unitarity of $M_a$, Order Divisibility ($r \mid q$), and Rational Uniqueness for $Q \ge N^2$

Let $N \ge 2$ and $a \in \mathbb{Z}$ satisfy $\gcd(a, N) = 1$, with $n = \lceil \log_2 N \rceil$ and $r = \mathrm{ord}_N(a)$.

1. **Unitarity of $M_a$:** The map $y \mapsto a y \bmod N$ is a permutation of $\{0, \dots, N - 1\}$; consequently, $M_a$ acts as a permutation of the $2^n$ computational basis states and is unitary ($M_a^\dagger M_a = M_a M_a^\dagger = I_{2^n}$).
2. **Order divisibility and bound:** An integer $q \ge 0$ satisfies $a^q \equiv 1 \pmod N$ if and only if $r \mid q$. Furthermore, $1 \le r \le \varphi(N) \le N - 1$, where $\varphi(N) = |\mathbb{Z}_N^\times|$.
3. **Grid separation uniqueness:** Whenever $Q \ge N^2$ and $y \in \mathbb{Z}$, there exists at most one rational number $p/q$ with $1 \le q < N$ satisfying $|y/Q - p/q| \le \frac{1}{2Q}$. In particular, the closest $Q$-grid approximation $y/Q$ to $s/r$ satisfies $|y/Q - s/r| \le \frac{1}{2Q} \le \frac{1}{2N^2} < \frac{1}{2r^2}$.

:::proof

**Part 1.** Since $\gcd(a, N) = 1$, Bezout's identity yields an integer $a^{-1}$ with $a a^{-1} \equiv 1 \pmod N$. If $y, y' \in \{0, \dots, N - 1\}$ satisfy $a y \equiv a y' \pmod N$, multiplying both sides by $a^{-1}$ gives $y \equiv y' \pmod N$, and hence $y = y'$ because both lie in $\{0, \dots, N - 1\}$. Thus $y \mapsto ay \bmod N$ is an injective map from the finite set $\{0, \dots, N - 1\}$ to itself, so it is a bijection. Extending this map by the identity on $\{N, \dots, 2^n - 1\}$ defines a permutation $\pi$ of $\{0, \dots, 2^n - 1\}$ with $M_a |y\rangle = |\pi(y)\rangle$. For any basis states $|y'\rangle, |y\rangle$,
$$
\langle y' | M_a^\dagger M_a | y \rangle = \langle \pi(y') | \pi(y) \rangle = \delta_{\pi(y'), \pi(y)} = \delta_{y', y},
$$
so $M_a^\dagger M_a = I_{2^n}$, and because $\pi$ is surjective on a finite-dimensional space, $M_a M_a^\dagger = I_{2^n}$ as well.

**Part 2.** Since $\gcd(a, N) = 1$, every power $a^k \bmod N$ ($k \ge 0$) is coprime to $N$ and thus lies in $\mathbb{Z}_N^\times$. Among the $\varphi(N) + 1$ elements $a^0 \bmod N, a^1 \bmod N, \dots, a^{\varphi(N)} \bmod N$ in the $\varphi(N)$-element set $\mathbb{Z}_N^\times$, the pigeonhole principle gives indices $0 \le j < k \le \varphi(N)$ with $a^j \equiv a^k \pmod N$. Multiplying by $(a^{-1})^j$ yields $a^{k - j} \equiv 1 \pmod N$ with $1 \le k - j \le \varphi(N)$. Hence the least positive such integer $r = \mathrm{ord}_N(a)$ exists and satisfies $1 \le r \le \varphi(N) \le N - 1$ (since $N \ge 2$ implies $0 \notin \mathbb{Z}_N^\times$).

Now let $q \ge 0$. By Euclidean division, write $q = m r + c$ with $m \in \mathbb{Z}_{\ge 0}$ and $0 \le c < r$. If $r \mid q$, then $c = 0$ and $a^q = (a^r)^m \equiv 1^m = 1 \pmod N$. Conversely, if $a^q \equiv 1 \pmod N$, then
$$
1 \equiv a^q = (a^r)^m a^c \equiv 1^m a^c = a^c \pmod N.
$$
If $c > 0$, then $0 < c < r$ would satisfy $a^c \equiv 1 \pmod N$, contradicting the minimality of $r$. Thus $c = 0$, meaning $r \mid q$.

**Part 3.** Suppose two distinct rationals $p_1 / q_1 \neq p_2 / q_2$ with $1 \le q_1, q_2 \le N - 1$ both lie within $\frac{1}{2Q}$ of $y/Q$. Because $p_1 q_2 - p_2 q_1$ is a nonzero integer, $|p_1 q_2 - p_2 q_1| \ge 1$, and therefore
$$
\left|\frac{p_1}{q_1} - \frac{p_2}{q_2}\right| = \frac{|p_1 q_2 - p_2 q_1|}{q_1 q_2} \ge \frac{1}{q_1 q_2} \ge \frac{1}{(N - 1)^2} > \frac{1}{N^2} \ge \frac{1}{Q}.
$$
On the other hand, the triangle inequality gives
$$
\left|\frac{p_1}{q_1} - \frac{p_2}{q_2}\right| \le \left|\frac{p_1}{q_1} - \frac{y}{Q}\right| + \left|\frac{y}{Q} - \frac{p_2}{q_2}\right| \le \frac{1}{2Q} + \frac{1}{2Q} = \frac{1}{Q},
$$
a contradiction. Thus at most one rational $p/q$ with $1 \le q < N$ lies within $\frac{1}{2Q}$ of $y/Q$. Finally, since $r \le N - 1$ (Part 2) and $Q \ge N^2$, the nearest $Q$-grid point $y = \lfloor Q s/r + 1/2 \rfloor$ satisfies $|y/Q - s/r| \le \frac{1}{2Q} \le \frac{1}{2N^2} < \frac{1}{2r^2}$. $\square$

:::

:::`,
    exercise: String.raw`**Exercise 1 (Reduced Eigenphases, Verification for $a = 2, N = 21$, and Two-Sample $\mathrm{lcm}$ Recovery).** Suppose Quantum Phase Estimation on $M_a$ modulo $N$ ($\gcd(a, N) = 1$) targets an eigenphase $s/r$ ($s \in \{0, \dots, r - 1\}$, $r = \mathrm{ord}_N(a)$), and the continued-fraction algorithm recovers the reduced rational $s'/r' = s/r$ where $d = \gcd(s, r)$, $s' = s/d$, and $r' = r/d$ (with $r' = 1$ when $s = 0$).

1. Prove that $a^{r'} \equiv 1 \pmod N$ holds if and only if $d = 1$ (equivalently $r' = r$).
2. Evaluate $r = \mathrm{ord}_{21}(2)$ explicitly for $N = 21, a = 2$, find the reduced denominator $r'$ recovered when $s = 2$, prove that $r'$ fails verification modulo $21$, and compute the factors $\gcd(2^{r/2} \pm 1, 21)$ obtained once a coprime sample ($s \in \{1, 5\}$) reveals $r$.
3. Suppose two independent runs return reduced denominators $r_1' = r / d_1$ and $r_2' = r / d_2$ where $d_1 = \gcd(s_1, r)$ and $d_2 = \gcd(s_2, r)$. Prove that $\mathrm{lcm}(r_1', r_2') = \frac{r}{\gcd(d_1, d_2)}$ (so $\mathrm{lcm}(r_1', r_2') = r$ whenever $\gcd(d_1, d_2) = 1$).

:::hint
In Part 1, apply the order-divisibility equivalence $a^q \equiv 1 \pmod N \iff r \mid q$ to $q = r/d$. In Part 3, write $g = \gcd(d_1, d_2)$, $d_1 = g u_1$, $d_2 = g u_2$ with $\gcd(u_1, u_2) = 1$, and use $\mathrm{lcm}(d_1, d_2) \mid r$.
:::

:::solution
**Formal Proof.**
**Part 1.** Note that $1 \le r' = r/d \le r$. By the Supporting Lemma (Part 2), $a^{r'} \equiv 1 \pmod N$ holds if and only if $r \mid r'$. Since $r' \ge 1$, $r \mid r'$ implies $r \le r'$, which combined with $r' = r/d \le r$ forces $r' = r$ and $d = 1$. Conversely, if $d = 1$, then $r' = r$ and $a^{r'} = a^r \equiv 1 \pmod N$.

**Part 2.** Computing successive powers of $a = 2$ modulo $N = 21$:
$$
2^1 \equiv 2, \quad 2^2 \equiv 4, \quad 2^3 \equiv 8, \quad 2^4 \equiv 16, \quad 2^5 \equiv 11, \quad 2^6 \equiv 1 \pmod{21}.
$$
Hence $r = \mathrm{ord}_{21}(2) = 6$. When $s = 2$, $s/r = 2/6 = 1/3$ has $d = \gcd(2, 6) = 2$ and reduced denominator $r' = 3$. Verification checks $2^3 = 8 \not\equiv 1 \pmod{21}$, so $r' = 3$ is properly rejected as not equal to $r$. When $s \in \{1, 5\}$ ($\gcd(s, 6) = 1$), continued fractions recover $r = 6$, which is even and satisfies $2^{6/2} = 2^3 = 8 \not\equiv \pm 1 \pmod{21}$. The Euclidean algorithm extracts nontrivial factors
$$
\gcd(2^3 - 1, 21) = \gcd(7, 21) = 7 \qquad \text{and} \qquad \gcd(2^3 + 1, 21) = \gcd(9, 21) = 3.
$$

**Part 3.** Let $g = \gcd(d_1, d_2)$ and write $d_1 = g u_1$, $d_2 = g u_2$, where $u_1, u_2 \in \mathbb{Z}_{\ge 1}$ satisfy $\gcd(u_1, u_2) = 1$. Because $d_1 \mid r$ and $d_2 \mid r$, $r$ is a common multiple of $d_1$ and $d_2$, so $\mathrm{lcm}(d_1, d_2) = g u_1 u_2$ divides $r$. Write $r = m g u_1 u_2$ for some integer $m \ge 1$. Then
$$
r_1' = \frac{r}{d_1} = m u_2 \qquad \text{and} \qquad r_2' = \frac{r}{d_2} = m u_1.
$$
Since $\gcd(u_1, u_2) = 1$, we have $\mathrm{lcm}(u_2, u_1) = u_1 u_2$, and hence
$$
\mathrm{lcm}(r_1', r_2') = \mathrm{lcm}(m u_2, m u_1) = m u_1 u_2 = \frac{r}{g} = \frac{r}{\gcd(d_1, d_2)}.
$$
In particular, whenever $\gcd(d_1, d_2) = 1$, $\mathrm{lcm}(r_1', r_2') = r$. $\square$
:::

**Exercise 2 (Why Prime Powers $N = p^e$ Never Split Under Shor's Extraction Step).** Let $N = p^e$ be a power of an odd prime $p$ with integer exponent $e \ge 1$, and let $a \in \mathbb{Z}$ satisfy $\gcd(a, N) = 1$. Suppose $r = \mathrm{ord}_N(a)$ is even. Prove rigorously without assuming cyclicity of $\mathbb{Z}_{p^e}^\times$ that $a^{r/2} \equiv -1 \pmod{p^e}$, and deduce that both $\gcd(a^{r/2} - 1, N)$ and $\gcd(a^{r/2} + 1, N)$ yield only trivial factors of $N$.

:::hint
Let $x = a^{r/2}$, note $p^e \mid (x - 1)(x + 1)$, and examine $\gcd(x - 1, x + 1)$ to show $p$ cannot divide both $x - 1$ and $x + 1$.
:::

:::solution
**Formal Proof.**
Set $x = a^{r/2}$. Because $r$ is even and $a^r \equiv 1 \pmod{p^e}$, we have $x^2 - 1 = a^r - 1 \equiv 0 \pmod{p^e}$, so
$$
p^e \mid (x - 1)(x + 1).
$$
Let $g = \gcd(x - 1, x + 1)$. Since $g$ divides both $x - 1$ and $x + 1$, it divides their difference $(x + 1) - (x - 1) = 2$, so $g \in \{1, 2\}$. Because $p$ is an odd prime, $p \nmid 2$, which implies $p$ cannot divide both $x - 1$ and $x + 1$.

Suppose $p \nmid (x - 1)$; then $\gcd(p^e, x - 1) = 1$, so Euclid's lemma applied to $p^e \mid (x - 1)(x + 1)$ forces $p^e \mid (x + 1)$, i.e., $x \equiv -1 \pmod{p^e}$. Conversely, suppose $p \mid (x - 1)$; then $p \nmid (x + 1)$, so $\gcd(p^e, x + 1) = 1$ and Euclid's lemma forces $p^e \mid (x - 1)$, i.e., $x \equiv 1 \pmod{p^e}$.

However, $x = a^{r/2} \not\equiv 1 \pmod{p^e}$ because $1 \le r/2 < r$ and $r$ is the minimum positive exponent with $a^r \equiv 1 \pmod{p^e}$. Therefore $a^{r/2} \equiv -1 \pmod{p^e}$ is the unique possibility. Consequently, $p^e \mid (a^{r/2} + 1)$ gives $\gcd(a^{r/2} + 1, p^e) = p^e = N$, while $p \nmid (a^{r/2} - 1)$ (since $a^{r/2} - 1 \equiv -2 \not\equiv 0 \pmod p$ for odd prime $p$) gives $\gcd(a^{r/2} - 1, p^e) = 1$. Thus Shor's factor extraction yields only trivial factors for every odd prime power $p^e$ (which is why classical perfect-power testing precedes the quantum subroutine). $\square$
:::

**Exercise 3 (Necessity of $Q \ge N^2$ and Modular Exponentiation Cost).**

1. Prove by explicit counterexample at $N = 7$ and $s/r = 1/6$ ($r < N$) that taking $Q = 16 < N^2$ causes the closest $Q$-grid approximation $y/Q$ to $s/r$ to violate Legendre's $1/(2r^2)$ threshold and fail to list $1/6$ among its continued-fraction convergents.
2. Prove by induction on $j \ge 0$ that $b_j = a^{2^j} \bmod N$ satisfies $b_0 = a \bmod N$ and $b_j = b_{j-1}^2 \bmod N$ for $j \ge 1$. Deduce that precomputing all $m$ multipliers $b_0, \dots, b_{m-1}$ classically for $m = \lceil 2 \log_2 N \rceil$ requires $O(m) = O(\log N)$ modular squarings and $O((\log N)^3)$ bit operations using schoolbook multiplication and division, whereas implementing controlled-$M_a^{2^j}$ via $2^j$ repeated calls to $M_a$ would require $\Omega(N^2)$ calls.

:::hint
In Part 1, find the integer $y$ minimizing $|y/16 - 1/6|$, compare $|y/16 - 1/6|$ with $1/(2 \cdot 6^2)$, and expand $y/16$ as a simple continued fraction. In Part 2, note each modular squaring acts on $O(\log N)$-bit integers.
:::

:::solution
**Formal Proof.**
**Part 1.** For $N = 7$, $s/r = 1/6$ ($r = 6 < 7$), and $Q = 16 < 49 = N^2$, we have $Q/6 = 16/6 = 2 + 2/3$, so the unique nearest integer is $y = 3$, giving $y/Q = 3/16$. Its approximation error is
$$
\left|\frac{3}{16} - \frac{1}{6}\right| = \frac{1}{48} > \frac{1}{72} = \frac{1}{2 \cdot 6^2},
$$
violating the hypothesis of Legendre's convergent theorem (even though $1/48 < 1/32 = 1/(2Q)$). Computing the simple continued fraction of $3/16$ via Euclidean division gives $16 = 5 \cdot 3 + 1$ and $3 = 3 \cdot 1 + 0$, so $3/16 = [0; 5, 3]$ (whose alternate expansion is $[0; 5, 2, 1]$). The convergents of $[0; 5, 3]$ are $0/1, 1/5, 3/16$, and those of $[0; 5, 2, 1]$ are $0/1, 1/5, 2/11, 3/16$. In neither expansion does $1/6$ appear as a convergent.

**Part 2.** We prove $b_j = a^{2^j} \bmod N$ by induction on $j \ge 0$. For $j = 0$, $b_0 = a \bmod N = a^{2^0} \bmod N$. Assuming $b_{j-1} \equiv a^{2^{j-1}} \pmod N$ for $j \ge 1$, congruence compatibility with multiplication yields
$$
b_j \equiv b_{j-1}^2 \equiv \bigl(a^{2^{j-1}}\bigr)^2 = a^{2^j} \pmod N,
$$
and since $b_j \in \{0, \dots, N - 1\}$, $b_j = a^{2^j} \bmod N$.

Computing $b_0, \dots, b_{m-1}$ iteratively requires $1$ initial reduction $a \bmod N$ and $m - 1$ modular squarings $b_{j-1}^2 \bmod N$. Each $b_{j-1}$ has canonical binary length at most $n = \lceil \log_2 N \rceil = O(\log N)$, so schoolbook integer multiplication produces a $2n$-bit product in $O(n^2) = O((\log N)^2)$ bit steps, and schoolbook division by $N$ reduces it modulo $N$ in $O(n^2) = O((\log N)^2)$ bit steps. Across $m = \lceil 2\log_2 N \rceil = O(\log N)$ indices, precomputing all $b_j$ takes $O(m \log^2 N) = O((\log N)^3)$ bit operations, and each controlled-$M_{b_j}$ uses a single reversible modular multiplication circuit of $\mathrm{poly}(\log N)$ gates. By contrast, implementing $M_a^{2^j}$ via $2^j$ repeated invocations of $M_a$ for $j = 0, \dots, m - 1$ requires $\sum_{j=0}^{m-1} 2^j = 2^m - 1 = Q - 1 \ge N^2 - 1 = \Omega(N^2)$ calls, erasing the exponential speedup. $\square$
:::`
  }
};
