export const EDITION_EIGHT_BATCH_09: Record<string, { theory: string }> = {
  'L97-cost-models-asymptotics': {
    theory: String.raw`### Count what the user supplies

An instance is encoded as a string over a finite alphabet. Before translating loop counts or arithmetic operations into a complexity bound, we fix both the input representation and the size parameter with respect to which runtime and space are measured.

:::definition Canonical Binary Length, Unary Encoding, and Polynomial Encoding Equivalence

For an integer $N \ge 1$ and integer base $b \ge 2$, the **canonical base-$b$ length** of $N$ is

$$
n_b(N) = \lfloor \log_b N \rfloor + 1,
$$

with the numeral $0$ assigned length $n_b(0) = 1$ by convention. In particular, for binary ($b=2$), $n_2(N) = \lfloor \log_2 N \rfloor + 1$ satisfies $2^{n_2(N)-1} \le N < 2^{n_2(N)}$ for all $N \ge 1$. In **unary encoding**, a positive integer $N$ is represented as the string $1^N$ of length $u(N) = N$.

Two encodings $E_1, E_2$ of a problem domain $\mathcal{I}$ are **polynomially equivalent** if there exist polynomials $p, q$ such that $|E_2(x)| \le p(|E_1(x)|)$ and $|E_1(x)| \le q(|E_2(x)|)$ for all $x \in \mathcal{I}$.

:::

For a list of $m$ words of fixed width, a linear scan costs $O(m)$ word operations. For an integer $N$ in binary, iterating all numbers from $1$ to $N$ takes $\Theta(2^{n_2})$ iterations for an $n_2$-bit input. A bound polynomial in a numeric parameter $N$ but exponential in its binary bit length $n_2(N)$ is called **pseudo-polynomial**.

### Specify what one step costs

:::definition Bit Complexity, Word RAM, and Asymptotic Bounds

In the **bit-complexity model**, reading, writing, or performing a Boolean operation on one bit costs $1$ unit of time. In the **word-RAM model** on an input of bit length $n$, memory holds words of width $w = \Theta(\log n)$ (so that any input address fits in $O(1)$ words), and arithmetic, bitwise, and comparison operations on $w$-bit words cost $1$ step each.

For functions $T, f : \mathbb{Z}_{\ge 1} \to \mathbb{R}_{\ge 0}$, we write:

- $T(n) = O(f(n))$ if $\exists C > 0,\, n_0 \ge 1$ such that $T(n) \le C f(n)$ for all $n \ge n_0$;
- $T(n) = \Omega(f(n))$ if $\exists c > 0,\, n_0 \ge 1$ such that $T(n) \ge c f(n)$ for all $n \ge n_0$;
- $T(n) = \Theta(f(n))$ if both $T(n) = O(f(n))$ and $T(n) = \Omega(f(n))$.

:::

Charging arbitrary-precision multiplication as a single unit step hides operand growth: repeated squaring $x \mapsto x^2$ doubles bit length at every iteration, so $k$ arithmetic steps can produce $2^k$ bits. Always count the size of intermediate values when a loop performs arithmetic.

:::theorem Encoding Length Invariance Across Bases $b \ge 2$ and Exponential Separation from Unary

1. For every fixed integer base $b \ge 2$, the base-$b$ length $n_b(N)$ and binary length $n_2(N)$ satisfy $n_b(N) = \Theta(n_2(N))$; hence all canonical base-$b$ integer encodings ($b \ge 2$) are polynomially (indeed linearly) equivalent.
2. Unary length satisfies $u(N) \ge 2^{n_2(N)-1}$ for all $N \ge 1$. Consequently, a counting loop from $1$ to $N$ terminates in $\Theta(u(N))$ iterations (linear in unary) yet $\Theta(2^{n_2(N)})$ iterations (exponential in binary).
3. Any $T(n)$-step word-RAM algorithm with word width $w = \Theta(\log n)$ can be simulated in $O(T(n)\log^2 n)$ bit operations, preserving the class of polynomial-time solvable problems.

:::proof

**Part 1 (Base-change invariance).** For $N = 0$ or $N = 1$, $n_b(N) = n_2(N) = 1$. Now let $N \ge 2$ and fix $b \ge 2$. By definition of the floor function, an integer $k = n_b(N)$ satisfies $k - 1 \le \log_b N < k$, which by strict monotonicity of $t \mapsto b^t$ is equivalent to $b^{k-1} \le N < b^k$. Taking base-$2$ logarithms yields

$$
(n_b(N) - 1)\log_2 b \le \log_2 N < n_b(N)\log_2 b,
$$

and dividing by $\log_2 b > 0$ gives

$$
\frac{\log_2 N}{\log_2 b} < n_b(N) \le \frac{\log_2 N}{\log_2 b} + 1.
$$

Applying the same inequality at $b = 2$ gives $n_2(N) - 1 \le \log_2 N < n_2(N)$. Substituting both bounds yields

$$
\frac{n_2(N) - 1}{\log_2 b} < n_b(N) \le \frac{n_2(N)}{\log_2 b} + 1 \qquad (N \ge 2).
$$

Since $n_2(N) \ge 2$ for $N \ge 2$, we have $n_2(N) - 1 \ge \frac{1}{2}n_2(N)$ and $1 \le \frac{1}{2}n_2(N)$, so $\frac{1}{2\log_2 b}n_2(N) \le n_b(N) \le \left(\frac{1}{\log_2 b} + \frac{1}{2}\right)n_2(N)$. Hence $n_b(N) = \Theta(n_2(N))$, and any polynomial in $n_b(N)$ is bounded by a polynomial in $n_2(N)$ and vice versa.

**Part 2 (Unary separation).** For $N \ge 1$, the binary characterization $2^{n_2(N)-1} \le N < 2^{n_2(N)}$ directly implies $u(N) = N \ge \frac{1}{2}\cdot 2^{n_2(N)}$ and $u(N) < 2^{n_2(N)}$, so $u(N) = \Theta(2^{n_2(N)})$. Consider a loop maintaining counter $i$ from $1$ to $N$ with loop invariant $1 \le i \le N + 1$ and strictly decreasing nonnegative variant $N + 1 - i$ (following L72). Since each iteration decrements the variant by $1$ from $N$ to $0$, the loop performs exact iteration count $N = \Theta(u(N)) = \Theta(2^{n_2(N)})$: polynomial in unary input length yet exponential in binary input length.

**Part 3 (Word-RAM to bit-complexity simulation).** Each $w$-bit word with $w = \Theta(\log n)$ occupies $O(\log n)$ bits. Standard bit-level circuits add, subtract, shift, or compare two $w$-bit words in $O(w) = O(\log n)$ bit steps and multiply two $w$-bit words by schoolbook partial products in $O(w^2) = O(\log^2 n)$ bit steps; locating a word by its $O(\log n)$-bit address among $O(T(n))$ touched words costs $O(T(n)\log n)$ or, on a multi-tape Turing machine simulation, keeps polynomial overhead. Thus if $T(n) = O(n^c)$, the bit-level simulation runs in $O(n^c \log^2 n) \subseteq O(n^{c+1})$ steps, while any $T_{\mathrm{bit}}(n)$ bit-step algorithm runs in $O(T_{\mathrm{bit}}(n))$ word-RAM steps. $\square$

:::

:::

### Distinguish an upper bound from a tight bound

A worst-case bound maximizes resource cost over all inputs of a given encoded size $n$, whereas a typical-case claim requires specifying an explicit input distribution. Only matching upper and lower bounds ($O(f(n))$ and $\Omega(f(n))$) establish a tight asymptotic rate $\Theta(f(n))$.`
  },

  'L98-np-completeness-reductions': {
    theory: String.raw`### Compare solving with verification

$\mathrm{P}$ contains decision problems solvable in deterministic polynomial time. In $\mathrm{NP}$, every yes instance admits a polynomial-length witness checkable in deterministic polynomial time, whereas no instance has any accepting witness.

:::definition Complexity Classes $\mathrm{P}$ and $\mathrm{NP}$, Polynomial Reductions, and $\mathrm{NP}$-Completeness

Fix the binary alphabet $\Sigma = \{0,1\}$. A language $L \subseteq \Sigma^*$ belongs to $\mathrm{P}$ if there exists a deterministic polynomial-time algorithm $D$ such that $D(x) = 1 \iff x \in L$ for all $x \in \Sigma^*$.

A language $L \subseteq \Sigma^*$ belongs to $\mathrm{NP}$ if there exist a polynomial $p$ and a deterministic polynomial-time **verifier** $V$ such that for every $x \in \Sigma^*$,

$$
x \in L \quad\Longleftrightarrow\quad \exists w \in \Sigma^*\;\bigl(|w| \le p(|x|) \land V(x, w) = 1\bigr).
$$

A language $A \subseteq \Sigma^*$ **polynomial-time many-one reduces** to $B \subseteq \Sigma^*$, written $A \le_{\mathrm{p}} B$, if there exists a deterministic polynomial-time computable function $f : \Sigma^* \to \Sigma^*$ satisfying

$$
\forall x \in \Sigma^*,\qquad x \in A \quad\Longleftrightarrow\quad f(x) \in B.
$$

A language $B$ is **$\mathrm{NP}$-hard** if $A \le_{\mathrm{p}} B$ for every $A \in \mathrm{NP}$, and **$\mathrm{NP}$-complete** if $B \in \mathrm{NP}$ and $B$ is $\mathrm{NP}$-hard.

:::

Enumerating all witnesses of length $p(|x|)$ takes exponential time $2^{p(|x|)}$, so membership in $\mathrm{NP}$ does not immediately yield a polynomial-time decider. Whether $\mathrm{P} = \mathrm{NP}$ remains open.

:::theorem Transitivity of $\le_{\mathrm{p}}$ and Propagation of Tractability and $\mathrm{NP}$-Hardness

1. **Transitivity:** If $A \le_{\mathrm{p}} B$ and $B \le_{\mathrm{p}} C$, then $A \le_{\mathrm{p}} C$.
2. **Tractability pullback (and hardness pushforward):** If $A \le_{\mathrm{p}} B$ and $B \in \mathrm{P}$, then $A \in \mathrm{P}$. Equivalently, if $A \notin \mathrm{P}$ and $A \le_{\mathrm{p}} B$, then $B \notin \mathrm{P}$.
3. **$\mathrm{NP}$-hardness propagation:** If $A$ is $\mathrm{NP}$-hard and $A \le_{\mathrm{p}} B$, then $B$ is $\mathrm{NP}$-hard. Moreover, if an $\mathrm{NP}$-complete language $B$ lies in $\mathrm{P}$, then $\mathrm{P} = \mathrm{NP}$.

:::proof

**Part 1.** Let $f$ compute $A \le_{\mathrm{p}} B$ in time at most $c_1(|x|+1)^{d_1}$ and let $g$ compute $B \le_{\mathrm{p}} C$ in time at most $c_2(|y|+1)^{d_2}$ (for constants $c_1, c_2, d_1, d_2 \ge 1$). Define $h(x) = g(f(x))$. By L97, since $f$ executes at most $c_1(|x|+1)^{d_1}$ steps, it can write at most $c_1(|x|+1)^{d_1}$ output bits, so $|f(x)| \le c_1(|x|+1)^{d_1}$. Evaluating $g$ on $f(x)$ therefore takes at most

$$
c_2\bigl(|f(x)| + 1\bigr)^{d_2} \le c_2\bigl(c_1(|x|+1)^{d_1} + 1\bigr)^{d_2} = O\bigl(|x|^{d_1 d_2}\bigr)
$$

steps, so $h$ runs in deterministic polynomial time. Furthermore, for every $x \in \Sigma^*$,

$$
x \in A \quad\Longleftrightarrow\quad f(x) \in B \quad\Longleftrightarrow\quad g(f(x)) \in C,
$$

establishing $A \le_{\mathrm{p}} C$.

**Part 2.** Suppose $f$ reduces $A$ to $B$ in time $T_f(|x|) \le c_1(|x|+1)^{d_1}$ and $D_B$ decides $B$ in time $c_2(|y|+1)^{d_2}$. Define $D_A(x) = D_B(f(x))$. As in Part 1, $|f(x)| \le T_f(|x|)$, so $D_A(x)$ finishes in time $T_f(|x|) + c_2(T_f(|x|)+1)^{d_2} = \mathrm{poly}(|x|)$, and $D_A(x) = 1 \iff f(x) \in B \iff x \in A$. Hence $A \in \mathrm{P}$. By contraposition (L70), $A \notin \mathrm{P}$ implies $B \notin \mathrm{P}$.

**Part 3.** Let $L \in \mathrm{NP}$ be arbitrary. Because $A$ is $\mathrm{NP}$-hard, $L \le_{\mathrm{p}} A$. Combining $L \le_{\mathrm{p}} A$ with $A \le_{\mathrm{p}} B$ via Part 1 gives $L \le_{\mathrm{p}} B$. Since $L \in \mathrm{NP}$ was arbitrary, $B$ is $\mathrm{NP}$-hard. Finally, if $B$ is $\mathrm{NP}$-complete and $B \in \mathrm{P}$, then for every $L \in \mathrm{NP}$ we have $L \le_{\mathrm{p}} B$, so Part 2 yields $L \in \mathrm{P}$, proving $\mathrm{NP} \subseteq \mathrm{P}$. Since $\mathrm{P} \subseteq \mathrm{NP}$ holds by ignoring the witness $w$, we obtain $\mathrm{P} = \mathrm{NP}$. $\square$

:::

:::

### Encode each gate with a local constraint

Circuit-SAT asks whether some Boolean input makes a given combinational Boolean circuit $C$ output $1$. Reductions from Circuit-SAT to 3-SAT fix the input $x$ of a verifier $V(x, w)$ and encode $V$'s computation tableau or circuit gates with free witness bits $w$.

:::definition Tseitin Circuit-to-3-CNF Transformation

Given a Boolean circuit $C$ over gates $\{\land, \lor, \neg\}$ with input wires $x_1,\dots,x_n$ and gate output wires $g_1,\dots,g_m$ (ordered topologically, with $g_m$ the circuit output), introduce one Boolean variable for each wire and construct the CNF formula $\Phi_C$ by conjoining the output constraint $(g_m)$ together with local gate clauses:

- For $z = x \land y$: $(\neg x \lor \neg y \lor z) \land (x \lor \neg z) \land (y \lor \neg z)$.
- For $z = x \lor y$: $(\neg x \lor z) \land (\neg y \lor z) \land (x \lor y \lor \neg z)$.
- For $w = \neg z$: $(w \lor z) \land (\neg w \lor \neg z)$.

Any clause with fewer than three literals is padded to length three by repeating an existing literal (for example, $(w \lor z \lor z)$ and $(g_m \lor g_m \lor g_m)$), which preserves truth values identically.

:::

:::theorem Correctness of the Tseitin Reduction ($\mathrm{Circuit\text{-}SAT} \le_{\mathrm{p}} \mathrm{3\text{-}SAT}$) and $\mathrm{NP}$-Completeness of $\mathrm{3\text{-}SAT}$

For every Boolean circuit $C$ with $m$ gates, the Tseitin formula $\Phi_C$ is constructible in polynomial time with at most $3m + 1$ three-literal clauses, and $C$ is satisfiable if and only if $\Phi_C$ is satisfiable. Given that $\mathrm{Circuit\text{-}SAT}$ is $\mathrm{NP}$-hard, $\mathrm{3\text{-}SAT}$ is $\mathrm{NP}$-complete.

:::proof

**Step 1 (Local gate equivalence).** Consider each gate gadget under any Boolean assignment to its incident wires:

- *AND gadget ($z = x \land y$):* If $x=1$ and $y=1$, $(\neg x \lor \neg y \lor z)$ simplifies to $(z)$, forcing $z=1$. If $x=0$, $(x \lor \neg z)$ forces $z=0$. If $y=0$, $(y \lor \neg z)$ forces $z=0$. Conversely, whenever $z = x \land y$, at least one literal in each of the three clauses evaluates to $1$. Thus all three clauses hold simultaneously if and only if $z = x \land y$.
- *OR gadget ($z = x \lor y$):* If $x=1$, $(\neg x \lor z)$ forces $z=1$; if $y=1$, $(\neg y \lor z)$ forces $z=1$; if $x=y=0$, $(x \lor y \lor \neg z)$ forces $z=0$. Conversely, $z = x \lor y$ satisfies all three clauses.
- *NOT gadget ($w = \neg z$):* $(w \lor z) \land (\neg w \lor \neg z)$ evaluates to $1$ if and only if $w$ and $z$ are not both $0$ and not both $1$, i.e., $w = \neg z$.

**Step 2 (Global equisatisfiability).** ($\Rightarrow$) Suppose $C(a) = 1$ for an input assignment $a \in \{0,1\}^n$. Set every input wire variable $x_i = a_i$ and define each gate variable $g_j$ inductively in topological order as the gate evaluation of its predecessor wires. By Step 1, every gate gadget is satisfied, and $g_m = C(a) = 1$ satisfies the padded unit clause $(g_m \lor g_m \lor g_m)$. Hence $\Phi_C$ is satisfiable.

($\Leftarrow$) Conversely, suppose an assignment $\alpha$ satisfies $\Phi_C$. Inducting along the topological order $j = 1, \dots, m$, Step 1 guarantees that $\alpha(g_j)$ equals the actual Boolean output of gate $j$ on the input $\alpha|_{\{x_1,\dots,x_n\}}$. Therefore $\alpha(g_m) = C(\alpha|_{\{x_1,\dots,x_n\}})$, and satisfaction of the output clause $(g_m)$ forces $C(\alpha|_{\{x_1,\dots,x_n\}}) = 1$.

**Step 3 (Complexity and $\mathrm{NP}$-completeness).** Each of the $m$ gates emits at most $3$ clauses of $3$ literals, so $\Phi_C$ has at most $3m + 1$ clauses and is generated in polynomial time in the encoding size of $C$. Moreover, $\mathrm{3\text{-}SAT} \in \mathrm{NP}$ because given a candidate truth assignment $w$ to all variables, evaluating each three-literal clause takes polynomial time. Since $\mathrm{Circuit\text{-}SAT}$ is $\mathrm{NP}$-hard (by encoding any polynomial-time verifier $V(x,w)$ as a polynomial-size circuit with fixed $x$ and free $w$) and $\mathrm{Circuit\text{-}SAT} \le_{\mathrm{p}} \mathrm{3\text{-}SAT}$, the hardness propagation theorem implies that $\mathrm{3\text{-}SAT}$ is $\mathrm{NP}$-hard and hence $\mathrm{NP}$-complete. $\square$

:::

:::

Formally, a language $L$ is in $\mathrm{NP}$ when a deterministic polynomial-time verifier $V(x,w)$ decides $x\in L \iff \exists w\,(|w|\le p(|x|) \land V(x,w)=1)$, and reductions fix $x$ while encoding $V$'s computation tableau or circuit gates with free witness bits $w$.`
  },

  'L99-randomized-complexity-amplification': {
    theory: String.raw`### Name the allowed errors

Randomized complexity classes classify decision procedures according to whether errors occur on both yes and no instances or only on one side.

:::definition Randomized Complexity Classes ($\mathrm{BPP}$, $\mathrm{RP}$, $\mathrm{coRP}$, $\mathrm{ZPP}$)

Let $M$ denote a probabilistic polynomial-time algorithm supplied with polynomially many uniformly random bits on each input $x \in \{0,1\}^*$:

- **$\mathrm{BPP}$ (bounded-error probabilistic polynomial time):** $L \in \mathrm{BPP}$ if there exists $M$ such that for all $x$, $\Pr[M(x) = \mathbf{1}_{x \in L}] \ge 2/3$ (error at most $1/3$ on every input).
- **$\mathrm{RP}$ (randomized polynomial time, one-sided error):** $L \in \mathrm{RP}$ if $x \in L \implies \Pr[M(x) = 1] \ge 1/2$ and $x \notin L \implies \Pr[M(x) = 1] = 0$.
- **$\mathrm{coRP}$:** $L \in \mathrm{coRP}$ if $\overline{L} \in \mathrm{RP}$, i.e., $x \in L \implies \Pr[M(x) = 1] = 1$ and $x \notin L \implies \Pr[M(x) = 1] \le 1/2$.
- **$\mathrm{ZPP}$ (zero-error probabilistic polynomial time):** $L \in \mathrm{ZPP}$ if there exists a randomized algorithm that outputs the exact value $\mathbf{1}_{x \in L}$ with probability $1$ and has expected running time bounded by a polynomial in $|x|$.

:::

### Change confidence with independent repetitions

For $\mathrm{BPP}$, repeating an algorithm independently and taking the majority outcome amplifies any constant (or inverse-polynomial) advantage over $1/2$ into an exponentially small failure probability. Always choose an odd repetition count $m$, or specify the tie-breaking rule before computing the success bound.

:::theorem Majority-Vote Error Reduction for $\mathrm{BPP}$ (Chernoff–Hoeffding Amplification)

Suppose a polynomial-time randomized algorithm $M$ decides a language $L$ with success probability at least $\frac{1}{2} + \gamma$ on every input $x$, where $\gamma \in (0, 1/2]$ (for standard $\mathrm{BPP}$, $\gamma = 1/6$). For any target failure probability $\delta \in (0, 1)$, let $m$ be any odd integer satisfying

$$
m \ge \frac{1}{2\gamma^2}\ln\frac{1}{\delta}
$$

(in particular, $m \ge 18\ln(1/\delta)$ when $\gamma = 1/6$). Running $M(x)$ independently $m$ times with fresh random bits and outputting the majority bit yields error probability at most $\delta$ on every input. Setting $\delta = 2^{-p(n)}$ for any polynomial $p(n) \ge 1$ reduces the error to $2^{-p(n)}$ in polynomial time $O(p(n)/\gamma^2)$ times the runtime of $M$.

:::proof

Fix any input $x$, and let $Y_1, \dots, Y_m \in \{0,1\}$ be the indicator random variables where $Y_i = 1$ if the $i$-th independent trial of $M(x)$ outputs the correct decision $\mathbf{1}_{x \in L}$, and $Y_i = 0$ otherwise. Because fresh random bits are drawn for each trial, $Y_1, \dots, Y_m$ are mutually independent, and each satisfies $\mathbb{E}[Y_i] = \Pr[Y_i = 1] \ge \frac{1}{2} + \gamma$. Thus the sample mean $\overline{Y} = \frac{1}{m}\sum_{i=1}^m Y_i$ has expectation $\mu = \mathbb{E}[\overline{Y}] \ge \frac{1}{2} + \gamma$.

Because $m$ is odd, ties cannot occur: the majority vote of $(Y_1,\dots,Y_m)$ is wrong if and only if $\sum_{i=1}^m Y_i \le \frac{m-1}{2} < \frac{m}{2}$, which implies $\overline{Y} \le \frac{1}{2}$. Since $\mu \ge \frac{1}{2} + \gamma$, the event $\overline{Y} \le \frac{1}{2}$ implies a downward deviation of at least $\gamma$:

$$
\overline{Y} - \mu \le \frac{1}{2} - \left(\frac{1}{2} + \gamma\right) = -\gamma \quad\Longleftrightarrow\quad \mu - \overline{Y} \ge \gamma.
$$

Applying the one-sided Hoeffding inequality from L91 to the independent $[0,1]$-valued random variables $Y_1,\dots,Y_m$ gives

$$
\Pr[\text{majority wrong}] \le \Pr[\overline{Y} - \mu \le -\gamma] \le \exp(-2m\gamma^2).
$$

For $\gamma = 1/6$, $2\gamma^2 = 1/18$, yielding $\Pr[\text{majority wrong}] \le e^{-m/18}$. Choosing odd $m \ge \frac{1}{2\gamma^2}\ln(1/\delta)$ ensures $2m\gamma^2 \ge \ln(1/\delta)$, so $\exp(-2m\gamma^2) \le \delta$. When $\delta = 2^{-p(n)}$, we need $m = \Theta(p(n)/\gamma^2) = \mathrm{poly}(n)$ repetitions, and by L97 the combined algorithm still runs in polynomial time. $\square$

:::

:::

:::theorem One-Sided OR-Amplification for $\mathrm{RP}$ and Equivalence $\mathrm{ZPP} = \mathrm{RP} \cap \mathrm{coRP}$

1. Repeating an $\mathrm{RP}$ algorithm $m$ independent times and accepting if and only if at least one run accepts produces zero false positives and reduces false-negative probability to at most $2^{-m}$ (at most $\delta$ for $m = \lceil \log_2(1/\delta) \rceil$).
2. $\mathrm{ZPP} = \mathrm{RP} \cap \mathrm{coRP}$.

:::proof

**Part 1.** Let $M$ be an $\mathrm{RP}$ decider for $L$ and let $M^{(m)}(x)$ output $1$ if $\bigvee_{i=1}^m (M_i(x) = 1)$ across $m$ independent trials. If $x \notin L$, each trial has $\Pr[M_i(x)=1] = 0$, so by the union bound (L91), $\Pr[M^{(m)}(x)=1] \le \sum_{i=1}^m 0 = 0$. If $x \in L$, each trial rejects with probability $\Pr[M_i(x)=0] \le 1/2$, so independence gives

$$
\Pr[M^{(m)}(x)=0] = \prod_{i=1}^m \Pr[M_i(x)=0] \le 2^{-m}.
$$

**Part 2.** ($\supseteq$) Let $L \in \mathrm{RP} \cap \mathrm{coRP}$ with $\mathrm{RP}$ decider $M_1$ and $\mathrm{coRP}$ decider $M_0$. On input $x$, execute an unbounded loop whose $t$-th round draws fresh randomness to run $M_1(x)$ and $M_0(x)$: if $M_1(x)=1$, halt and output $1$; if $M_0(x)=0$, halt and output $0$; otherwise proceed to round $t+1$. Because $M_1$ never accepts when $x \notin L$ and $M_0$ never rejects when $x \in L$, every halting output is $100\%$ exact. In any round, if $x \in L$ then $\Pr[M_1(x)=1] \ge 1/2$, and if $x \notin L$ then $\Pr[M_0(x)=0] \ge 1/2$; hence each independent round halts with probability $p_x \ge 1/2$. The number of rounds $K$ is geometric with mean $\mathbb{E}[K] = 1/p_x \le 2$, so the expected runtime is at most twice the polynomial runtime of one round, placing $L \in \mathrm{ZPP}$.

($\subseteq$) Conversely, suppose $L \in \mathrm{ZPP}$ is solved with zero error by $M$ in expected polynomial time $T(n)$. On input $x$ of length $n$, run $M(x)$ for at most $2T(n)$ steps. By Markov's inequality, since runtime $R \ge 0$,

$$
\Pr[R > 2T(n)] \le \frac{\mathbb{E}[R]}{2T(n)} \le \frac{1}{2}.
$$

If $M$ finishes within $2T(n)$ steps, output its exact answer; otherwise output $0$ (to obtain an $\mathrm{RP}$ machine, which never falsely accepts $x \notin L$ and accepts $x \in L$ with probability $\ge 1/2$) or output $1$ (to obtain a $\mathrm{coRP}$ machine). Hence $L \in \mathrm{RP} \cap \mathrm{coRP}$. $\square$

:::

:::

These amplification bounds require fresh, independent random bits across trials. Reusing the same random choices supplies no independent concentration.`
  },

  'L100-space-complexity-reachability': {
    theory: String.raw`### Split a path at its midpoint

To determine whether vertex $s$ can reach vertex $t$ in a directed graph $G = (V, E)$ on $N = |V|$ vertices without storing a visited-vertex set of size $\Theta(N)$, we trade recomputation time for exponentially smaller working memory by splitting paths at a guessed midpoint.

:::definition Space Complexity Classes and Bounded-Length Reachability

Let $M$ be a Turing machine equipped with a read-only input tape and read-write work tapes, where only the work-tape cells visited on an input of length $n$ count toward space $s(n)$. A language $L$ lies in $\mathrm{DSPACE}(s(n))$ (respectively $\mathrm{NSPACE}(s(n))$) if a deterministic (respectively nondeterministic) machine decides $L$ using $O(s(n))$ work-tape space on all inputs of length $n$. Define

$$
\mathrm{PSPACE} = \bigcup_{c \ge 1} \mathrm{DSPACE}(n^c), \qquad \mathrm{NPSPACE} = \bigcup_{c \ge 1} \mathrm{NSPACE}(n^c).
$$

For a directed graph $G = (V, E)$ and integer $k \ge 0$, define the **bounded-length reachability predicate** $R_k(u, v)$ recursively by

$$
R_0(u, v) \iff (u = v) \lor \bigl((u, v) \in E\bigr), \qquad R_k(u, v) = \bigvee_{w \in V}\bigl(R_{k-1}(u, w) \land R_{k-1}(w, v)\bigr) \quad (k \ge 1).
$$

:::

:::theorem Correctness and $O(\log^2 N)$-Space Bound of Midpoint Reachability

Let $G = (V, E)$ be a directed graph with $N = |V| \ge 1$ vertices and let $k_0 = \lceil \log_2 N \rceil$. Then for all $s, t \in V$:

1. There exists a directed path from $s$ to $t$ in $G$ if and only if $R_{k_0}(s, t)$ holds.
2. Evaluating $R_{k_0}(s, t)$ recursively by testing the left and right subcalls sequentially in shared working memory uses $O(\log^2 N)$ working bits (and $N^{O(\log N)}$ time).

:::proof

**Part 1 (Correctness by induction on $k$).** We first prove that for every $k \ge 0$ and all $u, v \in V$, $R_k(u, v)$ is true if and only if there is a directed walk from $u$ to $v$ of at most $2^k$ edges.

- *Base case ($k = 0$):* A walk has at most $2^0 = 1$ edge if and only if it has $0$ edges ($u = v$) or $1$ edge ($(u, v) \in E$), which matches $R_0(u, v)$.
- *Inductive step ($k \ge 1$):* Assume the equivalence for $k - 1$. ($\Rightarrow$) Suppose $R_k(u, v)$ holds, so there exists $w \in V$ with both $R_{k-1}(u, w)$ and $R_{k-1}(w, v)$ true. By the induction hypothesis, there is a walk of length $\ell_1 \le 2^{k-1}$ from $u$ to $w$ and a walk of length $\ell_2 \le 2^{k-1}$ from $w$ to $v$. Concatenating them produces a walk from $u$ to $v$ of length $\ell_1 + \ell_2 \le 2^{k-1} + 2^{k-1} = 2^k$. ($\Leftarrow$) Conversely, suppose $u = v_0 \to v_1 \to \dots \to v_\ell = v$ is a walk of length $\ell \le 2^k$. Set $m = \min(\ell, 2^{k-1})$ and choose midpoint $w = v_m$. Then the prefix walk $v_0 \to \dots \to v_m$ has length $m \le 2^{k-1}$, and the suffix walk $v_m \to \dots \to v_\ell$ has length $\ell - m \le \max(0, \ell - 2^{k-1}) \le 2^k - 2^{k-1} = 2^{k-1}$ (using an empty $0$-edge suffix whenever $\ell \le 2^{k-1}$). By the induction hypothesis, both $R_{k-1}(u, w)$ and $R_{k-1}(w, v)$ hold, so $R_k(u, v)$ is true.

Now suppose $t$ is reachable from $s$ in $G$. Deleting any repeated vertex cycle from a walk strictly reduces its length; hence a shortest walk from $s$ to $t$ is a simple path visiting each of the $N$ vertices at most once and thus has at most $N - 1$ edges. Since $2^{k_0} = 2^{\lceil \log_2 N \rceil} \ge N > N - 1$, $t$ is reachable from $s$ if and only if $R_{k_0}(s, t)$ holds.

**Part 2 (Space and time analysis).** Implement $\mathrm{Reach}(u, v, k)$ with an explicit depth-$k_0$ call stack. At level $k \ge 1$, the loop iterates over candidate midpoints $w \in V$: it calls $\mathrm{Reach}(u, w, k - 1)$, reclaims all working bits used by that call upon return, and only if it returned true calls $\mathrm{Reach}(w, v, k - 1)$ in the same workspace. Each active stack frame stores $(u, v, w, k, \text{phase})$ where $u, v, w$ take $\lceil \log_2 N \rceil$ bits each, $k \le k_0$ takes $O(\log \log N)$ bits, and $\text{phase} \in \{1, 2\}$ takes $1$ bit, totaling $O(\log N)$ bits per frame. Because the two recursive halves never execute concurrently and the recursion depth decreases from $k_0$ to $0$, at most $k_0 + 1 = O(\log N)$ frames reside on the stack simultaneously, giving total working space $O(\log N) \cdot O(\log N) = O(\log^2 N)$ bits. (For time, each call makes at most $2N$ subcalls of level $k-1$, giving $T(k) \le 2N \cdot T(k-1) + O(\log N)$ and thus $T(k_0) = N^{O(\log N)}$.) $\square$

:::

:::

### Count the stack and the recomputation separately

Repeating calls saves memory at the expense of superpolynomial time $N^{O(\log N)}$; storing a visited set instead gives linear time with $\Omega(N)$ space. Savitch's theorem applies the exact same midpoint recursion to the implicit configuration graph of a nondeterministic machine.

:::theorem Savitch's Theorem ($\mathrm{NSPACE}(s(n)) \subseteq \mathrm{DSPACE}(s(n)^2)$ and $\mathrm{NPSPACE} = \mathrm{PSPACE}$)

For every space-constructible function $s(n) \ge \log_2 n$,

$$
\mathrm{NSPACE}(s(n)) \subseteq \mathrm{DSPACE}\bigl(s(n)^2\bigr).
$$

In particular, $\mathrm{NPSPACE} = \mathrm{PSPACE}$.

:::proof

Let $L \in \mathrm{NSPACE}(s(n))$ be decided by a nondeterministic machine $M$ using at most $c_0 s(n)$ work-tape cells on inputs $x$ of length $n$. Without loss of generality, modify $M$ so that before entering its accepting state it erases all work tapes and resets every tape head to cell $1$, yielding a single unique accepting configuration $C_{\mathrm{acc}}$ alongside the unique start configuration $C_{\mathrm{start}}$.

A configuration $C = (q, h_{\mathrm{in}}, h_{\mathrm{work}}, W)$ of $M$ on input $x$ records the finite control state $q$ ($O(1)$ bits), the read-only input head position $h_{\mathrm{in}} \in \{1,\dots,n\}$ ($\lceil \log_2 n \rceil \le s(n)$ bits), the work-tape head position(s) $h_{\mathrm{work}}$ ($O(\log s(n))$ bits), and the work-tape contents $W$ ($O(s(n))$ bits). Hence each configuration is encoded in $b = O(s(n))$ bits, and the implicit directed configuration graph $G_{M,x}$ has at most $N \le 2^{c s(n)}$ vertices for a constant $c > 0$.

Instead of storing $G_{M,x}$ explicitly, a deterministic simulator computes $s(n)$ (using space-constructibility), sets $k_0 = \lceil c\, s(n) \rceil$, and invokes the midpoint algorithm $\mathrm{Reach}(C_{\mathrm{start}}, C_{\mathrm{acc}}, k_0)$ on the implicit graph $G_{M,x}$. At the base case $k = 0$, the algorithm tests $R_0(C_1, C_2)$ in $O(s(n))$ deterministic space by checking whether $C_1 = C_2$ or whether $C_2$ follows from $C_1$ via a single legal transition of $M$ using the input symbol $x[h_{\mathrm{in}}]$ read from the read-only input tape.

By the correctness theorem above, $M$ accepts $x$ if and only if $\mathrm{Reach}(C_{\mathrm{start}}, C_{\mathrm{acc}}, k_0)$ returns true. Each of the $k_0 + 1 = O(s(n))$ active stack frames holds $O(b) = O(s(n))$ bits, so the deterministic simulation uses $O(s(n)) \cdot O(s(n)) = O(s(n)^2)$ work-tape space, placing $L \in \mathrm{DSPACE}(s(n)^2)$.

Finally, for any polynomial $s(n) = n^d$ ($d \ge 1$), $s(n)^2 = n^{2d}$ is again a polynomial, so $\mathrm{NSPACE}(n^d) \subseteq \mathrm{DSPACE}(n^{2d}) \subseteq \mathrm{PSPACE}$, giving $\mathrm{NPSPACE} \subseteq \mathrm{PSPACE}$. Since every deterministic machine is a special case of a nondeterministic machine, $\mathrm{PSPACE} \subseteq \mathrm{NPSPACE}$ as well, so $\mathrm{NPSPACE} = \mathrm{PSPACE}$. $\square$

:::

:::

A machine configuration specifies the control state, tape contents, and tape head positions including the input head. Check adjacency by testing a legal one-step transition on the fixed input. For at most $N$ configurations start at $k=\lceil\log_2 N\rceil$. If space is $s(n)\ge\log n$, then $\log N=O(s(n))$ and the total space bound is $O(s(n)^2)$.`
  },

  'L101-quantum-queries-phase-kickback': {
    theory: String.raw`### Use a reversible oracle

In the quantum query model, a classical Boolean function $f : \{0,1\}^n \to \{0,1\}$ is accessed coherently through a unitary transformation acting on computational basis states.

:::definition Quantum Bit Oracle, Phase Oracle, and Hadamard Transform

For a Boolean function $f : \{0,1\}^n \to \{0,1\}$, the **$(n+1)$-qubit bit oracle** $U_f$ acts on input register $|x\rangle$ ($x \in \{0,1\}^n$) and single-qubit target $|b\rangle$ ($b \in \{0,1\}$) by

$$
U_f |x\rangle |b\rangle = |x\rangle |b \oplus f(x)\rangle,
$$

where $\oplus$ denotes addition modulo $2$. The **$n$-qubit phase oracle** $O_f$ acts on $|x\rangle$ by $O_f |x\rangle = (-1)^{f(x)} |x\rangle$. Recall from L14 the single-qubit Hadamard gate $H = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ and $|-\rangle = H|1\rangle = \frac{|0\rangle - |1\rangle}{\sqrt{2}}$.

:::

Preparing $|+\rangle^{\otimes n} = H^{\otimes n}|0^n\rangle$ on the input register and querying $U_f$ once with target $|-\rangle$ places the sign $(-1)^{f(x)}$ on every basis component $|x\rangle$ simultaneously. Measuring $|x\rangle$ directly in the computational basis would still return a uniformly random string independent of $f$; interference requires a second transform.

:::theorem Phase Kickback and the $n$-Qubit Walsh–Hadamard Identity

1. **Phase kickback:** For every $x \in \{0,1\}^n$, $U_f\bigl(|x\rangle \otimes |-\rangle\bigr) = (-1)^{f(x)}|x\rangle \otimes |-\rangle$, so $U_f$ restricted to target $|-\rangle$ acts as $O_f \otimes I$.
2. **Walsh–Hadamard transform:** For every $y \in \{0,1\}^n$,

$$
H^{\otimes n}|y\rangle = \frac{1}{2^{n/2}} \sum_{x \in \{0,1\}^n} (-1)^{y \cdot x} |x\rangle,
$$

where $y \cdot x = \sum_{j=1}^n y_j x_j \bmod 2$. Moreover, $H^{\otimes n}$ is Hermitian and unitary, satisfying $(H^{\otimes n})^2 = I_{2^n}$, which gives the orthogonality identity $\frac{1}{2^n}\sum_{x \in \{0,1\}^n} (-1)^{(y \oplus z)\cdot x} = \delta_{y,z}$.

:::proof

**Part 1.** Expand $|-\rangle = \frac{1}{\sqrt{2}}(|0\rangle - |1\rangle)$ and apply $U_f$ by linearity:

$$
U_f\bigl(|x\rangle \otimes |-\rangle\bigr) = \frac{1}{\sqrt{2}}\bigl(|x\rangle|0 \oplus f(x)\rangle - |x\rangle|1 \oplus f(x)\rangle\bigr).
$$

If $f(x) = 0$, the target remains $\frac{1}{\sqrt{2}}(|0\rangle - |1\rangle) = (+1)|-\rangle$. If $f(x) = 1$, the target becomes $\frac{1}{\sqrt{2}}(|1\rangle - |0\rangle) = (-1)|-\rangle$. In both cases, $U_f(|x\rangle \otimes |-\rangle) = (-1)^{f(x)}|x\rangle \otimes |-\rangle$.

**Part 2.** For a single bit $y_j \in \{0,1\}$, direct evaluation gives $H|0\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle)$ and $H|1\rangle = \frac{1}{\sqrt{2}}(|0\rangle - |1\rangle)$, which unify as $H|y_j\rangle = \frac{1}{\sqrt{2}}\sum_{x_j \in \{0,1\}} (-1)^{y_j x_j}|x_j\rangle$. Taking the $n$-fold tensor product over $j = 1, \dots, n$ yields

$$
H^{\otimes n}|y\rangle = \bigotimes_{j=1}^n \left(\frac{1}{\sqrt{2}}\sum_{x_j \in \{0,1\}} (-1)^{y_j x_j}|x_j\rangle\right) = \frac{1}{2^{n/2}}\sum_{x \in \{0,1\}^n} (-1)^{\sum_{j=1}^n y_j x_j}|x\rangle = \frac{1}{2^{n/2}}\sum_{x \in \{0,1\}^n} (-1)^{y \cdot x}|x\rangle.
$$

Because $H^\dagger = H$ and $H^2 = I_2$, we have $(H^{\otimes n})^2 = (H^2)^{\otimes n} = I_{2^n}$. Computing $\langle z | (H^{\otimes n})^2 | y \rangle = \delta_{y,z}$ directly from the sum above gives $\frac{1}{2^n}\sum_{x \in \{0,1\}^n} (-1)^{(y \oplus z)\cdot x} = \delta_{y,z}$. $\square$

:::

:::

### Decode the hidden parity by interference

:::theorem Exact Query Separations for Bernstein–Vazirani and Deutsch–Jozsa

Consider the single-query circuit preparing $|0^n\rangle|-\rangle$, applying $H^{\otimes n} \otimes I$, querying $U_f$ once, applying $H^{\otimes n} \otimes I$, and measuring the $n$-qubit input register in the computational basis:

1. **Bernstein–Vazirani:** Under the promise $f(x) = s \cdot x \bmod 2$ for an unknown $s \in \{0,1\}^n$, the circuit outputs $s$ with probability $1$ using $1$ quantum query, whereas any deterministic classical algorithm requires at least $n$ queries.
2. **Deutsch–Jozsa:** Under the promise that $f : \{0,1\}^n \to \{0,1\}$ is either constant or balanced ($|\{x : f(x)=0\}| = 2^{n-1}$), the same single-query circuit outputs $0^n$ with probability $1$ if $f$ is constant and with probability $0$ if $f$ is balanced, whereas any deterministic classical algorithm requires $2^{n-1} + 1$ queries in the worst case.

:::proof

Trace the circuit state before measurement. Starting from $|0^n\rangle|-\rangle$, the first $H^{\otimes n} \otimes I$ produces $\frac{1}{2^{n/2}}\sum_{x \in \{0,1\}^n}|x\rangle|-\rangle$ (taking $y = 0^n$ in the Walsh–Hadamard identity). Phase kickback across $U_f$ yields

$$
\left(\frac{1}{2^{n/2}}\sum_{x \in \{0,1\}^n} (-1)^{f(x)}|x\rangle\right) \otimes |-\rangle.
$$

Applying the second $H^{\otimes n}$ to the first register and expanding each $|x\rangle$ by the Walsh–Hadamard identity gives the output state (dropping the unentangled $|-\rangle$ ancilla):

$$
|\psi_{\mathrm{out}}\rangle = \frac{1}{2^n}\sum_{z \in \{0,1\}^n} \left(\sum_{x \in \{0,1\}^n} (-1)^{f(x) \oplus x \cdot z}\right) |z\rangle.
$$

**Part 1 (Bernstein–Vazirani).** When $f(x) = s \cdot x \bmod 2$, the amplitude of $|z\rangle$ in $|\psi_{\mathrm{out}}\rangle$ is $\frac{1}{2^n}\sum_{x \in \{0,1\}^n} (-1)^{(s \oplus z)\cdot x} = \delta_{s, z}$ by the Walsh–Hadamard orthogonality identity. Equivalently, the state immediately after $U_f$ is $H^{\otimes n}|s\rangle$, and applying $H^{\otimes n}$ maps it to $(H^{\otimes n})^2 |s\rangle = |s\rangle$. Thus measuring outputs $s$ with probability $1$.

For the classical lower bound, suppose a deterministic query algorithm makes $q < n$ queries. Along the fixed transcript of queries $x^{(1)}, \dots, x^{(q)} \in \mathbb{F}_2^n$ determined by all-zero answers (or any fixed sequence of answers), the secret $s$ must satisfy the $q$ linear equations $s \cdot x^{(j)} = f(x^{(j)}) \pmod 2$. The linear map $L : \mathbb{F}_2^n \to \mathbb{F}_2^q$ given by $L(s) = (s \cdot x^{(1)}, \dots, s \cdot x^{(q)})$ has image of size at most $2^q < 2^n$ (equivalently $\dim \ker L \ge n - q \ge 1$). By the pigeonhole principle, at least two distinct secrets $s \neq s'$ yield identical transcripts on all $q$ queries, so any deterministic algorithm outputs an incorrect string on at least one of them.

**Part 2 (Deutsch–Jozsa).** In $|\psi_{\mathrm{out}}\rangle$, the amplitude of $|0^n\rangle$ is $\alpha_{0^n} = \frac{1}{2^n}\sum_{x \in \{0,1\}^n} (-1)^{f(x)}$. If $f \equiv c$ is constant, then $\alpha_{0^n} = (-1)^c$, so measuring $|0^n\rangle$ occurs with probability $|\alpha_{0^n}|^2 = 1$. If $f$ is balanced, exactly $2^{n-1}$ terms equal $+1$ and $2^{n-1}$ terms equal $-1$, so $\alpha_{0^n} = 0$ and the circuit never outputs $0^n$ (it outputs a nonzero string with probability $1$).

Classically, after $q = 2^{n-1}$ deterministic queries returning the constant value $c \in \{0,1\}$ on distinct inputs $x^{(1)},\dots,x^{(q)}$, both the constant function $f \equiv c$ and the balanced function equal to $c$ on $\{x^{(1)},\dots,x^{(q)}\}$ and $1-c$ on the remaining $2^{n-1}$ inputs are consistent with all answers. Thus at least $2^{n-1} + 1$ queries are required in the worst case. $\square$

:::

:::

The separation above holds strictly in the black-box query model. If an explicit circuit description for $f$ is provided instead of an oracle, one must also account for what the description reveals and the gate cost of implementing a coherent call.

The rank argument concerns exact deterministic classical queries. On any fixed transcript, fewer than $n$ independent constraints leave at least two compatible secrets.`
  },

  'L102-grover-search-query-bounds': {
    theory: String.raw`### Reflect about two axes

Consider unstructured search over $N \ge 2$ computational basis indices $\{0,\dots,N-1\}$ containing a marked subset $M \subseteq \{0,\dots,N-1\}$ of size $0 < |M| < N$ (writing $M$ also for $|M|$ when unambiguous).

:::definition Grover Subspace, Phase Oracle, and Diffusion Operator

Define the uniform superposition $|s\rangle = \frac{1}{\sqrt{N}}\sum_{x=0}^{N-1} |x\rangle$, the normalized marked and unmarked uniform states

$$
|g\rangle = \frac{1}{\sqrt{|M|}}\sum_{x \in M} |x\rangle, \qquad |b\rangle = \frac{1}{\sqrt{N - |M|}}\sum_{x \notin M} |x\rangle,
$$

and the angle $\theta \in (0, \pi/2)$ satisfying $\sin\theta = \sqrt{|M|/N}$ and $\cos\theta = \sqrt{(N-|M|)/N}$, so that $|s\rangle = \cos\theta\,|b\rangle + \sin\theta\,|g\rangle$. The **phase oracle** is $O_M = I - 2\sum_{x \in M}|x\rangle\langle x|$, the **Grover diffusion operator** is $D = 2|s\rangle\langle s| - I$, and the **Grover iterate** is $G = D O_M$.

:::

:::theorem Grover Two-Dimensional Rotation and Query Complexity

The two-dimensional subspace $\mathcal{S} = \mathrm{span}\{|b\rangle, |g\rangle\}$ is invariant under both $O_M$ and $D$. In the orthonormal basis $\{|b\rangle, |g\rangle\}$, the Grover iterate $G = D O_M$ acts as a rotation by angle $2\theta$, and after $r \ge 0$ iterations from $|s\rangle$,

$$
G^r |s\rangle = \cos\bigl((2r+1)\theta\bigr)|b\rangle + \sin\bigl((2r+1)\theta\bigr)|g\rangle.
$$

Measuring in the computational basis yields a marked element with probability $P_r = \sin^2((2r+1)\theta)$. For $|M| \le N/4$, setting $r = \lfloor \pi/(4\theta) \rfloor$ guarantees $P_r \ge 1 - |M|/N$ using $O(\sqrt{N/|M|})$ queries.

:::proof

Because $|b\rangle$ and $|g\rangle$ have disjoint supports on $\{0,\dots,N-1\}$, they are orthonormal ($\langle b|g\rangle = 0$). By definition of $O_M$, every basis vector outside $M$ has phase $+1$ and every basis vector inside $M$ has phase $-1$, so $O_M|b\rangle = |b\rangle$ and $O_M|g\rangle = -|g\rangle$. Hence $O_M$ leaves $\mathcal{S}$ invariant with matrix $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ in the basis $\{|b\rangle, |g\rangle\}$.

Since $|s\rangle = \cos\theta\,|b\rangle + \sin\theta\,|g\rangle \in \mathcal{S}$, for any $|\psi\rangle \in \mathcal{S}$ we have $D|\psi\rangle = 2\langle s|\psi\rangle|s\rangle - |\psi\rangle \in \mathcal{S}$. Representing $|s\rangle$ as $\begin{pmatrix}\cos\theta \\ \sin\theta\end{pmatrix}$ in $\{|b\rangle,|g\rangle\}$ gives

$$
D|_{\mathcal{S}} = 2\begin{pmatrix}\cos\theta \\ \sin\theta\end{pmatrix}\begin{pmatrix}\cos\theta & \sin\theta\end{pmatrix} - \begin{pmatrix}1 & 0 \\ 0 & 1\end{pmatrix} = \begin{pmatrix}2\cos^2\theta - 1 & 2\sin\theta\cos\theta \\ 2\sin\theta\cos\theta & 2\sin^2\theta - 1\end{pmatrix} = \begin{pmatrix}\cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta\end{pmatrix}.
$$

Multiplying these two reflections yields the rotation matrix

$$
G|_{\mathcal{S}} = D|_{\mathcal{S}} O_M|_{\mathcal{S}} = \begin{pmatrix}\cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta\end{pmatrix}\begin{pmatrix}1 & 0 \\ 0 & -1\end{pmatrix} = \begin{pmatrix}\cos 2\theta & -\sin 2\theta \\ \sin 2\theta & \cos 2\theta\end{pmatrix}.
$$

We prove $G^r|s\rangle = \cos((2r+1)\theta)|b\rangle + \sin((2r+1)\theta)|g\rangle$ by induction on $r \ge 0$. The base case $r=0$ is $|s\rangle = \cos\theta\,|b\rangle + \sin\theta\,|g\rangle$. Assuming the formula for $r$, applying $G|_{\mathcal{S}}$ gives components

$$
\cos 2\theta\cos((2r+1)\theta) - \sin 2\theta\sin((2r+1)\theta) = \cos((2r+3)\theta),
$$

$$
\sin 2\theta\cos((2r+1)\theta) + \cos 2\theta\sin((2r+1)\theta) = \sin((2r+3)\theta),
$$

completing the induction. Projecting onto the marked subspace $\mathrm{span}\{|x\rangle : x \in M\}$ leaves only the $|g\rangle$ term, so the marked measurement probability is $P_r = \sin^2((2r+1)\theta)$.

When $r = \lfloor \pi/(4\theta) \rfloor$, we have $\frac{\pi}{4\theta} - 1 < r \le \frac{\pi}{4\theta}$, so $\frac{\pi}{2} - \theta < (2r+1)\theta \le \frac{\pi}{2} + \theta$. Since $\theta \in (0, \pi/6]$ for $|M| \le N/4$, it follows that $\sin^2((2r+1)\theta) \ge \sin^2(\pi/2 - \theta) = \cos^2\theta = 1 - |M|/N$. Finally, using $\theta > \sin\theta = \sqrt{|M|/N}$ gives $r \le \frac{\pi}{4\theta} < \frac{\pi}{4}\sqrt{N/|M|} = O(\sqrt{N/|M|})$. Continuing to iterate past the first peak rotates $(2r+1)\theta$ past $\pi/2$ and decreases $P_r$. $\square$

:::

:::

### Compare against the no-mark oracle

No black-box quantum circuit—even with arbitrary workspace qubits and arbitrary unitaries between queries—can asymptotically beat Grover's $\sqrt{N}$ query scaling for finding a single marked item. This is established by the [hybrid lower bound](https://arxiv.org/abs/quant-ph/9701001) of Bennett, Bernstein, Brassard, and Vazirani (BBBV).

:::theorem BBBV Hybrid Query Lower Bound ($\Omega(\sqrt{N})$)

Let a quantum query algorithm make $r$ queries to a phase oracle $O$, interleaved with arbitrary input-independent unitaries $U_0, U_1, \dots, U_r$ on the address register together with an arbitrary workspace register $W$:

$$
|\psi_O\rangle = U_r (O \otimes I_W) U_{r-1} \cdots (O \otimes I_W) U_0 |0\rangle.
$$

Suppose that for every singleton marked oracle $O_x = I - 2|x\rangle\langle x|$ ($x \in \{0,\dots,N-1\}$), measuring $|\psi_{O_x}\rangle$ outputs $x$ with probability at least $2/3$. Then for all $N \ge 4$, $r = \Omega(\sqrt{N})$ (specifically, $r \ge \frac{1}{6}\sqrt{N - 2}$).

:::proof

Write $|\psi_x\rangle = |\psi_{O_x}\rangle$ and let $|\psi_\varnothing\rangle = U_r U_{r-1} \cdots U_0 |0\rangle$ be the final state under the no-mark identity oracle $O_\varnothing = I$. For each $j \in \{0, \dots, r-1\}$, let

$$
|\phi_j\rangle = U_j U_{j-1} \cdots U_0 |0\rangle, \qquad p_j(x) = \bigl\| (|x\rangle\langle x| \otimes I_W)|\phi_j\rangle \bigr\|_2^2
$$

be the state immediately before query $j + 1$ on the no-mark run and its query probability weight on address $x$. Since $\sum_{x=0}^{N-1} |x\rangle\langle x| = I$ and $|\phi_j\rangle$ is a unit vector, $\sum_{x=0}^{N-1} p_j(x) = 1$ for every $j$.

**Step 1 (Hybrid telescoping bound).** For each $x \in \{0,\dots,N-1\}$ and $j \in \{0,\dots,r\}$, define the hybrid final state $|\eta_j^x\rangle$ obtained by running the no-mark oracle $O_\varnothing$ for the first $j$ queries and the marked oracle $O_x$ for the remaining $r - j$ queries:

$$
|\eta_j^x\rangle = U_r (O_x \otimes I_W) U_{r-1} \cdots (O_x \otimes I_W) U_{j+1} (O_\varnothing \otimes I_W) \cdots U_0 |0\rangle.
$$

Thus $|\eta_0^x\rangle = |\psi_x\rangle$ and $|\eta_r^x\rangle = |\psi_\varnothing\rangle$. For any $0 \le j \le r-1$, the states $|\eta_j^x\rangle$ and $|\eta_{j+1}^x\rangle$ share the same no-mark prefix $|\phi_j\rangle$ before query $j+1$ and the same unitary suffix $V_{j+1}^x = U_r (O_x \otimes I_W) \cdots U_{j+1}$ after query $j+1$, differing only in applying $O_x$ versus $O_\varnothing = I$ at step $j+1$. Since $V_{j+1}^x$ is unitary and $O_x - I = -2|x\rangle\langle x|$,

$$
\bigl\||\eta_j^x\rangle - |\eta_{j+1}^x\rangle\bigr\|_2 = \bigl\| V_{j+1}^x \bigl((O_x - I) \otimes I_W\bigr)|\phi_j\rangle \bigr\|_2 = 2\bigl\|(|x\rangle\langle x| \otimes I_W)|\phi_j\rangle\bigr\|_2 = 2\sqrt{p_j(x)}.
$$

By the triangle inequality and telescoping,

$$
\bigl\||\psi_x\rangle - |\psi_\varnothing\rangle\bigr\|_2 \le \sum_{j=0}^{r-1} \bigl\||\eta_j^x\rangle - |\eta_{j+1}^x\rangle\bigr\|_2 = 2\sum_{j=0}^{r-1} \sqrt{p_j(x)}.
$$

Applying the Cauchy–Schwarz inequality over $j \in \{0,\dots,r-1\}$ gives $\left(\sum_{j=0}^{r-1}\sqrt{p_j(x)}\right)^2 \le r \sum_{j=0}^{r-1} p_j(x)$. Squaring and summing over all $x \in \{0,\dots,N-1\}$ yields

$$
\sum_{x=0}^{N-1} \bigl\||\psi_x\rangle - |\psi_\varnothing\rangle\bigr\|_2^2 \le 4r \sum_{j=0}^{r-1} \sum_{x=0}^{N-1} p_j(x) = 4r \sum_{j=0}^{r-1} 1 = 4r^2.
$$

**Step 2 (Distinguishability lower bound).** Let $\Pi_x$ be the orthogonal projector corresponding to outputting $x$ in the final measurement ($\sum_{x=0}^{N-1} \Pi_x = I$), and let $q_x = \langle \psi_x | \Pi_x | \psi_x \rangle$ and $q_\varnothing(x) = \langle \psi_\varnothing | \Pi_x | \psi_\varnothing \rangle$. Because $\sum_{x=0}^{N-1} q_\varnothing(x) = 1$, at most two addresses $x$ can satisfy $q_\varnothing(x) > 1/3$. For the remaining at least $N - 2$ addresses $x$, we have $q_x \ge 2/3$ and $q_\varnothing(x) \le 1/3$, so $|q_x - q_\varnothing(x)| \ge 1/3$.

To relate $|q_x - q_\varnothing(x)|$ to $\||\psi_x\rangle - |\psi_\varnothing\rangle\|_2$, choose phase $e^{i\alpha}$ so that $c = \langle \psi_x | e^{i\alpha} \psi_\varnothing \rangle = |\langle \psi_x | \psi_\varnothing \rangle| \in [0, 1]$, and write $|\tilde{\psi}_\varnothing\rangle = e^{i\alpha}|\psi_\varnothing\rangle = c|\psi_x\rangle + \sqrt{1-c^2}|e_\perp\rangle$ with $\langle \psi_x | e_\perp \rangle = 0$. On $\mathrm{span}\{|\psi_x\rangle, |e_\perp\rangle\}$, the Hermitian operator $|\psi_x\rangle\langle \psi_x| - |\psi_\varnothing\rangle\langle \psi_\varnothing|$ has matrix $s\begin{pmatrix} s & -c \\ -c & -s \end{pmatrix}$ where $s = \sqrt{1 - c^2}$, whose eigenvalues are $\pm s$. Hence for any projector $0 \preceq \Pi_x \preceq I$,

$$
|q_x - q_\varnothing(x)| = \bigl|\operatorname{Tr}\bigl(\Pi_x(|\psi_x\rangle\langle\psi_x| - |\psi_\varnothing\rangle\langle\psi_\varnothing|)\bigr)\bigr| \le \sqrt{1 - |\langle \psi_x | \psi_\varnothing \rangle|^2}.
$$

Since $|\langle \psi_x | \psi_\varnothing \rangle| \ge \operatorname{Re}\langle \psi_x | \psi_\varnothing \rangle$ and $|1 + \operatorname{Re}\langle \psi_x | \psi_\varnothing \rangle| \le 2$, we obtain

$$
1 - |\langle \psi_x | \psi_\varnothing \rangle|^2 \le 1 - (\operatorname{Re}\langle \psi_x | \psi_\varnothing \rangle)^2 = (1 - \operatorname{Re}\langle \psi_x | \psi_\varnothing \rangle)(1 + \operatorname{Re}\langle \psi_x | \psi_\varnothing \rangle) \le 2(1 - \operatorname{Re}\langle \psi_x | \psi_\varnothing \rangle) = \bigl\||\psi_x\rangle - |\psi_\varnothing\rangle\bigr\|_2^2.
$$

Therefore $\||\psi_x\rangle - |\psi_\varnothing\rangle\|_2 \ge |q_x - q_\varnothing(x)| \ge 1/3$ for at least $N - 2$ addresses $x$. Summing over those addresses and comparing with Step 1 gives

$$
\frac{N - 2}{9} \le \sum_{x=0}^{N-1} \bigl\||\psi_x\rangle - |\psi_\varnothing\rangle\bigr\|_2^2 \le 4r^2 \quad\Longrightarrow\quad r \ge \frac{1}{6}\sqrt{N - 2} = \Omega(\sqrt{N}). \qquad \square
$$

:::

:::

The two-axis representation assumes $0<M<N$. In the lower bound the no-mark output can have probability above $1/3$ on at most two addresses. A successful single-mark oracle outputs its mark with probability at least $2/3$, giving a difference of at least $1/3$ on all other mark events. Measurement cannot increase trace distance, and pure-state trace distance is at most Euclidean distance, so the hybrid bound requires $\Omega(\sqrt N)$ queries.`
  },

  'L103-quantum-phase-estimation': {
    theory: String.raw`### Accumulate an eigenphase in a control register

Use $F_N\lvert x\rangle=N^{-1/2}\sum_y e^{2\pi ixy/N}\lvert y\rangle$. Its adjoint has the negative exponent of L88 with unitary normalization. Bit $j$ has weight $2^j$, starting at the least significant bit. Restore normal order if the QFT decomposition reverses wires. Assume access to controlled-$U$.

:::definition Quantum Fourier Transform ($F_N$) and Phase Estimation Circuit

For $N = 2^m$, the **$m$-qubit Quantum Fourier Transform (QFT)** $F_N$ and its inverse $F_N^\dagger$ are the unitary maps defined on computational basis states by

$$
F_N |x\rangle = \frac{1}{\sqrt{N}} \sum_{y=0}^{N-1} e^{2\pi i x y / N} |y\rangle, \qquad F_N^\dagger |y\rangle = \frac{1}{\sqrt{N}} \sum_{x=0}^{N-1} e^{-2\pi i x y / N} |x\rangle.
$$

Given a unitary operator $U$ and an $m$-qubit control register alongside a target register $|\psi\rangle$, **Quantum Phase Estimation (QPE)** prepares $|+\rangle^{\otimes m} \otimes |\psi\rangle$, applies controlled-$U^{2^j}$ with control bit $j$ ($0 \le j \le m-1$, weight $2^j$), applies $F_N^\dagger$ to the control register, and measures the control register in the computational basis.

:::

:::theorem Exact Binary Phase Recovery and $O(m^2)$ Inverse-QFT Decomposition

Suppose $U|u\rangle = e^{2\pi i \varphi}|u\rangle$ with an exact $m$-bit binary phase $\varphi = a/N = \sum_{k=1}^m a_k 2^{-k}$ ($a \in \{0,\dots,N-1\}$, $N = 2^m$). Then QPE produces the state $|a\rangle \otimes |u\rangle$ and recovers $a$ with probability $1$. Moreover, $F_N^\dagger$ decomposes into $m$ Hadamards, $m(m-1)/2$ controlled phase rotations, and $\lfloor m/2 \rfloor$ SWAP gates, totaling $O(m^2)$ elementary gates.

:::proof

**Part 1 (Exact binary phase recovery).** Preparing $|+\rangle^{\otimes m} \otimes |u\rangle$ yields $\frac{1}{\sqrt{N}} \sum_{x=0}^{N-1} |x\rangle \otimes |u\rangle$. Writing $x = \sum_{j=0}^{m-1} x_j 2^j$ ($x_j \in \{0,1\}$), applying controlled-$U^{2^j}$ conditioned on bit $x_j$ multiplies $|x\rangle|u\rangle$ by $(e^{2\pi i \varphi 2^j})^{x_j}$ while leaving $|u\rangle$ unchanged. Multiplying across $j = 0, \dots, m-1$ gives

$$
\left(\frac{1}{\sqrt{N}} \sum_{x=0}^{N-1} e^{2\pi i \varphi x} |x\rangle\right) \otimes |u\rangle.
$$

When $\varphi = a/N$, the control state is $\frac{1}{\sqrt{N}}\sum_{x=0}^{N-1} e^{2\pi i a x / N}|x\rangle = F_N |a\rangle$. Because $\frac{1}{N}\sum_{x=0}^{N-1} e^{2\pi i x (a - y)/N} = \delta_{a,y}$ (geometric sum of $N$-th roots of unity, matching L88), $F_N$ is unitary with $F_N^\dagger F_N = I_N$. Applying $F_N^\dagger$ therefore yields $|a\rangle \otimes |u\rangle$, so measurement returns $a$ with probability $1$.

**Part 2 ($O(m^2)$ circuit factorization).** Expand $y = \sum_{k=0}^{m-1} y_k 2^k$ and $x = \sum_{j=0}^{m-1} x_j 2^j$. In $e^{2\pi i x y / 2^m}$, each factor $e^{2\pi i x_j y_k 2^{k+j-m}}$ equals $1$ whenever $k + j - m \ge 0$, leaving only bits $0 \le k \le m - 1 - j$ in the exponent of $x_j$. Writing $0.y_{m-1-j}\cdots y_0 = \sum_{k=0}^{m-1-j} y_k 2^{k+j-m}$, the sum over $x \in \{0,1\}^m$ factors across qubits as

$$
F_N |y\rangle = \frac{1}{2^{m/2}} \bigotimes_{j=m-1}^{0} \Bigl(|0\rangle + e^{2\pi i (0.y_{m-1-j}\cdots y_0)} |1\rangle\Bigr).
$$

Going from MSB wire $k = m-1$ down to LSB wire $k = 0$, applying $H$ to wire $k$ (creating $\frac{1}{\sqrt{2}}(|0\rangle + e^{2\pi i(0.y_k)}|1\rangle)$) followed by controlled-$R_d$ gates ($R_d = \mathrm{diag}(1, e^{2\pi i / 2^d})$, $d = 2, \dots, k+1$) controlled by lower wires $y_{k-1}, \dots, y_0$ constructs the factors in bit-reversed wire order; $\lfloor m/2 \rfloor$ SWAP gates then restore normal order. Counting gates gives $m$ Hadamards, $\sum_{k=0}^{m-1} k = m(m-1)/2$ controlled phase gates, and $\lfloor m/2 \rfloor$ SWAPs, i.e., $O(m^2)$ gates. Taking the Hermitian conjugate reverses the gate order and negates all rotation angles, realizing $F_N^\dagger$ in $O(m^2)$ gates as well. $\square$

:::

:::

:::theorem Off-Grid Eigenphase Concentration Bound ($4/\pi^2$) and Precision Tail

For an arbitrary eigenstate $U|u\rangle = e^{2\pi i \varphi}|u\rangle$ ($\varphi \in [0, 1)$), QPE outputs $y \in \{0,\dots,N-1\}$ ($N = 2^m$) with probability

$$
P(y) = \left|\frac{1}{N}\sum_{x=0}^{N-1} e^{2\pi i x(\varphi - y/N)}\right|^2.
$$

Let $b \in \{0,\dots,N-1\}$ be the grid index minimizing the cyclic distance $|\delta_b|$ where $\delta_y = \varphi - y/N \pmod 1 \in (-1/2, 1/2]$. Then $P(b) \ge 4/\pi^2$. Furthermore, for any integer $e \ge 2$, the tail probability of measuring an index more than $e$ grid steps from $b$ satisfies $\Pr[|y - b|_{\bmod N} > e] \le \frac{1}{2(e-1)}$; hence $m = t + \lceil \log_2(2 + \frac{1}{2\varepsilon})\rceil$ control qubits yield an estimate within $2^{-t}$ of $\varphi$ (modulo $1$) with probability at least $1 - \varepsilon$. Finally, on a superposition $|\psi\rangle = \sum_u c_u |u\rangle$ of orthonormal eigenstates of $U$, $P(y) = \sum_u |c_u|^2 P(y \mid \varphi_u)$.

:::proof

**Step 1 (Geometric sum and $4/\pi^2$ peak bound).** Applying $F_N^\dagger$ to $\frac{1}{\sqrt{N}}\sum_{x=0}^{N-1} e^{2\pi i \varphi x}|x\rangle$ gives amplitude $\alpha_y = \frac{1}{N}\sum_{x=0}^{N-1} e^{2\pi i x(\varphi - y/N)}$ on $|y\rangle$, so $P(y) = |\alpha_y|^2$. Since $e^{2\pi i x (\varphi - y/N)} = e^{2\pi i x \delta_y}$, if $\delta_y = 0$ then $\alpha_y = 1$ and $P(y) = 1 \ge 4/\pi^2$. Otherwise, summing the finite geometric series gives

$$
|\alpha_y| = \frac{1}{N}\left|\frac{1 - e^{2\pi i N \delta_y}}{1 - e^{2\pi i \delta_y}}\right| = \frac{\bigl|e^{\pi i N \delta_y}(e^{-\pi i N \delta_y} - e^{\pi i N \delta_y})\bigr|}{N\bigl|e^{\pi i \delta_y}(e^{-\pi i \delta_y} - e^{\pi i \delta_y})\bigr|} = \frac{|\sin(\pi N \delta_y)|}{N|\sin(\pi \delta_y)|}.
$$

For the nearest grid point $y = b$ with $\delta_b \neq 0$, we have $0 < |\delta_b| \le \frac{1}{2N}$, so $|\pi N \delta_b| \in (0, \pi/2]$. On $[0, \pi/2]$, $\sin u$ is concave with $\sin 0 = 0$ and $\sin(\pi/2) = 1$, hence $\sin u \ge \frac{2}{\pi}u$ for all $u \in [0, \pi/2]$; applying this to $u = \pi N |\delta_b|$ gives $|\sin(\pi N \delta_b)| \ge 2 N |\delta_b|$. Meanwhile $|\sin(\pi \delta_b)| \le \pi |\delta_b|$ for all $\delta_b \in \mathbb{R}$. Dividing yields

$$
P(b) = |\alpha_b|^2 \ge \left(\frac{2 N |\delta_b|}{N \cdot \pi |\delta_b|}\right)^2 = \frac{4}{\pi^2}.
$$

**Step 2 (Tail bound and precision budget).** For every $y \neq b$, $|\delta_y| \in (0, 1/2]$, so concavity of $\sin$ on $[0, \pi/2]$ gives $|\sin(\pi \delta_y)| \ge 2|\delta_y|$, and $|\sin(\pi N \delta_y)| \le 1$ gives $P(y) \le \frac{1}{4 N^2 \delta_y^2}$. On the two cyclic arcs away from $b$, the indices $y$ at cyclic distance $\ell \ge e + 1$ from $b$ have $N|\delta_y|$ at least $\ell - 1/2$ on the side containing $N\varphi$ and at least $\ell$ on the opposite side (since $|N\delta_b| \le 1/2$). Since $x \mapsto (x - 1/2)^{-2}$ and $x \mapsto x^{-2}$ are decreasing on $[1, \infty)$,

$$
\Pr\bigl[|y - b|_{\bmod N} > e\bigr] \le \frac{1}{4}\sum_{\ell = e+1}^{\infty} \left(\frac{1}{(\ell - 1/2)^2} + \frac{1}{\ell^2}\right) \le \frac{1}{4}\left(\int_e^\infty \frac{dx}{(x - 1/2)^2} + \int_e^\infty \frac{dx}{x^2}\right) = \frac{1}{4}\left(\frac{1}{e - 1/2} + \frac{1}{e}\right) < \frac{1}{2(e-1)}
$$

for every $e \ge 2$ (as $\frac{1}{e-1/2} + \frac{1}{e} < \frac{2}{e-1}$). Setting $e = 2^{m-t} - 1$ for $m - t \ge 2$ guarantees that any outcome with $|y - b|_{\bmod N} \le e$ satisfies $|y/N - \varphi|_{\bmod 1} \le (e + 1/2)/N < 2^{-t}$, with failure probability at most $\frac{1}{2(2^{m-t} - 2)} \le \varepsilon$ whenever $m \ge t + \lceil \log_2(2 + \frac{1}{2\varepsilon}) \rceil$.

**Step 3 (Superposition input).** By linearity, initial target $|\psi\rangle = \sum_u c_u |u\rangle$ evolves to $\sum_u c_u \sum_{y=0}^{N-1} \alpha_y(\varphi_u)|y\rangle \otimes |u\rangle$. Because $\{|u\rangle\}$ are orthonormal, the probability of observing $|y\rangle$ in the control register is $\sum_u \left|c_u \alpha_y(\varphi_u)\right|^2 = \sum_u |c_u|^2 P(y \mid \varphi_u)$. $\square$

:::

:::

### Count what the controls implement

When powers are built by repeated calls to $U$, the controlled evolutions require $1 + 2 + \cdots + 2^{m-1} = N - 1$ calls. For $U = e^{-iHt/\hbar}$ (L93), longer simulated evolution improves resolution, and energies separated by $2\pi\hbar/t$ produce the same eigenphase. State preparation, evolution, precision, and readout each need an explicit budget.

The exact $O(m^2)$ count treats the required controlled rotations and Hadamards as elementary gates. Discrete gate sets require approximation of those rotations and a separate synthesis error budget.`
  },

  'L104-quantum-order-finding': {
    theory: String.raw`### Turn multiplication into a unitary

For an integer $N \ge 2$ and base $a$ with $\gcd(a, N) = 1$, modular multiplication permutes the residues $\{0, \dots, N-1\}$ and restricts to a bijection on $\mathbb{Z}_N^\times$.

:::definition Modular Multiplication Unitary, Order, and Orbit Eigenstates

Let $\gcd(a, N) = 1$ with $n = \lceil \log_2 N \rceil$. The **order** of $a$ modulo $N$, denoted $r = \mathrm{ord}_N(a)$, is the least positive integer satisfying $a^r \equiv 1 \pmod N$. Define the $n$-qubit **modular multiplication unitary** $M_a$ on basis states $|y\rangle$ ($0 \le y < 2^n$) by

$$
M_a |y\rangle = \begin{cases} |a y \bmod N\rangle, & 0 \le y < N, \\ |y\rangle, & N \le y < 2^n. \end{cases}
$$

For each $s \in \{0, \dots, r-1\}$, define the **$s$-th Fourier orbit state**

$$
|u_s\rangle = \frac{1}{\sqrt{r}} \sum_{k=0}^{r-1} e^{-2\pi i s k / r} |a^k \bmod N\rangle.
$$

:::

:::theorem Spectral Decomposition of $M_a$ on the Orbit of $|1\rangle$

1. The vectors $|u_0\rangle, \dots, |u_{r-1}\rangle$ are pairwise orthonormal eigenvectors of $M_a$, with $M_a |u_s\rangle = e^{2\pi i s/r} |u_s\rangle$.
2. The starting residue state decomposes uniformly as $|1\rangle = \frac{1}{\sqrt{r}}\sum_{s=0}^{r-1} |u_s\rangle$.

Consequently, running QPE (L103) on $M_a$ with target $|1\rangle$ and $m$ control qubits ($Q = 2^m$) samples from a uniform mixture over the $r$ eigenphases $\varphi_s = s/r$, outputting the closest $Q$-grid approximation to $s/r$ with probability at least $4/(\pi^2 r)$ for each $s \in \{0,\dots,r-1\}$.

:::proof

First verify that the orbit states $|a^0 \bmod N\rangle, |a^1 \bmod N\rangle, \dots, |a^{r-1} \bmod N\rangle$ are distinct: if $a^j \equiv a^k \pmod N$ for $0 \le j < k < r$, multiplying by $(a^{-1})^j \bmod N$ (which exists because $\gcd(a, N) = 1$) gives $a^{k-j} \equiv 1 \pmod N$ with $0 < k - j < r$, contradicting the minimality of $r$. Hence $\{|a^k \bmod N\rangle\}_{k=0}^{r-1}$ are orthonormal computational basis vectors.

**Part 1.** By discrete Fourier orthogonality ($\frac{1}{r}\sum_{k=0}^{r-1} e^{2\pi i (s - s') k / r} = \delta_{s,s'}$), $\langle u_{s'} | u_s \rangle = \delta_{s, s'}$. Applying $M_a$ to $|u_s\rangle$ yields

$$
M_a |u_s\rangle = \frac{1}{\sqrt{r}} \sum_{k=0}^{r-1} e^{-2\pi i s k / r} |a^{k+1} \bmod N\rangle = e^{2\pi i s / r} \frac{1}{\sqrt{r}} \sum_{k=0}^{r-1} e^{-2\pi i s (k+1)/r} |a^{k+1} \bmod N\rangle.
$$

Since $a^r \equiv a^0 \equiv 1 \pmod N$, shifting index $j = (k+1) \bmod r$ gives $M_a |u_s\rangle = e^{2\pi i s/r}|u_s\rangle$.

**Part 2.** Summing over $s = 0, \dots, r-1$ gives

$$
\frac{1}{\sqrt{r}}\sum_{s=0}^{r-1} |u_s\rangle = \frac{1}{r}\sum_{k=0}^{r-1} \left(\sum_{s=0}^{r-1} e^{-2\pi i s k / r}\right) |a^k \bmod N\rangle = |a^0 \bmod N\rangle = |1\rangle,
$$

because the inner geometric sum equals $r$ for $k = 0$ and $0$ for $1 \le k < r$. Applying L103's superposition theorem with $|c_s|^2 = 1/r$ gives the stated QPE sampling distribution. Note that controlled-$M_a^{2^j}$ multiplies by the classically precomputed value $a^{2^j} \bmod N$ via reversible modular arithmetic in $O((\log N)^2)$ or $O((\log N)^3)$ gates rather than $2^j$ applications of $M_a$. $\square$

:::

:::

### Recover a denominator, then verify it

Choose the least $Q = 2^m \ge N^2$. Because $r < N$, the nearest-grid approximation error satisfies $|y/Q - s/r| \le 1/(2Q) < 1/(2r^2)$. Repeated Euclidean division (L72) computes the continued-fraction expansion and convergents of $y/Q$.

### Extract a nontrivial factor

:::theorem Legendre's $1/(2r^2)$ Convergent Theorem and Even-Order Factor Extraction

1. **Continued fractions convergent theorem:** Let $\alpha \in \mathbb{R}$ and let $s/r$ be a rational number in lowest terms ($\gcd(s,r) = 1$, $r \ge 1$) such that $|\alpha - s/r| < \frac{1}{2r^2}$. Then $s/r$ is a convergent $p_n/q_n$ of the simple continued fraction expansion of $\alpha$.
2. **Even-order factor theorem:** Let $N$ be odd and composite with $\gcd(a, N) = 1$ and $r = \mathrm{ord}_N(a)$. If $r$ is even and $a^{r/2} \not\equiv -1 \pmod N$, then both $\gcd(a^{r/2} - 1, N)$ and $\gcd(a^{r/2} + 1, N)$ are nontrivial factors of $N$. Furthermore, if $N = \prod_{j=1}^k p_j^{e_j}$ has $k \ge 2$ distinct odd prime factors, a uniformly random $a \in \mathbb{Z}_N^\times$ satisfies both conditions with probability at least $1 - 2^{-(k-1)} \ge 1/2$.

:::proof

**Part 1 (Legendre's theorem).** If $\alpha = s/r$, then $s/r$ is trivially its own final convergent. Assume $0 < |\alpha - s/r| < \frac{1}{2r^2}$, and write $\alpha - \frac{s}{r} = \frac{\delta}{2r^2}$ with $0 < |\delta| < 1$. Expand $s/r$ as a finite simple continued fraction $[a_0; a_1, \dots, a_n]$ ($a_0 \in \mathbb{Z}$, $a_i \in \mathbb{Z}_{\ge 1}$ for $i \ge 1$) with convergents $p_k/q_k$ defined by $p_{-1}=1, q_{-1}=0, p_0=a_0, q_0=1$ and $p_k = a_k p_{k-1} + p_{k-2}$, $q_k = a_k q_{k-1} + q_{k-2}$ ($p_n = s, q_n = r$). Every rational has two such expansions whose lengths differ by $1$ (exchanging $[\dots, a_n]$ with $[\dots, a_n-1, 1]$ when $a_n \ge 2$, or $[\dots, a_{n-1}, 1]$ with $[\dots, a_{n-1}+1]$ when $n \ge 1, a_n = 1$, and $[a_0]$ with $[a_0-1; 1]$ when $n=0$). Choose the expansion whose parity satisfies $(-1)^n = \operatorname{sgn}(\alpha - s/r)$.

By induction on $k \ge 0$, $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$ (base $k=0$: $a_0 \cdot 0 - 1 \cdot 1 = -1$; step: substituting the recurrences flips the sign). Also $q_n \ge q_{n-1} \ge 0$ for all $n \ge 0$. Define the real number $\beta$ by $\alpha = \frac{\beta p_n + p_{n-1}}{\beta q_n + q_{n-1}}$. Subtracting $p_n/q_n$ gives

$$
\frac{\delta}{2 q_n^2} = \alpha - \frac{p_n}{q_n} = \frac{p_{n-1} q_n - p_n q_{n-1}}{q_n(\beta q_n + q_{n-1})} = \frac{(-1)^n}{q_n(\beta q_n + q_{n-1})}.
$$

Because $(-1)^n = \operatorname{sgn}(\delta)$, we obtain $\beta q_n + q_{n-1} = \frac{2 q_n}{|\delta|} > 2 q_n$, and therefore

$$
\beta > 2 - \frac{q_{n-1}}{q_n} \ge 1.
$$

Since $\beta > 1$ strictly, continuing the Euclidean expansion $\beta = [a_{n+1}; a_{n+2}, \dots]$ produces integer quotients $a_{n+1} = \lfloor \beta \rfloor \ge 1$ and valid simple continued fraction $[a_0; a_1, \dots, a_n, a_{n+1}, \dots] = \alpha$ whose $n$-th convergent is $p_n/q_n = s/r$.

**Part 2 (Factor extraction and CRT probability).** Since $r$ is even and $a^r \equiv 1 \pmod N$, we have

$$
N \mid (a^r - 1) = (a^{r/2} - 1)(a^{r/2} + 1).
$$

By minimality of $r$, $a^{r/2} \not\equiv 1 \pmod N$, so $N \nmid (a^{r/2} - 1)$; by hypothesis $a^{r/2} \not\equiv -1 \pmod N$, so $N \nmid (a^{r/2} + 1)$. Let $d = \gcd(a^{r/2} - 1, N)$. Then $d < N$ because $N \nmid (a^{r/2} - 1)$. Moreover $d > 1$: if $d = 1$, Euclid's lemma together with $N \mid (a^{r/2} - 1)(a^{r/2} + 1)$ would force $N \mid (a^{r/2} + 1)$, contradiction. Thus $1 < \gcd(a^{r/2} - 1, N) < N$ is a nontrivial factor of $N$, and symmetrically $1 < \gcd(a^{r/2} + 1, N) < N$.

For the probability bound when $N = \prod_{j=1}^k p_j^{e_j}$ ($k \ge 2$ distinct odd primes), the Chinese Remainder Theorem gives an isomorphism $\mathbb{Z}_N^\times \cong \prod_{j=1}^k \mathbb{Z}_{p_j^{e_j}}^\times$, so a uniform $a \in \mathbb{Z}_N^\times$ yields independent uniform $a_j \in \mathbb{Z}_{p_j^{e_j}}^\times$. Each $\mathbb{Z}_{p_j^{e_j}}^\times$ is cyclic of even order $\varphi(p_j^{e_j}) = 2^{d_j} m_j$ ($d_j \ge 1$, $m_j$ odd). Let $r_j = \mathrm{ord}_{p_j^{e_j}}(a_j)$ and let $t_j \ge 0$ be the largest power of $2$ dividing $r_j$ ($r_j = 2^{t_j} u_j$, $u_j$ odd). Note $r = \mathrm{lcm}(r_1,\dots,r_k)$ has $2$-adic exponent $t = \max_j t_j$.

If $t_1 = \dots = t_k = 0$, then $r$ is odd; if $t_1 = \dots = t_k = t \ge 1$, then $r/2$ is an odd multiple of $r_j/2$ for every $j$, so $a_j^{r/2}$ has order $2$ in the cyclic group $\mathbb{Z}_{p_j^{e_j}}^\times$, forcing $a_j^{r/2} \equiv -1 \pmod{p_j^{e_j}}$ for all $j$ and hence $a^{r/2} \equiv -1 \pmod N$. Conversely, if not all $t_j$ are equal, then $t = \max_j t_j \ge 1$ (so $r$ is even) and some index $j_0$ has $t_{j_0} < t$, meaning $r_{j_0} \mid r/2$ and thus $a^{r/2} \equiv 1 \not\equiv -1 \pmod{p_{j_0}^{e_{j_0}}}$, preventing $a^{r/2} \equiv -1 \pmod N$.

In each cyclic group of order $2^{d_j} m_j$, the elements with $t_j \le s$ form the unique subgroup of order $2^s m_j$ ($0 \le s \le d_j$), so $\Pr[t_j = 0] = 2^{-d_j} \le 1/2$ and $\Pr[t_j = s] = 2^{s-d_j} - 2^{s-1-d_j} = 2^{s-1-d_j} \le 1/2$ for $1 \le s \le d_j$ (and $0$ for $s > d_j$). Summing over $s \ge 0$ using independence gives failure probability

$$
\Pr[t_1 = \dots = t_k] = \sum_{s \ge 0} \Pr[t_1 = s] \prod_{j=2}^k \Pr[t_j = s] \le 2^{-(k-1)} \sum_{s \ge 0} \Pr[t_1 = s] = 2^{-(k-1)} \le \frac{1}{2}. \qquad \square
$$

:::

:::

If $a^q \equiv 1 \pmod N$, dividing $q$ by the order $r$ gives $q = mr + c$ with $0 \le c < r$ and $a^c \equiv 1 \pmod N$; minimality of $r$ forces $c = 0$, so $r \mid q$. Because a shared factor $\gcd(s, r) > 1$ reduces $s/r$ to a proper divisor of $r$, always verify candidate denominators and extracted factors classically.

First handle even integers, primes, and perfect powers classically; with a random base $a$, return a nontrivial gcd if $\gcd(a, N) > 1$. Since the probability that a sampled numerator $s \in \{0,\dots,r-1\}$ satisfies $\gcd(s,r)=1$ is $\varphi(r)/r = \Omega(1/\log\log N)$ (at least inverse polylogarithmic), repeating the verified procedure costs polynomial time in $\log N$. Note that this polynomial-time quantum algorithm does not establish any classical lower bound for integer factoring.`
  },

  'L105-bqp-circuit-complexity': {
    theory: String.raw`### Require a uniform family of small circuits

Without a uniformity condition, a family of circuits $\{C_n\}_{n \ge 1}$ could hardwire an uncomputable lookup table per input length $n$. Bounded-error quantum polynomial time therefore requires an efficient classical compiler emitting the circuit for each input size.

:::definition Uniform Quantum Circuits, $\mathrm{BQP}$, and $\mathrm{PP}$

A family of quantum circuits $\{C_n\}_{n \ge 1}$ over a fixed finite universal gate set $\mathcal{G}$ is **polynomial-time uniform** if there exists a deterministic polynomial-time Turing machine that, given unary input $1^n$, outputs a classical description of $C_n$ (using $w(n) = \mathrm{poly}(n)$ qubits and $\mathrm{poly}(n)$ gates).

A language $L \subseteq \{0,1\}^*$ belongs to **$\mathrm{BQP}$** if there exists a polynomial-time uniform family $\{C_n\}$ such that for every $x \in \{0,1\}^n$, running $C_n$ on $|x\rangle \otimes |0^{w(n)-n}\rangle$ and measuring the first qubit in the computational basis yields outcome $1$ with probability $\ge 2/3$ when $x \in L$ and $\le 1/3$ when $x \notin L$.

A language $L \subseteq \{0,1\}^*$ belongs to **$\mathrm{PP}$ (probabilistic polynomial time)** if there exists a probabilistic (or nondeterministic) polynomial-time Turing machine $M$ such that for all $x \in \{0,1\}^*$,

$$
x \in L \quad\Longleftrightarrow\quad \Pr[M(x) = 1] > \frac{1}{2}.
$$

:::

:::theorem $\mathrm{BQP}$ Gap Amplification and Classical Inclusion $\mathrm{P} \subseteq \mathrm{BPP} \subseteq \mathrm{BQP}$

1. For any polynomial $p(n) \ge 1$, replacing thresholds $(2/3, 1/3)$ in the definition of $\mathrm{BQP}$ with $(1 - 2^{-p(n)}, 2^{-p(n)})$ yields the exact same complexity class $\mathrm{BQP}$.
2. $\mathrm{P} \subseteq \mathrm{BPP} \subseteq \mathrm{BQP}$.

:::proof

**Part 1.** Let $L \in \mathrm{BQP}$ via uniform circuit family $\{C_n\}$ with error at most $1/3$. Given polynomial $p(n) \ge 1$, choose the least odd integer $m \ge 18 p(n) \ln 2$. Define a uniform circuit $C'_n$ that: (i) uses $\mathrm{CNOT}$ gates to fan out each classical basis input bit $x_i$ ($1 \le i \le n$) onto $m$ distinct copies of the input register, (ii) executes $m$ parallel independent instances of $C_n$ on those $m$ copies with disjoint ancillas, and (iii) computes the Boolean majority of the $m$ output qubits coherently into a single designated output qubit using a polynomial-size reversible classical majority circuit (compiled over $\mathcal{G}$).

Because the $m$ runs act on disjoint registers, the joint state before the coherent majority step is a product state whose computational-basis measurement distribution on the $m$ output qubits equals $m$ independent Bernoulli draws $Y_1, \dots, Y_m$, each correct with probability $\ge 2/3$. Since the majority gate is a classical basis permutation before the final measurement, measuring the single designated majority qubit has the exact same acceptance probability as taking the classical majority of $(Y_1, \dots, Y_m)$. By the Chernoff–Hoeffding majority amplification theorem (L99), the error probability on every input $x$ is at most $e^{-m/18} \le 2^{-p(n)}$, while the circuit size $O(m \cdot \mathrm{size}(C_n) + m^2) = \mathrm{poly}(n)$ remains polynomial and uniformly generated.

**Part 2.** Clearly $\mathrm{P} \subseteq \mathrm{BPP}$ by ignoring the random tape. Let $L \in \mathrm{BPP}$ be decided by a polynomial-time randomized circuit $B_n(x, r)$ using $r(n) = \mathrm{poly}(n)$ uniformly random bits. Construct a uniform quantum circuit $Q_n$ that prepares $|+\rangle^{\otimes r(n)} = H^{\otimes r(n)}|0^{r(n)}\rangle$ on a coin register, leaves the classical input $|x\rangle$ unchanged, and evaluates $B_n(x, r)$ reversibly using Toffoli, $\mathrm{CNOT}$, and $X$ gates (with workspace ancillas) into the output qubit. Before measurement, the state is $\frac{1}{2^{r(n)/2}}\sum_{r \in \{0,1\}^{r(n)}} |r\rangle |x\rangle |g(x,r)\rangle |B_n(x,r)\rangle_{\mathrm{out}}$. Measuring the output qubit gives outcome $1$ with probability $\frac{1}{2^{r(n)}}\sum_r B_n(x,r) = \Pr_r[B_n(x,r)=1]$, which is $\ge 2/3$ for $x \in L$ and $\le 1/3$ for $x \notin L$. Because Toffoli, $\mathrm{CNOT}$, and $X$ synthesize with polynomial gate count (exactly in Clifford+$T$), $L \in \mathrm{BQP}$. $\square$

:::

:::

### Relate acceptance to signed computation paths

For the counting argument, use Hadamard and Toffoli (plus $X$) gates, which suffice for bounded-error quantum computation via a real-amplitude encoding (representing complex amplitudes $\alpha + i\beta$ via an auxiliary sign qubit $\alpha|0\rangle_c + \beta|1\rangle_c$, approximating any universal gate set to precision $1/\mathrm{poly}(n)$ via Solovay–Kitaev from L14).

:::theorem Feynman Path-Sum Containment ($\mathrm{BQP} \subseteq \mathrm{PP} \subseteq \mathrm{PSPACE}$)

Every language $L \in \mathrm{BQP}$ belongs to $\mathrm{PP}$, giving the inclusion chain $\mathrm{P} \subseteq \mathrm{BPP} \subseteq \mathrm{BQP} \subseteq \mathrm{PP} \subseteq \mathrm{PSPACE}$.

:::proof

Let $L \in \mathrm{BQP}$, and compile its uniform circuit family $\{C_n\}$ into a uniform polynomial-size family over $\{H, \mathrm{Toffoli}, X\}$ via the real-amplitude encoding so that error remains strictly below $1/3$ (for example $\le 1/4$ after one amplification step). Suppose on input $x$ of length $n$, $C_n$ acts on $w = \mathrm{poly}(n)$ qubits and contains $h \ge 1$ Hadamard gates (if $h = 0$, insert one unused ancilla Hadamard so $h \ge 1$).

Write $C_n$ as alternating layers of classical reversible permutations (products of Toffoli and $X$ gates) and single-qubit Hadamard gates $H_{q_1}, \dots, H_{q_h}$. A classical basis state $|z\rangle$ maps under any Toffoli/$X$ permutation $\pi$ to a unique basis state $|\pi(z)\rangle$ with amplitude $1$, whereas $H$ on bit $a \in \{0,1\}$ branches as $|a\rangle \mapsto \frac{1}{\sqrt{2}}\sum_{b \in \{0,1\}} (-1)^{ab}|b\rangle$. Therefore each choice of branch bits $P = (b_1, \dots, b_h) \in \{0,1\}^h$ determines a unique sequence of basis states $z^{(0)}(P), z^{(1)}(P), \dots, z^{(h)}(P)$ ending at final basis state $z(P) \in \{0,1\}^w$ in deterministic polynomial time, and contributes amplitude $2^{-h/2}(-1)^{s(P)}$, where $s(P) \in \{0,1\}$ is the parity of Hadamard $1 \to 1$ transitions along $P$.

Summing over all computation paths reaching an accepting basis state $y \in \{0,1\}^w$ (meaning output qubit $y_1 = 1$) gives total acceptance probability

$$
P_{\mathrm{acc}}(x) = \sum_{\substack{y \in \{0,1\}^w \\ y_1 = 1}} \left|2^{-h/2} \sum_{\substack{P \in \{0,1\}^h \\ z(P) = y}} (-1)^{s(P)}\right|^2 = \frac{1}{2^h} \sum_{\substack{(P, Q) \in \{0,1\}^{2h} \\ z(P) = z(Q),\; z(P)_1 = 1}} (-1)^{s(P) \oplus s(Q)}.
$$

Define the two polynomial-time decidable sets of ordered path pairs $(P, Q) \in \{0,1\}^{2h}$:

$$
\mathcal{A}^+(x) = \bigl\{(P,Q) : z(P) = z(Q),\; z(P)_1 = 1,\; s(P) \oplus s(Q) = 0\bigr\},
$$

$$
\mathcal{A}^-(x) = \bigl\{(P,Q) : z(P) = z(Q),\; z(P)_1 = 1,\; s(P) \oplus s(Q) = 1\bigr\}.
$$

Then $P_{\mathrm{acc}}(x) = \frac{|\mathcal{A}^+(x)| - |\mathcal{A}^-(x)|}{2^h} = \frac{G(x)}{2^h}$. By the $\mathrm{BQP}$ guarantee, $x \in L \implies G(x) \ge \frac{2}{3}2^h > 2^{h-1}$ and $x \notin L \implies G(x) \le \frac{1}{3}2^h < 2^{h-1}$.

To decide $G(x) > 2^{h-1}$ in $\mathrm{PP}$, construct a polynomial-time probabilistic Turing machine $M$ that draws uniform bits $(b, c, P, Q) \in \{0,1\} \times \{0,1\} \times \{0,1\}^h \times \{0,1\}^h$ ($2^{2h+2}$ equiprobable paths):

- If $b = 0$: accept if and only if $c = 0$ and $(P, Q) \in \mathcal{A}^+(x)$. This contributes $|\mathcal{A}^+(x)|$ accepting paths.
- If $b = 1$: reject if $(c = 0 \land (P, Q) \in \mathcal{A}^-(x))$ OR $(c = 1 \land P = 0^h \land Q_1 = 0)$, and accept otherwise. Since $c = 0$ and $c = 1$ are disjoint events and $h \ge 1$, the number of rejected paths on $b = 1$ is $|\mathcal{A}^-(x)| + 2^{h-1}$, leaving $2^{2h+1} - |\mathcal{A}^-(x)| - 2^{h-1}$ accepting paths.

Totaling across $b \in \{0,1\}$, the number of accepting paths out of $2^{2h+2}$ is $2^{2h+1} + |\mathcal{A}^+(x)| - |\mathcal{A}^-(x)| - 2^{h-1} = 2^{2h+1} + \bigl(G(x) - 2^{h-1}\bigr)$. Hence

$$
\Pr[M(x) = 1] = \frac{1}{2} + \frac{G(x) - 2^{h-1}}{2^{2h+2}} > \frac{1}{2} \quad\Longleftrightarrow\quad G(x) > 2^{h-1} \quad\Longleftrightarrow\quad x \in L.
$$

Thus $\mathrm{BQP} \subseteq \mathrm{PP}$. (Finally, $\mathrm{PP} \subseteq \mathrm{PSPACE}$ follows by deterministically iterating over all $2^{\mathrm{poly}(n)}$ random tapes in polynomial space and maintaining a polynomial-bit counter of accepting branches.) $\square$

:::

:::

This containment provides an upper complexity bound on $\mathrm{BQP}$, not a bounded-error polynomial-time classical simulation. Whether $\mathrm{BPP} = \mathrm{BQP}$ remains open.`
  },

  'L106-qma-local-hamiltonian': {
    theory: String.raw`### Set the verification promise

QMA (Quantum Merlin–Arthur) is the quantum-witness analogue of $\mathrm{NP}$ and $\mathrm{BPP}$: a classical verifier checks a single polynomial-qubit quantum witness supplied by an untrusted prover. Because acceptance probabilities vary continuously over Hilbert space, decision problems in $\mathrm{QMA}$ are formulated as promise problems with a gap between yes and no instances.

:::definition Quantum Merlin–Arthur ($\mathrm{QMA}$) and the $k$-Local Hamiltonian Problem

A promise problem $L = (L_{\mathrm{yes}}, L_{\mathrm{no}})$ ($L_{\mathrm{yes}} \cap L_{\mathrm{no}} = \varnothing$) belongs to **$\mathrm{QMA}(c, s)$** for $0 \le s < c \le 1$ if there exist polynomials $p, q$ and a polynomial-time uniform family of quantum verifier circuits $\{V_x\}$ acting on a $p(|x|)$-qubit witness register $\mathcal{W}$ and $q(|x|)$-qubit ancilla register $\mathcal{A}$ initialized to $|0^{q(|x|)}\rangle$ such that:

- If $x \in L_{\mathrm{yes}}$, there exists a quantum witness state $\rho$ on $\mathcal{W}$ accepted by $V_x$ with probability at least $c$;
- If $x \in L_{\mathrm{no}}$, every quantum state $\rho$ on $\mathcal{W}$ is accepted by $V_x$ with probability at most $s$.

We set $\mathrm{QMA} = \mathrm{QMA}(2/3, 1/3)$.

In the **$k$-local Hamiltonian problem** ($\mathrm{LH}_k$), the input specifies $m = \mathrm{poly}(n)$ Hermitian operators $H_1, \dots, H_m$ on $n$ qubits—each acting nontrivially on at most $k$ qubits and satisfying $0 \preceq H_j \preceq I$—together with thresholds $a < b$ separated by $b - a \ge 1/\mathrm{poly}(n)$. Letting $H = \sum_{j=1}^m H_j$, decide whether the ground energy $\lambda_{\min}(H) \le a$ ($L_{\mathrm{yes}}$) or $\lambda_{\min}(H) \ge b$ ($L_{\mathrm{no}}$).

:::

If local terms initially satisfy $-\Lambda I \preceq H_j \preceq \Lambda I$, use the common affine rescaling $\widetilde{H}_j = (H_j + \Lambda I)/(2\Lambda)$ and transform thresholds $E \mapsto (E + m\Lambda)/(2\Lambda)$, preserving $0 \preceq \widetilde{H}_j \preceq I$ and an inverse-polynomial gap.

### Test one term of the witness

:::theorem Membership of $\mathrm{LH}_k$ in $\mathrm{QMA}$ and Marriott–Watrous Witness-Preserving Amplification

1. **Random-term energy verifier:** Sampling $j \in \{1,\dots,m\}$ uniformly and measuring the two-outcome POVM $\{I - H_j, H_j\}$ accepts a witness $\rho$ with probability $1 - \operatorname{Tr}(H\rho)/m$. Hence $\mathrm{LH}_k \in \mathrm{QMA}(1 - a/m,\, 1 - b/m)$ with gap $(b - a)/m \ge 1/\mathrm{poly}(n)$.
2. **Marriott–Watrous amplification:** For any $c(n) - s(n) \ge 1/\mathrm{poly}(n)$ and any polynomial $r(n) \ge 1$, $\mathrm{QMA}(c, s) = \mathrm{QMA}(1 - 2^{-r(n)}, 2^{-r(n)})$ without increasing the number of witness qubits.

:::proof

**Part 1.** On witness $\rho$, the verifier samples $j \in \{1,\dots,m\}$ uniformly (using classical randomness or Hadamards on $\lceil \log_2 m \rceil$ control qubits). Since $H_j$ acts on at most $k = O(1)$ qubits with $0 \preceq H_j \preceq I$, the verifier classically diagonalizes the $2^k \times 2^k$ matrix $H_j = \sum_{\ell=1}^{2^k} \lambda_{j,\ell}|\phi_{j,\ell}\rangle\langle\phi_{j,\ell}|$ ($0 \le \lambda_{j,\ell} \le 1$) and applies a unitary on those $\le k$ qubits plus one ancilla qubit that maps $|\phi_{j,\ell}\rangle|0\rangle \mapsto |\phi_{j,\ell}\rangle(\sqrt{1-\lambda_{j,\ell}}|0\rangle + \sqrt{\lambda_{j,\ell}}|1\rangle)$. Measuring the ancilla and accepting on $0$ implements the binary POVM $\{I - H_j, H_j\}$, accepting with conditional probability $\operatorname{Tr}((I - H_j)\rho)$. Averaging over $j$ gives

$$
\Pr[\mathrm{accept} \mid \rho] = \frac{1}{m}\sum_{j=1}^m \operatorname{Tr}\bigl((I - H_j)\rho\bigr) = 1 - \frac{\operatorname{Tr}(H\rho)}{m}.
$$

By L95 (spectral variational property), every density matrix $\rho$ satisfies $\operatorname{Tr}(H\rho) \ge \lambda_{\min}(H)$ with equality at a ground state $|E_0\rangle\langle E_0|$. Therefore if $\lambda_{\min}(H) \le a$, the ground state achieves acceptance $\ge 1 - a/m$; if $\lambda_{\min}(H) \ge b$, every state $\rho$ has acceptance $\le 1 - b/m$.

**Part 2 (Marriott–Watrous amplification on one witness copy).** Fix $x$ and verifier unitary $V$ on $\mathcal{W} \otimes \mathcal{A}$. Define the two orthogonal projectors

$$
\Pi_0 = I_{\mathcal{W}} \otimes |0^q\rangle\langle 0^q|_{\mathcal{A}}, \qquad \Pi_1 = V^\dagger \bigl(|1\rangle\langle 1|_{\mathrm{out}} \otimes I_{\mathrm{rest}}\bigr) V.
$$

For any pure witness $|\psi\rangle \in \mathcal{W}$ (by convexity of trace, optimal acceptance occurs on pure states), the acceptance probability is $\langle \psi, 0^q | \Pi_1 | \psi, 0^q \rangle = \langle \psi, 0^q | \Pi_0 \Pi_1 \Pi_0 | \psi, 0^q \rangle$. Let $\{|\phi_i\rangle\}$ be an orthonormal eigenbasis of the Hermitian operator $\Pi_0 \Pi_1 \Pi_0$ on $\mathrm{range}(\Pi_0)$ with eigenvalues $p_i \in [0, 1]$. For each $i$ with $0 < p_i < 1$, define unit vector $|\eta_i\rangle = p_i^{-1/2}\Pi_1|\phi_i\rangle \in \mathrm{range}(\Pi_1)$. Direct computation gives $\langle \eta_i | \eta_j \rangle = (p_i p_j)^{-1/2} \langle \phi_i | \Pi_0 \Pi_1 \Pi_0 | \phi_j \rangle = \delta_{ij}$ and $\Pi_0 |\eta_i\rangle = \sqrt{p_i}|\phi_i\rangle$. Setting $|\eta_i^\perp\rangle = (1 - p_i)^{-1/2}(|\phi_i\rangle - \sqrt{p_i}|\eta_i\rangle)$ yields a $2$-dimensional subspace $\mathcal{S}_i = \mathrm{span}\{|\eta_i\rangle, |\eta_i^\perp\rangle\}$ invariant under both $\Pi_0$ and $\Pi_1$ (and orthogonal across distinct $i$), while $p_i \in \{0, 1\}$ give $1$-dimensional invariant sectors.

On each sector $\mathcal{S}_i$, $|\langle \phi_i | \eta_i \rangle|^2 = p_i$ and $|\langle \phi_i^\perp | \eta_i^\perp \rangle|^2 = p_i$ (where $|\phi_i^\perp\rangle \in \mathcal{S}_i \cap \ker\Pi_0$ has $|\langle \phi_i^\perp | \eta_i \rangle|^2 = 1 - p_i$). Consequently, starting from $|\phi_i\rangle$ (outcome $b_0 = 1$ for $\Pi_0$) and alternating $T$ coherent projective measurements of $\{\Pi_1, I - \Pi_1\}$ and $\{\Pi_0, I - \Pi_0\}$ (implemented via $V$, $V^\dagger$, and multi-controlled NOTs onto fresh ancillas) produces measurement bits $b_1, \dots, b_{2T} \in \{0,1\}$ in which consecutive agreements $X_t = \mathbf{1}[b_{t} = b_{t-1}]$ ($1 \le t \le 2T$) are independent $\mathrm{Bernoulli}(p_i)$ variables!

By Hoeffding's inequality (L91), the empirical agreement frequency $\hat{p} = \frac{1}{2T}\sum_{t=1}^{2T} X_t$ deviates from $p_i$ by at least $\frac{c-s}{3}$ with probability at most $2\exp\bigl(-4T(c-s)^2/9\bigr) \le 2^{-r(n)}$ for $T = \lceil \frac{9(r(n)+1)\ln 2}{4(c-s)^2} \rceil = \mathrm{poly}(n)$. Accepting iff $\hat{p} \ge \frac{c+s}{2}$: on a YES witness (choosing an eigenstate $|\phi_i\rangle$ with $p_i \ge c$), acceptance is $\ge 1 - 2^{-r(n)}$; on any NO state $\rho$ (whose $\Pi_0$-projected density decomposes across sectors $\mathcal{S}_i$ with all $p_i \le s$ by convexity, or can be projected first onto $\Pi_0$ by measuring $\Pi_0$ and rejecting if it fails), acceptance is $\le 2^{-r(n)}$. Applying this to $\mathrm{LH}_k$ yields $\mathrm{LH}_k \in \mathrm{QMA}$. $\square$

:::

:::

:::theorem Feynman–Kitaev Clock-State Structure and $\mathrm{QMA}$-Hardness of Local Hamiltonian

Given any $\mathrm{QMA}$ verifier circuit $V = U_T \cdots U_1$ of $T = \mathrm{poly}(n)$ one- and two-qubit gates on $n_{\mathrm{comp}}$ computation qubits ($q$ initialized ancillas), the Feynman–Kitaev circuit-to-Hamiltonian construction produces an $O(1)$-local (reducible to $2$-local) positive-semidefinite Hamiltonian

$$
H = H_{\mathrm{in}} + H_{\mathrm{prop}} + H_{\mathrm{out}} + H_{\mathrm{clock}}
$$

on $\mathcal{H}_{\mathrm{comp}} \otimes \mathcal{H}_{\mathrm{clock}}$ such that for any witness $|\psi\rangle$, the **history state**

$$
|\eta(\psi)\rangle = \frac{1}{\sqrt{T+1}} \sum_{t=0}^T \bigl(U_t \cdots U_1 |\psi, 0^q\rangle\bigr) \otimes |t\rangle_{\mathrm{c}}
$$

satisfies $\langle \eta(\psi) | (H_{\mathrm{in}} + H_{\mathrm{prop}} + H_{\mathrm{clock}}) | \eta(\psi) \rangle = 0$ and $\langle \eta(\psi) | H_{\mathrm{out}} | \eta(\psi) \rangle = \frac{1 - P_{\mathrm{acc}}(\psi)}{T+1}$. In a YES instance ($c \ge 1 - 2^{-n}$), $\lambda_{\min}(H) \le \frac{2^{-n}}{T+1}$; in a NO instance ($s \le 2^{-n}$), $\lambda_{\min}(H) = \Omega\bigl(\frac{1}{(T+1)^3(q+1)}\bigr)$, establishing $\mathrm{QMA}$-completeness.

:::proof

Encode clock step $t \in \{0,\dots,T\}$ in unary on $T$ clock qubits as $|t\rangle_{\mathrm{c}} = |1^t 0^{T-t}\rangle$. Define the local Hamiltonian terms:

- $H_{\mathrm{clock}} = \sum_{j=1}^{T-1} |01\rangle\langle 01|_{j,j+1}$, whose zero-energy subspace $\mathcal{H}_{\mathrm{good}} = \ker H_{\mathrm{clock}}$ is precisely $\mathcal{H}_{\mathrm{comp}} \otimes \mathrm{span}\{|0\rangle_{\mathrm{c}},\dots,|T\rangle_{\mathrm{c}}\}$ (since valid unary strings are exactly those containing no substring $01$), while on $\mathcal{H}_{\mathrm{good}}^\perp$, $H_{\mathrm{clock}} \succeq I$.
- $H_{\mathrm{in}} = \sum_{i=1}^q |1\rangle\langle 1|_{\mathrm{anc}, i} \otimes |0\rangle\langle 0|_{\mathrm{c}}$ (where $|0\rangle\langle 0|_{\mathrm{c}}$ is enforced on $\mathcal{H}_{\mathrm{good}}$ by the single clock qubit $|0\rangle\langle 0|_{c_1}$).
- $H_{\mathrm{out}} = |0\rangle\langle 0|_{\mathrm{out}} \otimes |T\rangle\langle T|_{\mathrm{c}}$ (enforced on $\mathcal{H}_{\mathrm{good}}$ by $|1\rangle\langle 1|_{c_T}$).
- $H_{\mathrm{prop}} = \sum_{t=1}^T H_{\mathrm{prop}, t}$, where each $H_{\mathrm{prop}, t}$ acts on the $\le 2$ gate qubits of $U_t$ and $3$ adjacent clock qubits (or $2$ at the ends $t=1, T$): on valid clock states,

$$
H_{\mathrm{prop}, t} = \frac{1}{2}\Bigl(I \otimes |t-1\rangle\langle t-1|_{\mathrm{c}} + I \otimes |t\rangle\langle t|_{\mathrm{c}} - U_t \otimes |t\rangle\langle t-1|_{\mathrm{c}} - U_t^\dagger \otimes |t-1\rangle\langle t|_{\mathrm{c}}\Bigr),
$$

implemented locally via $|100\rangle\langle 100|_{t-1,t,t+1}$, $|110\rangle\langle 110|_{t-1,t,t+1}$, and transition operators $|110\rangle\langle 100|_{t-1,t,t+1}$ ($2 \le t \le T-1$, with $|00\rangle/|10\rangle$ on $1,2$ for $t=1$ and $|10\rangle/|11\rangle$ on $T-1,T$ for $t=T$). Notice that flipping bit $t$ when $(c_{t-1},c_{t+1}) = (1,0)$ never creates or destroys a substring $01$, so $H_{\mathrm{prop},t}$ preserves $\mathcal{H}_{\mathrm{good}}$ and $\mathcal{H}_{\mathrm{good}}^\perp$; moreover, for any $|\alpha\rangle|t-1\rangle_{\mathrm{c}} + |\beta\rangle|t\rangle_{\mathrm{c}}$, its expectation is $\frac{1}{2}\|U_t|\alpha\rangle - |\beta\rangle\|_2^2 \ge 0$, so every term of $H$ is positive semidefinite.

**Step 1 (YES upper bound via $|\eta(\psi)\rangle$).** Let $|\alpha_t\rangle = U_t \cdots U_1 |\psi, 0^q\rangle$. Since $|\eta(\psi)\rangle \in \mathcal{H}_{\mathrm{good}}$ and $|\alpha_0\rangle = |\psi, 0^q\rangle$ has all ancillas $0$, $H_{\mathrm{clock}}|\eta(\psi)\rangle = H_{\mathrm{in}}|\eta(\psi)\rangle = 0$. For each $t \ge 1$, $|\alpha_t\rangle = U_t|\alpha_{t-1}\rangle$, so $H_{\mathrm{prop},t}\bigl(|\alpha_{t-1}\rangle|t-1\rangle_{\mathrm{c}} + |\alpha_t\rangle|t\rangle_{\mathrm{c}}\bigr) = 0$, hence $H_{\mathrm{prop}}|\eta(\psi)\rangle = 0$. Finally, $\langle \eta(\psi)| H_{\mathrm{out}} |\eta(\psi)\rangle = \frac{1}{T+1}\langle \alpha_T |(|0\rangle\langle 0|_{\mathrm{out}} \otimes I)|\alpha_T\rangle = \frac{1 - P_{\mathrm{acc}}(\psi)}{T+1} \le \frac{2^{-n}}{T+1}$.

**Step 2 (NO lower bound via clock-unitary conjugation).** Because $H$ block-diagonalizes as $H|_{\mathcal{H}_{\mathrm{good}}} \oplus H|_{\mathcal{H}_{\mathrm{good}}^\perp}$ and $H|_{\mathcal{H}_{\mathrm{good}}^\perp} \succeq H_{\mathrm{clock}}|_{\mathcal{H}_{\mathrm{good}}^\perp} \succeq I$, it suffices to lower-bound $H|_{\mathcal{H}_{\mathrm{good}}}$. Conjugate $\mathcal{H}_{\mathrm{good}}$ by the unitary $W = \sum_{t=0}^T (U_t \cdots U_1) \otimes |t\rangle\langle t|_{\mathrm{c}}$:

$$
W^\dagger H_{\mathrm{in}} W = H_{\mathrm{in}} \succeq (I - \Pi_0) \otimes |0\rangle\langle 0|_{\mathrm{c}}, \qquad W^\dagger H_{\mathrm{out}} W = (I - \Pi_1) \otimes |T\rangle\langle T|_{\mathrm{c}},
$$

$$
\Pi_A := W^\dagger H_{\mathrm{prop}} W = I_{\mathrm{comp}} \otimes \Delta_{\mathrm{path}}, \qquad \Delta_{\mathrm{path}} = \frac{1}{2}\sum_{t=1}^T \bigl(|t-1\rangle - |t\rangle\bigr)\bigl(\langle t-1| - \langle t|\bigr).
$$

Here $\Delta_{\mathrm{path}}$ is the path-graph Laplacian on $T+1$ vertices: its zero-eigenspace $\mathcal{N}_A$ is $\mathcal{H}_{\mathrm{comp}} \otimes |\mathrm{unif}\rangle$ with $|\mathrm{unif}\rangle = \frac{1}{\sqrt{T+1}}\sum_{t=0}^T |t\rangle_{\mathrm{c}}$, and its smallest nonzero eigenvalue (cosine modes $\cos(\frac{\pi k(t+1/2)}{T+1})$ for $k=1$) is $\Delta_A = 1 - \cos\bigl(\frac{\pi}{T+1}\bigr) = 2\sin^2\bigl(\frac{\pi}{2(T+1)}\bigr) \ge \frac{2}{(T+1)^2}$ (using $\sin u \ge \frac{2}{\pi}u$ on $[0,\pi/2]$).

Let $\Pi_B = W^\dagger(H_{\mathrm{in}} + H_{\mathrm{out}})W$, with $\|\Pi_B\| \le q + 1 := M_B$. On any unit vector $|u\rangle = |\phi\rangle \otimes |\mathrm{unif}\rangle \in \mathcal{N}_A$, write $|\phi\rangle = \alpha|\phi_0\rangle + \beta|\phi_0^\perp\rangle$ where $|\phi_0\rangle \in \mathrm{range}(\Pi_0)$, $|\phi_0^\perp\rangle \in \ker\Pi_0$, and $|\alpha|^2 + |\beta|^2 = 1$. Since $\langle \phi | (I - \Pi_0) | \phi \rangle = |\beta|^2$ and in a NO instance $\|(I-\Pi_1)|\phi_0\rangle\|_2 \ge \sqrt{1-s}$ while $\|(I-\Pi_1)|\phi_0^\perp\rangle\|_2 \le 1$, we have

$$
\langle u | \Pi_B | u \rangle \ge \frac{1}{T+1}\Bigl(|\beta|^2 + \max\bigl(0, |\alpha|\sqrt{1-s} - |\beta|\bigr)^2\Bigr).
$$

If $|\beta| \ge \frac{1}{3}\sqrt{1-s}$, the first term is $\ge \frac{1-s}{9}$; if $|\beta| < \frac{1}{3}\sqrt{1-s}$, then $|\alpha| = \sqrt{1-|\beta|^2} > 2/3$ and $|\alpha|\sqrt{1-s} - |\beta| > \frac{1}{3}\sqrt{1-s}$, so the second term is $> \frac{1-s}{9}$. Hence $\langle u | \Pi_B | u \rangle \ge \mu_B := \frac{1-s}{9(T+1)}$ for every unit vector $|u\rangle \in \mathcal{N}_A$.

Now take any unit vector $|\zeta\rangle \in \mathcal{H}_{\mathrm{good}}$ and decompose $|\zeta\rangle = \cos\theta\,|u\rangle + \sin\theta\,|u^\perp\rangle$ ($\theta \in [0,\pi/2]$, $|u\rangle \in \mathcal{N}_A$, $|u^\perp\rangle \in \mathcal{N}_A^\perp$). Then $\langle \zeta | \Pi_A | \zeta \rangle \ge \Delta_A \sin^2\theta$, while the triangle inequality on $\|\Pi_B^{1/2}|\zeta\rangle\|_2$ gives $\|\Pi_B^{1/2}|\zeta\rangle\|_2 \ge \cos\theta\sqrt{\mu_B} - \sin\theta\sqrt{M_B}$. If $\sin\theta \ge \frac{\sqrt{\mu_B}}{2\sqrt{M_B}}$, then $\langle \zeta | (\Pi_A + \Pi_B) | \zeta \rangle \ge \Delta_A \frac{\mu_B}{4 M_B}$; if $\sin\theta < \frac{\sqrt{\mu_B}}{2\sqrt{M_B}} \le \frac{1}{2}$, then $\cos\theta > \frac{\sqrt{3}}{2}$ and $\langle \zeta | \Pi_B | \zeta \rangle > \frac{2-\sqrt{3}}{2}\mu_B$. In both cases, for $s \le 2^{-n}$ and $n \ge 1$,

$$
\lambda_{\min}(H) \ge \min\!\left(\frac{\Delta_A \mu_B}{4 M_B},\; \frac{2-\sqrt{3}}{2}\mu_B,\; 1\right) = \Omega\!\left(\frac{1}{(T+1)^3(q+1)}\right),
$$

creating an inverse-polynomial promise gap $\Omega((T+1)^{-3}(q+1)^{-1}) - \frac{2^{-n}}{T+1} \ge 1/\mathrm{poly}(n)$. (Perturbative $2$-local gadgets reduce the $5$-local propagation terms to $2$-local Hamiltonians while preserving $\mathrm{QMA}$-completeness.) $\square$

:::

:::

[Marriott and Watrous](https://arxiv.org/abs/cs/0506068) established the single-witness amplification theorem above, and [Kempe, Kitaev, and Regev](https://arxiv.org/abs/quant-ph/0406180) proved $\mathrm{QMA}$-completeness down to $2$-local Hamiltonians.`
  },

  'L107-strong-weak-simulation': {
    theory: String.raw`### State the simulator’s output

When assessing whether a classical algorithm can simulate a quantum circuit family, computing output probabilities is fundamentally different from generating samples distributed like measurements of the circuit.

:::definition Strong Simulation, Weak Simulation, Total Variation Distance, and $\#\mathrm{P}$

Let $C$ be an $n$-qubit quantum circuit initialized to $|0^n\rangle$ with measured output subset $S \subseteq \{1,\dots,n\}$ ($k = |S|$), inducing distribution $P_C(y) = \operatorname{Tr}\bigl((|y\rangle\langle y|_S \otimes I_{\bar{S}}) C|0^n\rangle\langle 0^n|C^\dagger\bigr)$ on $y \in \{0,1\}^k$.

- **Strong simulation:** Compute $P_C(y)$ (and marginal probabilities $P_C(y_1\cdots y_j)$ for $1 \le j \le k$) exactly or within a specified multiplicative/relative error $|\widetilde{P}_C(y) - P_C(y)| \le \varepsilon P_C(y)$.
- **Weak simulation:** Draw random samples from a distribution $Q$ on $\{0,1\}^k$ within a specified **total variation distance**

$$
d_{\mathrm{TV}}(P_C, Q) = \sup_{A \subseteq \{0,1\}^k} |P_C(A) - Q(A)| = \frac{1}{2}\sum_{y \in \{0,1\}^k} |P_C(y) - Q(y)| \le \eta.
$$

- **Counting class $\#\mathrm{P}$:** The class of functions $f : \{0,1\}^* \to \mathbb{Z}_{\ge 0}$ counting the accepting computation paths of a polynomial-time nondeterministic Turing machine. In particular, $\#\mathrm{SAT}(\varphi) = |\{x \in \{0,1\}^n : \varphi(x) = 1\}|$ is $\#\mathrm{P}$-complete under polynomial-time reductions.

:::

:::theorem Strong Prefix-Marginal Simulation Implies Exact Weak Simulation

If a classical polynomial-time algorithm can evaluate all prefix marginal probabilities $P_C(y_1 \cdots y_j) = \sum_{z \in \{0,1\}^{k-j}} P_C(y_1 \cdots y_j z)$ exactly for $1 \le j \le k$, then it yields an exact polynomial-time weak simulator ($d_{\mathrm{TV}} = 0$).

:::proof

Sample bits $Y_1, \dots, Y_k$ sequentially using conditional probabilities. Initialize prefix probability $p_0 = 1$. At step $j \in \{1, \dots, k\}$, having already drawn prefix $y_1 \cdots y_{j-1}$ satisfying the loop invariant $P_C(y_1 \cdots y_{j-1}) > 0$, evaluate $q_0 = P_C(y_1 \cdots y_{j-1} 0)$ and draw $Y_j \in \{0,1\}$ with $\Pr[Y_j = 0] = q_0 / P_C(y_1 \cdots y_{j-1})$ and $\Pr[Y_j = 1] = 1 - \Pr[Y_j = 0] = P_C(y_1 \cdots y_{j-1} 1) / P_C(y_1 \cdots y_{j-1})$. Any bit with conditional probability $0$ is never chosen, so the invariant $P_C(y_1 \cdots y_j) > 0$ is preserved. By the chain rule, the joint probability of sampling $y = (y_1,\dots,y_k)$ telescopes to

$$
\prod_{j=1}^k \frac{P_C(y_1 \cdots y_j)}{P_C(y_1 \cdots y_{j-1})} = \frac{P_C(y_1 \cdots y_k)}{1} = P_C(y),
$$

using $k$ strong-simulation calls in total polynomial time. $\square$

:::

:::

### Build an exact-counting example

Weak simulation does not imply strong simulation: even simple quantum circuits encoding classical Boolean evaluation separate the two tasks sharply. Moreover, comparing reversible Toffoli circuits with stabilizer circuits isolates where classical tractability breaks down.

:::theorem Weak-Easy vs. Strong-Hard Separation ($\#\mathrm{P}$-Hardness) and Stabilizer Tractability

1. **Reversible Boolean circuit separation:** Let $\varphi$ be a Boolean formula on $n$ variables, and let $C_\varphi$ be the polynomial-size quantum circuit that applies $H^{\otimes n}$ to $|0^n\rangle$ and computes $\varphi(x)$ reversibly into an output qubit. Then $C_\varphi$ admits polynomial-time exact weak simulation, whereas strong simulation (computing $P_{C_\varphi}(\mathrm{out}=1)$ exactly, or even to additive error $< 2^{-(n+1)}$) is $\#\mathrm{P}$-hard, and multiplicative-error strong simulation is $\mathrm{NP}$-hard.
2. **Gottesman–Knill vs. non-Clifford postselection contrast:** By the Gottesman–Knill theorem (L31), circuits composed solely of $|0\rangle$ preparation, Clifford gates $\{H, S, \mathrm{CNOT}\}$, and Pauli measurements admit *both* polynomial-time weak simulation and polynomial-time exact strong simulation (every nonzero marginal is $2^{-r}$ for an efficiently computed rank $r$). Once non-Clifford gates (such as Toffoli in $C_\varphi$) or non-stabilizer postselection are introduced, exact output amplitude computation becomes $\#\mathrm{P}$-hard.

:::proof

**Part 1.** Preparing $|+\rangle^{\otimes n} = H^{\otimes n}|0^n\rangle$ and evaluating $\varphi(x)$ reversibly using Toffoli, $\mathrm{CNOT}$, and $X$ gates (uncomputing workspace ancillas back to $|0^a\rangle$) produces the final state

$$
|\Psi_\varphi\rangle = \frac{1}{2^{n/2}} \sum_{x \in \{0,1\}^n} |x\rangle |0^a\rangle |\varphi(x)\rangle_{\mathrm{out}}.
$$

Measuring only the output qubit yields outcome $1$ with probability

$$
P_{C_\varphi}(\mathrm{out}=1) = \sum_{\substack{x \in \{0,1\}^n \\ \varphi(x) = 1}} \left|\frac{1}{2^{n/2}}\right|^2 = \frac{\#\mathrm{SAT}(\varphi)}{2^n}.
$$

*Weak simulation:* Draw $x \in \{0,1\}^n$ uniformly using $n$ independent random bits and output the classical evaluation $\varphi(x)$. This runs in $O(|\varphi|)$ time and outputs $1$ with exact probability $\#\mathrm{SAT}(\varphi)/2^n$.

*Strong simulation hardness:* For any $\#\mathrm{P}$ function counting accepting witnesses of a polynomial-time verifier $V(z, w)$ ($|w| = m = \mathrm{poly}(|z|)$), L98's Tseitin circuit-to-3-SAT reduction encodes $V(z, \cdot)$ into a formula $\Phi_{z}$ whose non-input gate wires are uniquely determined in topological order by each witness $w$; hence the reduction is parsimonious ($\#\mathrm{SAT}(\Phi_z) = \#\mathrm{acc}_V(z)$). Given an estimate $\tilde{p}$ with $|\tilde{p} - P_{C_\varphi}(\mathrm{out}=1)| < 2^{-(n+1)}$, multiplying by $2^n$ gives $|2^n \tilde{p} - \#\mathrm{SAT}(\varphi)| < 1/2$, which uniquely determines the integer $\#\mathrm{SAT}(\varphi)$ by rounding. Likewise, any polynomial-time multiplicative-error estimator $|\tilde{p} - p| \le \varepsilon p$ ($\varepsilon < 1$) distinguishes $p = 0$ from $p \ge 2^{-n}$ because $\tilde{p} = 0 \iff p = 0$, thereby deciding $\mathrm{SAT}$ and making it $\mathrm{NP}$-hard.

**Part 2.** In a stabilizer circuit on $n$ qubits initialized to $|0^n\rangle$ (stabilizer group $\langle Z_1,\dots,Z_n\rangle$), each Clifford gate maps Pauli generators to Pauli generators by conjugation in $O(n)$ bit operations (L31), totaling $O(mn)$ time for $m$ gates. When measuring a subset $S$ of $k$ qubits sequentially in the $Z$-basis (or any Pauli basis), for each $j \in S$ one tests in $O(n^2)$ time via $\mathbb{F}_2$-linear algebra whether $\pm Z_j$ lies in the current stabilizer group (deterministic outcome with probability $1$ for the matching sign and $0$ for the opposite sign) or anticommutes with at least one generator (uniformly random outcome with probability $1/2$, after which row reduction updates the stabilizer group for the projected post-measurement state). Repeating across $j \in S$ both draws an exact sample and returns the exact marginal $P_C(y) = \prod_{j=1}^k \Pr[Y_j = y_j \mid y_1\cdots y_{j-1}] \in \{0, 2^{-r}\}$ in $O(mn + k n^2)$ time. Adding non-Clifford Toffoli gates leaves the stabilizer tableau and enables the reversible construction of Part 1, making exact probability computation $\#\mathrm{P}$-hard. $\square$

:::

:::

### Distinguish additive from relative precision

For an event of probability $2^{-n}$, additive error $10^{-3}$ permits reporting zero when $n$ is large, whereas a relative-error guarantee requires absolute accuracy proportional to that probability. Total variation is $\sup_A|P(A)-Q(A)|$, half the discrete $\ell_1$ distance; an approximate sampler within $\eta$ total variation can shift any event probability by up to $\eta$ in addition to finite-shot sampling uncertainty. State the sampling distance, output register, and accuracy criterion before comparing simulators.`
  },

  'L108-hamiltonian-simulation-cost': {
    theory: String.raw`### Split an evolution into implementable terms

When a time-independent Hamiltonian decomposes as a sum $H = A + B$ of individually implementable Hermitian terms (working in units $\hbar = 1$), product formulas approximate $e^{-it(A+B)}$ using evolutions under $A$ and $B$ separately.

:::definition Operator Norm and Lie–Trotter Product Formulas

For a matrix $M$ on a finite-dimensional Hilbert space, its **induced Euclidean operator norm** (as in L86) is $\|M\| = \sup_{\|v\|_2 = 1}\|Mv\|_2$, which is submultiplicative ($\|XY\| \le \|X\|\|Y\|$) and unitarily invariant ($\|UXV\| = \|X\|$ for all unitaries $U, V$). For Hermitian $H = A + B$ ($\hbar = 1$) and time step $\tau = t/r$, define the **first-order Lie–Trotter formula** and **second-order symmetric Strang–Suzuki formula** by

$$
S_1(\tau) = e^{-i\tau A} e^{-i\tau B}, \qquad S_2(\tau) = e^{-i\tau A/2} e^{-i\tau B} e^{-i\tau A/2}.
$$

:::

If $[A, B] = AB - BA = 0$, then $S_1(\tau) = S_2(\tau) = e^{-i\tau(A+B)}$ is exact. When $A$ and $B$ do not commute, the discretization error is governed directly by commutator norms via Duhamel's variation-of-constants integral.

### Sum errors without amplifying them

:::theorem Unitary Telescoping and First-Order Lie–Trotter Error Bound

1. **Unitary telescoping lemma:** For any unitaries $U_1, \dots, U_r$ and $V_1, \dots, V_r$,

$$
\left\|\prod_{k=1}^r U_k - \prod_{k=1}^r V_k\right\| \le \sum_{k=1}^r \|U_k - V_k\|.
$$

2. **First-order Lie–Trotter bound:** For finite-dimensional Hermitian matrices $A, B$, $t \in \mathbb{R}$, and integer $r \ge 1$,

$$
\left\|e^{-it(A+B)} - \left(e^{-itA/r} e^{-itB/r}\right)^r\right\| \le \frac{t^2}{2r}\|[A, B]\|.
$$

Consequently, choosing $r \ge \max\!\left(1,\, \left\lceil \frac{t^2\|[A,B]\|}{2\epsilon} \right\rceil\right)$ suffices for operator-norm error at most $\epsilon$.

:::proof

**Part 1 (Unitary telescoping).** Proceed by induction on $r \ge 1$. For $r = 1$ the inequality is an equality. Assuming the bound for $r - 1$ ($r \ge 2$), set $P = \prod_{k=2}^r U_k$ and $Q = \prod_{k=2}^r V_k$ (both unitary, so $\|U_1\| = \|Q\| = 1$). Adding and subtracting $U_1 Q$ gives

$$
\left\|\prod_{k=1}^r U_k - \prod_{k=1}^r V_k\right\| = \|U_1(P - Q) + (U_1 - V_1)Q\| \le \|U_1\|\|P - Q\| + \|U_1 - V_1\|\|Q\| \le \|U_1 - V_1\| + \sum_{k=2}^r \|U_k - V_k\|.
$$

**Part 2 (Duhamel single-step bound and global sum).** Let $\tau = t/r$ (assume $\tau \ge 0$; for $\tau < 0$, replacing $(A, B)$ with $(-A, -B)$ leaves $\|[A,B]\|$ unchanged and reduces to $|\tau|$). Define the unitary-frame residual $E(s) = e^{is(A+B)} e^{-isA} e^{-isB} - I$ for $s \in [0, \tau]$, noting $E(0) = 0$ and $\|E(\tau)\| = \|e^{-i\tau(A+B)}(I - e^{i\tau(A+B)}S_1(\tau))\| = \|e^{-i\tau(A+B)} - S_1(\tau)\|$ by unitary invariance.

Differentiating $E(s)$ with respect to $s$ and noting $e^{-isA}A = A e^{-isA}$ gives

$$
\partial_s E(s) = i e^{is(A+B)}\bigl((A+B) - A - e^{-isA} B e^{isA}\bigr)e^{-isA}e^{-isB} = i e^{is(A+B)}\bigl(B - e^{-isA} B e^{isA}\bigr)e^{-isA}e^{-isB}.
$$

To bound $e^{-isA} B e^{isA} - B$, differentiate $g(u) = e^{-iuA} B e^{iuA}$: $\partial_u g(u) = -i e^{-iuA}[A, B]e^{iuA}$. Integrating from $u = 0$ to $s$ gives

$$
e^{-isA} B e^{isA} - B = -i\int_0^s e^{-iuA}[A, B]e^{iuA}\,du \quad\Longrightarrow\quad \bigl\|B - e^{-isA} B e^{isA}\bigr\| \le \int_0^s \|e^{-iuA}[A,B]e^{iuA}\|\,du = s\|[A,B]\|,
$$

since conjugation by the unitary $e^{-iuA}$ preserves the operator norm. By unitary invariance of $\|\partial_s E(s)\|$ as well, $\|\partial_s E(s)\| \le |s|\,\|[A,B]\|$. Integrating from $s = 0$ to $|\tau|$ gives the local step bound

$$
\|e^{-i\tau(A+B)} - S_1(\tau)\| = \|E(\tau)\| = \left\|\int_0^\tau \partial_s E(s)\,ds\right\| \le \int_0^{|\tau|} s\,\|[A,B]\|\,ds = \frac{\tau^2}{2}\|[A,B]\|.
$$

Applying Part 1 with $U_k = e^{-i\tau(A+B)}$ and $V_k = S_1(\tau)$ across $k = 1, \dots, r$ yields

$$
\left\|e^{-it(A+B)} - S_1(t/r)^r\right\| \le r \cdot \frac{(t/r)^2}{2}\|[A,B]\| = \frac{t^2}{2r}\|[A,B]\|. \qquad \square
$$

:::

:::

:::theorem Second-Order Strang–Suzuki Bound and Gate Synthesis Error Budget

1. **Second-order step and global bound:** For Hermitian $A, B$, $t \in \mathbb{R}$, and $r \ge 1$, the symmetric formula $S_2(\tau) = e^{-i\tau A/2} e^{-i\tau B} e^{-i\tau A/2}$ satisfies

$$
\|e^{-i\tau(A+B)} - S_2(\tau)\| \le \frac{|\tau|^3}{12}\bigl\|[B, [B, A]]\bigr\| + \frac{|\tau|^3}{24}\bigl\|[A, [A, B]]\bigr\|,
$$

yielding global error $\left\|e^{-it(A+B)} - S_2(t/r)^r\right\| \le \frac{|t|^3}{12 r^2}\|[B,[B,A]]\| + \frac{|t|^3}{24 r^2}\|[A,[A,B]]\| = O(t^3/r^2)$.

2. **Synthesis error allocation:** If a product formula uses $K$ term exponentials $V_1, \dots, V_K$ with Trotter error $\le \epsilon_{\mathrm{Trotter}}$ and each $V_k$ is synthesized in Clifford+$T$ as $\widetilde{V}_k$ with $\|V_k - \widetilde{V}_k\| \le \epsilon_{\mathrm{syn}} / K$, then $\left\|e^{-it(A+B)} - \prod_{k=1}^K \widetilde{V}_k\right\| \le \epsilon_{\mathrm{Trotter}} + \epsilon_{\mathrm{syn}}$.

:::proof

**Part 1 (Second-order bound).** Assume $\tau \ge 0$ (otherwise replace $(A,B)$ by $(-A,-B)$) and define $E_2(s) = e^{is(A+B)} S_2(s) - I$, with $E_2(0) = 0$ and $\|E_2(\tau)\| = \|e^{-i\tau(A+B)} - S_2(\tau)\|$. Differentiating gives $\partial_s E_2(s) = i e^{is(A+B)} R(s) S_2(s)$, where

$$
R(s) = \frac{1}{2}A + B - e^{-isA/2} B e^{isA/2} - \frac{1}{2} e^{-isA/2} e^{-isB} A e^{isB} e^{isA/2}.
$$

Expand $g(s) = e^{-isA/2} B e^{isA/2}$ using Taylor's theorem with integral remainder ($g'(u) = -\frac{i}{2}e^{-iuA/2}[A,B]e^{iuA/2}$, $g''(u) = -\frac{1}{4}e^{-iuA/2}[A,[A,B]]e^{iuA/2}$):

$$
g(s) = B - \frac{is}{2}[A, B] - \frac{1}{4}\int_0^s (s - u)e^{-iuA/2}[A, [A, B]]e^{iuA/2}\,du.
$$

Similarly, expand $M(s) = e^{-isB} A e^{isB} = A - is[B, A] - \int_0^s (s - u)e^{-iuB}[B, [B, A]]e^{iuB}\,du$ and conjugate by $e^{-isA/2}(\cdot)e^{isA/2}$. Using $-[B,A] = [A,B]$ and $is e^{-isA/2}[A,B]e^{isA/2} = is[A,B] + \frac{s}{2}\int_0^s e^{-iuA/2}[A,[A,B]]e^{iuA/2}\,du$, substituting both expansions into $R(s)$ cancels $A$, $B$, and $\pm \frac{is}{2}[A,B]$ identically:

$$
R(s) = \frac{1}{4}\int_0^s \bigl((s-u) - s\bigr)e^{-iuA/2}[A,[A,B]]e^{iuA/2}\,du + \frac{1}{2}\int_0^s (s-u)e^{-isA/2}e^{-iuB}[B,[B,A]]e^{iuB}e^{isA/2}\,du.
$$

Taking norms and using $|(s-u)-s| = u$ gives

$$
\|\partial_s E_2(s)\| = \|R(s)\| \le \frac{1}{4}\int_0^s u\,\|[A,[A,B]]\|\,du + \frac{1}{2}\int_0^s (s-u)\|[B,[B,A]]\|\,du = \frac{s^2}{8}\|[A,[A,B]]\| + \frac{s^2}{4}\|[B,[B,A]]\|.
$$

Integrating from $s = 0$ to $|\tau|$ yields $\int_0^{|\tau|} \frac{s^2}{8}\,ds = \frac{|\tau|^3}{24}$ and $\int_0^{|\tau|} \frac{s^2}{4}\,ds = \frac{|\tau|^3}{12}$, proving the local step bound; unitary telescoping across $r$ steps multiplies by $r$, giving the $O(t^3/r^2)$ global bound.

**Part 2 (Synthesis budget).** By the triangle inequality and the unitary telescoping lemma,

$$
\left\|e^{-it(A+B)} - \prod_{k=1}^K \widetilde{V}_k\right\| \le \left\|e^{-it(A+B)} - \prod_{k=1}^K V_k\right\| + \left\|\prod_{k=1}^K V_k - \prod_{k=1}^K \widetilde{V}_k\right\| \le \epsilon_{\mathrm{Trotter}} + \sum_{k=1}^K \|V_k - \widetilde{V}_k\| \le \epsilon_{\mathrm{Trotter}} + \epsilon_{\mathrm{syn}}. \qquad \square
$$

:::

:::

With many terms, a step applies each implementable term evolution and the error depends on their commutators and ordering; sparse or local classical descriptions make term evolution and those costs explicit. To implement a Pauli exponential $e^{-itcP}$, rotate each wire's Pauli axis to $Z$, compute the parity of the support onto one wire with CNOTs, apply $R_z(2tc)$, and uncompute the parity and basis change. In Clifford+$T$, approximate each rotation to error $\epsilon_{\mathrm{syn}}/K$ and combine with the product-formula budget as proved above.`
  }
};
