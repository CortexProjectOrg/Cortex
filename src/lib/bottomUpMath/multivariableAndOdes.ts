import type { PaperReference } from '../curriculum';
import { studyPack } from '../curriculumLesson';

const RUDIN_ANALYSIS: PaperReference = {
  title: 'Principles of Mathematical Analysis',
  authors: 'Walter Rudin',
  citation: 'McGraw-Hill (3rd ed., 1976)',
  relevantSections: 'Chapters 3, 7, 9, and 10: Series, Uniform Convergence, Functions of Several Variables'
};

const LAX_TERRELL_CALC: PaperReference = {
  title: 'Multivariable Calculus with Applications',
  authors: 'Peter D. Lax and Maria Shea Terrell',
  citation: 'Springer Undergraduate Texts in Mathematics, 2017',
  relevantSections: 'Chapters 2–6: Differentials, Chain Rule, Jacobians, and Multiple Integrals'
};

const TESCHL_ODE: PaperReference = {
  title: 'Ordinary Differential Equations and Dynamical Systems',
  authors: 'Gerald Teschl',
  citation: 'American Mathematical Society, Graduate Studies in Mathematics Vol. 140, 2012',
  sourceUrl: 'https://www.mat.univie.ac.at/~gerald/ftp/book-ode/ode.pdf',
  relevantSections: 'Chapters 2–3: Picard–Lindelöf Existence and Linear Systems via Matrix Exponentials'
};

export const MULTIVARIABLE_CALCULUS_PACK = studyPack(
  {
    id: 'multivariable-calculus-odes',
    title: 'Infinite series, multivariable calculus, and ODEs',
    subtitle: 'Power Series, Taylor Error Bounds, Gradients, Jacobians, Multiple Integrals, and Linear ODEs',
    description:
      'Convergence of series and power series, Taylor remainder theorem, total differentials and multivariable chain rule, change of variables with Jacobians, and Picard–Lindelöf with matrix exponentials.',
    color: 'sage',
    symbol: '∇',
    prerequisites: ['single-variable-calculus', 'linear-algebra-foundations']
  },
  137,
  [
    {
      id: 'L137-infinite-series-taylor-theorem',
      title: 'Infinite Series, Power Series, and Taylor’s Theorem with Remainder',
      question:
        'When can an infinite sum be rearranged, differentiated term by term, and used with exact remainder bounds?',
      prerequisites: ['L135-derivatives-mean-value-theorem', 'L136-riemann-integration-ftc'],
      durationMinutes: 55,
      reference: RUDIN_ANALYSIS,
      formula: {
        name: 'Taylor polynomial with Lagrange and integral remainders',
        expression: String.raw`f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k + \int_a^x \frac{(x-t)^n}{n!}f^{(n+1)}(t)\,dt`,
        context: 'Exact polynomial approximation and integral remainder for f in C^{n+1}'
      },
      extraFormulas: [
        {
          formulaName: 'Cauchy–Hadamard radius of convergence',
          expression: String.raw`\frac{1}{R} = \limsup_{n\to\infty} |c_n|^{1/n}`,
          source: RUDIN_ANALYSIS.title,
          theoremOrEquation: 'Theorem 3.39: Exact convergence disk of a power series'
        }
      ],
      overview:
        'Infinite series extend finite addition to limiting partial sums. Distinguishing conditional from absolute convergence, establishing uniform convergence via the Weierstrass M-test, and bounding Taylor remainders turn analytic functions like exp, sin, and cos into rigorous power series.',
      theory: String.raw`### Partial sums, absolute convergence, and the Weierstrass $M$-test

Given a sequence $(a_n)_{n \ge 1}$ in $\mathbb{R}$, define the $N$-th partial sum $S_N = \sum_{n=1}^N a_n$. We say $\sum_{n=1}^\infty a_n = L$ if $S_N \to L$ as $N \to \infty$ (L133), and that the series **converges absolutely** if $\sum_{n=1}^\infty |a_n|$ converges.

:::definition Absolute vs. Conditional Convergence and Uniform Series Convergence

1. A convergent series $\sum a_n$ that fails to satisfy $\sum |a_n| < \infty$ is **conditionally convergent**.
2. A series of functions $\sum_{n=1}^\infty f_n(x)$ on $E \subseteq \mathbb{R}$ **converges uniformly** to $S(x)$ if $\sup_{x \in E} \left|\sum_{n=1}^N f_n(x) - S(x)\right| \to 0$ as $N \to \infty$.

:::

:::lemma $n$-th Term Test, Comparison, and Ratio Test

1. If $\sum_{n=1}^\infty a_n$ converges, then $\lim_{n\to\infty} a_n = 0$.
2. If $|a_n| \le b_n$ for all $n \ge N_0$ and $\sum b_n$ converges, then $\sum a_n$ converges absolutely.
3. Suppose $a_n \ne 0$ for large $n$ and $L = \lim_{n\to\infty} |a_{n+1}/a_n|$ exists: if $L < 1$ the series converges absolutely; if $L > 1$ it diverges.

:::proof

1. By algebra of limits (L133), $a_n = S_n - S_{n-1} \to S - S = 0$.
2. Write $P_N = \sum_{n=1}^N |a_n|$ and $B_N = \sum_{n=1}^N b_n$. For $m > k \ge N_0$, $|S_m - S_k| \le \sum_{n=k+1}^m |a_n| = P_m - P_k \le B_m - B_k$. Since $(B_n)$ converges, $(B_n)$ is Cauchy (L133), so both $(P_n)$ and $(S_n)$ are Cauchy in $\mathbb{R}$, hence convergent.
3. If $L < 1$, pick $r \in (L, 1)$. For $n \ge N_0$, $|a_{n+1}/a_n| \le r$, so by induction $|a_n| \le |a_{N_0}| r^{n - N_0}$. Since $\sum r^k$ converges as a geometric series ($0 < r < 1$), comparison yields $\sum |a_n| < \infty$. If $L > 1$, then $|a_{n+1}| > |a_n|$ eventually, so $a_n \not\to 0$ and the series diverges by Part 1. $\square$

:::

:::

:::theorem Weierstrass $M$-Test and Termwise Power-Series Analyticity

1. **Weierstrass $M$-Test:** If $|f_n(x)| \le M_n$ for all $x \in E$ and $\sum_{n=1}^\infty M_n < \infty$, then $\sum_{n=1}^\infty f_n$ converges uniformly on $E$. If each $f_n$ is continuous, the sum $S$ is continuous (L134).
2. **Taylor's Theorem (Integral Remainder):** If $f \in C^{n+1}(I)$ on an open interval $I$ containing $a$ and $x$, then
$$
f(x) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(x - a)^k + R_n(x), \qquad R_n(x) = \int_a^x \frac{(x-t)^n}{n!} f^{(n+1)}(t)\,dt.
$$
Moreover, there exists $\xi$ strictly between $a$ and $x$ with $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}$ (Lagrange form).

:::proof

1. For $m > k$ and any $x \in E$, $|\sum_{n=k+1}^m f_n(x)| \le \sum_{n=k+1}^m M_n$, which vanishes uniformly in $x$ because $\sum M_n$ has Cauchy partial sums. Uniform limits of continuous functions are continuous by L134.
2. We prove the integral remainder by induction on $n \ge 0$. For $n = 0$, the Fundamental Theorem of Calculus (L136) gives $f(x) - f(a) = \int_a^x f'(t)\,dt = R_0(x)$. Assuming the formula for $n-1$, integrate $R_{n-1}(x) = \int_a^x \frac{(x-t)^{n-1}}{(n-1)!} f^{(n)}(t)\,dt$ by parts (L136) with $u = f^{(n)}(t)$ and $dv = \frac{(x-t)^{n-1}}{(n-1)!}dt$, $v = -\frac{(x-t)^n}{n!}$:
$$
R_{n-1}(x) = \left[-\frac{(x-t)^n}{n!} f^{(n)}(t)\right]_{t=a}^{x} + \int_a^x \frac{(x-t)^n}{n!} f^{(n+1)}(t)\,dt = \frac{f^{(n)}(a)}{n!}(x-a)^n + R_n(x).
$$
For the Lagrange form, $(x-t)^n$ does not change sign on the interval between $a$ and $x$, and $f^{(n+1)}$ attains a minimum $m$ and maximum $M$ (L134). Multiplying $m \le f^{(n+1)}(t) \le M$ by $\frac{(x-t)^n}{n!}$ and integrating yields $m\frac{(x-a)^{n+1}}{(n+1)!} \le R_n(x) \le M\frac{(x-a)^{n+1}}{(n+1)!}$ (up to sign if $x < a$), so by the Intermediate Value Theorem (L134) applied to $f^{(n+1)}$, $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}$ for some $\xi$ between $a$ and $x$. $\square$

:::

:::`,
      example: String.raw`### Radius of convergence and error control for $\exp(x)$

Consider the exponential series $E(x) = \sum_{k=0}^\infty \frac{x^k}{k!}$. By the ratio test with $a_k = x^k / k!$ ($x \ne 0$),
$$
\left|\frac{a_{k+1}}{a_k}\right| = \frac{|x|}{k+1} \xrightarrow{k\to\infty} 0 < 1,
$$
so the radius of convergence is $R = \infty$. On any compact interval $[-M, M]$, $\left|\frac{x^k}{k!}\right| \le \frac{M^k}{k!}$ gives uniform convergence by the Weierstrass $M$-test. By Lagrange's remainder for $f(t) = e^t$ on $[0, 1]$, $|R_n(1)| \le \frac{e^1}{(n+1)!} < \frac{3}{(n+1)!}$; for $n = 6$, the partial sum $\sum_{k=0}^6 \frac{1}{k!} \approx 2.718055$ approximates $e$ within $3/5040 < 6 \times 10^{-4}$.`,
      exercise: String.raw`Complete the following three formal proofs on infinite series and Taylor remainders.

**Exercise 1 — Alternating Series (Leibniz) Convergence and Truncation Bound.**
Suppose $(b_n)_{n \ge 1}$ is decreasing ($b_1 \ge b_2 \ge \cdots \ge 0$) with $\lim_{n\to\infty} b_n = 0$. Prove that $S = \sum_{n=1}^\infty (-1)^{n-1} b_n$ converges and satisfies $|S - S_N| \le b_{N+1}$ for every $N \ge 1$.

:::hint
Show by induction that the even partial sums $S_{2m}$ increase while odd partial sums $S_{2m+1}$ decrease, with $S_{2m} \le S_{2m+1}$. Apply the Monotone Convergence Theorem (L133).
:::

:::solution
**Formal Proof.**
For every $m \ge 1$,
$$
S_{2m+2} - S_{2m} = b_{2m+1} - b_{2m+2} \ge 0, \qquad S_{2m+1} - S_{2m-1} = -(b_{2m} - b_{2m+1}) \le 0,
$$
because $(b_n)$ is non-increasing. Also $S_{2m} \le S_{2m} + b_{2m+1} = S_{2m+1} \le S_{2m-1} \le \cdots \le S_1$, and $S_{2m} \ge S_2$ for all $m \ge 1$. Thus $(S_{2m})$ is increasing and bounded above by $S_1$, while $(S_{2m-1})$ is decreasing and bounded below by $S_2$. By the Monotone Convergence Theorem (L133), $L_{\text{even}} = \lim_{m\to\infty} S_{2m}$ and $L_{\text{odd}} = \lim_{m\to\infty} S_{2m-1}$ both exist. Since $S_{2m+1} - S_{2m} = b_{2m+1} \to 0$, taking limits yields $L_{\text{odd}} - L_{\text{even}} = 0$, so $(S_n)$ converges to their common limit $S$. Because $S_{2m} \le S \le S_{2m+1}$ for all $m$, we obtain $0 \le S - S_{2m} \le S_{2m+1} - S_{2m} = b_{2m+1}$ and $0 \le S_{2m-1} - S \le S_{2m-1} - S_{2m} = b_{2m}$; hence $|S - S_N| \le b_{N+1}$ for all $N \ge 1$. $\square$
:::

**Exercise 2 — Cauchy–Hadamard Ratio-vs-Root Comparison on Power Series.**
Prove that if a power series $\sum_{n=0}^\infty c_n x^n$ converges at some $x_0 \ne 0$, then it converges absolutely and uniformly on $[-r, r]$ for every $0 < r < |x_0|$.

:::hint
Convergence at $x_0$ forces $c_n x_0^n \to 0$, hence $|c_n x_0^n| \le M$. Bound $|c_n x^n|$ on $[-r, r]$ by a convergent geometric series $M(r/|x_0|)^n$ and invoke the Weierstrass $M$-test.
:::

:::solution
**Formal Proof.**
Since $\sum_{n=0}^\infty c_n x_0^n$ converges, the $n$-th term test implies $\lim_{n\to\infty} c_n x_0^n = 0$. Every convergent sequence is bounded (L133), so there exists $M > 0$ such that $|c_n x_0^n| \le M$ for all $n \ge 0$. Set $q = r / |x_0| \in (0, 1)$. Then for all $x \in [-r, r]$ and all $n \ge 0$,
$$
|c_n x^n| = |c_n x_0^n| \left(\frac{|x|}{|x_0|}\right)^n \le M q^n.
$$
Because $0 < q < 1$, the geometric series $\sum_{n=0}^\infty M q^n = \frac{M}{1-q}$ converges. By the Weierstrass $M$-test, $\sum_{n=0}^\infty c_n x^n$ converges both absolutely at each point and uniformly on $[-r, r]$. $\square$
:::

**Exercise 3 — Local Quadratic Approximation Error via Taylor’s Theorem.**
Let $f \in C^2(\mathbb{R})$ satisfy $f(0) = f'(0) = 0$ and $|f''(t)| \le K$ for all $t \in \mathbb{R}$. Prove rigorously that $|f(x)| \le \frac{1}{2} K x^2$ for all $x \in \mathbb{R}$, and verify that this implies $\lim_{x\to 0} f(x)/x = 0$.

:::hint
Apply Taylor's theorem at $a = 0$ with $n = 1$ (either Lagrange or integral remainder).
:::

:::solution
**Formal Proof.**
By Taylor's theorem with $a = 0$ and $n = 1$, for every $x \in \mathbb{R}$ there exists $\xi$ between $0$ and $x$ such that
$$
f(x) = f(0) + f'(0)x + \frac{f''(\xi)}{2!}x^2 = \frac{f''(\xi)}{2}x^2.
$$
Taking absolute values and using $|f''(\xi)| \le K$ gives $|f(x)| = \frac{|f''(\xi)|}{2} x^2 \le \frac{1}{2}K x^2$. For $x \ne 0$, dividing by $|x|$ gives $|f(x)/x| \le \frac{1}{2}K |x| \to 0$ as $x \to 0$, so by the squeeze principle $\lim_{x\to 0} f(x)/x = 0$. $\square$
:::`,
      reflectionPrompts: [
        'Why can a conditionally convergent series be rearranged to converge to any target value (Riemann rearrangement), whereas an absolutely convergent series keeps the same sum under any bijection of N?',
        'Why is uniform convergence, rather than pointwise convergence, the exact condition needed to swap limits with continuity and integration?'
      ]
    },
    {
      id: 'L138-multivariable-gradients-jacobians',
      title: 'Multivariable Calculus: Total Derivatives, Gradients, and Jacobians',
      question:
        'Why does differentiability in R^n mean approximation by a linear map rather than just existence of partial derivatives?',
      prerequisites: ['L135-derivatives-mean-value-theorem', 'L05-linear-maps-matrices'],
      durationMinutes: 60,
      reference: LAX_TERRELL_CALC,
      formula: {
        name: 'Fréchet differential and multivariable chain rule',
        expression: String.raw`D(g \circ f)(a) = Dg(f(a))\,Df(a),\qquad J_{g\circ f}(a) = J_g(f(a))\,J_f(a)`,
        context: 'Total derivative of composition equals matrix product of Jacobians'
      },
      extraFormulas: [
        {
          formulaName: 'Gradient directional derivative identity',
          expression: String.raw`D_u f(a) = \nabla f(a)\cdot u,\qquad |\nabla f(a)\cdot u| \le \|\nabla f(a)\|\|u\|`,
          source: LAX_TERRELL_CALC.title,
          theoremOrEquation: 'Chapter 3: Steepest ascent along the gradient direction'
        }
      ],
      overview: String.raw`A map $f : \mathbb{R}^n \to \mathbb{R}^m$ is differentiable at $a$ when a single linear operator $L = Df(a)$ captures the first-order variation $f(a+h) - f(a) = L(h) + o(\|h\|)$. Its matrix in the standard basis is the Jacobian $J_f(a)$, turning the chain rule into matrix multiplication and steepest ascent into Cauchy–Schwarz on gradients.`,
      theory: String.raw`### Total differentiability vs. partial derivatives

Equip $\mathbb{R}^k$ with the Euclidean norm $\|v\| = \sqrt{\sum_{i=1}^k v_i^2}$ (notice Cauchy–Schwarz $|u \cdot v| \le \|u\|\|v\|$ and the triangle inequality hold as in L114). Given an open set $U \subseteq \mathbb{R}^n$ (meaning around every $a \in U$ there is an open ball $B_r(a) = \{x : \|x - a\| < r\} \subseteq U$), we define differentiability directly by linear approximation (L05).

:::definition Fréchet Derivative, Gradient, and Jacobian Matrix

A map $f : U \to \mathbb{R}^m$ is **differentiable** at $a \in U$ if there exists a linear map $L : \mathbb{R}^n \to \mathbb{R}^m$ such that
$$
\lim_{h \to 0} \frac{\|f(a+h) - f(a) - L(h)\|}{\|h\|} = 0.
$$
The unique linear map $L$ is the **total derivative** $Df(a)$. Its matrix representation $(J_f(a))_{ij} = \frac{\partial f_i}{\partial x_j}(a)$ is the **Jacobian matrix**. When $m = 1$, $Df(a)h = \nabla f(a) \cdot h$, where $\nabla f(a) = \left(\frac{\partial f}{\partial x_1}(a), \dots, \frac{\partial f}{\partial x_n}(a)\right)^T$ is the **gradient**.

:::

Crucially, existence of all partial derivatives at $a$ does *not* force $f$ to be differentiable (or even continuous!). Total differentiability guarantees continuity and ensures every directional derivative $D_v f(a) = \lim_{t \to 0} \frac{f(a+tv)-f(a)}{t}$ equals $Df(a)v$.

:::lemma Uniqueness of Total Derivative, Continuity, and Jacobian Formula

If $f : U \to \mathbb{R}^m$ is differentiable at $a$, then:
1. The linear map $L = Df(a)$ is unique, and $f$ is continuous at $a$.
2. All partial derivatives $\frac{\partial f_i}{\partial x_j}(a)$ exist, and $L(e_j) = \left(\frac{\partial f_1}{\partial x_j}(a), \dots, \frac{\partial f_m}{\partial x_j}(a)\right)^T$, i.e., $[L] = J_f(a)$.

:::proof

1. Suppose $L_1, L_2$ both satisfy the definition. Writing $E_k(h) = f(a+h) - f(a) - L_k(h)$, linearity gives $(L_1 - L_2)(h) = E_2(h) - E_1(h)$. For any $v \ne 0$ and $t > 0$ small, setting $h = tv$ and dividing by $t\|v\|$ yields $\frac{\|(L_1 - L_2)(v)\|}{\|v\|} \le \frac{\|E_1(tv)\|+\|E_2(tv)\|}{\|tv\|} \xrightarrow{t \to 0^+} 0$. Hence $(L_1 - L_2)(v) = 0$ for all $v$, so $L_1 = L_2$. Continuity follows because $\|f(a+h) - f(a)\| \le \|L(h)\| + \|E(h)\| \le (\|L\|_{\text{op}} + 1)\|h\|$ for small $h$ (using Cauchy–Schwarz row-by-row for $\|L(h)\| \le C\|h\|$), which goes to $0$ as $h \to 0$.
2. Setting $h = t e_j$ ($t \ne 0$) gives $\left\|\frac{f(a + t e_j) - f(a)}{t} - L(e_j)\right\| = \frac{\|E(te_j)\|}{|t|} \to 0$ as $t \to 0$. Each coordinate converges to $\frac{\partial f_i}{\partial x_j}(a)$, establishing column $j$ of $[L]$. $\square$

:::

:::

:::theorem Multivariable Chain Rule and $C^1$ Sufficient Criterion

1. **Chain Rule:** Let $U \subseteq \mathbb{R}^n$ and $V \subseteq \mathbb{R}^m$ be open. If $f : U \to V$ is differentiable at $a \in U$ and $g : V \to \mathbb{R}^p$ is differentiable at $b = f(a) \in V$, then $g \circ f$ is differentiable at $a$ and $D(g \circ f)(a) = Dg(f(a)) \circ Df(a)$ (Jacobian matrix multiplication $J_g(b) J_f(a)$).
2. **Continuous Partials Imply Differentiability ($C^1$ Criterion):** If all partial derivatives $\frac{\partial f_i}{\partial x_j}$ exist in a neighborhood of $a$ and are continuous at $a$, then $f$ is differentiable at $a$.

:::proof

1. Write $A = Df(a)$ and $B = Dg(b)$, with remainders $r(h) = f(a+h) - b - Ah$ and $s(k) = g(b+k) - g(b) - Bk$. Note there exist constants $C_A, C_B > 0$ with $\|Ah\| \le C_A\|h\|$ and $\|Bk\| \le C_B\|k\|$. Set $k(h) = f(a+h) - b = Ah + r(h)$. For small $h$, $\|r(h)\| \le \|h\|$ so $\|k(h)\| \le (C_A + 1)\|h\|$. Expanding,
$$
g(f(a+h)) - g(f(a)) - BAh = B(k(h) - Ah) + s(k(h)) = Br(h) + s(k(h)).
$$
Dividing by $\|h\|$: $\frac{\|Br(h)\|}{\|h\|} \le C_B \frac{\|r(h)\|}{\|h\|} \to 0$. For the second term, given $\varepsilon > 0$, pick $\eta > 0$ so $\|s(k)\| \le \frac{\varepsilon}{C_A + 1}\|k\|$ whenever $\|k\| < \eta$, and pick $\delta > 0$ so $\|h\| < \delta \implies \|k(h)\| < \eta$ and $\|r(h)\| \le \|h\|$; then $\|s(k(h))\| \le \varepsilon \|h\|$. Thus $D(g\circ f)(a) = BA$.
2. Fix $i \in \{1,\dots,m\}$. Write $f_i(a+h) - f_i(a)$ as a telescoping sum along coordinate steps $p^{(0)} = a$, $p^{(j)} = p^{(j-1)} + h_j e_j$ ($j = 1,\dots,n$). Applying the one-variable Mean Value Theorem (L135) to each single-variable step yields $f_i(p^{(j)}) - f_i(p^{(j-1)}) = \frac{\partial f_i}{\partial x_j}(c^{(j)}) h_j$ with $\|c^{(j)} - a\| \le \|h\|$. Subtracting $\sum_j \frac{\partial f_i}{\partial x_j}(a) h_j$ gives error bounded by $\sum_{j=1}^n \left|\frac{\partial f_i}{\partial x_j}(c^{(j)}) - \frac{\partial f_i}{\partial x_j}(a)\right| \|h\| = o(\|h\|)$ by continuity of the partials at $a$. $\square$

:::

:::`,
      example: String.raw`### Polar coordinate Jacobian and gradient flow

Consider $f(r, \theta) = (r \cos\theta, r \sin\theta)^T$. Its partial derivatives are continuous everywhere, so $f \in C^1(\mathbb{R}^2)$ with Jacobian
$$
J_f(r, \theta) = \begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix}, \qquad \det J_f(r, \theta) = r(\cos^2\theta + \sin^2\theta) = r.
$$
If $u : \mathbb{R}^2 \to \mathbb{R}$ is $C^1$, the chain rule gives $\frac{\partial (u \circ f)}{\partial r} = \nabla u(f(r,\theta)) \cdot (\cos\theta, \sin\theta)^T$, cleanly isolating the radial derivative along unit vector $\hat{e}_r$.`,
      exercise: String.raw`Prove the following three foundational theorems of multivariable differentiation.

**Exercise 1 — Directional Derivatives and Steepest Ascent.**
Let $f : U \to \mathbb{R}$ be differentiable at $a \in U$ with $\nabla f(a) \ne 0$. Prove that for any unit vector $u \in \mathbb{R}^n$ ($\|u\| = 1$), $D_u f(a) = \nabla f(a) \cdot u$, and prove that $D_u f(a)$ attains its strict unique maximum at $u^* = \nabla f(a) / \|\nabla f(a)\|$.

:::hint
Substitute $h = tu$ into the definition of differentiability for $t \ne 0$, then apply Cauchy–Schwarz $|v \cdot u| \le \|v\|\|u\|$ with equality characterization.
:::

:::solution
**Formal Proof.**
Since $f$ is differentiable at $a$, $f(a + tu) - f(a) = \nabla f(a) \cdot (tu) + r(tu)$ where $\lim_{t \to 0} \frac{|r(tu)|}{|tu|} = 0$. Because $\|u\| = 1$, dividing by $t \ne 0$ yields
$$
\frac{f(a+tu) - f(a)}{t} = \nabla f(a) \cdot u + \frac{r(tu)}{t},
$$
where $\left|\frac{r(tu)}{t}\right| = \frac{|r(tu)|}{\|tu\|} \xrightarrow{t \to 0} 0$. Thus $D_u f(a) = \nabla f(a) \cdot u$.
By Cauchy–Schwarz ($|x \cdot y| \le \|x\|\|y\|$ for $x, y \in \mathbb{R}^n$),
$$
D_u f(a) = \nabla f(a) \cdot u \le \|\nabla f(a)\|\|u\| = \|\nabla f(a)\|.
$$
At $u^* = \nabla f(a)/\|\nabla f(a)\|$, $D_{u^*} f(a) = \|\nabla f(a)\|^2 / \|\nabla f(a)\| = \|\nabla f(a)\|$. Conversely, if $\nabla f(a) \cdot u = \|\nabla f(a)\|$, then $\|\nabla f(a) - \|\nabla f(a)\|u\|^2 = \|\nabla f(a)\|^2 - 2\|\nabla f(a)\|(\nabla f(a)\cdot u) + \|\nabla f(a)\|^2\|u\|^2 = 0$, forcing $u = \nabla f(a)/\|\nabla f(a)\| = u^*$. $\square$
:::

**Exercise 2 — Partial Derivatives Do Not Imply Differentiability (or Continuity).**
Define $f : \mathbb{R}^2 \to \mathbb{R}$ by $f(x, y) = \frac{xy}{x^2 + y^2}$ for $(x, y) \ne (0, 0)$ and $f(0, 0) = 0$. Prove that both partial derivatives $\frac{\partial f}{\partial x}(0, 0)$ and $\frac{\partial f}{\partial y}(0, 0)$ exist and equal $0$, yet $f$ is discontinuous—and hence not differentiable—at $(0, 0)$.

:::hint
Compute $f(t, 0)$ and $f(0, t)$ along the axes, then approach $(0, 0)$ along the diagonal $y = x$.
:::

:::solution
**Formal Proof.**
Along the coordinate axes ($t \ne 0$), $f(t, 0) = \frac{0}{t^2} = 0$ and $f(0, t) = \frac{0}{t^2} = 0$, while $f(0, 0) = 0$. Hence
$$
\frac{\partial f}{\partial x}(0, 0) = \lim_{t \to 0} \frac{f(t, 0) - f(0, 0)}{t} = 0, \qquad \frac{\partial f}{\partial y}(0, 0) = \lim_{t \to 0} \frac{f(0, t) - f(0, 0)}{t} = 0.
$$
However, along the line $y = x$ ($x \ne 0$), $f(x, x) = \frac{x^2}{2x^2} = \frac{1}{2}$, so $\lim_{x \to 0} f(x, x) = \frac{1}{2} \ne 0 = f(0, 0)$. Taking sequence $(1/n, 1/n) \to (0, 0)$ shows $f(1/n, 1/n) = 1/2 \not\to f(0, 0)$, so $f$ is discontinuous at $(0, 0)$. By Lemma (Continuity of Differentiable Maps), $f$ is not differentiable at $(0, 0)$. $\square$
:::

**Exercise 3 — First-Order Necessary Condition for Interior Extrema and Matrix Quadratic Gradient.**
(a) Prove that if $f : U \to \mathbb{R}$ ($U \subseteq \mathbb{R}^n$ open) is differentiable at $a \in U$ and attains a local minimum or maximum at $a$, then $\nabla f(a) = 0$.
(b) Let $A \in \mathbb{R}^{n \times n}$ be symmetric ($A^T = A$) and $q(x) = \frac{1}{2} x^T A x - b^T x$. Prove directly from the Fréchet limit definition that $q$ is differentiable everywhere with $\nabla q(x) = Ax - b$.

:::hint
In (a), restrict $f$ along each coordinate line $t \mapsto a + t e_j$ and invoke Fermat's stationary-point theorem (L135). In (b), expand $q(x+h) - q(x)$ algebraically using $h^T A x = x^T A^T h = x^T A h$ and bound $\frac{1}{2}|h^T A h|/\|h\| \le \frac{1}{2}\|A\|_F \|h\|$.
:::

:::solution
**Formal Proof.**
(a) Since $U$ is open, for each $j \in \{1,\dots,n\}$ there exists $\delta_j > 0$ such that $g_j(t) = f(a + t e_j)$ is defined on $(-\delta_j, \delta_j)$, differentiable at $t = 0$ with $g_j'(0) = \frac{\partial f}{\partial x_j}(a)$, and has a local extremum at $t = 0$. By Fermat's theorem in one variable (L135), $g_j'(0) = 0$ for every $j$, hence $\nabla f(a) = 0$.

(b) For any $x, h \in \mathbb{R}^n$, using $A^T = A$ so $h^T A x = (h^T A x)^T = x^T A h$,
$$
q(x + h) - q(x) = \frac{1}{2}(x + h)^T A (x + h) - b^T(x + h) - \left(\frac{1}{2}x^T A x - b^T x\right) = (Ax - b)^T h + \frac{1}{2} h^T A h.
$$
By Cauchy–Schwarz applied to $(Ah)_i$ and then to $h \cdot (Ah)$, $\|Ah\| \le \|A\|_F \|h\|$ where $\|A\|_F = \sqrt{\sum_{i,j} A_{ij}^2}$, so for $h \ne 0$:
$$
\frac{|q(x+h) - q(x) - (Ax - b)\cdot h|}{\|h\|} = \frac{|h^T A h|}{2\|h\|} \le \frac{\|h\|\|Ah\|}{2\|h\|} \le \frac{\|A\|_F}{2}\|h\| \xrightarrow{h \to 0} 0.
$$
By uniqueness of the total derivative, $q$ is differentiable everywhere and $\nabla q(x) = Ax - b$. $\square$
:::`,
      reflectionPrompts: [
        'Why does equality $D(g \\circ f) = Dg \\circ Df$ force the Jacobian dimensions to be (p x m) times (m x n) automatically?',
        'Why does knowing nabla f(a) = 0 require second-order (Hessian) information to separate local minima, local maxima, and saddle points?'
      ]
    },
    {
      id: 'L139-multiple-gaussian-integrals',
      title: 'Multiple Integrals, Fubini’s Theorem, Jacobians, and the Gaussian Integral',
      question:
        'When can iterated integrals be swapped, how do coordinate transformations scale volume, and why is int e^{-x^2} = sqrt(pi)?',
      prerequisites: [
        'L136-riemann-integration-ftc',
        'L138-multivariable-gradients-jacobians',
        'L130-determinants-multilinear-forms',
        'L131-spectral-theorem-hermitian'
      ],
      durationMinutes: 55,
      reference: LAX_TERRELL_CALC,
      formula: {
        name: 'Change of variables and exact Gaussian integral',
        expression: String.raw`\int_{\Phi(\Omega)} f(y)\,dy = \int_{\Omega} f(\Phi(x))\,|\det J_\Phi(x)|\,dx,\qquad \int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}`,
        context: 'Jacobian volume scaling by |det J| and exact evaluation via polar coordinates'
      },
      extraFormulas: [
        {
          formulaName: 'Fubini iterated integration for continuous rectangles',
          expression: String.raw`\iint_{[a,b]\times[c,d]} f(x,y)\,dx\,dy = \int_a^b\left(\int_c^d f(x,y)\,dy\right)dx = \int_c^d\left(\int_a^b f(x,y)\,dx\right)dy`,
          source: LAX_TERRELL_CALC.title,
          theoremOrEquation: 'Chapter 6: Equality of iterated and double Riemann integrals'
        }
      ],
      overview: String.raw`Riemann integration generalizes from intervals $[a, b]$ to rectangles and compact Jordan-measurable regions in $\mathbb{R}^n$. Fubini’s theorem converts $n$-fold integrals into iterated one-variable integrals, and the Jacobian determinant $|\det J_\Phi|$ measures how local linear transformations scale volume—culminating in the exact polar evaluation of $\int_{-\infty}^\infty e^{-x^2}dx = \sqrt{\pi}$.`,
      theory: String.raw`### Double integrals over rectangles and Fubini's theorem

Let $Q = [a, b] \times [c, d] \subset \mathbb{R}^2$. Subdividing $[a, b]$ into $P_x$ and $[c, d]$ into $P_y$ partitions $Q$ into subrectangles $R_{ij}$ of area $\Delta A_{ij} = \Delta x_i \Delta y_j$. Just as in L136, bounded $f : Q \to \mathbb{R}$ is Riemann integrable if upper and lower Darboux sums $U(f, P)$ and $L(f, P)$ satisfy $\sup_P L(f, P) = \inf_P U(f, P) = \iint_Q f\,dA$.

:::definition Integrability over Rectangles and Smooth Coordinate Maps

1. On a rectangle $Q = \prod_{k=1}^n [a_k, b_k]$, the **volume** of a subbox $B$ is $\operatorname{vol}(B) = \prod_{k=1}^n (b_k' - a_k')$, and $\int_Q f\,dx$ exists when $\inf_P U(f, P) = \sup_P L(f, P)$.
2. A $C^1$ bijection $\Phi : \Omega \to \Phi(\Omega)$ between open subsets of $\mathbb{R}^n$ is a **$C^1$ diffeomorphism** if $\det J_\Phi(x) \ne 0$ for all $x \in \Omega$ (making $\Phi^{-1}$ also $C^1$ by the Inverse Function Theorem).

:::

:::lemma Linearity, Monotonicity, and Uniform Integrability of Continuous Maps

Every continuous function $f : Q \to \mathbb{R}$ on a compact rectangle $Q$ is Riemann integrable on $Q$, and $I(f) = \iint_Q f\,dA$ is linear and monotone ($f \le g \implies I(f) \le I(g)$).

:::proof

Because $Q$ is closed and bounded (sequentially compact in $\mathbb{R}^n$), $f$ is uniformly continuous on $Q$: for any $\varepsilon > 0$, there exists $\delta > 0$ such that $\|u - v\| < \delta \implies |f(u) - f(v)| < \varepsilon / \operatorname{vol}(Q)$. Choosing any grid whose subboxes have diameter $\sqrt{n} \max_k \Delta x_k < \delta$ guarantees $M_B - m_B \le \varepsilon / \operatorname{vol}(Q)$ on every subbox $B$, so $U(f, P) - L(f, P) \le \varepsilon$. Linearity and monotonicity follow directly from Riemann sums, just as in L136. $\square$

:::

:::

:::theorem Fubini's Theorem and Jacobian Change-of-Variables Formula

1. **Fubini (Continuous Functions):** If $f : [a, b] \times [c, d] \to \mathbb{R}$ is continuous, then $G(x) = \int_c^d f(x, y)\,dy$ and $H(y) = \int_a^b f(x, y)\,dx$ are continuous, and
$$
\iint_{[a,b]\times[c,d]} f(x,y)\,dA = \int_a^b \left(\int_c^d f(x,y)\,dy\right)dx = \int_c^d \left(\int_a^b f(x,y)\,dx\right)dy.
$$
2. **Change of Variables:** For a $C^1$ diffeomorphism $\Phi : \Omega \to U$ ($\Omega, U \subseteq \mathbb{R}^n$) and continuous integrable $f$ supported compactly inside $U$,
$$
\int_U f(y)\,dy = \int_\Omega f(\Phi(x)) \, |\det J_\Phi(x)| \, dx.
$$

:::proof

1. Let $P = P_x \times P_y$ with subrectangles $[x_{i-1}, x_i] \times [y_{j-1}, y_j]$. On each $y$-strip $[y_{j-1}, y_j]$ at fixed $x$, let $m_{ij}, M_{ij}$ be the extrema of $f$ on the $(i, j)$ cell. Summing over $j$ gives $\sum_j m_{ij} \Delta y_j \le \int_c^d f(x, y)\,dy \le \sum_j M_{ij} \Delta y_j$ for every $x \in [x_{i-1}, x_i]$, hence
$$
L(f, P) = \sum_{i,j} m_{ij} \Delta x_i \Delta y_j \le \int_a^b G(x)\,dx \le \sum_{i,j} M_{ij} \Delta x_i \Delta y_j = U(f, P).
$$
Notice $G$ is continuous because $|G(x') - G(x)| \le (d - c)\sup_y |f(x', y) - f(x, y)| \to 0$ by uniform continuity of $f$. Taking partitions with $U(f, P) - L(f, P) \to 0$ forces $\int_a^b G(x)\,dx = \iint_Q f\,dA$, and symmetry proves equality with $\int_c^d H(y)\,dy$.
2. Locally around $x_0$, $\Phi(x_0 + h) = \Phi(x_0) + J_\Phi(x_0) h + o(\|h\|)$. Since a linear map $T : \mathbb{R}^n \to \mathbb{R}^n$ decomposes into elementary row operations (L129–L130) that scale parallelotope volume by $|\det T|$ (shears preserve volume, row swaps preserve volume, and scaling one axis by $c$ scales volume by $|c|$), a small cube $C$ centered at $x_0$ of volume $\operatorname{vol}(C)$ maps to a region whose volume satisfies $\operatorname{vol}(\Phi(C)) = (|\det J_\Phi(x_0)| + o(1)) \operatorname{vol}(C)$. Summing Riemann sums over a fine grid covering $\operatorname{supp}(f \circ \Phi)$ and taking limits yields the integral identity. $\square$

:::

:::`,
      example: String.raw`### Evaluating the Gaussian integral via squaring and polar coordinates

To evaluate $I = \int_{-\infty}^\infty e^{-x^2}\,dx$, first bound $I_R = \int_{-R}^R e^{-x^2}\,dx$: since $e^{-x^2} \le e^{-|x|}$ for $|x| \ge 1$, the improper integral converges. For any $R > 0$, Fubini on the square $[-R, R]^2$ gives
$$
I_R^2 = \left(\int_{-R}^R e^{-x^2}\,dx\right)\left(\int_{-R}^R e^{-y^2}\,dy\right) = \iint_{[-R,R]^2} e^{-(x^2 + y^2)}\,dx\,dy.
$$
Let $D_r = \{(x, y) : x^2 + y^2 \le r^2\}$ be the closed disk of radius $r$. Because $e^{-(x^2+y^2)} > 0$ and $D_R \subset [-R, R]^2 \subset D_{\sqrt{2}R}$, monotonicity yields $\iint_{D_R} e^{-(x^2+y^2)} dA \le I_R^2 \le \iint_{D_{\sqrt{2}R}} e^{-(x^2+y^2)} dA$. Changing to polar coordinates $(x, y) = (r\cos\theta, r\sin\theta)$ with Jacobian $|\det J| = r$:
$$
\iint_{D_a} e^{-(x^2+y^2)}\,dA = \int_0^{2\pi} \int_0^a e^{-r^2} r\,dr\,d\theta = 2\pi \left[-\frac{1}{2}e^{-r^2}\right]_0^a = \pi(1 - e^{-a^2}) \xrightarrow{a \to \infty} \pi.
$$
Squeezing as $R \to \infty$ gives $I^2 = \pi$, and since $e^{-x^2} > 0$, $I = \sqrt{\pi}$.`,
      exercise: String.raw`Complete these three formal proofs on iterated integration, volumes, and Gaussian integrals.

**Exercise 1 — Differentiation Under the Integral Sign (Leibniz Rule).**
Let $f : [a, b] \times [c, d] \to \mathbb{R}$ be continuous with continuous partial derivative $\frac{\partial f}{\partial t}$ on $[a, b] \times [c, d]$, and define $F(t) = \int_c^d f(t, x)\,dx$. Prove carefully from Fubini's theorem and the Fundamental Theorem of Calculus (L136) that $F$ is $C^1([a, b])$ and $F'(t) = \int_c^d \frac{\partial f}{\partial t}(t, x)\,dx$.

:::hint
Integrate $g(t) = \int_c^d \frac{\partial f}{\partial t}(t, x)\,dx$ from $a$ to $s$, swap the integrals using Fubini's theorem, apply FTC to $\int_a^s \frac{\partial f}{\partial t}(t, x)\,dt$, and differentiate with respect to $s$.
:::

:::solution
**Formal Proof.**
Since $\frac{\partial f}{\partial t}$ is continuous on $[a, b] \times [c, d]$, Fubini's theorem tells us $g(t) = \int_c^d \frac{\partial f}{\partial t}(t, x)\,dx$ is continuous on $[a, b]$, and for any $s \in [a, b]$:
$$
\int_a^s g(t)\,dt = \int_a^s \left(\int_c^d \frac{\partial f}{\partial t}(t, x)\,dx\right)dt = \int_c^d \left(\int_a^s \frac{\partial f}{\partial t}(t, x)\,dt\right)dx.
$$
By the Fundamental Theorem of Calculus (L136) applied in $t$ at each fixed $x$, $\int_a^s \frac{\partial f}{\partial t}(t, x)\,dt = f(s, x) - f(a, x)$. Hence
$$
\int_a^s g(t)\,dt = \int_c^d f(s, x)\,dx - \int_c^d f(a, x)\,dx = F(s) - F(a).
$$
Since $g$ is continuous, the Fundamental Theorem of Calculus in $s$ yields $F'(s) = g(s) = \int_c^d \frac{\partial f}{\partial t}(s, x)\,dx$ for all $s \in [a, b]$. $\square$
:::

**Exercise 2 — Linear Substitution Formula for Multivariable Gaussian Integrals.**
Let $A \in \mathbb{R}^{n \times n}$ be symmetric positive definite ($x^T A x > 0$ for all $x \ne 0$). Using the spectral factorization $A = Q \Lambda Q^T$ (or $A^{1/2}$ from symmetric eigenvalues / Cholesky) and the linear change of variables $y = A^{1/2} x$, prove that
$$
\int_{\mathbb{R}^n} e^{-x^T A x}\,dx = \frac{\pi^{n/2}}{\sqrt{\det A}}.
$$

:::hint
Write $A = Q \Lambda Q^T$ with orthogonal $Q$ ($\det Q = \pm 1$) and diagonal $\Lambda = \operatorname{diag}(\lambda_1,\dots,\lambda_n)$, $\lambda_k > 0$. Substitute $u = \Lambda^{1/2} Q^T x$ and compute $\det J$.
:::

:::solution
**Formal Proof.**
By real symmetric positive definiteness, all eigenvalues $\lambda_1, \dots, \lambda_n$ of $A$ are strictly positive and $A = Q \Lambda Q^T$ with $Q^T Q = I_n$ ($|\det Q| = 1$) and $\Lambda = \operatorname{diag}(\lambda_1,\dots,\lambda_n)$ (L131–L130; explicitly $\det A = \det Q \det \Lambda \det Q^T = \prod_{k=1}^n \lambda_k > 0$). Let $\Phi^{-1}(x) = u = \Lambda^{1/2} Q^T x$, which is an invertible linear diffeomorphism $\mathbb{R}^n \to \mathbb{R}^n$ with constant Jacobian $J_{\Phi^{-1}} = \Lambda^{1/2} Q^T$, so
$$
|\det J_{\Phi^{-1}}| = \sqrt{\det\Lambda}\,|\det Q^T| = \sqrt{\det A}, \qquad |\det J_\Phi| = \frac{1}{\sqrt{\det A}}.
$$
Furthermore, $\|u\|^2 = x^T Q \Lambda^{1/2} \Lambda^{1/2} Q^T x = x^T A x = \sum_{k=1}^n u_k^2$. Changing variables (with $f_R$ over $[-R, R]^n$ and taking $R \to \infty$ as in the 1D Gaussian proof) and applying Fubini across the $n$ independent coordinates yields
$$
\int_{\mathbb{R}^n} e^{-x^T A x}\,dx = \frac{1}{\sqrt{\det A}} \int_{\mathbb{R}^n} \prod_{k=1}^n e^{-u_k^2}\,du = \frac{1}{\sqrt{\det A}} \prod_{k=1}^n \left(\int_{-\infty}^\infty e^{-u_k^2}\,du_k\right) = \frac{\pi^{n/2}}{\sqrt{\det A}}. \quad \square
$$
:::

**Exercise 3 — Necessity of Continuity/Integrability in Fubini.**
Consider $f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$ on $[0, 1] \times [0, 1]$ (with $f(0, 0) = 0$). Compute $\int_0^1 \left(\int_0^1 f(x, y)\,dy\right)dx$ and $\int_0^1 \left(\int_0^1 f(x, y)\,dx\right)dy$ and explain rigorously why they differ without contradicting Fubini's theorem.

:::hint
Notice $\frac{\partial}{\partial y}\left(\frac{y}{x^2+y^2}\right) = \frac{x^2 - y^2}{(x^2+y^2)^2}$. Use FTC for $x > 0$, then integrate with respect to $x$, and use antisymmetry $f(y, x) = -f(x, y)$.
:::

:::solution
**Formal Proof.**
Observe that for $x > 0$, $\frac{\partial}{\partial y}\left(\frac{y}{x^2+y^2}\right) = \frac{(x^2+y^2) - 2y^2}{(x^2+y^2)^2} = \frac{x^2 - y^2}{(x^2+y^2)^2} = f(x, y)$. Thus by the Fundamental Theorem of Calculus (L136), for every $x \in (0, 1]$:
$$
\int_0^1 f(x, y)\,dy = \left[\frac{y}{x^2+y^2}\right]_{y=0}^{1} = \frac{1}{x^2 + 1}.
$$
Since changing the single value at $x = 0$ does not alter the outer integral,
$$
\int_0^1 \left(\int_0^1 f(x, y)\,dy\right)dx = \int_0^1 \frac{dx}{x^2 + 1} = \left[\arctan x\right]_0^1 = \frac{\pi}{4}.
$$
By antisymmetry $f(y, x) = -f(x, y)$, swapping the roles of $x$ and $y$ yields
$$
\int_0^1 \left(\int_0^1 f(x, y)\,dx\right)dy = -\frac{\pi}{4}.
$$
Since $\pi/4 \ne -\pi/4$, the iterated integrals disagree. This does not contradict Fubini's theorem because $f$ is unbounded near $(0, 0)$ ($f(x, 0) = 1/x^2 \to +\infty$, so $\iint_{[0,1]^2} |f|\,dA = \infty$), violating both continuity on $[0, 1]^2$ and absolute integrability. $\square$
:::`,
      reflectionPrompts: [
        'Why does the absolute value |det J_Phi| appear instead of signed det J_Phi in change of variables?',
        'How does Exercise 2 connect quadratic forms in linear algebra directly to normalization constants in Gaussian probability densities?'
      ]
    },
    {
      id: 'L140-odes-matrix-exponentials',
      title: 'Ordinary Differential Equations, Existence–Uniqueness, and Matrix Exponentials',
      question: 'Why does a smooth ODE have a unique trajectory, and how does exp(tA) solve linear systems?',
      prerequisites: [
        'L137-infinite-series-taylor-theorem',
        'L131-spectral-theorem-hermitian',
        'L138-multivariable-gradients-jacobians'
      ],
      durationMinutes: 60,
      reference: TESCHL_ODE,
      formula: {
        name: 'Linear ODE solution and variation of parameters',
        expression: String.raw`x(t) = e^{tA} x_0 + \int_0^t e^{(t-s)A} b(s)\,ds,\qquad e^{tA} = \sum_{k=0}^\infty \frac{t^k}{k!} A^k`,
        context: 'Exact initial-value solution for dx/dt = Ax + b(t) with x(0) = x_0'
      },
      extraFormulas: [
        {
          formulaName: 'Grönwall inequality',
          expression: String.raw`u(t) \le \alpha + L \int_0^t u(s)\,ds \implies u(t) \le \alpha e^{Lt}`,
          source: TESCHL_ODE.title,
          theoremOrEquation: 'Lemma 2.7: Exponential separation bound and uniqueness of ODE solutions'
        }
      ],
      overview:
        "Differential equations turn infinitesimal rules $x'(t) = F(t, x(t))$ into trajectories over time. Grönwall’s inequality proves uniqueness for Lipschitz vector fields, Picard iteration constructs solutions locally, and the matrix exponential $e^{tA} = \\sum t^k A^k / k!$ solves every linear system in closed form.",
      theory: String.raw`### Initial-value problems, integral equivalence, and Grönwall's inequality

Consider the autonomous or non-autonomous initial-value problem (IVP) for $x : [t_0 - \delta, t_0 + \delta] \to \mathbb{R}^n$:
$$
x'(t) = F(t, x(t)), \qquad x(t_0) = x_0.
$$

:::definition Lipschitz Continuity and Matrix Exponential

1. A function $F : [a, b] \times D \to \mathbb{R}^n$ is **$L$-Lipschitz in $x$** if $\|F(t, x) - F(t, y)\| \le L \|x - y\|$ for all $t \in [a, b]$ and $x, y \in D$.
2. For any square matrix $A \in \mathbb{C}^{n \times n}$, define the **matrix exponential** by the norm-convergent power series
$$
\exp(A) = e^A = \sum_{k=0}^\infty \frac{A^k}{k!}.
$$

:::

By the Fundamental Theorem of Calculus (L136), a continuous function $x(t)$ is a $C^1$ solution of the IVP iff it satisfies the **Volterra integral equation** $x(t) = x_0 + \int_{t_0}^t F(s, x(s))\,ds$.

:::lemma Grönwall's Inequality and Uniqueness of Lipschitz IVPs

1. **Grönwall's Inequality:** If $u, \beta : [0, T] \to [0, \infty)$ are continuous, $\alpha \ge 0$, and $u(t) \le \alpha + \int_0^t \beta(s) u(s)\,ds$ for all $t \in [0, T]$, then $u(t) \le \alpha \exp\left(\int_0^t \beta(s)\,ds\right)$.
2. **Uniqueness:** If $F$ is continuous and $L$-Lipschitz in $x$, then at most one $C^1$ solution exists on $[t_0, t_0 + T]$ with $x(t_0) = x_0$.

:::proof

1. First suppose $\alpha > 0$, and set $W(t) = \alpha + \int_0^t \beta(s) u(s)\,ds \ge \alpha > 0$. By FTC, $W'(t) = \beta(t) u(t) \le \beta(t) W(t)$. Multiplying by the integrating factor $E(t) = \exp\left(-\int_0^t \beta(s)\,ds\right) > 0$ gives
$$
\frac{d}{dt}\left(W(t) E(t)\right) = (W'(t) - \beta(t) W(t)) E(t) \le 0.
$$
Hence $W(t) E(t) \le W(0) E(0) = \alpha$, so $u(t) \le W(t) \le \alpha \exp\left(\int_0^t \beta(s)\,ds\right)$. For $\alpha = 0$, apply this to $\alpha_\varepsilon = \varepsilon > 0$ and let $\varepsilon \to 0^+$ to obtain $u(t) = 0$.
2. Suppose $x(t)$ and $y(t)$ both solve the IVP. Set $u(t) = \|x(t) - y(t)\|$. Subtracting their Volterra integral equations and using the triangle inequality for integrals gives
$$
u(t) = \left\|\int_{t_0}^t (F(s, x(s)) - F(s, y(s)))\,ds\right\| \le L \int_{t_0}^t u(s)\,ds.
$$
Applying Part 1 with $\alpha = 0$ forces $u(t) \equiv 0$, so $x(t) = y(t)$. $\square$

:::

:::

:::theorem Properties of the Matrix Exponential and Spectral Linear Flows

1. For every $A \in \mathbb{C}^{n \times n}$, the series $\sum_{k=0}^\infty \frac{(tA)^k}{k!}$ converges uniformly on compact $t$-intervals, satisfies $\frac{d}{dt} e^{tA} = A e^{tA} = e^{tA} A$, and whenever $AB = BA$, satisfies $e^{A+B} = e^A e^B$; in particular, $(e^{tA})^{-1} = e^{-tA}$.
2. Thus $x(t) = e^{tA} x_0$ is the unique solution to $x'(t) = Ax(t),\, x(0) = x_0$.
3. If $A$ is Hermitian ($A^* = A$) with orthonormal eigenbasis $(v_j)$ and real eigenvalues $\lambda_j$ (L131), then $e^{tA} x_0 = \sum_{j=1}^n e^{t \lambda_j} \langle v_j, x_0\rangle v_j$.

:::proof

1. Using the Frobenius norm $\|X\|_F = \sqrt{\sum_{i,j} |X_{ij}|^2}$ (which is submultiplicative: $\|XY\|_F \le \|X\|_F \|Y\|_F$ by Cauchy–Schwarz across matrix rows/columns), we have $\|t^k A^k / k!\|_F \le \frac{|t|^k \|A\|_F^k}{k!}$. By the Weierstrass $M$-test (L137), each $(i, j)$ entry series and its termwise $t$-derivative converge uniformly on $[-T, T]$. Differentiating termwise gives $\frac{d}{dt} e^{tA} = \sum_{k=1}^\infty \frac{k t^{k-1}}{k!} A^k = A \sum_{m=0}^\infty \frac{t^m A^m}{m!} = A e^{tA} = e^{tA} A$. When $AB = BA$, the binomial identity applies term-by-term inside absolutely convergent Cauchy products: $\sum_{k=0}^\infty \frac{(A+B)^k}{k!} = \sum_{p,q \ge 0} \frac{A^p B^q}{p! q!} = e^A e^B$. Setting $B = -A$ yields $e^A e^{-A} = e^0 = I$.
2. Direct differentiation gives $x'(t) = A e^{tA} x_0 = A x(t)$ and $x(0) = I x_0 = x_0$; since $F(t, x) = Ax$ is $\|A\|_F$-Lipschitz globally, uniqueness follows from Grönwall.
3. Since $A^k v_j = \lambda_j^k v_j$ by induction (L71), $e^{tA} v_j = \left(\sum_{k=0}^\infty \frac{(t\lambda_j)^k}{k!}\right) v_j = e^{t\lambda_j} v_j$; expanding $x_0 = \sum_j \langle v_j, x_0\rangle v_j$ by L131 yields the formula. $\square$

:::

:::`,
      example: String.raw`### Exact rotation matrix via matrix exponential

Let $A = \begin{pmatrix} 0 & -\omega \\ \omega & 0 \end{pmatrix}$ ($\omega \in \mathbb{R}$), representing the harmonic oscillator system $x' = -\omega y$, $y' = \omega x$. Compute $A^2 = -\omega^2 I$, $A^3 = -\omega^2 A$, $A^4 = \omega^4 I$. Grouping even and odd powers of the power series $e^{tA}$ yields
$$
e^{tA} = \left(\sum_{m=0}^\infty \frac{(-1)^m (\omega t)^{2m}}{(2m)!}\right) I + \frac{1}{\omega}\left(\sum_{m=0}^\infty \frac{(-1)^m (\omega t)^{2m+1}}{(2m+1)!}\right) A = \begin{pmatrix} \cos(\omega t) & -\sin(\omega t) \\ \sin(\omega t) & \cos(\omega t) \end{pmatrix}.
$$
Every trajectory traces a circle of constant radius $\|x(t)\| = \|x_0\|$, reflecting skew-symmetry $A^T = -A$ (norm preservation).`,
      exercise: String.raw`Prove the following three core theorems for ordinary differential equations and matrix exponentials.

**Exercise 1 — Failure of Uniqueness Without Lipschitz Continuity.**
Consider $x'(t) = 3 x(t)^{2/3}$ with $x(0) = 0$. Prove that for every $c \ge 0$, the piecewise function $x_c(t) = 0$ for $t \le c$ and $x_c(t) = (t - c)^3$ for $t > c$ is a valid $C^1(\mathbb{R})$ solution, and identify rigorously which hypothesis of the uniqueness theorem fails at $x = 0$.

:::hint
Check differentiability at $t = c$ using left and right difference quotients, and evaluate $\frac{|F(x) - F(0)|}{|x - 0|}$ as $x \to 0$.
:::

:::solution
**Formal Proof.**
For $t < c$, $x_c(t) = 0$ so $x_c'(t) = 0 = 3(0)^{2/3}$. For $t > c$, $x_c'(t) = 3(t-c)^2 = 3((t-c)^3)^{2/3} = 3 x_c(t)^{2/3}$. At $t = c$, the left derivative is $\lim_{h \to 0^-} \frac{0 - 0}{h} = 0$ and the right derivative is $\lim_{h \to 0^+} \frac{h^3 - 0}{h} = 0$. Thus $x_c \in C^1(\mathbb{R})$ solves the IVP for every $c \ge 0$ (uncountably many solutions). The theorem fails because $F(x) = 3x^{2/3}$ is *not* locally Lipschitz near $x = 0$: for $x > 0$, $\frac{|F(x) - F(0)|}{|x - 0|} = \frac{3x^{2/3}}{x} = 3 x^{-1/3} \xrightarrow{x \to 0^+} +\infty$, so no Lipschitz constant $L$ exists on any neighborhood of $0$. $\square$
:::

**Exercise 2 — Unitarity and Determinant of Matrix Exponentials.**
(a) Let $A \in \mathbb{C}^{n \times n}$ be skew-Hermitian ($A^* = -A$). Prove carefully that $U(t) = e^{tA}$ is unitary ($U(t)^* U(t) = I$) for every $t \in \mathbb{R}$, hence $\|U(t)v\| = \|v\|$ for all $v \in \mathbb{C}^n$.
(b) Suppose $A$ is diagonalizable, $A = P D P^{-1}$. Prove that $\det(e^A) = e^{\operatorname{tr}(A)}$.

:::hint
In (a), either take the conjugate transpose of the power series termwise (using $A^* = -A$ which commutes with $A$) OR differentiate $g(t) = \|U(t)v\|^2$ with respect to $t$.
:::

:::solution
**Formal Proof.**
(a) Fix $v \in \mathbb{C}^n$ and define $g(t) = \langle U(t)v, U(t)v \rangle = \|U(t)v\|^2$. Differentiating via the product rule and using $U'(t) = A U(t)$ gives
$$
g'(t) = \langle A U(t) v, U(t) v \rangle + \langle U(t) v, A U(t) v \rangle = \langle U(t) v, (A^* + A) U(t) v \rangle = 0,
$$
since $A^* = -A$. Hence $g(t) = g(0) = \|v\|^2$ for all $t \in \mathbb{R}$. Alternatively, taking termwise adjoints gives $(e^{tA})^* = \sum_{k=0}^\infty \frac{t^k (A^*)^k}{k!} = e^{-tA} = (e^{tA})^{-1}$, so $U(t)$ is unitary.

(b) Because $(P D P^{-1})^k = P D^k P^{-1}$ for every $k \ge 0$, continuity of conjugation gives $e^{P D P^{-1}} = P e^D P^{-1}$. Since $D = \operatorname{diag}(\lambda_1,\dots,\lambda_n)$, $e^D = \operatorname{diag}(e^{\lambda_1},\dots,e^{\lambda_n})$, so using $\det(P X P^{-1}) = \det(X)$ and cyclic invariance $\operatorname{tr}(P D P^{-1}) = \operatorname{tr}(D)$ (L130):
$$
\det(e^A) = \det(e^D) = \prod_{j=1}^n e^{\lambda_j} = \exp\left(\sum_{j=1}^n \lambda_j\right) = e^{\operatorname{tr}(D)} = e^{\operatorname{tr}(A)}. \quad \square
$$
:::

**Exercise 3 — Duhamel / Variation of Parameters Formula.**
Let $A \in \mathbb{R}^{n \times n}$ and let $b : \mathbb{R} \to \mathbb{R}^n$ be continuous. Prove that $x(t) = e^{tA} x_0 + \int_0^t e^{(t-s)A} b(s)\,ds$ satisfies $x(0) = x_0$ and $x'(t) = A x(t) + b(t)$ for all $t \in \mathbb{R}$.

:::hint
Factor $e^{(t-s)A} = e^{tA} e^{-sA}$ out of the integral before applying the product rule and the Fundamental Theorem of Calculus (L136).
:::

:::solution
**Formal Proof.**
Evaluating at $t = 0$ immediately gives $x(0) = I x_0 + 0 = x_0$. Because $tA$ and $-sA$ commute, $e^{(t-s)A} = e^{tA} e^{-sA}$ by Theorem 1, and factoring the $s$-independent matrix $e^{tA}$ outside the integral gives
$$
x(t) = e^{tA} \left(x_0 + \int_0^t e^{-sA} b(s)\,ds\right).
$$
Define $y(t) = x_0 + \int_0^t e^{-sA} b(s)\,ds$. Since $s \mapsto e^{-sA} b(s)$ is continuous, the Fundamental Theorem of Calculus (L136) gives $y'(t) = e^{-tA} b(t)$. Differentiating $x(t) = e^{tA} y(t)$ by the product rule yields
$$
x'(t) = \left(\frac{d}{dt} e^{tA}\right) y(t) + e^{tA} y'(t) = A e^{tA} y(t) + e^{tA} e^{-tA} b(t) = A x(t) + b(t). \quad \square
$$
:::`,
      reflectionPrompts: [
        'In Exercise 2, why is skew-Hermiticity (A* = -A) equivalent to norm conservation for unitary time evolution?',
        'Why can e^{A+B} fail to equal e^A e^B when AB != BA, and how does the Baker–Campbell–Hausdorff formula measure the commutator obstruction?'
      ]
    }
  ]
);
