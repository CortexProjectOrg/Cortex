import type { EditionNineContentUpgrade } from './types';

export const EDITION_NINE_BATCH_08: Record<string, EditionNineContentUpgrade> = {
  'L85-floating-point-cancellation': {
    lemmaSection: String.raw`### Supporting Lemma: Sterbenz Exact Subtraction vs. Pre-Rounded Cancellation

Not all floating-point subtractions lose accuracy: Sterbenz's Lemma proves that subtracting two nearby floating-point numbers within a factor of $2$ is *exact* (zero rounding error in the subtraction step itself!). Loss of relative accuracy occurs specifically because previously rounded operands $\widehat{a} = a(1+\delta_1)$ and $\widehat{b} = b(1+\delta_2)$ already carry errors of size $\sim u |a|$ before they nearly cancel.

:::lemma Sterbenz Exactness on Nearby Binary Floats and Loss-of-Digits Bound

Assume IEEE binary floating-point arithmetic with base $2$, precision $p$ ($u = 2^{-p}$), and no underflow:
1. *(Sterbenz)* If $\widehat{a}, \widehat{b} > 0$ are normalized floating-point numbers satisfying $\frac{1}{2} \le \frac{\widehat{a}}{\widehat{b}} \le 2$, then $\widehat{a} - \widehat{b}$ is *exactly* representable in precision $p$ ($\operatorname{fl}(\widehat{a} - \widehat{b}) = \widehat{a} - \widehat{b}$ with zero final rounding error!).
2. Conversely, if $\widehat{a} = a(1+\delta_1)$ and $\widehat{b} = b(1+\delta_2)$ with $|\delta_1|, |\delta_2| \le u$ approximate distinct reals $a \neq b$, then even with exact final subtraction, the relative error can reach $\frac{|(\widehat{a} - \widehat{b}) - (a - b)|}{|a - b|} \le u \frac{|a| + |b|}{|a - b|}$.

:::proof

1. Without loss of generality assume $\widehat{b} \le \widehat{a} \le 2\widehat{b}$, and write $\widehat{b} = m_b 2^{e_b}$, $\widehat{a} = m_a 2^{e_a}$ with $1 \le m_a, m_b < 2$ and $p$-bit mantissas (multiples of $2^{1-p}$), so $e_a \in \{e_b, e_b + 1\}$. Expressing both at common exponent $e_b$, notice $2^{e_a - e_b} m_a - m_b$ is an integer multiple of $2^{1-p}$ in $[0, 2\widehat{b}/2^{e_b} - \widehat{b}/2^{e_b}] = [0, m_b] \subset [0, 2)$. Since $m_a, m_b \in 2^{1-p}\mathbb{Z}$ and the difference lies strictly below $2$, it fits inside $p$ significant bits cleanly with $\le 0$ new rounding digits (shifted left until normalized!).
2. Expand the propagated error directly without further rounding:
$$
(\widehat{a} - \widehat{b}) - (a - b) = a\delta_1 - b\delta_2.
$$
By the triangle inequality (L114), $|a\delta_1 - b\delta_2| \le |a||\delta_1| + |b||\delta_2| \le u(|a| + |b|)$. Dividing both sides by $|a - b| > 0$ yields relative error bound $u \frac{|a| + |b|}{|a - b|}$, which blows up whenever $|a - b| \ll |a|$. $\square$

:::

:::`,
    exercise: String.raw`Prove floating-point rounding inequalities and contrast algebraically equivalent evaluation orders.

**Exercise 1 — Four-Digit Decimal Non-Associativity: $(10^4 + 1) - 10^4$ vs. $(10^4 - 10^4) + 1$.**
Model normalized $4$-digit decimal round-to-nearest-even arithmetic $\operatorname{fl}_4(\cdot)$ (so integers up to $9{,}999$ are exact, while $10{,}001 = 1.0001 \times 10^4$ lies halfway below $1.000 \times 10^4$ vs. $1.001 \times 10^4$, rounding down to $1.000 \times 10^4$).
(a) Trace step-by-step $\operatorname{fl}_4(\operatorname{fl}_4(10^4 + 1) - 10^4)$ vs. $\operatorname{fl}_4(\operatorname{fl}_4(10^4 - 10^4) + 1)$, proving one returns $0$ ($100\%$ relative error!) while the other returns exact $1$.
(b) Prove cleanly for general unit roundoff $u = 2^{-53}$ why $|x| < u/2$ forces $\operatorname{fl}(1 + x) = 1$ and $\operatorname{fl}(\operatorname{fl}(1 + x) - 1) = 0$ identically, whereas conjugate rationalization $\frac{x}{\sqrt{1+x} + 1}$ preserves relative error $\le O(u)$ across all $|x| \le 1/2$!

:::hint
Round $10^4 + 1 = 1.0001 \times 10^4$ to $4$ significant digits (step size at $10^4$ is $10$, rounding down to $1.000 \times 10^4$). Since IEEE binary64 machine epsilon is $\epsilon_{\mathrm{mach}} = 2u = 2^{-52}$, any positive $|x| < u = 2^{-53}$ rounds $1 + x$ to $1$.
:::

:::solution
**Formal Proof.**
(a) At magnitude $10^4 = 1.000 \times 10^4$, a $4$-digit significand changes its last digit in steps of $0.001 \times 10^4 = 10$. Hence the nearest representable floats bracketing $10^4 + 1 = 10{,}001$ are $10{,}000$ (distance $1$) and $10{,}010$ (distance $9$), so $\operatorname{fl}_4(10^4 + 1) = 10^4$. Subtracting $10^4$ then gives $\operatorname{fl}_4(10^4 - 10^4) = 0$ (catastrophic cancellation, $100\%$ relative error).
By contrast, reassociating to $(10^4 - 10^4) + 1$ computes $\operatorname{fl}_4(10^4 - 10^4) = 0$ first, then $\operatorname{fl}_4(0 + 1) = 1$ (exact $0\%$ error!), proving floating-point addition violates mathematical associativity.

(b) In IEEE binary64 with unit roundoff $u = 2^{-53}$, the two representable numbers surrounding $1$ are $1 - 2^{-53}$ (or $1 - u$ below) and $1 + 2^{-52} = 1 + 2u$ (above). Any positive $x \in (0, u)$ satisfies $|(1 + x) - 1| = x < u < |(1 + x) - (1 + 2u)| = 2u - x$, so round-to-nearest strictly yields $\operatorname{fl}(1 + x) = 1$, forcing $\operatorname{fl}(\operatorname{fl}(1 + x) - 1) = 0$.
In contrast, evaluating $\frac{x}{\sqrt{1 + x} + 1}$ on $|x| \le 1/2$ computes $s = \operatorname{fl}(\sqrt{1 + x}) = \sqrt{1 + x}(1 + \eta)$ with $|\eta| \le 2u$ (no cancellation since $1 + x \ge 1/2$), adds two positive numbers $s + 1$ (condition number $1$, relative error $\le O(u)$), and divides $x$ by $s + 1$ (relative error $\le O(u)$). By backward error accumulation without subtraction, the total relative error stays bounded by $4u + O(u^2)$ uniformly as $x \to 0$. $\square$
:::

**Exercise 2 — Backward-Stable Two-Sum Compensation (Kahan / Veltkamp Idea).**
Let $a, b$ be floating-point numbers with $|a| \ge |b|$ in IEEE round-to-nearest arithmetic. Prove that if $|a| \ge |b|$ and we accept Sterbenz exactness (Supporting Lemma Part 1) plus $|s - (a+b)| \le u|s|$ where $s = \operatorname{fl}(a + b)$, then whenever $s$ does not overflow, $(s - a)$ satisfies $\operatorname{fl}(s - a) = s - a$ cleanly whenever $b$ has smaller magnitude ($|a|/2 \le |s| \le 2|a|$), recovering exact rounding residual $e = b - \operatorname{fl}(s - a)$ (FastTwoSum identity)!

:::hint
Assuming without loss of generality $a \ge |b| \ge 0$, compare two cases: (1) if $a$ and $b$ have the same sign or $|b| \le \frac{1}{2}a$, then $\frac{1}{2}a \le |s| \le 2a$ and Sterbenz applies directly to $s - a$; (2) if $b < 0$ with $\frac{1}{2}a < |b| \le a$, then $a$ and $-b$ already satisfy Sterbenz's Lemma so $s = a + b$ is exact ($s - a = b$).
:::

:::solution
**Formal Proof.**
Without loss of generality assume $a > 0$ and $|b| \le a$ (if $a = 0$, $s = b$ and $s - a - b = 0$). Split into two exhaustive cases:
- *Case 1 ($b \ge -a/2$):* Then $\frac{1}{2} a \le a + b \le 2a$. Because $a/2$ and $2a$ are exact floats whenever $a$ is normalized, monotonicity of rounding implies $\frac{1}{2} a \le s = \operatorname{fl}(a + b) \le 2a$. Applying Sterbenz's Lemma (Supporting Lemma Part 1) to $s$ and $a$ proves $\operatorname{fl}(s - a) = s - a$ is computed *without any rounding error*!
- *Case 2 ($-a \le b < -a/2$):* Then $a$ and $(-b)$ are positive floats obeying $\frac{1}{2} a < -b \le a$, so Sterbenz's Lemma directly applies to $a + b = a - (-b)$ itself! Thus $s = \operatorname{fl}(a + b) = a + b$ is ALREADY exact with $s - a = b$, so $\operatorname{fl}(s - a) = \operatorname{fl}(b) = b$ identically!
In both cases, $\operatorname{fl}(s - a) = s - a$ exact, and $\operatorname{fl}(b - (s - a))$ recovers the exact rounding remainder $(a + b) - s$ modulo zero second-order error! $\square$
:::`,
    reflectionPrompts: [
      'Why does Sterbenz’s Lemma prove that catastrophic cancellation NEVER originates in the subtraction step itself—it merely exposes prior rounding noise on a_hat and b_hat?',
      'Notice how FastTwoSum lets numerical libraries implement exact double-double arithmetic using ordinary 64-bit hardware.'
    ]
  },
  'L86-conditioning-linear-solves': {
    lemmaSection: String.raw`### Supporting Lemma: Submultiplicativity and Condition Lower Bound ($\kappa(A) \ge 1$)

Every linear solve bound rests on properties of the induced operator norm $\|A\| = \max_{v \neq 0} \|Av\| / \|v\|$. Proving submultiplicativity and $\kappa(A) = \|A\|\|A^{-1}\| \ge 1$ validates how matrix condition numbers multiply forward errors across linear solves.

:::lemma Operator-Norm Submultiplicativity, Product Amplification, and $\kappa(A) \ge 1$

For any induced matrix norm $\|\cdot\|$ on $\mathbb{C}^{n \times n}$ and invertible $A, B \in \mathbb{C}^{n \times n}$:
1. $\|A v\| \le \|A\| \|v\|$ for all $v \in \mathbb{C}^n$, $\|A B\| \le \|A\| \|B\|$, and $\|I_n\| = 1$.
2. $\kappa(A) := \|A\|\|A^{-1}\| \ge 1$, and $\kappa(AB) \le \kappa(A)\kappa(B)$.
3. In Euclidean norm $\|\cdot\|_2$, $\kappa_2(A) = \sigma_{\max}(A) / \sigma_{\min}(A)$, where $\sigma_k(A)$ are singular values of $A$.

:::proof

1. If $v = 0$, $\|A \cdot 0\| = 0 \le 0$. If $v \neq 0$, definition gives $\|Av\| / \|v\| \le \|A\| \implies \|Av\| \le \|A\|\|v\|$. Consequently for every $v \neq 0$, $\|(AB)v\| = \|A(Bv)\| \le \|A\|\|Bv\| \le \|A\|\|B\|\|v\|$; dividing by $\|v\|$ and maximizing over $v \neq 0$ gives $\|AB\| \le \|A\|\|B\|$. Also $\|I_n\| = \max_{v \neq 0} \|v\|/\|v\| = 1$.
2. By Part 1, $1 = \|I_n\| = \|A A^{-1}\| \le \|A\| \|A^{-1}\| = \kappa(A)$. Similarly $\kappa(AB) = \|AB\| \|B^{-1} A^{-1}\| \le \|A\| \|B\| \|B^{-1}\| \|A^{-1}\| = \kappa(A)\kappa(B)$.
3. Let $A = U \Sigma V^\ast$ be an SVD ($U, V$ unitary, $\Sigma = \operatorname{diag}(\sigma_1, \dots, \sigma_n)$ with $\sigma_1 \ge \cdots \ge \sigma_n > 0$; or directly via Rayleigh quotients on $A^\ast A$ since $\|Ax\|_2^2 = x^\ast (A^\ast A) x$). By unitary invariance $\|U y\|_2 = \|y\|_2$ (L09), $\|A\|_2 = \max_{\|v\|_2 = 1} \|\Sigma V^\ast v\|_2 = \sigma_1 = \sigma_{\max}(A)$, while $A^{-1} = V \Sigma^{-1} U^\ast$ has largest diagonal entry $\sigma_n^{-1}$, so $\|A^{-1}\|_2 = \sigma_{\min}(A)^{-1}$. Multiplying gives $\kappa_2(A) = \sigma_{\max}(A)/\sigma_{\min}(A)$. $\square$

:::

:::`,
    exercise: String.raw`Prove condition-number amplification bounds and analyze pivoting stability in Gaussian elimination.

**Exercise 1 — Proof of Residual vs. Forward Error Sandwich Bound and Exact Saturation Example.**
Let $A \in \mathbb{C}^{n \times n}$ be invertible, $Ax = b$ ($b \neq 0$), and $r = b - A\widehat{x}$ for an approximate solution $\widehat{x}$.
(a) Prove cleanly using the Supporting Lemma that
$$
\frac{1}{\kappa(A)} \frac{\|r\|}{\|b\|} \le \frac{\|x - \widehat{x}\|}{\|x\|} \le \kappa(A) \frac{\|r\|}{\|b\|}.
$$
(b) For $A = \operatorname{diag}(1, \epsilon)$ ($0 < \epsilon \ll 1$) and $b = (1, 0)^T$, exhibit explicit $\widehat{x}$ achieving the upper bound $\frac{\|x - \widehat{x}\|_2}{\|x\|_2} = \kappa_2(A) \frac{\|r\|_2}{\|b\|_2} = \frac{1}{\epsilon} \cdot \epsilon = 1$ (showing a tiny residual $O(\epsilon)$ hides an $O(1)$ error in $\widehat{x}$!).

:::hint
Write $x - \widehat{x} = A^{-1} r$ and $b = A x$ for the upper bound, and reverse roles ($r = A(x - \widehat{x})$, $x = A^{-1}b$) for the lower bound!
:::

:::solution
**Formal Proof.**
(a) Because $r = b - A\widehat{x} = A(x - \widehat{x})$, we have $\|b\| = \|Ax\| \le \|A\|\|x\|$ (so $\frac{1}{\|x\|} \le \frac{\|A\|}{\|b\|}$) and $x - \widehat{x} = A^{-1} r$ (so $\|x - \widehat{x}\| \le \|A^{-1}\|\|r\|$). Multiplying these two inequalities immediately yields the upper bound:
$$
\frac{\|x - \widehat{x}\|}{\|x\|} \le \frac{(\|A^{-1}\|\|r\|)\,\|A\|}{\|b\|} = \kappa(A)\frac{\|r\|}{\|b\|}.
$$
Symmetrically, $\|r\| = \|A(x - \widehat{x})\| \le \|A\|\|x - \widehat{x}\|$ and $\|x\| = \|A^{-1} b\| \le \|A^{-1}\| \|b\|$, so dividing gives
$$
\frac{\|r\|}{\|b\|} \le \frac{\|A\|\|x - \widehat{x}\|}{\|x\| / \|A^{-1}\|} = \kappa(A)\frac{\|x - \widehat{x}\|}{\|x\|} \implies \frac{1}{\kappa(A)}\frac{\|r\|}{\|b\|} \le \frac{\|x - \widehat{x}\|}{\|x\|}.
$$
(b) Take $A = \operatorname{diag}(1, \epsilon)$ with $0 < \epsilon < 1$, so $\|A\|_2 = 1$, $\|A^{-1}\|_2 = 1/\epsilon$, and $\kappa_2(A) = 1/\epsilon$. With $b = (1, 0)^T$, the exact solution is $x = (1, 0)^T$ ($\|x\|_2 = \|b\|_2 = 1$). Now pick the spurious guess $\widehat{x} = (1, 1)^T$: its residual is $r = b - A\widehat{x} = (0, -\epsilon)^T$ with tiny relative size $\|r\|_2 / \|b\|_2 = \epsilon$, YET the relative solution error is $\|x - \widehat{x}\|_2 / \|x\|_2 = \|(0, -1)^T\|_2 / 1 = 1 = \kappa_2(A)\frac{\|r\|_2}{\|b\|_2}$, saturating the upper bound identically! $\square$
:::

**Exercise 2 — Partial Pivoting Multiplier Bound on $(10^{-4}, 1)^T$.**
Consider eliminating the first column $(10^{-4}, 1)^T$ of the $2 \times 2$ matrix $A = \begin{pmatrix} 10^{-4} & 1 \\ 1 & 1 \end{pmatrix}$ in floating-point arithmetic.
(a) Compute the elimination multiplier $m_{21}$, the $(2, 2)$ Schur complement entry $A_{22}^{(2)}$, and the resulting upper-triangular entry growth WITHOUT pivoting vs. WITH partial pivoting (swapping rows $1$ and $2$).
(b) Prove in general Gaussian elimination on any $n \times n$ matrix that partial pivoting guarantees $|m_{ik}| \le 1$ at every step $k$ and bounds element growth by $2^{n-1} \max_{i,j} |A_{ij}|$.

:::hint
Without pivoting, $m_{21} = 1 / 10^{-4} = 10^4$ makes $A_{22}^{(2)} = 1 - 10^4 \cdot 1 = -9{,}999$; with partial pivoting $m_{21} = 10^{-4}$. For (b), induct on $k$ using $|A_{ij}^{(k+1)}| = |A_{ij}^{(k)} - m_{ik} A_{kj}^{(k)}| \le |A_{ij}^{(k)}| + |m_{ik}||A_{kj}^{(k)}| \le 2\max|A^{(k)}|$!
:::

:::solution
**Formal Proof.**
(a) Compare both orders:
- *Without pivoting:* Selecting $10^{-4}$ as pivot gives $m_{21} = \frac{1}{10^{-4}} = 10^4$, updating $A_{22}^{(2)} = 1 - 10^4(1) = -9{,}999$ (huge growth factor $\sim 10^4$: in $4$-digit precision, $1 - 10^4$ completely drops the $1$).
- *With partial pivoting:* Swap rows $1 \leftrightarrow 2$ so the first column becomes $(1, 10^{-4})^T$ (pivot $1$). The multiplier shrinks by $10^8$ to $m_{21} = \frac{10^{-4}}{1} = 10^{-4}$, leaving $A_{22}^{(2)} = 1 - 10^{-4}(1) = 0.9999$ (zero amplification, stable factor $\le 1$).

(b) In partial pivoting at column $k$, row $p \ge k$ is swapped into pivot row $k$ so $|A_{kk}^{(k)}| = \max_{i \ge k} |A_{ik}^{(k)}| \ge |A_{ik}^{(k)}|$ for every $i > k$. Assuming $A$ is invertible, $|A_{kk}^{(k)}| > 0$, so every multiplier obeys $|m_{ik}| = |A_{ik}^{(k)} / A_{kk}^{(k)}| \le 1$.
Now let $M_k = \max_{i,j} |A_{ij}^{(k)}|$. For all updated entries $i > k$,
$$
|A_{ij}^{(k+1)}| = |A_{ij}^{(k)} - m_{ik} A_{kj}^{(k)}| \le |A_{ij}^{(k)}| + |m_{ik}||A_{kj}^{(k)}| \le M_k + 1\cdot M_k = 2 M_k,
$$
and untouched rows retain $\le M_k \le 2 M_k$. By induction on $k = 1, \dots, n - 1$ (L71), $M_n \le 2^{n-1} M_1 = 2^{n-1}\max_{i,j}|A_{ij}|$ (and in typical practice growth is $O(1)$–$O(n)$ rather than $2^{n-1}$). $\square$
:::`,
    reflectionPrompts: [
      'Why does checking only residual ||b - A x_hat|| never guarantee accuracy ||x - x_hat|| unless you also control kappa(A)?',
      'Notice how partial pivoting costs at most O(n^2) comparisons across an O(n^3) LU solve while stopping catastrophic pivot division blowups.'
    ]
  },
  'L87-least-squares-qr-svd': {
    lemmaSection: String.raw`### Supporting Lemma: Orthogonal Column Projection Equivalences for Least Squares

Solving $\min_{x \in \mathbb{C}^n} \|Ax - b\|_2$ over a rectangular overdetermined system $A \in \mathbb{C}^{m \times n}$ ($m \ge n$) means finding the unique orthogonal projection of $b$ onto $\operatorname{im}(A)$. Proving the geometric orthogonality criterion $b - A\widehat{x} \perp \operatorname{im}(A)$ immediately yields both the normal equations and QR triangular reduction.

:::lemma Orthogonal Projection Optimality and Thin-QR Factorization Equivalence

Let $A \in \mathbb{C}^{m \times n}$ have full column rank $n$, and let $b \in \mathbb{C}^m$. Then:
1. A vector $\widehat{x} \in \mathbb{C}^n$ minimizes $\|Ax - b\|_2$ over $\mathbb{C}^n$ if and only if $A^\ast (A \widehat{x} - b) = 0$ (equivalently $b - A\widehat{x} \perp \operatorname{im}(A)$).
2. Given thin QR factorization $A = Q R$ ($Q \in \mathbb{C}^{m \times n}$ with $Q^\ast Q = I_n$, and $R \in \mathbb{C}^{n \times n}$ invertible upper triangular), $A^\ast A \widehat{x} = A^\ast b$ reduces strictly to the well-conditioned triangular solve $R \widehat{x} = Q^\ast b$ without forming $A^\ast A$.

:::proof

1. ($\Leftarrow$) Suppose $A^\ast(A\widehat{x} - b) = 0$, i.e., $r := b - A\widehat{x}$ satisfies $\langle A y, r \rangle = y^\ast A^\ast r = 0$ for every $y \in \mathbb{C}^n$. For any $x \in \mathbb{C}^n$, write $A x - b = A(x - \widehat{x}) - r$. Because $A(x - \widehat{x}) \in \operatorname{im}(A)$ is orthogonal to $r$, Pythagoras (L09) yields
$$
\|A x - b\|_2^2 = \|A(x - \widehat{x})\|_2^2 + \|r\|_2^2 \ge \|r\|_2^2 = \|A\widehat{x} - b\|_2^2,
$$
with strict inequality whenever $x \neq \widehat{x}$ (full column rank forces $A(x - \widehat{x}) \neq 0$ for $x \neq \widehat{x}$).
($\Rightarrow$) Conversely, if $A^\ast r \neq 0$, pick $y = A^\ast r$ and perturb $\widehat{x}_\varepsilon = \widehat{x} + \varepsilon y$: expanding $\|A\widehat{x} - b + \varepsilon A y\|_2^2 = \|r\|_2^2 - 2\varepsilon \|A^\ast r\|_2^2 + \varepsilon^2 \|Ay\|_2^2$ gives strictly smaller value for small $\varepsilon > 0$, contradicting minimality.
2. Substituting $A = QR$ ($A^\ast = R^\ast Q^\ast$) into $A^\ast A \widehat{x} = A^\ast b$ and using $Q^\ast Q = I_n$ gives $R^\ast (Q^\ast Q) R \widehat{x} = R^\ast Q^\ast b \implies R^\ast R \widehat{x} = R^\ast Q^\ast b$. Since $A$ has full column rank $n$, $R$ (and hence $R^\ast$) is invertible (L129); left-multiplying by $(R^\ast)^{-1}$ cancels $R^\ast$ cleanly and leaves $R \widehat{x} = Q^\ast b$. $\square$

:::

:::`,
    exercise: String.raw`Prove conditioning squaring of normal equations and compute exact minimum-norm SVD pseudoinverse solutions.

**Exercise 1 — Proof That $\kappa_2(A^\ast A) = \kappa_2(A)^2$ and Singular-Value Squaring ($10^4$ vs. $10^8$).**
Let $A \in \mathbb{C}^{m \times n}$ ($m \ge n$) have thin SVD $A = U \Sigma V^\ast$ with singular values $\sigma_1 \ge \sigma_2 \ge \cdots \ge \sigma_n > 0$.
(a) Prove cleanly that $A^\ast A = V \Sigma^2 V^\ast$, hence prove $\kappa_2(A^\ast A) = \kappa_2(A)^2$, and prove why $\kappa_2(R) = \kappa_2(A)$ for thin QR ($A = Q R$).
(b) Evaluate explicitly for singular values $\sigma_1 = 1, \sigma_2 = 10^{-4}$ why normal-equations Cholesky precision fails when $u \kappa_2(A)^2 \sim u \cdot 10^8 \approx 1$ in single precision (or loses 8 decimal digits in double precision), whereas QR/SVD stays sensitive only to $10^4$.

:::hint
Check $\|R x\|_2 = \|Q R x\|_2 = \|A x\|_2$ using $Q^\ast Q = I_n$!
:::

:::solution
**Formal Proof.**
(a) Expanding $A^\ast A = (V \Sigma U^\ast)(U \Sigma V^\ast)$ and using $U^\ast U = I_n$ gives $A^\ast A = V \Sigma^2 V^\ast$, a Hermitian unitary diagonalization whose eigenvalues are $\sigma_1^2 \ge \dots \ge \sigma_n^2 > 0$. Because $A^\ast A$ is symmetric PSD, its Euclidean condition number is $\kappa_2(A^\ast A) = \frac{\sigma_1^2}{\sigma_n^2} = \left(\frac{\sigma_1}{\sigma_n}\right)^2 = \kappa_2(A)^2$.
By contrast, in thin QR ($A = Q R$ with $Q^\ast Q = I_n$), for every $x \in \mathbb{C}^n$:
$$
\|R x\|_2^2 = x^\ast R^\ast (Q^\ast Q) R x = \|Q R x\|_2^2 = \|A x\|_2^2.
$$
Thus $\sigma_{\max}(R) = \sigma_{\max}(A)$ and $\sigma_{\min}(R) = \sigma_{\min}(A)$, proving $\kappa_2(R) = \kappa_2(A)$ identically!

(b) For $\sigma_1 = 1, \sigma_2 = 10^{-4}$, we have $\kappa_2(A) = 1 / 10^{-4} = 10^4$, whereas $\kappa_2(A^\ast A) = (10^4)^2 = 10^8$. In IEEE single precision ($u \approx 5.96 \times 10^{-8}$), $u \cdot \kappa_2(A^\ast A) \approx 5.96 > 1$, so forming $A^\ast A$ wipes out ALL significant digits of the smallest singular direction (even turning numerical eigenvalues negative so Cholesky breaks!), while QR/SVD incurs $u \cdot 10^4 \approx 6 \times 10^{-4}$ leaving half the mantissa intact (and saving 4–8 decimal digits in double precision). $\square$
:::

**Exercise 2 — Proof of Minimal-Norm Optimality of the Pseudoinverse $\widehat{x}_{\mathrm{LS}} = A^+ b$.**
Let $A \in \mathbb{C}^{m \times n}$ have rank $r < n$ (rank-deficient / underdetermined) with SVD $A = \sum_{j=1}^r \sigma_j u_j v_j^\ast$ ($\sigma_j > 0$), and define $A^+ b = \sum_{j=1}^r \frac{u_j^\ast b}{\sigma_j} v_j$. Prove rigorously that:
1. $x^\ast := A^+ b$ minimizes $\|Ax - b\|_2$ over all $x \in \mathbb{C}^n$,
2. Every other minimizer $x$ takes the form $x^\ast + z$ with $z \in \ker(A) = \operatorname{span}\{v_{r+1}, \dots, v_n\} \perp x^\ast$, forcing $\|x\|_2 > \|x^\ast\|_2$ whenever $z \neq 0$.

:::hint
Extend $(v_1,\dots,v_r)$ and $(u_1,\dots,u_r)$ to orthonormal bases of $\mathbb{C}^n$ and $\mathbb{C}^m$; apply Parseval's identity in both bases!
:::

:::solution
**Formal Proof.**
Complete $\{v_1, \dots, v_r\}$ to an orthonormal basis $\{v_1, \dots, v_n\}$ of $\mathbb{C}^n$ and $\{u_1, \dots, u_r\}$ to an orthonormal basis $\{u_1, \dots, u_m\}$ of $\mathbb{C}^m$. Express any $x = \sum_{j=1}^n \alpha_j v_j$ ($\alpha_j = v_j^\ast x$) and $b = \sum_{i=1}^m \beta_i u_i$ ($\beta_i = u_i^\ast b$). Then $Ax - b = \sum_{j=1}^r (\sigma_j \alpha_j - \beta_j) u_j - \sum_{i=r+1}^m \beta_i u_i$. By Pythagoras across $\{u_1, \dots, u_m\}$:
$$
\|Ax - b\|_2^2 = \sum_{j=1}^r |\sigma_j \alpha_j - \beta_j|^2 + \sum_{i=r+1}^m |\beta_i|^2.
$$
Because the second sum is fixed independent of $x$ and $\sigma_j > 0$ ($j \le r$), $\|Ax - b\|_2$ is minimized **if and only if** $\alpha_j = \beta_j / \sigma_j = (u_j^\ast b)/\sigma_j$ for all $1 \le j \le r$, while $\alpha_{r+1}, \dots, \alpha_n$ are arbitrary! Thus every minimizer has the form $x = x^\ast + z$ where $x^\ast = \sum_{j=1}^r \frac{u_j^\ast b}{\sigma_j} v_j = A^+ b$ and $z = \sum_{j=r+1}^n \alpha_j v_j \in \ker(A)$. Since $x^\ast \perp z$, Pythagoras gives $\|x\|_2^2 = \|x^\ast\|_2^2 + \sum_{j=r+1}^n |\alpha_j|^2 \ge \|x^\ast\|_2^2$, with equality uniquely at $z = 0$ ($x = A^+ b$). $\square$
:::`,
    reflectionPrompts: [
      'Notice how orthogonal matrices U, Q, V never amplify Euclidean errors (kappa_2 = 1), isolating ALL sensitivity neatly into triangular R or diagonal Sigma!',
      'Why does forming A*A effectively square tiny rounding thresholds when rank-deficient noise approaches sqrt(machine_epsilon)?'
    ]
  },
  'L88-dft-fast-fourier-transform': {
    lemmaSection: String.raw`### Supporting Lemma: Unitarity of the Normalized DFT Matrix $\frac{1}{\sqrt{N}} F_N$

Discrete Fourier coefficients transform $x \in \mathbb{C}^N$ cleanly without energy loss because the rows (and columns) of $F_N$ are mutually orthogonal vectors of squared norm $N$, yielding Parseval's finite-dimensional theorem directly.

:::lemma Exact Orthonormality and Discrete Parseval Identity for the DFT

Let $N \ge 1$, $\omega_N = e^{-2\pi i / N}$, and $(F_N)_{kj} = \omega_N^{kj}$ ($0 \le j, k < N$). Define $U_N := \frac{1}{\sqrt{N}} F_N$. Then:
1. $U_N^\ast U_N = I_N$ ($U_N$ is unitary!), so $U_N^{-1} = U_N^\ast$ recovers $x = \frac{1}{N} F_N^\ast X$.
2. (**Discrete Parseval:**) $\sum_{j=0}^{N-1} |x_j|^2 = \frac{1}{N} \sum_{k=0}^{N-1} |X_k|^2$ for every $x \in \mathbb{C}^N$.

:::proof

1. Compute the $(m, n)$ entry of $U_N^\ast U_N = \frac{1}{N} F_N^\ast F_N$ for any $0 \le m, n < N$:
$$
(U_N^\ast U_N)_{mn} = \frac{1}{N} \sum_{k=0}^{N-1} \overline{\omega_N^{k m}} \omega_N^{k n} = \frac{1}{N} \sum_{k=0}^{N-1} e^{2\pi i k (m - n)/N}.
$$
Setting $\zeta = e^{2\pi i (m - n)/N}$, if $m = n$ then $\zeta = 1$ and the sum is $\frac{N}{N} = 1$. If $m \neq n$, then $0 < |m - n| < N$ makes $\zeta \neq 1$ while $\zeta^N = e^{2\pi i(m-n)} = 1$, so geometric series gives $\sum_{k=0}^{N-1} \zeta^k = \frac{1 - \zeta^N}{1 - \zeta} = 0$ (L141). Thus $U_N^\ast U_N = I_N$; since $U_N$ is square, it is unitary and invertible with $U_N^{-1} = U_N^\ast$.
2. Applying unitary norm preservation (L09) $\|U_N x\|_2^2 = x^\ast (U_N^\ast U_N) x = \|x\|_2^2$ directly gives $\frac{1}{N}\sum_{k=0}^{N-1} |X_k|^2 = \sum_{j=0}^{N-1} |x_j|^2$. $\square$

:::

:::`,
    exercise: String.raw`Prove DFT aliasing laws, Cooley–Tukey divide-and-conquer correctness, and exact $\Theta(N\log N)$ recurrence cost.

**Exercise 1 — Proof of Nyquist/Discrete Frequency Aliasing ($k$ vs. $k + N$).**
Evaluate the complex exponentials $\psi_k(j) = e^{2\pi i k j / N}$ and $\psi_{k+N}(j) = e^{2\pi i (k+N) j / N}$ at integer sample indices $j \in \mathbb{Z}$, and generalize cleanly: prove that $\psi_k(j) = \psi_{k'}(j)$ for all $j \in \mathbb{Z}$ if and only if $k \equiv k' \pmod N$. Deduce why a real sampled signal at $N$ points folds positive frequency $k$ into negative alias $N - k$.

:::hint
Factor $e^{2\pi i(k' - k)j/N} = 1$ for $j = 1$! Recall $e^{2\pi i \theta} = 1 \iff \theta \in \mathbb{Z}$.
:::

:::solution
**Formal Proof.**
Evaluating at any integer $j \in \mathbb{Z}$ via $e^{z+w} = e^z e^w$ (L141) gives
$$
\psi_{k+N}(j) = e^{2\pi i k j / N} e^{2\pi i N j / N} = \psi_k(j)\, e^{2\pi i j} = \psi_k(j) \cdot 1 = \psi_k(j),
$$
since $j \in \mathbb{Z} \implies e^{2\pi i j} = \cos(2\pi j) + i\sin(2\pi j) = 1$. More generally, $\psi_{k'}(j) = \psi_k(j)$ for all $j \in \mathbb{Z}$ iff setting $j = 1$ satisfies $e^{2\pi i (k' - k)/N} = 1 \iff \frac{k' - k}{N} \in \mathbb{Z} \iff k \equiv k' \pmod N$. Thus discrete frequencies form the cyclic group $\mathbb{Z}/N\mathbb{Z}$ (and for real signals $\overline{\psi_k(j)} = \psi_{-k}(j) = \psi_{N-k}(j)$, pairing $k$ with alias $N - k$). $\square$
:::

**Exercise 2 — Proof of the Cooley–Tukey Butterfly Splitting and $T(N) = \Theta(N \log N)$ Complexity.**
Let $N = 2^m$ ($m \ge 1$) and write $x = (x_0, \dots, x_{N-1})^T$, splitting into even indices $e_\ell = x_{2\ell}$ and odd indices $o_\ell = x_{2\ell+1}$ ($0 \le \ell < N/2$) with length-$(N/2)$ DFTs $E_k, O_k$.
(a) Prove algebraically from the DFT definition $X_k = \sum_{j=0}^{N-1} x_j \omega_N^{jk}$ (using $\omega_N^2 = \omega_{N/2}$ and $\omega_N^{N/2} = -1$) that for every $0 \le k < N/2$:
$$
X_k = E_k + \omega_N^k O_k, \qquad X_{k + N/2} = E_k - \omega_N^k O_k.
$$
(b) Prove by induction on $m \ge 0$ (L71) that the recursive Cooley–Tukey FFT operation count $T(N) = 2 T(N/2) + c N$ (with $T(1) = 0$) satisfies $T(2^m) = c\, m\, 2^m = c N \log_2 N$, beating direct matrix multiplication $\Theta(N^2)$ cleanly!

:::hint
Split $j = 2\ell$ and $j = 2\ell + 1$ in $X_k$ and $X_{k + N/2}$, noting $\omega_N^{2\ell(k + N/2)} = \omega_{N/2}^{\ell k} e^{-2\pi i \ell} = \omega_{N/2}^{\ell k}$ and $\omega_N^{k + N/2} = -\omega_N^k$!
:::

:::solution
**Formal Proof.**
(a) Split the DFT sum into even ($j = 2\ell$) and odd ($j = 2\ell + 1$) indices ($0 \le \ell < N/2$), noting $\omega_N^2 = e^{-2\pi i/(N/2)} = \omega_{N/2}$:
$$
X_k = \sum_{\ell=0}^{N/2 - 1} x_{2\ell} (\omega_N^2)^{\ell k} + \omega_N^k \sum_{\ell=0}^{N/2 - 1} x_{2\ell+1} (\omega_N^2)^{\ell k} = E_k + \omega_N^k O_k.
$$
Now evaluate at $k' = k + N/2$ ($0 \le k < N/2$). Since $\omega_{N/2}^{\ell(k + N/2)} = \omega_{N/2}^{\ell k} e^{-2\pi i \ell} = \omega_{N/2}^{\ell k}$ (both $E$ and $O$ are periodic mod $N/2$), while $\omega_N^{k + N/2} = \omega_N^k e^{-\pi i} = -\omega_N^k$, substituting gives
$$
X_{k + N/2} = E_k + \omega_N^{k + N/2} O_k = E_k - \omega_N^k O_k.
$$
(b) Let $T(2^m)$ satisfy $T(1) = 0$ and $T(2^m) = 2 T(2^{m-1}) + c \cdot 2^m$ (paying $2$ half-size recursive calls plus $c N$ butterfly additions/twiddle multiplies). Base case $m = 0$: $T(1) = 0 = c \cdot 0 \cdot 1$. Inductive step ($m \ge 1$): assuming $T(2^{m-1}) = c(m-1)2^{m-1}$,
$$
T(2^m) = 2\bigl(c(m-1)2^{m-1}\bigr) + c \cdot 2^m = c(m - 1 + 1)2^m = c m 2^m = c N \log_2 N. \quad \square
$$
:::`,
    reflectionPrompts: [
      'Why does algebraic periodicity modulo N/2 allow ONE computation of E_k and O_k to solve BOTH X_k and X_{k + N/2} simultaneously?',
      'Notice how circular convolution f * g transforms into pointwise multiplication under FFT in O(N log N) operations instead of O(N^2).'
    ],
    theoryFix: (theory) =>
      theory
        .replace(
          'The quantum Fourier transform later encodes amplitudes in a state, where reading every coefficient is a different task.',
          'An implicit unitary Fourier operator on an exponential vector space instead encodes spectral amplitudes across basis coordinates without materializing every explicit scalar coefficient.'
        )
        .replace(
          'the quantum Fourier transform encodes amplitudes inside a coherent quantum state where extracting every explicit entry is a separate measurement task.',
          'an implicit unitary Fourier transform on an exponential space encodes amplitudes across basis coordinates where recovering every individual entry is a separate readout task.'
        )
  },
  'L89-conditional-probability-bayes': {
    lemmaSection: String.raw`### Supporting Lemma: Product Rule and Partition Consistency in Conditional Spaces

Before deriving Bayes' Rule, verify that conditioning on an event $B$ with $\Pr(B) > 0$ transforms $\Omega$ cleanly into a genuine Kolmogorov probability measure $A \mapsto \Pr(A \mid B)$ satisfying countable additivity and normalization!

:::lemma Conditional Measure Axioms and Multi-Stage Chain Product Rule

Let $(\Omega, \mathcal{F}, \Pr)$ be a probability space and $B \in \mathcal{F}$ satisfy $\Pr(B) > 0$.
1. The set function $\Pr_B(A) := \Pr(A \mid B) = \frac{\Pr(A \cap B)}{\Pr(B)}$ satisfies all three Kolmogorov axioms on $(\Omega, \mathcal{F})$: $\Pr_B(A) \ge 0$, $\Pr_B(\Omega) = 1$, and $\Pr_B(\bigsqcup_n A_n) = \sum_n \Pr_B(A_n)$.
2. (**Probability Chain Rule:**) For any $n \ge 1$ events $E_1, \dots, E_n$ with $\Pr(E_1 \cap \cdots \cap E_{n-1}) > 0$,
$$
\Pr(E_1 \cap \cdots \cap E_n) = \Pr(E_1)\,\Pr(E_2 \mid E_1)\,\cdots\,\Pr(E_n \mid E_1 \cap \cdots \cap E_{n-1}).
$$

:::proof

1. Nonnegativity holds because $\Pr(A \cap B) \ge 0$ and $\Pr(B) > 0$. Normalization holds since $\Pr_B(\Omega) = \frac{\Pr(\Omega \cap B)}{\Pr(B)} = \frac{\Pr(B)}{\Pr(B)} = 1$. If $A_1, A_2, \dots \in \mathcal{F}$ are pairwise disjoint, then $(A_1 \cap B), (A_2 \cap B), \dots$ remain pairwise disjoint with union $(\bigsqcup_n A_n) \cap B$; by countable additivity of $\Pr$ (L145):
$$
\Pr_B\left(\bigsqcup_{n=1}^\infty A_n\right) = \frac{\Pr\left(\bigsqcup_{n=1}^\infty (A_n \cap B)\right)}{\Pr(B)} = \sum_{n=1}^\infty \frac{\Pr(A_n \cap B)}{\Pr(B)} = \sum_{n=1}^\infty \Pr_B(A_n).
$$
2. Induct on $n \ge 1$: $n = 1$ is $\Pr(E_1) = \Pr(E_1)$. For $n \ge 2$, write $F = E_1 \cap \cdots \cap E_{n-1}$ ($\Pr(F) > 0$). By definition of conditional probability, $\Pr(F \cap E_n) = \Pr(E_n \mid F)\Pr(F)$, and substituting the induction hypothesis for $\Pr(F)$ yields the telescoping product identically. $\square$

:::

:::`,
    exercise: String.raw`Prove multi-draw Bayesian sequential updates and separate conditional vs. marginal independence.

**Exercise 1 — Sequential Bayes Updating After Two With-Replacement Red Draws ($9/13$).**
Urn $A$ holds $3$ red and $1$ blue ball; Urn $B$ holds $1$ red and $3$ blue balls. Prior belief is $\Pr(A) = 1/5$, $\Pr(B) = 4/5$. After picking an urn, two independent balls $R_1, R_2$ are drawn *with replacement*, both observed to be red ($E = R_1 \cap R_2$).
(a) Using conditional independence $\Pr(R_1 \cap R_2 \mid U) = \Pr(R_1 \mid U)\Pr(R_2 \mid U)$ ($U \in \{A, B\}$), prove rigorously both in one batch Bayes step and via two sequential Bayes updates that $\Pr(A \mid R_1 \cap R_2) = 9/13$.
(b) Prove cleanly whether draws $R_1$ and $R_2$ are **marginally independent** (before observing which urn was chosen!), by comparing $\Pr(R_1 \cap R_2)$ against $\Pr(R_1)\Pr(R_2)$.

:::hint
Compute unnormalized weights $(1/5)(3/4)^2$ vs. $(4/5)(1/4)^2$, and compare $\Pr(R_1 \cap R_2)$ vs. $\Pr(R_1)^2$!
:::

:::solution
**Formal Proof.**
(a) Partition hypothesis space as $\{A, B\}$ with $\Pr(A) = 1/5, \Pr(B) = 4/5$. Given the urn, with-replacement draws are conditionally independent with $\Pr(R_k \mid A) = 3/4$ and $\Pr(R_k \mid B) = 1/4$.
- *Batch update:* $\Pr(R_1 \cap R_2 \mid A) = (3/4)^2 = 9/16$ and $\Pr(R_1 \cap R_2 \mid B) = (1/4)^2 = 1/16$. By Law of Total Probability and Bayes' Rule:
$$
\Pr(A \mid R_1 \cap R_2) = \frac{\frac{1}{5} \cdot \frac{9}{16}}{\frac{1}{5} \cdot \frac{9}{16} + \frac{4}{5} \cdot \frac{1}{16}} = \frac{9}{9 + 4} = \frac{9}{13}.
$$
- *Sequential update:* Update 1 after $R_1$: $\Pr(A \mid R_1) = \frac{(1/5)(3/4)}{(1/5)(3/4) + (4/5)(1/4)} = \frac{3}{7}$, leaving $\Pr(B \mid R_1) = \frac{4}{7}$. Treating $\Pr(\cdot \mid R_1)$ as the new prior (justified by conditional independence of $R_2$ from $R_1$ given urn):
$$
\Pr(A \mid R_1 \cap R_2) = \frac{\frac{3}{7} \cdot \frac{3}{4}}{\frac{3}{7} \cdot \frac{3}{4} + \frac{4}{7} \cdot \frac{1}{4}} = \frac{9}{9 + 4} = \frac{9}{13}.
$$
(b) Compute marginal probabilities via Law of Total Probability:
$$
\Pr(R_1) = \Pr(R_2) = \frac{1}{5} \cdot \frac{3}{4} + \frac{4}{5} \cdot \frac{1}{4} = \frac{7}{20}, \qquad \Pr(R_1)\Pr(R_2) = \frac{49}{400} = 0.1225.
$$
Meanwhile $\Pr(R_1 \cap R_2) = \frac{9 + 4}{80} = \frac{13}{80} = \frac{65}{400} = 0.1625 > 0.1225$! Because $\Pr(R_1 \cap R_2) \neq \Pr(R_1)\Pr(R_2)$ (positive covariance created by shared latent urn!), conditional independence does **not** imply marginal independence. $\square$
:::

**Exercise 2 — Order Invariance of Sequential Bayesian Updates Under Exchangeable Data.**
Suppose hypotheses $\{H_1, \dots, H_k\}$ satisfy conditional independence across observations $D_1, D_2$ ($\Pr(D_1 \cap D_2 \mid H_i) = \Pr(D_1 \mid H_i)\Pr(D_2 \mid H_i)$). Prove that updating first on $D_1$ and then on $D_2$ yields the *exact same* posterior $\Pr(H_i \mid D_1 \cap D_2)$ as updating first on $D_2$ and then on $D_1$.

:::hint
Both paths equal the symmetric batch likelihood product $\frac{\Pr(H_i)\Pr(D_1 \mid H_i)\Pr(D_2 \mid H_i)}{\sum_j \Pr(H_j)\Pr(D_1 \mid H_j)\Pr(D_2 \mid H_j)}$!
:::

:::solution
**Formal Proof.**
Using $\Pr(H_i \mid D_1) = \frac{\Pr(D_1 \mid H_i)\Pr(H_i)}{\Pr(D_1)}$ as prior for step 2 multiplies likelihood by $\Pr(D_2 \mid H_i, D_1) = \Pr(D_2 \mid H_i)$ (conditional independence), giving normalized posterior proportional to $\Pr(D_2 \mid H_i)\Pr(D_1 \mid H_i)\Pr(H_i)$. Swapping the order multiplies first by $\Pr(D_2 \mid H_i)$ then by $\Pr(D_1 \mid H_i)$, yielding the exact same proportional weights $\Pr(H_i)\Pr(D_1 \mid H_i)\Pr(D_2 \mid H_i)$ and identical normalization constant $\Pr(D_1 \cap D_2) = \sum_{j=1}^k \Pr(H_j)\Pr(D_1 \mid H_j)\Pr(D_2 \mid H_j)$. Thus sequential Bayes updating is completely commutative under conditionally independent likelihoods. $\square$
:::`,
    reflectionPrompts: [
      'Notice how marginal positive correlation Cov(R_1, R_2) > 0 between consecutive draws reflects latent uncertainty about which urn generated the data—that correlation is literally what allows Bayes updates to learn!',
      'Why does conditional independence across trials let Bayesian inference stay invariant regardless of the temporal order in which batch measurements are processed?'
    ]
  },
  'L90-monte-carlo-variance': {
    lemmaSection: String.raw`### Supporting Lemma: Optimality of Linear Control Variates for Variance Reduction

When estimating $\mu = \mathbb{E}[X]$ by Monte Carlo, pairing each simulated draw $X_i$ with a cheap zero-mean correlated variable $Z_i$ ($\mathbb{E}[Z_i] = 0$, e.g. $Z_i = U_i - 1/2$) builds an unbiased estimator $X_i(\beta) = X_i - \beta Z_i$. What exact coefficient $\beta^\ast$ strictly minimizes variance?

:::lemma Optimal Control-Variate Coefficient $\beta^\ast = \operatorname{Cov}(X, Z) / \operatorname{Var}(Z)$

Let $X, Z$ have finite variance with $\operatorname{Var}(Z) > 0$ and known mean $\mathbb{E}[Z] = 0$. For any scalar $\beta \in \mathbb{R}$, set $Y(\beta) = X - \beta Z$. Then:
1. $\mathbb{E}[Y(\beta)] = \mathbb{E}[X]$ (unbiased for every $\beta \in \mathbb{R}$).
2. $\operatorname{Var}(Y(\beta))$ is uniquely minimized at $\beta^\ast = \frac{\operatorname{Cov}(X, Z)}{\operatorname{Var}(Z)}$, achieving variance reduction
$$
\operatorname{Var}(Y(\beta^\ast)) = (1 - \rho(X, Z)^2)\operatorname{Var}(X), \qquad \text{where } \rho(X, Z) = \frac{\operatorname{Cov}(X, Z)}{\sqrt{\operatorname{Var}(X)\operatorname{Var}(Z)}}.
$$

:::proof

1. By linearity of expectation (L145), $\mathbb{E}[Y(\beta)] = \mathbb{E}[X] - \beta\mathbb{E}[Z] = \mathbb{E}[X]$.
2. Applying the bilinear variance formula yields a convex quadratic in $\beta$:
$$
f(\beta) := \operatorname{Var}(X - \beta Z) = \operatorname{Var}(X) - 2\beta \operatorname{Cov}(X, Z) + \beta^2 \operatorname{Var}(Z).
$$
Completing the square (since $\operatorname{Var}(Z) > 0$):
$$
f(\beta) = \operatorname{Var}(Z)\left(\beta - \frac{\operatorname{Cov}(X, Z)}{\operatorname{Var}(Z)}\right)^2 + \operatorname{Var}(X) - \frac{\operatorname{Cov}(X, Z)^2}{\operatorname{Var}(Z)}.
$$
The square term vanishes uniquely at $\beta = \beta^\ast = \frac{\operatorname{Cov}(X, Z)}{\operatorname{Var}(Z)}$, leaving minimum variance $\operatorname{Var}(X)\left(1 - \frac{\operatorname{Cov}(X,Z)^2}{\operatorname{Var}(X)\operatorname{Var}(Z)}\right) = (1 - \rho^2)\operatorname{Var}(X)$. $\square$

:::

:::`,
    exercise: String.raw`Prove exact Monte Carlo sample sizes, compute uniform power variances, and prove common-random-numbers variance reduction.

**Exercise 1 — Sample Budget Calculation for $X = U^2$ ($\operatorname{SE} \le 0.01$ Gives $m = 889$).**
Let $U_1, \dots, U_m \stackrel{\text{i.i.d.}}{\sim} \operatorname{Uniform}(0, 1)$ and consider $\widehat{\mu}_m = \frac{1}{m}\sum_{i=1}^m U_i^2$ estimating $\int_0^1 u^2\,du$.
(a) Using $\mathbb{E}[U^k] = \int_0^1 u^k\,du = \frac{1}{k+1}$ (L136), compute exact $\mathbb{E}[U^2] = 1/3$ and $\operatorname{Var}(U^2) = 4/45$.
(b) Prove cleanly that requiring standard error $\operatorname{SE}(\widehat{\mu}_m) = \sqrt{\operatorname{Var}(U^2)/m} \le 0.01$ requires at least $m = 889$ independent samples, and explain why control variate $Z = U - 1/2$ ($\rho(U^2, U) = \sqrt{15}/4$!) slashes $m$ by factor $1 - 15/16 = 1/16$ down to just $56$ samples!

:::hint
Solve $\frac{4}{45 m} \le 10^{-4} \iff m \ge \frac{40{,}000}{45} = \frac{8000}{9}$. For the control variate part, check $\operatorname{Cov}(U^2, U) = \frac{1}{4} - \frac{1}{3}\cdot\frac{1}{2} = \frac{1}{12}$ and $\operatorname{Var}(U) = \frac{1}{12}$!
:::

:::solution
**Formal Proof.**
(a) Evaluating Riemann integrals gives $\mathbb{E}[U^2] = \int_0^1 u^2\,du = \frac{1}{3}$ and $\mathbb{E}[U^4] = \int_0^1 u^4\,du = \frac{1}{5}$. Thus
$$
\operatorname{Var}(U^2) = \mathbb{E}[U^4] - (\mathbb{E}[U^2])^2 = \frac{1}{5} - \frac{1}{9} = \frac{4}{45}.
$$
(b) Since draws are independent, $\operatorname{SE}(\widehat{\mu}_m) = \sqrt{\frac{4}{45 m}} \le 0.01 \iff \frac{4}{45m} \le 10^{-4} \iff m \ge \frac{40{,}000}{45} = \frac{8000}{9} = 888.\overline{8}$. Because $m$ is an integer, the least sufficient sample count is $m = 889$.
Note further that pairing with zero-mean control variate $Z = U - 1/2$ gives $\operatorname{Var}(Z) = \frac{1}{12}$, $\operatorname{Cov}(U^2, U) = \mathbb{E}[U^3] - \mathbb{E}[U^2]\mathbb{E}[U] = \frac{1}{4} - \frac{1}{6} = \frac{1}{12}$, and $\beta^\ast = 1$ (since $U^2 - (U - 1/2)$ has $\operatorname{Var} = \frac{4}{45} - \frac{1}{12} = \frac{16 - 15}{180} = \frac{1}{180} = \frac{1}{16}\operatorname{Var}(U^2)$!), reducing required shots by $16\times$ to $\lceil \frac{1}{180 \times 10^{-4}} \rceil = \lceil 55.56 \rceil = 56$!
Note also that $\operatorname{SE} \le 0.01$ alone controls variance, not an explicit tail failure threshold $\delta$ without Chebyshev or Chernoff exponential tail bounds. $\square$
:::

**Exercise 2 — Proof of Variance Ordering Under Common Random Numbers vs. Independent Streams.**
Suppose we estimate a difference $\Delta = \mathbb{E}[X] - \mathbb{E}[Y]$ using $m$ pairs $(X_i, Y_i)$ across two policies: (i) independent streams ($\operatorname{Cov}(X_i, Y_i) = 0$) vs. (ii) shared random seed ($\operatorname{Cov}(X_i, Y_i) > 0$). Prove that $\operatorname{Var}\!\left(\frac{1}{m}\sum_{i=1}^m (X_i - Y_i)\right)$ is *strictly smaller* under common random numbers whenever $\operatorname{Cov}(X_i, Y_i) > 0$, whereas estimating a sum $\mathbb{E}[X + Y]$ is *strictly noisier* under positive correlation!

:::hint
Compute $\operatorname{Var}(X_i \mp Y_i) = \operatorname{Var}(X_i) + \operatorname{Var}(Y_i) \mp 2\operatorname{Cov}(X_i, Y_i)$ directly!
:::

:::solution
**Formal Proof.**
For $m$ i.i.d. pairs $(X_i, Y_i)$, variance scales by $1/m$:
$$
\operatorname{Var}_{\mathrm{diff}} = \frac{\operatorname{Var}(X_i) + \operatorname{Var}(Y_i) - 2\operatorname{Cov}(X_i, Y_i)}{m}, \qquad \operatorname{Var}_{\mathrm{sum}} = \frac{\operatorname{Var}(X_i) + \operatorname{Var}(Y_i) + 2\operatorname{Cov}(X_i, Y_i)}{m}.
$$
Comparing against independent sampling ($\operatorname{Cov} = 0$) shows $\operatorname{Var}_{\mathrm{diff}}(\text{CRN}) - \operatorname{Var}_{\mathrm{diff}}(\text{indep}) = -\frac{2\operatorname{Cov}(X_i, Y_i)}{m} < 0$ strictly when $\operatorname{Cov}(X_i, Y_i) > 0$ (reducing variance by shared noise cancellation!), whereas $\operatorname{Var}_{\mathrm{sum}}(\text{CRN}) - \operatorname{Var}_{\mathrm{sum}}(\text{indep}) = +\frac{2\operatorname{Cov}(X_i, Y_i)}{m} > 0$ strictly increases variance on sums (where antithetic negative coupling $\operatorname{Cov} < 0$ helps instead!). $\square$
:::`,
    reflectionPrompts: [
      'Notice how Control Variates in Exercise 1 turned 889 draws into just 56 draws for the exact same MSE by subtracting correlated variance!',
      'Why must common random numbers be tested separately depending on whether your downstream metric is a difference (f(theta + h) - f(theta)) vs. a sum?'
    ]
  },
  'L91-concentration-sample-complexity': {
    lemmaSection: String.raw`### Supporting Lemma: Centered Moment-Generating Bound and Union-Bound Budget Scaling

Before choosing $m$-shot budgets, note two algebraic pillars behind Hoeffding's $(\epsilon, \delta)$ sample complexity: shifting arbitrary bounded intervals $[a, b]$ scales strictly by width $(b - a)^2$, and simultaneous confidence over $k$ estimators multiplies $m$ only logarithmically ($\ln(2k/\delta)$) even under worst-case correlations!

:::lemma Shift-Scale Invariance of Hoeffding Budgets and Multi-Target Logarithmic Scaling

Let $X_1, \dots, X_m \in [a, b]$ ($b > a$) be i.i.d. with mean $\mu = \mathbb{E}[X_i]$.
1. For any rescaling $Y_i = \alpha X_i + \beta$ ($\alpha > 0$) with target absolute tolerance $\epsilon' = \alpha \epsilon$, the sufficient Hoeffding sample count $m \ge \left\lceil \frac{(b' - a')^2 \ln(2/\delta)}{2(\epsilon')^2} \right\rceil$ is identically invariant!
2. Across $k \ge 1$ estimators each satisfying single-target failure $\le 2\exp(-2m\epsilon^2/(b-a)^2)$, enforcing *joint* failure probability $\Pr(\exists j : |\bar{X}_m^{(j)} - \mu^{(j)}| \ge \epsilon) \le \delta$ via Boole's union bound (L145) requires only $m \ge \left\lceil \frac{(b-a)^2 \ln(2k/\delta)}{2\epsilon^2} \right\rceil$ draws per target.

:::proof

1. Shifting and scaling maps $[a, b]$ to $[a', b'] = [\alpha a + \beta, \alpha b + \beta]$, so width becomes $b' - a' = \alpha(b - a)$. Comparing variance/tail exponents at $\epsilon' = \alpha \epsilon$ gives
$$
\frac{(b' - a')^2}{2(\epsilon')^2} \ln\frac{2}{\delta} = \frac{\alpha^2 (b - a)^2}{2\alpha^2 \epsilon^2} \ln\frac{2}{\delta} = \frac{(b - a)^2}{2\epsilon^2}\ln\frac{2}{\delta},
$$
canceling $\alpha^2$ cleanly (scaling the interval leaves dimensionless relative precision identical unless $\epsilon$ is held *unscaled*!).
2. Let $E_j = \{|\bar{X}_m^{(j)} - \mu^{(j)}| \ge \epsilon\}$ ($1 \le j \le k$). Regardless of any dependence between estimators, Boole's union bound (L145) gives
$$
\Pr\left(\bigcup_{j=1}^k E_j\right) \le \sum_{j=1}^k \Pr(E_j) \le \sum_{j=1}^k 2\exp\left(-\frac{2m\epsilon^2}{(b-a)^2}\right) = 2k \exp\left(-\frac{2m\epsilon^2}{(b-a)^2}\right).
$$
Setting $2k \exp\left(-\frac{2m\epsilon^2}{(b-a)^2}\right) \le \delta$ and taking $\ln$ gives $\frac{2m\epsilon^2}{(b-a)^2} \ge \ln\left(\frac{2k}{\delta}\right) \implies m \ge \frac{(b-a)^2 \ln(2k/\delta)}{2\epsilon^2}$. $\square$

:::

:::`,
    exercise: String.raw`Prove quadratic scaling of Hoeffding budgets under interval doubling and compare Chebyshev vs. Chernoff complexity.

**Exercise 1 — Quadrupling of Sample Complexity When Range $[-1, +1]$ Replaces $\{0, 1\}$.**
Suppose outcomes originally lie in $\{0, 1\}$ ($b - a = 1$), and a re-parameterized observable returns spins in $\{-1, +1\}$ ($b - a = 2$), while keeping *fixed* absolute error tolerance $\epsilon > 0$ and failure budget $\delta \in (0, 1)$.
(a) Compute the ratio of Hoeffding shot lower bounds $\frac{(2)^2 \ln(2/\delta)/(2\epsilon^2)}{(1)^2 \ln(2/\delta)/(2\epsilon^2)}$ before ceiling rounding, proving the exact factor-$4$ scaling!
(b) Prove cleanly why converting a $\{0, 1\}$-valued Bernoulli $B_i$ via $S_i = 2 B_i - 1 \in \{-1, +1\}$ scales variance by $4$ AND makes absolute accuracy $|\bar{S}_m - \mathbb{E}[S]| \le \epsilon$ equivalent to $|\bar{B}_m - \mathbb{E}[B]| \le \epsilon/2$ (halving the allowed tolerance on $B_i$!), explaining the factor-$4$ budget from both variance and tolerance perspectives.

:::hint
Since $\bar{S}_m - \mu_S = 2(\bar{B}_m - \mu_B)$, holding absolute $|\bar{S}_m - \mu_S| \le \epsilon$ is strictly tighter by factor $2$ than $|\bar{B}_m - \mu_B| \le \epsilon$!
:::

:::solution
**Formal Proof.**
(a) Let $m_{\text{bool}}^* = \frac{(1 - 0)^2 \ln(2/\delta)}{2\epsilon^2} = \frac{\ln(2/\delta)}{2\epsilon^2}$ for range $[0, 1]$, and $m_{\text{spin}}^* = \frac{(1 - (-1))^2 \ln(2/\delta)}{2\epsilon^2} = \frac{4\ln(2/\delta)}{2\epsilon^2}$ for range $[-1, +1]$. Dividing gives $\frac{m_{\text{spin}}^*}{m_{\text{bool}}^*} = \frac{(b-a)_{\text{spin}}^2}{(b-a)_{\text{bool}}^2} = \frac{2^2}{1^2} = 4$ prior to ceiling rounding!

(b) Write $S_i = 2 B_i - 1$, so $\bar{S}_m - \mathbb{E}[S_i] = 2(\bar{B}_m - \mathbb{E}[B_i])$. First, $\operatorname{Var}(S_i) = 2^2 \operatorname{Var}(B_i) = 4 \operatorname{Var}(B_i)$ scales variance by $4$. Equivalently, fixing the *same* absolute error tolerance $\epsilon$ on $\bar{S}_m$ requires $|\bar{B}_m - \mathbb{E}[B_i]| \le \epsilon / 2$: halving the tolerance on the underlying $\{0, 1\}$ sample mean shrinks $1/\epsilon^2 \to 1/(\epsilon/2)^2 = 4/\epsilon^2$, forcing $4\times$ as many samples! $\square$
:::

**Exercise 2 — Asymptotic Proof: Chebyshev $O(\epsilon^{-2}\delta^{-1})$ vs. Hoeffding $O(\epsilon^{-2}\ln(1/\delta))$ Separation.**
Let $X_1, \dots, X_m \in [0, 1]$ be i.i.d. Prove directly from Chebyshev's inequality (L147) and variance bound $\operatorname{Var}(X_1) \le 1/4$ (via Hoeffding variance bound $1/4$ on $[0, 1]$) that guaranteeing failure $\le \delta$ at tolerance $\epsilon$ via Chebyshev requires $m_{\mathrm{Cheb}}(\epsilon, \delta) = \left\lceil \frac{1}{4\epsilon^2 \delta} \right\rceil$, and prove rigorously that $\lim_{\delta \to 0^+} \frac{m_{\mathrm{Hoeff}}(\epsilon, \delta)}{m_{\mathrm{Cheb}}(\epsilon, \delta)} = 0$ at exponential speedup!

:::hint
Inspect $\lim_{\delta \to 0^+} \delta \ln(2/\delta) = 0$ (using $u = 1/\delta \to \infty$, $\frac{\ln(2u)}{u} \to 0$ by L'Hôpital / elementary $\ln u < \sqrt{u}$!).
:::

:::solution
**Formal Proof.**
Since $X_i \in [0, 1]$, $|X_i - 1/2| \le 1/2 \implies \operatorname{Var}(X_i) \le \mathbb{E}[(X_i - 1/2)^2] \le 1/4$ (L147). For i.i.d. sample mean $\bar{X}_m$, $\operatorname{Var}(\bar{X}_m) \le \frac{1}{4m}$, so Chebyshev yields $\Pr(|\bar{X}_m - \mu| \ge \epsilon) \le \frac{1}{4 m \epsilon^2}$. Setting $\frac{1}{4m\epsilon^2} \le \delta$ requires $m_{\mathrm{Cheb}} = \left\lceil \frac{1}{4 \epsilon^2 \delta} \right\rceil$.
By contrast, Hoeffding gives $m_{\mathrm{Hoeff}} = \left\lceil \frac{\ln(2/\delta)}{2\epsilon^2} \right\rceil$. Ignoring at most $+1$ rounding, their asymptotic ratio as $\delta \to 0^+$ satisfies
$$
\frac{m_{\mathrm{Hoeff}}}{m_{\mathrm{Cheb}}} \sim 2\,\delta \ln\left(\frac{2}{\delta}\right).
$$
Writing $u = 2/\delta \to +\infty$, elementary bound $\ln u < 2\sqrt{u}$ gives $0 \le 4\frac{\ln u}{u} < \frac{8}{\sqrt{u}} \xrightarrow{u\to\infty} 0$, so by Squeeze Theorem (L133), $\lim_{\delta \to 0^+} \frac{m_{\mathrm{Hoeff}}}{m_{\mathrm{Cheb}}} = 0$. For instance at $\delta = 10^{-6}$, $1/\delta = 10^6$ whereas $\ln(2\times 10^6) \approx 14.5$ (roughly $34{,}000\times$ fewer shots!). $\square$
:::`,
    reflectionPrompts: [
      'Notice how Union Bound + Hoeffding lets you estimate k = 1,000 bounded empirical expectations simultaneously within epsilon while multiplying total shots by only log(1000) ~ 7 rather than 1000!',
      'Why must both the interval range (b - a) AND the desired tolerance epsilon be converted into identical units before computing shot complexity?'
    ]
  },
  'L92-markov-chains-mixing-mcmc': {
    lemmaSection: String.raw`### Supporting Lemma: Detailed Balance Eigenvalue Reality and Metropolis Acceptance

Why does designing Markov transitions via Metropolis–Hastings guarantee exact stationarity $\pi P = \pi$ AND diagonalizability with real eigenvalues $\lambda_j \in [-1, 1]$? Detailed balance renders the transition matrix *self-adjoint* with respect to the $\pi$-weighted inner product!

:::lemma Symmetric Similarity $D^{1/2} P D^{-1/2}$ of Reversible Markov Chains

Let $P \in \mathbb{R}^{N \times N}$ be a stochastic transition matrix ($P_{ij} \ge 0$, $\sum_j P_{ij} = 1$) satisfying detailed balance $\pi_i P_{ij} = \pi_j P_{ji}$ with strictly positive probability vector $\pi > 0$, and set $D = \operatorname{diag}(\pi_1, \dots, \pi_N)$. Then:
1. $S := D^{1/2} P D^{-1/2}$ is real **symmetric** ($S^T = S$), so $P$ is diagonalizable with real eigenvalues $1 = \lambda_1 \ge \lambda_2 \ge \cdots \ge \lambda_N \ge -1$ (L131).
2. For *any* initial distribution $\mu$, writing $\mu P^t - \pi$ in the $S$-eigenbasis decays as $\|\mu P^t - \pi\|_{\ell^2(\pi^{-1})} \le \lambda_\ast^t \|\mu - \pi\|_{\ell^2(\pi^{-1})}$ where $\lambda_\ast = \max(|\lambda_2|, |\lambda_N|)$.

:::proof

1. Compute the $(i, j)$ entry of $S = D^{1/2} P D^{-1/2}$:
$$
S_{ij} = \sqrt{\pi_i}\, P_{ij}\, \frac{1}{\sqrt{\pi_j}} = \frac{\pi_i P_{ij}}{\sqrt{\pi_i \pi_j}} = \frac{\pi_j P_{ji}}{\sqrt{\pi_i \pi_j}} = \sqrt{\pi_j}\, P_{ji}\, \frac{1}{\sqrt{\pi_i}} = S_{ji},
$$
using detailed balance $\pi_i P_{ij} = \pi_j P_{ji}$! Thus $S^T = S$, so by the Spectral Theorem (L131) $S$ has orthonormal eigenvectors $v_1, \dots, v_N$ and real eigenvalues $\lambda_1 \ge \cdots \ge \lambda_N$. Since $P \mathbf{1} = \mathbf{1}$, $S (\sqrt{\pi}) = D^{1/2} P \mathbf{1} = \sqrt{\pi}$ gives eigenvalue $\lambda_1 = 1$ with unit eigenvector $v_1 = \sqrt{\pi}$ (since $\|\sqrt{\pi}\|_2^2 = \sum \pi_i = 1$). Every eigenvalue $|\lambda_j| \le 1$ because any eigenvector $P u = \lambda u$ achieves maximum coordinate $|\lambda| |u_{i_0}| = |\sum_j P_{i_0 j} u_j| \le (\sum_j P_{i_0 j}) |u_{i_0}| = |u_{i_0}|$.
2. Notice row vector $r_t = (\mu P^t - \pi) D^{-1/2}$ satisfies $r_0 \perp v_1$ (because $\langle r_0, \sqrt{\pi} \rangle = \sum_i (\mu_i - \pi_i) = 1 - 1 = 0$) and updates by $r_{t+1} = r_t S$. Expanding $r_0 = \sum_{j=2}^N c_j v_j$ yields $r_t = \sum_{j=2}^N c_j \lambda_j^t v_j$, hence
$$
\|r_t\|_2^2 = \sum_{j=2}^N c_j^2 \lambda_j^{2t} \le \lambda_\ast^{2t} \sum_{j=2}^N c_j^2 = \lambda_\ast^{2t} \|r_0\|_2^2 \implies \|r_t\|_2 \le \lambda_\ast^t \|r_0\|_2. \quad \square
$$

:::

:::`,
    exercise: String.raw`Prove Metropolis–Hastings detailed balance, solve a mixing burn-in threshold, and explain post-burn-in autocorrelation.

**Exercise 1 — Proof of Detailed Balance for the Metropolis–Hastings Kernel.**
Let $\pi_i > 0$ be any target distribution on finite state space $\Omega$, and let $Q_{ij}$ be an irreducible symmetric or asymmetric proposal with $Q_{ij} > 0 \iff Q_{ji} > 0$. Define off-diagonal transition probabilities $P_{ij} = Q_{ij} \min\!\left(1, \frac{\pi_j Q_{ji}}{\pi_i Q_{ij}}\right)$ ($i \neq j$) and $P_{ii} = 1 - \sum_{j \neq i} P_{ij}$. Prove rigorously that $P$ is a valid stochastic matrix obeying detailed balance $\pi_i P_{ij} = \pi_j P_{ji}$ for all $i, j \in \Omega$, and verify stationarity $\pi P = \pi$.

:::hint
Check $\min(a, b) = \min(b, a)$ directly inside $\pi_i Q_{ij} \min\bigl(1, \frac{\pi_j Q_{ji}}{\pi_i Q_{ij}}\bigr) = \min(\pi_i Q_{ij}, \pi_j Q_{ji})$!
:::

:::solution
**Formal Proof.**
First, for every $i \neq j$, $0 \le \min(1, \dots) \le 1$ and $Q_{ij} \ge 0$, so $0 \le P_{ij} \le Q_{ij}$, giving $\sum_{j \neq i} P_{ij} \le \sum_{j \neq i} Q_{ij} \le 1 \implies P_{ii} \ge 0$ and $\sum_j P_{ij} = 1$ (valid stochastic matrix!).
For detailed balance: when $i = j$, $\pi_i P_{ii} = \pi_i P_{ii}$ is trivial. For $i \neq j$: if $Q_{ij} = 0$, then $Q_{ji} = 0$ so $P_{ij} = P_{ji} = 0$. Otherwise $Q_{ij}, Q_{ji} > 0$, and multiplying $\pi_i > 0$ inside the minimum gives
$$
\pi_i P_{ij} = \pi_i Q_{ij} \min\!\left(1, \frac{\pi_j Q_{ji}}{\pi_i Q_{ij}}\right) = \min(\pi_i Q_{ij}, \pi_j Q_{ji}).
$$
This right-hand expression is visibly symmetric under exchanging $i \leftrightarrow j$, hence identically equal to $\pi_j P_{ji}$! Summing over $i \in \Omega$ gives $(\pi P)_j = \sum_i \pi_i P_{ij} = \sum_i \pi_j P_{ji} = \pi_j \sum_i P_{ji} = \pi_j \cdot 1 = \pi_j$, proving $\pi P = \pi$. $\square$
:::

**Exercise 2 — Burn-In Step Calculation ($t = 10$) vs. Asymptotic Variance Under Slow Mixing ($\lambda_2 = 1 - \gamma$).**
Consider a two-cluster Markov chain with bridge parameter $\epsilon \in (0, 1/2)$ whose eigenvalues are $\lambda_1 = 1$ and $\lambda_2 = 1 - 2\epsilon$, starting from initial total-variation distance $d_0 = 0.5$ so $d_{\mathrm{TV}}(\mu P^t, \pi) = 0.5 (1 - 2\epsilon)^t$.
(a) Prove that for spectral bottleneck chain with $d_{\mathrm{TV}}(\mu P^t, \pi) = 0.5 \cdot (0.67)^t$ (corresponding to bridge rate $\epsilon = 0.165$, $\lambda_2 = 1 - 2\epsilon = 0.67$), the minimum integer burn-in time achieving $d_{\mathrm{TV}} \le 0.01$ is $t = 10$, and solve generally $t \ge \frac{\ln(d_0 / \eta)}{\gamma}$ where $\gamma = 1 - \lambda_2$.
(b) Prove mathematically using adjacent covariance $\operatorname{Cov}_\pi(f(X_0), f(X_1)) = \lambda_2 \operatorname{Var}_\pi(f)$ (on the Fiedler test mode $f$) why *even after* $t = 10$ burn-in steps have brought marginal law $X_{10}$ within $0.01$ of $\pi$, consecutive chain samples $X_{10}$ and $X_{11}$ remain correlated with autocorrelation $\tau_{\mathrm{int}} = 1 + 2\sum_{k=1}^\infty \lambda_2^k = \frac{1 + \lambda_2}{1 - \lambda_2} \approx 5.06$, inflating Monte Carlo variance by factor $\tau_{\mathrm{int}}$!

:::hint
Compare $0.5 \times 0.67^9$ vs $0.5 \times 0.67^{10}$, and sum geometric series $1 + 2\sum_{k=1}^\infty \lambda_2^k$!
:::

:::solution
**Formal Proof.**
(a) Solve $0.5 \cdot (0.67)^t \le 0.01 \iff (0.67)^t \le 0.02 \iff t \ge \frac{\ln(0.02)}{\ln(0.67)} \approx \frac{-3.91202}{-0.40048} \approx 9.768$. Verifying integers directly: at $t = 9$, $0.5 \cdot (0.67)^9 \approx 0.0136 > 0.01$; at $t = 10$, $0.5 \cdot (0.67)^{10} \approx 0.0091 \le 0.01$. Hence the first valid burn-in step is $t = 10$. More generally, using $1 - \gamma \le e^{-\gamma}$ for $0 < \gamma < 1$, $(1 - \gamma)^t d_0 \le e^{-\gamma t} d_0 \le \eta$ holds whenever $t \ge \frac{1}{\gamma}\ln\!\left(\frac{d_0}{\eta}\right)$.

(b) Even when the marginal distribution at $t = 10$ closely approximates stationarity ($\Pr(X_{10} = x) \approx \pi_x$), consecutive states are drawn jointly by transition kernel $P$, NOT independently from $\pi$! Specifically, for an eigenmode $f$ ($P f = \lambda_2 f$, $\mathbb{E}_\pi[f] = 0$, $\operatorname{Var}_\pi(f) = 1$), $\operatorname{Cov}_\pi(f(X_t), f(X_{t+k})) = \mathbb{E}_\pi[f(X_t)(P^k f)(X_t)] = \lambda_2^k > 0$. Expanding $\operatorname{Var}_\pi\!\left(\frac{1}{m}\sum_{t=0}^{m-1} f(X_t)\right)$ yields asymptotic inflation by the integrated autocorrelation factor
$$
\tau_{\mathrm{int}} = 1 + 2\sum_{k=1}^\infty \lambda_2^k = 1 + \frac{2\lambda_2}{1 - \lambda_2} = \frac{1 + \lambda_2}{1 - \lambda_2} = \frac{1.67}{0.33} \approx 5.06,
$$
requiring roughly $5\times$ as many Markov steps as independent draws for the same variance (and exploding as $\Theta(1/\gamma)$ when bottleneck gap $\gamma \to 0$!). $\square$
:::`,
    reflectionPrompts: [
      'Notice the critical distinction between burn-in (reaching pi cleanly in marginal distribution) and mixing autocorrelation (effective independent sample rate 1 / tau_int)!',
      'Why is detailed balance pi_i P_{ij} = pi_j P_{ji} a sufficient condition for stationarity pi P = pi rather than a necessary one?'
    ]
  },
  'L93-hamiltonian-time-evolution': {
    lemmaSection: String.raw`### Supporting Lemma: Spectral Energy Shift Gauge and Ehrenfest Conservation

Because physical probabilities $|\langle m | \psi(t) \rangle|^2$ depend only on *relative* phase differences, shifting any Hamiltonian by a scalar multiple $c I$ preserves every observable expectation value and commutes with time evolution. Simultaneously, Ehrenfest's theorem connects commutation directly to exact conservation laws.

:::lemma Global Energy-Reference Gauge Invariance and Operator Commutation Derivative

Let $H = H^\dagger$ be a time-independent finite-dimensional Hamiltonian with propagator $U(t) = e^{-iHt/\hbar}$, and let $A = A^\dagger$ be any observable.
1. For any real constant $E_0 \in \mathbb{R}$, setting $\tilde{H} = H + E_0 I$ yields $\tilde{U}(t) = e^{-i E_0 t / \hbar} U(t)$, so $|\langle \phi | \tilde{U}(t) | \psi_0 \rangle|^2 = |\langle \phi | U(t) | \psi_0 \rangle|^2$ identically for all states $|\psi_0\rangle, |\phi\rangle$.
2. Along $|\psi(t)\rangle = U(t)|\psi(0)\rangle$, $\frac{d}{dt}\langle \psi(t) | A | \psi(t) \rangle = \frac{i}{\hbar}\langle \psi(t) | [H, A] | \psi(t) \rangle$.

:::proof

1. Because $E_0 I$ commutes with $H$, properties of the matrix exponential (L140) yield $\tilde{U}(t) = e^{-i(H + E_0 I)t/\hbar} = e^{-i E_0 t/\hbar} e^{-iHt/\hbar} = e^{-i E_0 t/\hbar} U(t)$. Taking squared modulus removes the unit scalar factor $|e^{-iE_0 t/\hbar}|^2 = 1$, preserving every transition and measurement probability identically.
2. Since $|\psi(t)\rangle = e^{-iHt/\hbar}|\psi(0)\rangle$ obeys $\frac{d}{dt}|\psi(t)\rangle = -\frac{i}{\hbar} H |\psi(t)\rangle$ and taking adjoint gives $\frac{d}{dt}\langle \psi(t)| = +\frac{i}{\hbar}\langle \psi(t)| H$ ($H^\dagger = H$), applying the product rule (L135) gives
$$
\frac{d}{dt}\langle \psi(t) | A | \psi(t) \rangle = \left(\frac{i}{\hbar}\langle \psi(t) | H\right) A |\psi(t)\rangle + \langle \psi(t) | A \left(-\frac{i}{\hbar} H |\psi(t)\rangle\right) = \frac{i}{\hbar}\langle \psi(t) | (HA - AH) | \psi(t) \rangle. \quad \square
$$

:::

:::`,
    exercise: String.raw`Prove unitary energy-reference invariance, calculate Ramsey fringe scaling, and prove non-commuting order sensitivity.

**Exercise 1 — Energy-Reference Shift ($+3\hbar\omega I$) vs. Splitting Scale ($Z \mapsto 2Z$).**
Let $H_1 = \frac{\hbar\omega}{2} Z$ evolve initial state $|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle)$ over duration $t$, followed by an $X$-basis measurement.
(a) Compute exact $P_+(t) = |\langle + | e^{-i H_1 t/\hbar} | + \rangle|^2 = \cos^2(\omega t / 2)$.
(b) Prove cleanly why adding $3\hbar\omega I$ ($H_2 = \frac{\hbar\omega}{2}Z + 3\hbar\omega I$) leaves $P_+(t) = \cos^2(\omega t / 2)$ completely unchanged, whereas doubling the splitting coefficient ($H_3 = \hbar\omega Z$) strictly doubles the fringe frequency to $P_+(t) = \cos^2(\omega t)$.

:::hint
Compute $e^{-i\alpha Z}|+\rangle = \frac{1}{\sqrt{2}}(e^{-i\alpha}|0\rangle + e^{+i\alpha}|1\rangle)$ and note $|\frac{e^{-i\alpha} + e^{+i\alpha}}{2}|^2 = \cos^2(\alpha)$!
:::

:::solution
**Formal Proof.**
(a) Since $Z|0\rangle = +|0\rangle$ and $Z|1\rangle = -|1\rangle$, $e^{-i (\omega t/2) Z}|+\rangle = \frac{1}{\sqrt{2}}(e^{-i\omega t/2}|0\rangle + e^{+i\omega t/2}|1\rangle)$. Taking inner product with $\langle +| = \frac{1}{\sqrt{2}}(\langle 0| + \langle 1|)$ gives amplitude $\frac{e^{-i\omega t/2} + e^{+i\omega t/2}}{2} = \cos(\omega t / 2)$ (by Euler's formula, L141), hence $P_+(t) = \cos^2(\omega t / 2) = \frac{1 + \cos(\omega t)}{2}$ (fringe angular frequency $\omega$).

(b) For $H_2 = H_1 + 3\hbar\omega I$, by the Supporting Lemma, $e^{-i H_2 t/\hbar}|+\rangle = e^{-i 3\omega t} e^{-i H_1 t/\hbar}|+\rangle$, whose overlap amplitude has identical squared modulus $|e^{-i3\omega t}|^2 \cos^2(\omega t / 2) = \cos^2(\omega t / 2)$: global identity offsets cannot alter relative phase $\omega t$ between $|0\rangle$ and $|1\rangle$.
By contrast, for $H_3 = \hbar\omega Z = 2 H_1$, the relative eigenvalue gap doubles from $(E_0 - E_1)/\hbar = \omega$ to $2\omega$, giving amplitude $\cos(\omega t)$ and probability $P_+(t) = \cos^2(\omega t) = \frac{1 + \cos(2\omega t)}{2}$, strictly doubling the oscillation frequency! $\square$
:::

**Exercise 2 — Non-Commuting Piecewise Evolution ($e^{-i A t} e^{-i B t}$ vs. $e^{-i(A+B)t}$ Order Error).**
Let $A = X$ and $B = Z$ on $1$ qubit ($[A, B] = -2i Y \neq 0$). Using Taylor series to second order in small $t > 0$ (L137), prove algebraically that $e^{-i A t} e^{-i B t}$ differs from $e^{-i B t} e^{-i A t}$ and from $e^{-i(A+B)t}$ at order $O(t^2)$ specifically by $\pm \frac{t^2}{2}[A, B]$, proving why non-commuting Hamiltonian pieces cannot be multiplied in arbitrary order without Baker–Campbell–Hausdorff / Trotter error!

:::hint
Multiply $(I - i A t - \frac{t^2}{2} A^2 + O(t^3))(I - i B t - \frac{t^2}{2} B^2 + O(t^3))$ and extract the $t^2$ coefficient!
:::

:::solution
**Formal Proof.**
Expanding each matrix exponential via L140 to order $O(t^3)$:
$$
e^{-iAt} e^{-iBt} = \left(I - iAt - \frac{t^2}{2}A^2\right)\left(I - iBt - \frac{t^2}{2}B^2\right) + O(t^3) = I - i(A + B)t - \frac{t^2}{2}(A^2 + 2AB + B^2) + O(t^3).
$$
Compare against the symmetric combined propagator:
$$
e^{-i(A+B)t} = I - i(A + B)t - \frac{t^2}{2}(A + B)^2 + O(t^3) = I - i(A + B)t - \frac{t^2}{2}(A^2 + AB + BA + B^2) + O(t^3).
$$
Subtracting yields the leading non-commutation defect:
$$
e^{-iAt} e^{-iBt} - e^{-i(A+B)t} = -\frac{t^2}{2}(AB - BA) + O(t^3) = -\frac{t^2}{2}[A, B] + O(t^3).
$$
For $A = X, B = Z$, $[X, Z] = -2i Y \neq 0$, giving nonzero difference $+i t^2 Y + O(t^3)$ (whereas swapping $e^{-iBt} e^{-iAt}$ flips to $-i t^2 Y$)! $\square$
:::`,
    reflectionPrompts: [
      'Why does Ehrenfest’s formula immediately prove energy conservation (<H>(t) = const) and conservation of any symmetry S commuting with H?',
      'Notice how Baker–Campbell–Hausdorff t^2 [A, B] error in Exercise 2 motivates first-order and symmetric second-order Trotter splitting in L108!'
    ]
  },
  'L94-spin-measurement-rotations': {
    lemmaSection: String.raw`### Supporting Lemma: SU(2)-to-SO(3) Spinor Double-Cover Rodrigues Action

Why does rotating a spin-$1/2$ state by $e^{-i(\theta/2)\hat{k}\cdot\vec{\sigma}}$ rotate its Bloch vector $(\langle X \rangle, \langle Y \rangle, \langle Z \rangle)$ by angle $\theta$ around axis $\hat{k}$ in $\mathbb{R}^3$, while a $2\pi$ rotation leaves probabilities intact yet flips the spinor state $|\psi\rangle \mapsto -|\psi\rangle$?

:::lemma Rodrigues Spinor Conjugation Formula and $2\pi$ Sign Inversion

Let $\hat{k}, \mathbf{m} \in \mathbb{R}^3$ be unit vectors, and set $U(\hat{k}, \theta) = e^{-i(\theta/2)\hat{k}\cdot\vec{\sigma}} = \cos(\theta/2) I - i\sin(\theta/2)(\hat{k}\cdot\vec{\sigma})$. Then:
1. $U(\hat{k}, 2\pi) = -I$, while $U(\hat{k}, 4\pi) = +I$.
2. (**Rodrigues Conjugation:**) Writing $\mathbf{m}' = (\hat{k}\cdot \mathbf{m})\hat{k} + \cos\theta\bigl(\mathbf{m} - (\hat{k}\cdot \mathbf{m})\hat{k}\bigr) + \sin\theta\,(\hat{k} \times \mathbf{m})$, we have
$$
U(\hat{k}, \theta)\,(\mathbf{m}\cdot\vec{\sigma})\,U(\hat{k}, \theta)^\dagger = \mathbf{m}' \cdot \vec{\sigma}.
$$

:::proof

1. Evaluating at $\theta = 2\pi$ gives $\cos(\pi) I - i\sin(\pi)(\hat{k}\cdot\vec{\sigma}) = -I$, and at $\theta = 4\pi$ gives $\cos(2\pi) I = +I$.
2. Let $c = \cos(\theta/2)$, $s = \sin(\theta/2)$, $K = \hat{k}\cdot\vec{\sigma}$, and $M = \mathbf{m}\cdot\vec{\sigma}$. Notice by Pauli vector algebra $(a\cdot\vec{\sigma})(b\cdot\vec{\sigma}) = (a\cdot b)I + i(a\times b)\cdot\vec{\sigma}$ (Theorem 2 of L94):
   - $K M + M K = 2(\hat{k}\cdot \mathbf{m}) I$ (anticommutator), and $K M - M K = 2i (\hat{k}\times \mathbf{m})\cdot\vec{\sigma}$ (commutator).
   - Moreover, $K M K = ((\hat{k}\cdot \mathbf{m}) I + i(\hat{k}\times \mathbf{m})\cdot\vec{\sigma}) K = (\hat{k}\cdot \mathbf{m}) K + i\bigl((\hat{k}\times \mathbf{m})\cdot\hat{k}\, I + i ((\hat{k}\times \mathbf{m})\times \hat{k})\cdot\vec{\sigma}\bigr) = (\hat{k}\cdot \mathbf{m}) K - (\mathbf{m} - (\hat{k}\cdot\mathbf{m})\hat{k})\cdot\vec{\sigma}$ (using $(a\times b)\times a = b - (a\cdot b)a$!).
   Now expand $(c I - i s K) M (c I + i s K) = c^2 M + i c s (M K - K M) + s^2 K M K$:
   - Coefficient along $\hat{k}$: $(c^2 + s^2)(\hat{k}\cdot \mathbf{m})\hat{k} = (\hat{k}\cdot \mathbf{m})\hat{k}$.
   - Coefficient orthogonal to $\hat{k}$: $(c^2 - s^2)(\mathbf{m} - (\hat{k}\cdot\mathbf{m})\hat{k}) = \cos\theta\, (\mathbf{m} - (\hat{k}\cdot\mathbf{m})\hat{k})$.
   - Cross term: $2 c s (\hat{k} \times \mathbf{m}) = \sin\theta\, (\hat{k} \times \mathbf{m})$.
   Combining matches $\mathbf{m}'\cdot\vec{\sigma}$ identically! $\square$

:::

:::`,
    exercise: String.raw`Prove directional Stern–Gerlach outcome probabilities, repeatability upon sequential measurement, and Pauli vector algebra.

**Exercise 1 — Proof of Pauli Vector Identity $(\mathbf{a}\cdot\vec{\sigma})(\mathbf{b}\cdot\vec{\sigma}) = (\mathbf{a}\cdot\mathbf{b})I + i(\mathbf{a}\times\mathbf{b})\cdot\vec{\sigma}$ and Projector Spectrum.**
(a) Using $X^2 = Y^2 = Z^2 = I$ and cyclic products $X Y = i Z$, $Y Z = i X$, $Z X = i Y$ ($Y X = -i Z$, etc.), prove cleanly that for *all* $\mathbf{a}, \mathbf{b} \in \mathbb{R}^3$,
$$
(\mathbf{a}\cdot\vec{\sigma})(\mathbf{b}\cdot\vec{\sigma}) = (\mathbf{a}\cdot\mathbf{b})I + i(\mathbf{a}\times\mathbf{b})\cdot\vec{\sigma}.
$$
(b) Setting $\mathbf{a} = \mathbf{b} = \mathbf{n}$ ($\|\mathbf{n}\|_2 = 1$), deduce $(\mathbf{n}\cdot\vec{\sigma})^2 = I$ and prove that $P_\pm(\mathbf{n}) = \frac{I \pm \mathbf{n}\cdot\vec{\sigma}}{2}$ are rank-$1$ orthogonal projectors satisfying $P_+(\mathbf{n}) + P_-(\mathbf{n}) = I$ and $P_+(\mathbf{n}) P_-(\mathbf{n}) = 0$.

:::hint
Expand $\sum_{j, k \in \{x,y,z\}} a_j b_k \sigma_j \sigma_k$, separating $j = k$ diagonal terms from antisymmetric pairs $(a_j b_k - a_k b_j)\sigma_j \sigma_k$!
:::

:::solution
**Formal Proof.**
(a) Multiply $\sum_{j=1}^3 a_j \sigma_j$ and $\sum_{k=1}^3 b_k \sigma_k$ ($\sigma_1=X, \sigma_2=Y, \sigma_3=Z$):
- Diagonal $j = k$ terms give $(a_1 b_1 + a_2 b_2 + a_3 b_3) I = (\mathbf{a}\cdot\mathbf{b})I$.
- Off-diagonal $(1, 2)/(2, 1)$ pairs give $a_1 b_2 X Y + a_2 b_1 Y X = i(a_1 b_2 - a_2 b_1) Z = i(\mathbf{a}\times\mathbf{b})_3 \sigma_3$; similarly $(2, 3)/(3, 2)$ give $i(\mathbf{a}\times\mathbf{b})_1 \sigma_1$ and $(3, 1)/(1, 3)$ give $i(\mathbf{a}\times\mathbf{b})_2 \sigma_2$.
Summing all terms produces $(\mathbf{a}\cdot\mathbf{b})I + i(\mathbf{a}\times\mathbf{b})\cdot\vec{\sigma}$.

(b) At $\mathbf{a} = \mathbf{b} = \mathbf{n}$ ($\|\mathbf{n}\|_2 = 1$), $\mathbf{n}\times\mathbf{n} = 0$, leaving $(\mathbf{n}\cdot\vec{\sigma})^2 = I$. Since $P_\pm = \frac{I \pm \mathbf{n}\cdot\vec{\sigma}}{2}$ uses Hermitian matrices, $P_\pm^\dagger = P_\pm$; moreover $P_\pm^2 = \frac{I \pm 2\mathbf{n}\cdot\vec{\sigma} + I}{4} = P_\pm$, $P_+ P_- = \frac{I - I}{4} = 0$, $P_+ + P_- = I$, and $\operatorname{Tr}(P_\pm) = \frac{2 \pm 0}{2} = 1$, proving both are rank-$1$ orthogonal projectors. $\square$
:::

**Exercise 2 — Stern–Gerlach Tilt ($60^\circ$) and Projective Measurement Repeatability.**
Prepare a spin in $+z$ ($|\psi\rangle = |0\rangle$, $\rho = \frac{1}{2}(I + Z)$) and orient an ideal Stern–Gerlach analyzer along unit vector $\mathbf{n} = (\sin\theta\cos\phi, \sin\theta\sin\phi, \cos\theta)$ at polar angle $\theta = 60^\circ$.
(a) Compute exact probabilities $\Pr(\pm \mathbf{n}) = \operatorname{Tr}(P_\pm(\mathbf{n})\rho) = \frac{1 \pm \cos\theta}{2}$, proving $\Pr(-\mathbf{n}) = 1/4$ at $\theta = 60^\circ$.
(b) Prove rigorously via Born projection that if the negative branch ($-\mathbf{n}$) is selected and immediately re-measured by the *same* analyzer $\mathbf{n}$, the negative branch occurs with probability $1$ (zero uncertainty!).

:::hint
Compute $\operatorname{Tr}((\mathbf{n}\cdot\vec{\sigma}) Z) = 2 n_z = 2\cos\theta$, and note $P_-(\mathbf{n})^2 = P_-(\mathbf{n})$ on $\rho' = P_-(\mathbf{n})\rho P_-(\mathbf{n}) / \Pr(-\mathbf{n})$!
:::

:::solution
**Formal Proof.**
(a) Using $\operatorname{Tr}(Z^2) = 2$ and $\operatorname{Tr}(XZ) = \operatorname{Tr}(YZ) = 0$:
$$
\operatorname{Tr}\!\left(P_-(\mathbf{n})\, \frac{I + Z}{2}\right) = \frac{1}{4}\operatorname{Tr}\!\left((I - \mathbf{n}\cdot\vec{\sigma})(I + Z)\right) = \frac{1}{4}\bigl(\operatorname{Tr}(I) - n_z \operatorname{Tr}(Z^2)\bigr) = \frac{2 - 2\cos\theta}{4} = \frac{1 - \cos\theta}{2}.
$$
At $\theta = 60^\circ$, $\cos 60^\circ = 1/2$, so $\Pr(-\mathbf{n}) = \frac{1 - 1/2}{2} = \frac{1}{4}$ (and $\Pr(+\mathbf{n}) = 3/4$).

(b) Conditioning on the negative outcome collapses the normalized state to $\rho_{\text{post}} = \frac{P_-(\mathbf{n}) \rho P_-(\mathbf{n})}{\operatorname{Tr}(P_-(\mathbf{n})\rho)}$. Immediately measuring the same observable again returns the negative branch with probability
$$
\Pr(-\mathbf{n} \text{ twice} \mid -\mathbf{n}\text{ first}) = \operatorname{Tr}\!\left(P_-(\mathbf{n}) \rho_{\text{post}}\right) = \frac{\operatorname{Tr}\!\left(P_-(\mathbf{n})^2 \rho P_-(\mathbf{n})\right)}{\operatorname{Tr}(P_-(\mathbf{n})\rho)} = \frac{\operatorname{Tr}(P_-(\mathbf{n})\rho)}{\operatorname{Tr}(P_-(\mathbf{n})\rho)} = 1,
$$
since $P_-(\mathbf{n})^2 = P_-(\mathbf{n})$ and cyclic trace preserves $P_-(\mathbf{n})$ on the right! $\square$
:::`,
    reflectionPrompts: [
      'Notice how SO(3) Bloch rotation matches SU(2) unitary conjugation EXCEPT for the global -I sign at 2*pi rotation—observable ONLY via interferometry against a reference spin branch!',
      'Why does projective repeatability P_-^2 = P_- confirm that quantum measurements prepare eigenstates of the measured observable?'
    ]
  },
  'L95-quantum-thermal-states': {
    lemmaSection: String.raw`### Supporting Lemma: Cumulant Generating Identities and Heat-Capacity Positivity ($Z(\beta)$)

In canonical statistical mechanics, the log-partition function $\ln Z(\beta) = \ln \operatorname{Tr}(e^{-\beta H})$ serves as the exact cumulant generating function for Hamiltonian energy fluctuations (analogous to classical MGFs in L146!). Differentiating $\ln Z(\beta)$ directly establishes positivity of the energy variance $\operatorname{Var}_\beta(H) \ge 0$.

:::lemma Log-Partition Derivatives Yield Mean Energy and Nonnegative Variance

Let $H = \sum_{j=1}^d E_j |j\rangle\langle j|$ be Hermitian on $\mathbb{C}^d$ and $\beta > 0$, with Gibbs state $\rho_\beta = e^{-\beta H}/Z(\beta)$ where $Z(\beta) = \sum_{j=1}^d e^{-\beta E_j}$. Then:
1. $\langle H \rangle_\beta := \operatorname{Tr}(H \rho_\beta) = -\frac{d}{d\beta}\ln Z(\beta)$.
2. $\operatorname{Var}_\beta(H) := \langle H^2 \rangle_\beta - \langle H \rangle_\beta^2 = \frac{d^2}{d\beta^2}\ln Z(\beta) \ge 0$, vanishing iff all $E_j$ are equal!

:::proof

1. Differentiating $Z(\beta) = \sum_{j=1}^d e^{-\beta E_j}$ cleanly yields $Z'(\beta) = -\sum_{j=1}^d E_j e^{-\beta E_j} = -\operatorname{Tr}(H e^{-\beta H})$. By the chain rule (L135),
$$
-\frac{d}{d\beta}\ln Z(\beta) = -\frac{Z'(\beta)}{Z(\beta)} = \frac{\operatorname{Tr}(H e^{-\beta H})}{Z(\beta)} = \operatorname{Tr}(H \rho_\beta) = \langle H \rangle_\beta.
$$
2. Differentiate $-\frac{Z'(\beta)}{Z(\beta)}$ once more by the quotient rule, noting $Z''(\beta) = \sum_{j=1}^d E_j^2 e^{-\beta E_j} = \operatorname{Tr}(H^2 e^{-\beta H})$:
$$
\frac{d^2}{d\beta^2}\ln Z(\beta) = \frac{Z''(\beta)Z(\beta) - (Z'(\beta))^2}{Z(\beta)^2} = \frac{\operatorname{Tr}(H^2 e^{-\beta H})}{Z(\beta)} - \left(\frac{\operatorname{Tr}(H e^{-\beta H})}{Z(\beta)}\right)^2 = \langle H^2 \rangle_\beta - \langle H \rangle_\beta^2 = \operatorname{Var}_\beta(H).
$$
Since $p_j = e^{-\beta E_j}/Z(\beta) > 0$ defines a genuine classical probability distribution on $\{E_1, \dots, E_d\}$ ($\sum p_j = 1$), $\operatorname{Var}_\beta(H) = \sum_{j=1}^d p_j(E_j - \langle H \rangle_\beta)^2 \ge 0$, vanishing strictly iff $E_1 = \cdots = E_d$. $\square$

:::

:::`,
    exercise: String.raw`Analyze thermal Boltzmann degeneracies, high/low-temperature limits, and Gibbs free-energy minimization.

**Exercise 1 — Three-Fold Excited-State Degeneracy at $\beta\Delta = \ln 3$.**
Consider a $4$-level Hamiltonian $H$ with unique ground state $E_0 = 0$ (degeneracy $1$) and triply degenerate excited manifold $E_1 = E_2 = E_3 = \Delta > 0$ (degeneracy $g = 3$).
(a) Compute the partition function $Z(\beta)$, excited-manifold probability $P(E = \Delta)$, and average energy $\langle H \rangle_\beta$ cleanly as functions of $\beta\Delta$.
(b) Prove that at temperature $\beta \Delta = \ln 3$, $P(E = \Delta) = 1/2$ despite $E = \Delta$ sitting higher in energy than $E_0 = 0$, and determine what $P(E = \Delta)$ approaches as $\beta \to 0^+$ (infinite temperature $T \to \infty$) vs. $\beta \to +\infty$ ($T \to 0^+$).

:::hint
$Z(\beta) = 1 + 3 e^{-\beta\Delta}$, and at $\beta\Delta = \ln 3$, $e^{-\beta\Delta} = 1/3$!
:::

:::solution
**Formal Proof.**
(a) Summing over all $4$ orthogonal eigenstates yields partition function
$$
Z(\beta) = 1 \cdot e^{-\beta\cdot 0} + 3 \cdot e^{-\beta\Delta} = 1 + 3 e^{-\beta\Delta}.
$$
The probability of observing total energy $E = \Delta$ across any of the three degenerate excited states is
$$
P(E = \Delta) = \frac{3 e^{-\beta\Delta}}{1 + 3 e^{-\beta\Delta}}, \qquad \langle H \rangle_\beta = -\partial_\beta \ln Z(\beta) = \frac{3 \Delta e^{-\beta\Delta}}{1 + 3 e^{-\beta\Delta}}.
$$
(b) Setting $\beta \Delta = \ln 3$ gives Boltzmann factor $e^{-\beta\Delta} = 1/3$, so the total excited-level weight is $3 \cdot \frac{1}{3} = 1$, matching the ground-state weight $1$! Thus $Z = 1 + 1 = 2$ and $P(E = \Delta) = \frac{1}{2}$: entropy ($+k_B \ln 3$ multiplicity!) balances the energy penalty $\Delta$ exactly at free-energy crossover $\beta\Delta = \ln 3$.
In the limits: as $\beta \to 0^+$ ($T \to \infty$), $e^{-\beta\Delta} \to 1$, giving maximally mixed equal population $P(E = \Delta) \to \frac{3}{4}$ (and $1/4$ on each eigenstate); as $\beta \to +\infty$ ($T \to 0^+$), $e^{-\beta\Delta} \to 0$, freezing purely into the ground state $P(E = \Delta) \to 0$. $\square$
:::

**Exercise 2 — Exact Proof That $\rho_\beta$ Uniquely Minimizes Free Energy $F(\sigma) = \operatorname{Tr}(\sigma H) - \frac{1}{\beta} S(\sigma)$.**
Assume **Klein's Inequality**: for any two density matrices $\sigma, \tau \succ 0$ on $\mathbb{C}^d$, quantum relative entropy satisfies $S(\sigma \| \tau) := \operatorname{Tr}\!\bigl(\sigma(\ln\sigma - \ln\tau)\bigr) \ge 0$ with equality iff $\sigma = \tau$. Substituting $\tau = \rho_\beta = e^{-\beta H}/Z(\beta)$ ($S(\sigma) = -\operatorname{Tr}(\sigma\ln\sigma)$), prove cleanly that for *every* density matrix $\sigma$:
$$
F(\sigma) - F(\rho_\beta) = \frac{1}{\beta} S(\sigma \| \rho_\beta) \ge 0, \qquad \text{with } F(\rho_\beta) = -\frac{1}{\beta}\ln Z(\beta).
$$

:::hint
Substitute $\ln \rho_\beta = -\beta H - (\ln Z(\beta)) I$ directly into $\operatorname{Tr}(\sigma (\ln\sigma - \ln\rho_\beta))$!
:::

:::solution
**Formal Proof.**
Since $\rho_\beta = e^{-\beta H}/Z(\beta) \succ 0$ has matrix logarithm $\ln \rho_\beta = -\beta H - (\ln Z(\beta)) I$, expanding $S(\sigma \| \rho_\beta)$ with $\operatorname{Tr}(\sigma) = 1$ yields
$$
\begin{aligned}
\frac{1}{\beta} S(\sigma \| \rho_\beta) &= \frac{1}{\beta}\operatorname{Tr}\!\bigl(\sigma \ln\sigma + \beta \sigma H + (\ln Z(\beta)) \sigma\bigr) \\
&= -\frac{1}{\beta}\bigl(-\operatorname{Tr}(\sigma \ln\sigma)\bigr) + \operatorname{Tr}(\sigma H) + \frac{1}{\beta}\ln Z(\beta) \\
&= F(\sigma) - \left(-\frac{1}{\beta}\ln Z(\beta)\right).
\end{aligned}
$$
Evaluating at $\sigma = \rho_\beta$ ($S(\rho_\beta \| \rho_\beta) = 0$) gives $F(\rho_\beta) = -\frac{1}{\beta}\ln Z(\beta)$. By Klein's inequality $S(\sigma \| \rho_\beta) \ge 0$, every $\sigma$ obeys $F(\sigma) \ge F(\rho_\beta)$, with strict equality if and only if $\sigma = \rho_\beta$. $\square$
:::`,
    reflectionPrompts: [
      'Notice how free-energy minimization explains temperature as a knob trading pure ground-state energy Tr(sigma H) against multiplicity entropy S(sigma)!',
      'Why does Var_beta(H) >= 0 immediately show that equilibrium energy <H>_beta monotonically decreases as beta = 1/(k_B T) increases (cooling)?'
    ]
  },
  'L96-adiabatic-evolution-gaps': {
    lemmaSection: String.raw`### Supporting Lemma: Hellmann–Feynman & Off-Diagonal Eigenbasis Coupling

To understand why diabatic transitions scale inversely with the spectral gap $\Delta(s) = E_1(s) - E_0(s)$, differentiate the eigenvalue equation $H(s)|E_n(s)\rangle = E_n(s)|E_n(s)\rangle$ directly along the interpolation parameter $s \in [0, 1]$.

:::lemma Derivative Coupling Identity $\langle E_m | \partial_s E_n \rangle = \langle E_m | \partial_s H | E_n \rangle / (E_n - E_m)$

Let $H(s) = H(s)^\dagger$ vary smoothly ($C^1$) on $[0, 1]$ with orthonormal eigenbasis $|E_n(s)\rangle$ and non-degenerate eigenvalues $E_n(s) \neq E_m(s)$ ($m \neq n$). Differentiating $H(s)|E_n(s)\rangle = E_n(s)|E_n(s)\rangle$ yields:
1. **(Hellmann–Feynman):** $\partial_s E_n(s) = \langle E_n(s) | (\partial_s H(s)) | E_n(s) \rangle$.
2. **(Off-Diagonal Transition Coupling):** $\langle E_m(s) | \partial_s E_n(s) \rangle = \frac{\langle E_m(s) | (\partial_s H(s)) | E_n(s) \rangle}{E_n(s) - E_m(s)}$ for all $m \neq n$.

:::proof

Applying the product rule (L135) to $H(s)|E_n(s)\rangle = E_n(s)|E_n(s)\rangle$ gives
$$
(\partial_s H(s))|E_n(s)\rangle + H(s)|\partial_s E_n(s)\rangle = (\partial_s E_n(s))|E_n(s)\rangle + E_n(s)|\partial_s E_n(s)\rangle.
$$
Take the left inner product with $\langle E_m(s)|$ and use Hermiticity $\langle E_m(s)| H(s) = E_m(s)\langle E_m(s)|$:
$$
\langle E_m(s)|(\partial_s H(s))|E_n(s)\rangle + E_m(s)\langle E_m(s)|\partial_s E_n(s)\rangle = (\partial_s E_n(s))\delta_{mn} + E_n(s)\langle E_m(s)|\partial_s E_n(s)\rangle.
$$
- Setting $m = n$ cancels $E_n\langle E_n|\partial_s E_n\rangle$ from both sides and leaves Hellmann–Feynman: $\partial_s E_n = \langle E_n|\partial_s H|E_n\rangle$.
- Taking $m \neq n$ kills the $\delta_{mn}$ term and rearranges directly to
$$
(E_n(s) - E_m(s))\langle E_m(s)|\partial_s E_n(s)\rangle = \langle E_m(s)|(\partial_s H(s))|E_n(s)\rangle \implies \langle E_m(s)|\partial_s E_n(s)\rangle = \frac{\langle E_m(s)|(\partial_s H(s))|E_n(s)\rangle}{E_n(s) - E_m(s)}. \quad \square
$$

:::

:::`,
    exercise: String.raw`Contrast non-commuting avoided crossings against commuting level crossings in adiabatic preparation.

**Exercise 1 — Proof of Avoided Crossing Minimum Gap vs. Commuting Gap Closure ($H_{\mathrm{diag}}(s) = -E(1-2s)Z$).**
(a) Consider $H(s) = -E[(1 - s)Z + s X]$ ($E > 0$, $s \in [0, 1]$). Prove using Pauli vector norm $(\mathbf{a}\cdot\vec{\sigma})^2 = \|\mathbf{a}\|_2^2 I$ (L94) that the exact instantaneous eigenvalues are $\pm E \sqrt{(1-s)^2 + s^2}$, giving minimum spectral gap $\Delta_{\min} = \sqrt{2}\,E > 0$ uniquely at $s = 1/2$.
(b) Now replace the path by the diagonal commuting family $H_{\mathrm{diag}}(s) = -E(1 - 2s) Z$ ($s \in [0, 1]$), starting in $|0\rangle$ ($H_{\mathrm{diag}}(0) = -E Z$ ground state). Prove rigorously that $H_{\mathrm{diag}}(s)$ closes its gap ($\Delta(1/2) = 0$), and prove that *no matter how slowly* total time $T \to \infty$ runs, the exact unitary evolution leaves the state at $s = 1$ in $e^{i\theta}|0\rangle$ ($0\%$ overlap with the true $s = 1$ ground state $|1\rangle$!).

:::hint
In (b), since $H_{\mathrm{diag}}(s)$ commutes at all times $[H_{\mathrm{diag}}(s), H_{\mathrm{diag}}(s')] = 0$, the exact propagator is $\exp\!\left(-\frac{i}{\hbar}\int_0^T H_{\mathrm{diag}}(t/T)\,dt\right)$! What does $\int_0^1 (1-2s)\,ds$ even equal?! ZERO! Either way it preserves $|0\rangle$!
:::

:::solution
**Formal Proof.**
(a) Write $H(s) = -(E\mathbf{v}(s))\cdot\vec{\sigma}$ with $\mathbf{v}(s) = (s, 0, 1 - s)^T$. Since $H(s)^2 = E^2\|\mathbf{v}(s)\|_2^2 I = E^2(s^2 + (1-s)^2)I$ and $\operatorname{Tr}(H(s)) = 0$, the two instantaneous eigenvalues are $E_\pm(s) = \pm E\sqrt{s^2 + (1-s)^2}$. Hence the gap is
$$
\Delta(s) = E_+(s) - E_-(s) = 2 E\sqrt{s^2 + (1-s)^2} = 2E\sqrt{2s^2 - 2s + 1} = 2E\sqrt{2\left(s - \frac{1}{2}\right)^2 + \frac{1}{2}}.
$$
Minimizing over $s \in [0, 1]$ occurs uniquely at $s = 1/2$ with positive minimum gap $\Delta_{\min} = 2E\sqrt{1/2} = \sqrt{2}\,E > 0$ (no level crossing because non-commuting $Z$ and $X$ push levels apart!).

(b) For $H_{\mathrm{diag}}(s) = -E(1 - 2s) Z$, its eigenvalues on $\{|0\rangle, |1\rangle\}$ are $\mp E(1 - 2s)$, so at $s = 1/2$, both collapse to $0$ ($\Delta(1/2) = 0$: exact level crossing!). Moreover, at $s = 1$, $H_{\mathrm{diag}}(1) = +E Z$, whose unique ground state ($-E$) is $|1\rangle$. However, for all $t \in [0, T]$, $H_{\mathrm{diag}}(t/T)$ is diagonal in the fixed computational basis ($[Z, H_{\mathrm{diag}}(s)] = 0$), so $i\hbar \dot{\psi} = H_{\mathrm{diag}}\psi$ integrates directly (L140!) to
$$
|\psi(T)\rangle = \exp\!\left(i\frac{E}{\hbar}\int_0^T (1 - 2t/T)\,dt\; Z\right)|0\rangle = e^{0\cdot Z}|0\rangle = |0\rangle
$$
for **every** runtime $T > 0$! Because off-diagonal coupling $\langle 1 | \partial_s H_{\mathrm{diag}} | 0 \rangle = 0$ vanishes identically by $Z$-conservation, running infinitely slowly cannot transfer amplitude from $|0\rangle$ to $|1\rangle$: the final state has $0\%$ fidelity with the true ground state $|1\rangle$. $\square$
:::

**Exercise 2 — Sudden Quench Lower Bound ($T \to 0$) on $H(s) = -E[(1-s)Z + s X]$.**
Prove rigorously that applying the sudden-quench limit ($T \to 0$, leaving $|\psi(T)\rangle = |\psi(0)\rangle = |0\rangle$) to $H(s) = -E[(1-s)Z + s X]$ prepares the final ground state $|+\rangle$ of $H(1) = -E X$ with fidelity exactly $|\langle + | 0 \rangle|^2 = 1/2$ (and in $n$-qubit product form $H(s) = -\sum_{j=1}^n [(1-s)Z_j + s X_j]$, drops quench fidelity exponentially as $2^{-n}$!).

:::hint
Evaluate $|\langle + | 0 \rangle|^2$ and take tensor product $\bigotimes_{j=1}^n \langle + | 0 \rangle$!
:::

:::solution
**Formal Proof.**
In the limit $T \to 0$ with bounded $\|H(s)\|_{\mathrm{op}} \le E\sqrt{2}$, the propagator obeys $\|U(T) - I\|_{\mathrm{op}} \le \frac{T}{\hbar}\max_s\|H(s)\| \to 0$, freezing $|\psi(T)\rangle \to |0\rangle$. Meanwhile the unique ground state of $H(1) = -E X$ is $|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle)$, giving single-qubit overlap $|\langle + | 0 \rangle|^2 = \left(\frac{1}{\sqrt{2}}\right)^2 = \frac{1}{2}$. For $n$ uncoupled spins initialized in $|0\rangle^{\otimes n}$ with final ground state $|+\rangle^{\otimes n}$, the multi-qubit overlap is $\prod_{j=1}^n |\langle + | 0 \rangle|^2 = 2^{-n}$, exponentially vanishing with system size unless runtime obeys $T \gg 1/\Delta_{\min}^2$. $\square$
:::`,
    reflectionPrompts: [
      'Why does conservation of Z in H_diag(s) force complete adiabatic breakdown (0% target ground state), illustrating why adiabatic driver Hamiltonians MUST fail to commute with the problem Hamiltonian?',
      'Notice how sudden quench overlap 2^{-n} vs slow adiabatic runtime T ~ O(poly(1/Delta_min)) captures why spectral gap closures at quantum phase transitions create hard bottlenecks!'
    ]
  }
};
