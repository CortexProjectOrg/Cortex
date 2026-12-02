export const EDITION_EIGHT_BATCH_08: Record<string, { theory: string }> = {
  'L85-floating-point-cancellation': {
    theory: String.raw`### Track the rounded inputs to a subtraction

Floating-point numbers represent real quantities across a bounded exponent range with fixed significand precision, so spacing between adjacent representable values grows proportionally with magnitude.

:::definition Unit Roundoff, Rounding Model, and Catastrophic Cancellation

Under round-to-nearest IEEE arithmetic without overflow or underflow, any real arithmetic result $z \neq 0$ produces a stored value obeying

$$
\operatorname{fl}(z) = z(1 + \delta), \qquad |\delta| \le u,
$$

where $u$ is the **unit roundoff** ($u = 2^{-53} \approx 1.11 \times 10^{-16}$ in IEEE binary64). Suppose stored inputs $\widehat{a} = a + \Delta a$ and $\widehat{b} = b + \Delta b$ already carry input errors $\Delta a, \Delta b$. When $a \approx b$ ($|a - b| \ll |a| + |b|$), **catastrophic cancellation** occurs in $\widehat{a} - \widehat{b}$ because leading matching digits cancel, exposing the amplified relative error of $\Delta a - \Delta b$.

:::

:::theorem Relative Error Amplification Under Pre-Rounded Subtraction

Let $\widehat{a} = a + \Delta a$ and $\widehat{b} = b + \Delta b$ with $a \neq b$, and let the final floating-point subtraction round as $\widehat{d} = \operatorname{fl}(\widehat{a} - \widehat{b}) = (\widehat{a} - \widehat{b})(1 + \delta)$ with $|\delta| \le u$. Then the relative forward error satisfies

$$
\frac{|\widehat{d} - (a - b)|}{|a - b|} \le |\delta| + (1 + u)\frac{|\Delta a| + |\Delta b|}{|a - b|}.
$$

In particular, if $|\Delta a| \le u|a|$ and $|\Delta b| \le u|b|$, relative error can reach $u\left(1 + (1 + u)\frac{|a| + |b|}{|a - b|}\right)$, and even an exact final subtraction ($\delta = 0$) cannot recover digits previously lost in $\Delta a$ or $\Delta b$.

:::proof

Substitute $\widehat{a} = a + \Delta a$ and $\widehat{b} = b + \Delta b$ into $\widehat{d} = (\widehat{a} - \widehat{b})(1 + \delta)$:

$$
\widehat{d} - (a - b) = \bigl((a - b) + (\Delta a - \Delta b)\bigr)(1 + \delta) - (a - b) = \delta(a - b) + (1 + \delta)(\Delta a - \Delta b).
$$

Dividing both sides by $|a - b| > 0$ and applying the triangle inequality along with $|\delta| \le u$ (so $|1 + \delta| \le 1 + u$) and $|\Delta a - \Delta b| \le |\Delta a| + |\Delta b|$ gives

$$
\frac{|\widehat{d} - (a - b)|}{|a - b|} \le |\delta| + |1 + \delta|\frac{|\Delta a - \Delta b|}{|a - b|} \le |\delta| + (1 + u)\frac{|\Delta a| + |\Delta b|}{|a - b|}.
$$

When $|\Delta a| \le u|a|$ and $|\Delta b| \le u|b|$ with $a \approx b$, the factor $\frac{|a| + |b|}{|a - b|} \gg 1$ magnifies the original relative perturbation $u$ inversely with the gap $|a - b|$. Setting $\delta = 0$ leaves $\frac{|\Delta a - \Delta b|}{|a - b|}$ intact because rounding errors already committed inside $\widehat{a}$ and $\widehat{b}$ remain present in their exact difference. $\square$

:::

:::

### Reformulate before rounding

An algebraically equivalent expression changes the sequence of intermediate rounded operations and can eliminate the cancellation altogether. For $\sqrt{1 + x} - 1$ ($x \ge -1$), direct evaluation loses digits when $|x| \ll 1$ because $1 + x$ rounds toward $1$, whereas multiplying numerator and denominator by the positive conjugate $\sqrt{1 + x} + 1$ yields $\frac{x}{\sqrt{1 + x} + 1}$.

:::theorem Conditioning Preservation via Conjugate Rationalization

For all real $x \in [-1, \infty) \setminus \{0\}$,

$$
\sqrt{1 + x} - 1 = \frac{x}{\sqrt{1 + x} + 1}.
$$

Under standard round-to-nearest arithmetic with unit roundoff $u < 10^{-2}$ on $|x| \le \frac{1}{2}$:
1. If $|x| < u / 2$ (for IEEE binary floating point around $1$), the direct evaluation $\operatorname{fl}(\sqrt{\operatorname{fl}(1 + x)} - 1)$ evaluates $\operatorname{fl}(1 + x) = 1$ and returns $0$ with $100\%$ relative error.
2. The rationalized evaluation $\widehat{f}_{\mathrm{rat}}(x) = \operatorname{fl}\!\left(x / \operatorname{fl}\!\left(\operatorname{fl}\!\left(\sqrt{\operatorname{fl}(1 + x)}\right) + 1\right)\right)$ preserves small-$x$ accuracy uniformly with relative error at most $4u + O(u^2)$.

:::proof

Multiplying top and bottom by $\sqrt{1 + x} + 1 \ge 1 > 0$ gives

$$
\sqrt{1 + x} - 1 = \frac{(\sqrt{1 + x} - 1)(\sqrt{1 + x} + 1)}{\sqrt{1 + x} + 1} = \frac{(1 + x) - 1}{\sqrt{1 + x} + 1} = \frac{x}{\sqrt{1 + x} + 1}.
$$

For (1), adjacent binary floating-point numbers on $[1, 2)$ are separated by $2u$, so any $x$ with $|x| < u/2$ (and outside negative sub-spacing below $1$ at $u$) rounds $1 + x$ to $1$, yielding $\sqrt{1} - 1 = 0$, whose relative error $\frac{|0 - f(x)|}{|f(x)|}$ equals $1$ ($100\%$).

For (2), trace each rounded step for $|x| \le \frac{1}{2}$ using $(1 + \delta_k)$ ($|\delta_k| \le u$):
- Step 1: $\widehat{a} = (1 + x)(1 + \delta_1) \ge \frac{1}{2}(1 - u) > 0$.
- Step 2: $\widehat{s} = \sqrt{\widehat{a}}(1 + \delta_2) = \sqrt{1 + x}\sqrt{1 + \delta_1}(1 + \delta_2)$. Since $(1 - |\delta_1|) \le 1 + \delta_1 \le (1 + |\delta_1|)$ and $(1 - t)^2 \le 1 - t$ while $(1 + t)^2 \ge 1 + t$ on $[0, 1]$, we have $|\sqrt{1 + \delta_1} - 1| \le |\delta_1| \le u$, so $\widehat{s} = \sqrt{1 + x}(1 + \eta_2)$ with $|\eta_2| \le 2u + u^2$.
- Step 3: Because both $\widehat{s} > 0$ and $1 > 0$ carry the same sign, adding them incurs zero cancellation:
  $$
  \widehat{d} = (\widehat{s} + 1)(1 + \delta_3) = (\sqrt{1 + x} + 1)(1 + \eta_3)(1 + \delta_3),
  $$
  where $\left|\frac{\widehat{s} + 1}{\sqrt{1+x}+1} - 1\right| = \frac{\sqrt{1+x}}{\sqrt{1+x}+1}|\eta_2| \le |\eta_2| \le 2u + u^2$.
- Step 4: Dividing $x$ by $\widehat{d}$ gives $\widehat{f}_{\mathrm{rat}}(x) = \frac{x}{\sqrt{1+x}+1} \cdot \frac{1 + \delta_4}{(1 + \eta_3)(1 + \delta_3)} = \bigl(\sqrt{1+x} - 1\bigr)\bigl(1 + O(u)\bigr)$ with relative error bounded by $|\delta_4| + |\delta_3| + |\eta_2| + O(u^2) \le 4u + O(u^2)$, valid even as $x \to 0$ (whereas near $x = -1$, evaluating $1+x$ itself still suffers input cancellation if $x$ enters close to $-1$). $\square$

:::

:::`
  },

  'L86-conditioning-linear-solves': {
    theory: String.raw`### Separate problem sensitivity from solver behavior

For an invertible linear system $Ax = b$ ($b \neq 0$), a computed vector $\widehat{x}$ has **residual** $r = b - A\widehat{x}$. Even an arbitrarily tiny residual can hide a large error $x - \widehat{x}$ when the operator $A$ amplifies perturbations along poorly scaled directions.

:::definition Induced Matrix Norm, Condition Number, and Relative Forward Error

Fix a vector norm $\|\cdot\|$ on $\mathbb{C}^n$ (in particular the Euclidean norm $\|v\|_2 = \sqrt{v^\ast v}$ from L09). For $A \in \mathbb{C}^{n \times n}$, its **induced matrix norm** is $\|A\| = \max_{v \neq 0} \frac{\|Av\|}{\|v\|}$. When $A$ is nonsingular, its **condition number** is $\kappa(A) = \|A\|\,\|A^{-1}\|$. For exact solution $x = A^{-1}b$ ($b \neq 0$) and candidate $\widehat{x}$, define the **residual** $r = b - A\widehat{x}$ and **relative forward error** $\frac{\|\widehat{x} - x\|}{\|x\|}$.

:::

:::theorem Backward-Perturbed Problem, Forward-Error Bound, and Spectral Condition Formula

Let $A \in \mathbb{C}^{n \times n}$ be invertible and $b \in \mathbb{C}^n \setminus \{0\}$, with $Ax = b$ and residual $r = b - A\widehat{x}$. Then:
1. **Backward Residual Identity:** $A\widehat{x} = b - r$ and $x - \widehat{x} = A^{-1} r$.
2. **Relative Forward-Error Bound:**
   $$
   \frac{\|\widehat{x} - x\|}{\|x\|} \le \kappa(A)\frac{\|r\|}{\|b\|}.
   $$
3. **Euclidean Singular-Value Characterization:** For the induced $2$-norm, $\kappa_2(A) = \frac{\sigma_1}{\sigma_n} = \sqrt{\frac{\lambda_{\max}(A^\ast A)}{\lambda_{\min}(A^\ast A)}}$, where $\sigma_1 \ge \dots \ge \sigma_n > 0$ are the square roots of the eigenvalues of Hermitian positive definite $A^\ast A$.

:::proof

For (1), rearranging $r = b - A\widehat{x}$ immediately gives $A\widehat{x} = b - r$. Subtracting $A\widehat{x} = b - r$ from $Ax = b$ gives $A(x - \widehat{x}) = r$, and multiplying on the left by $A^{-1}$ yields $x - \widehat{x} = A^{-1}r$.

For (2), by definition of the induced matrix norm, $\|Mv\| \le \|M\|\,\|v\|$ for every matrix $M$ and vector $v$. Applying this to $x - \widehat{x} = A^{-1} r$ gives $\|\widehat{x} - x\| \le \|A^{-1}\|\,\|r\|$, while applying it to $b = Ax$ gives $\|b\| \le \|A\|\,\|x\|$, hence $\frac{1}{\|x\|} \le \frac{\|A\|}{\|b\|}$ since $b \neq 0$ forces $\|x\| > 0$. Multiplying these two inequalities produces

$$
\frac{\|\widehat{x} - x\|}{\|x\|} \le \|A^{-1}\|\,\|r\| \cdot \frac{\|A\|}{\|b\|} = \kappa(A)\frac{\|r\|}{\|b\|}.
$$

For (3), note that $A^\ast A$ is Hermitian and positive definite since $v^\ast (A^\ast A) v = \|Av\|_2^2 > 0$ for all $v \neq 0$ (invertible $A$). By the spectral theorem (L09), choose an orthonormal eigenbasis $\{v_1, \dots, v_n\}$ of $A^\ast A$ with eigenvalues $\sigma_1^2 \ge \dots \ge \sigma_n^2 > 0$. Expanding any $v = \sum_{j=1}^n c_j v_j$ ($\|v\|_2^2 = \sum_j |c_j|^2$) gives

$$
\|Av\|_2^2 = v^\ast A^\ast A v = \sum_{j=1}^n \sigma_j^2 |c_j|^2 \le \sigma_1^2 \|v\|_2^2,
$$

with equality at $v = v_1$, so $\|A\|_2 = \sigma_1$. Moreover $(A^{-1})^\ast (A^{-1}) = (A A^\ast)^{-1}$ shares the same eigenvalues as $(A^\ast A)^{-1}$ (since $A^{-1} (A^\ast)^{-1} = A^{-1}(A^{-1})^\ast$, or directly from $\min_{\|v\|_2=1}\|Av\|_2 = \sigma_n$ attained at $v = v_n$): setting $w = A v$ gives $\|A^{-1}\|_2 = \max_{w \neq 0} \frac{\|A^{-1} w\|_2}{\|w\|_2} = \max_{v \neq 0} \frac{\|v\|_2}{\|Av\|_2} = \frac{1}{\min_{\|v\|_2=1} \|Av\|_2} = \frac{1}{\sigma_n}$. Thus $\kappa_2(A) = \|A\|_2 \|A^{-1}\|_2 = \sigma_1 / \sigma_n$. $\square$

:::

:::

### Avoid unnecessary amplification during elimination

Assess stability separately from $\kappa(A)$: partial pivoting controls arithmetic multipliers without changing the intrinsic sensitivity of the problem. At elimination step $k$ of Gaussian elimination, searching rows $k, \dots, n$ in column $k$ swaps a largest-magnitude entry into pivot row $k$ before forming multipliers.

:::theorem Multiplier Bound and Element Growth Under Partial Pivoting

In Gaussian elimination on an invertible $n \times n$ matrix $A^{(1)} = A$ with partial pivoting (selecting row $p \ge k$ maximizing $|A_{pk}^{(k)}|$ and swapping rows $p$ and $k$ at step $k \in \{1, \dots, n - 1\}$):
1. Every elimination multiplier satisfies $|m_{ik}| = \left|\frac{A_{ik}^{(k)}}{A_{kk}^{(k)}}\right| \le 1$ for all $i > k$.
2. Every active matrix entry at step $k$ satisfies $|A_{ij}^{(k)}| \le 2^{k-1} \max_{a,b} |A_{ab}|$.

:::proof

Because $A$ is nonsingular, at step $k$ the pivot subcolumn $(A_{kk}^{(k)}, \dots, A_{nk}^{(k)})^{\mathsf{T}}$ cannot be identically zero (otherwise the first $k$ columns would be linearly dependent after invertible row operations). Swapping row $p \in \arg\max_{i \ge k} |A_{ik}^{(k)}|$ into row $k$ guarantees $|A_{kk}^{(k)}| \ge |A_{ik}^{(k)}|$ and $A_{kk}^{(k)} \neq 0$ for all $i > k$, so $|m_{ik}| = |A_{ik}^{(k)} / A_{kk}^{(k)}| \le 1$, proving (1).

For (2), induct on $k = 1, \dots, n$. Base case $k = 1$ holds trivially with $2^0 = 1$. Assuming $|A_{ij}^{(k)}| \le 2^{k-1} M$ where $M = \max_{a,b} |A_{ab}|$, row swapping merely permutes entries, and the elimination update $A_{ij}^{(k+1)} = A_{ij}^{(k)} - m_{ik} A_{kj}^{(k)}$ obeys

$$
|A_{ij}^{(k+1)}| \le |A_{ij}^{(k)}| + |m_{ik}|\,|A_{kj}^{(k)}| \le 2^{k-1} M + 1 \cdot 2^{k-1} M = 2^k M
$$

for all remaining indices $i, j \ge k + 1$. Thus partial pivoting bounds multipliers uniformly by $1$ and prevents catastrophic single-step pivot blowup, though rare worst-case matrices can still realize exponential element growth. $\square$

:::

:::`
  },

  'L87-least-squares-qr-svd': {
    theory: String.raw`### Project before solving

An overdetermined linear system $Ax \approx b$ ($A \in \mathbb{C}^{m \times n}$, $m \ge n$) rarely has an exact solution; instead we minimize the Euclidean residual $\|Ax - b\|_2$.

:::definition Normal Equations, Thin QR Factorization, and Moore–Penrose Pseudoinverse

1. For full column rank $A \in \mathbb{C}^{m \times n}$, a **thin QR factorization** writes $A = Q R$ with $Q \in \mathbb{C}^{m \times n}$ satisfying $Q^\ast Q = I_n$ and $R \in \mathbb{C}^{n \times n}$ invertible upper triangular.
2. Given the **singular value decomposition** $A = \sum_{j=1}^r \sigma_j u_j v_j^\ast$ ($\sigma_1 \ge \dots \ge \sigma_r > 0$, orthonormal $\{u_j\}_{j=1}^m$ and $\{v_j\}_{j=1}^n$ with $r = \operatorname{rank}(A)$), the **Moore–Penrose pseudoinverse** is $A^+ = \sum_{j=1}^r \sigma_j^{-1} v_j u_j^\ast$.

:::

:::theorem Orthogonal Projection Least-Squares Equivalence and Conditioning Squaring

Let $A \in \mathbb{C}^{m \times n}$ have full column rank $n$. Then:
1. A vector $\widehat{x} \in \mathbb{C}^n$ minimizes $\|Ax - b\|_2$ if and only if the residual $b - A\widehat{x}$ is orthogonal to $\operatorname{im}(A)$, equivalently solving the **normal equations** $A^\ast A \widehat{x} = A^\ast b$.
2. Under a thin QR factorization $A = QR$, $\widehat{x} = R^{-1} Q^\ast b$ solves the unique triangular system $R\widehat{x} = Q^\ast b$.
3. $\kappa_2(A^\ast A) = \kappa_2(A)^2$, whereas $\kappa_2(R) = \kappa_2(A)$.

:::proof

For (1), take any $\widehat{x}, h \in \mathbb{C}^n$ and expand $\|A(\widehat{x} + h) - b\|_2^2$ using the inner product from L09:

$$
\|(A\widehat{x} - b) + Ah\|_2^2 = \|A\widehat{x} - b\|_2^2 + 2\operatorname{Re}\langle A\widehat{x} - b, A h \rangle + \|Ah\|_2^2 = \|A\widehat{x} - b\|_2^2 + 2\operatorname{Re}\langle A^\ast(A\widehat{x} - b), h \rangle + \|Ah\|_2^2.
$$

If $A^\ast(A\widehat{x} - b) = 0$, the middle term vanishes and $\|A(\widehat{x} + h) - b\|_2^2 \ge \|A\widehat{x} - b\|_2^2$ for every $h$, with strict inequality for $h \neq 0$ since full column rank implies $Ah \neq 0$. Conversely, if $v := A^\ast(A\widehat{x} - b) \neq 0$, setting $h = -t v$ with $0 < t < 2\|v\|_2^2 / \|Av\|_2^2$ makes $2\operatorname{Re}\langle v, -tv\rangle + t^2\|Av\|_2^2 < 0$, so $\widehat{x}$ is not a minimizer.

For (2), define the orthogonal projector $P = Q Q^\ast$ onto $\operatorname{im}(Q) = \operatorname{im}(A)$ (noting $P^\ast = P$ and $P^2 = Q(Q^\ast Q)Q^\ast = Q Q^\ast = P$). For any $x \in \mathbb{C}^n$, $Ax - P b = Q(Rx - Q^\ast b) \in \operatorname{im}(P)$ is orthogonal to $(I - P)b$ since $\langle Q w, (I - P)b \rangle = \langle (I - P)Q w, b \rangle = \langle (Q - Q Q^\ast Q)w, b \rangle = 0$. By Pythagoras' theorem,

$$
\|Ax - b\|_2^2 = \|Q(Rx - Q^\ast b)\|_2^2 + \|(I - Q Q^\ast)b\|_2^2 = \|Rx - Q^\ast b\|_2^2 + \|(I - Q Q^\ast)b\|_2^2,
$$

because $\|Q w\|_2^2 = w^\ast Q^\ast Q w = \|w\|_2^2$. Since the second term does not depend on $x$ and $R$ is invertible, the unique minimum occurs at $R\widehat{x} = Q^\ast b$.

For (3), let $A^\ast A$ have eigenvalues $\sigma_1^2 \ge \dots \ge \sigma_n^2 > 0$. By L86, $\kappa_2(A) = \sigma_1 / \sigma_n$. Because $A^\ast A$ is Hermitian positive definite, $\lambda_{\max}(A^\ast A) = \sigma_1^2$ and $\lambda_{\min}(A^\ast A) = \sigma_n^2$, so $\kappa_2(A^\ast A) = \|A^\ast A\|_2 \|(A^\ast A)^{-1}\|_2 = \sigma_1^2 / \sigma_n^2 = \kappa_2(A)^2$. Meanwhile $R^\ast R = R^\ast Q^\ast Q R = A^\ast A$, so $R$ and $A$ share the exact same singular values $\sigma_1, \dots, \sigma_n$ and hence $\kappa_2(R) = \sigma_1 / \sigma_n = \kappa_2(A)$. $\square$

:::

:::

### Inspect weakly constrained directions

When columns of $A$ are nearly collinear or rank-deficient, Householder QR exposes triangular scaling, while SVD decomposes both fit error and minimum-norm parameter sensitivity coordinate by coordinate.

:::theorem SVD Minimum-Norm Solution and Perturbation Sensitivity

For any $A \in \mathbb{C}^{m \times n}$ of rank $r \le \min(m, n)$ with SVD $A = \sum_{j=1}^r \sigma_j u_j v_j^\ast$, the pseudoinverse vector $\widehat{x}_{\mathrm{LS}} = A^+ b = \sum_{j=1}^r \frac{u_j^\ast b}{\sigma_j} v_j$ solves $\min_x \|Ax - b\|_2$, has strictly minimum Euclidean norm $\|\widehat{x}_{\mathrm{LS}}\|_2$ among all least-squares minimizers, and satisfies sensitivity $\Delta x = \sum_{j=1}^r \frac{u_j^\ast \Delta b}{\sigma_j} v_j$ to right-hand-side perturbations $\Delta b$.

:::proof

Because $A^\ast A$ is Hermitian positive semidefinite (L09), choose an orthonormal eigenbasis $\{v_1, \dots, v_n\}$ of $\mathbb{C}^n$ with $A^\ast A v_j = \sigma_j^2 v_j$ ($\sigma_1 \ge \dots \ge \sigma_r > 0 = \sigma_{r+1} = \dots = \sigma_n$). For $1 \le j \le r$, define $u_j = A v_j / \sigma_j$; then $\langle u_i, u_j \rangle = \frac{1}{\sigma_i \sigma_j} v_i^\ast (A^\ast A) v_j = \delta_{ij}$, so $\{u_1, \dots, u_r\}$ extends to an orthonormal basis $\{u_1, \dots, u_m\}$ of $\mathbb{C}^m$ with $A v_j = 0$ for $j > r$.

Expanding any $x = \sum_{j=1}^n \alpha_j v_j$ ($\alpha_j = v_j^\ast x$) and $b = \sum_{i=1}^m \beta_i u_i$ ($\beta_i = u_i^\ast b$) in these orthonormal bases gives $Ax - b = \sum_{j=1}^r (\sigma_j \alpha_j - \beta_j) u_j - \sum_{i=r+1}^m \beta_i u_i$. By Parseval's identity (L09),

$$
\|Ax - b\|_2^2 = \sum_{j=1}^r |\sigma_j \alpha_j - \beta_j|^2 + \sum_{i=r+1}^m |\beta_i|^2.
$$

Thus $x$ minimizes $\|Ax - b\|_2$ if and only if $\alpha_j = \beta_j / \sigma_j = (u_j^\ast b)/\sigma_j$ for every $1 \le j \le r$, while $\alpha_{r+1}, \dots, \alpha_n$ can be arbitrary. Since $\|x\|_2^2 = \sum_{j=1}^r |\alpha_j|^2 + \sum_{j=r+1}^n |\alpha_j|^2$, choosing $\alpha_j = 0$ for all $j > r$ uniquely minimizes $\|x\|_2$ among all least-squares minimizers, yielding $\widehat{x}_{\mathrm{LS}} = \sum_{j=1}^r \frac{u_j^\ast b}{\sigma_j} v_j = A^+ b$. By linearity of $A^+$, perturbing $b \mapsto b + \Delta b$ shifts the solution by $\Delta x = A^+ \Delta b = \sum_{j=1}^r \frac{u_j^\ast \Delta b}{\sigma_j} v_j$, showing why small singular values $\sigma_j \ll 1$ amplify noise unless truncated. $\square$

:::

:::`
  },

  'L88-dft-fast-fourier-transform': {
    theory: String.raw`### Separate even and odd samples

For $\omega_N = e^{-2\pi i / N}$, the Discrete Fourier Transform maps $N$ complex signal values to $N$ discrete frequency amplitudes via a symmetric unitary-scaled matrix multiplication whose recursive structure cuts complexity from quadratic to log-linear.

:::definition Discrete Fourier Transform (DFT) and Inverse DFT

Let $N \ge 1$ and $\omega_N = e^{-2\pi i / N}$. Given a vector $x = (x_0, x_1, \dots, x_{N-1})^{\mathsf{T}} \in \mathbb{C}^N$, its **Discrete Fourier Transform** $X = (X_0, \dots, X_{N-1})^{\mathsf{T}}$ and **Inverse DFT** are

$$
X_k = \sum_{j=0}^{N-1} x_j \, \omega_N^{jk} \quad (0 \le k < N), \qquad x_j^{\mathrm{inv}} = \frac{1}{N} \sum_{k=0}^{N-1} X_k \, \omega_N^{-jk} \quad (0 \le j < N).
$$

:::

:::theorem Root-of-Unity Orthogonality and Exact DFT Inversion

For any integers $m, n \in \{0, \dots, N - 1\}$,

$$
\frac{1}{N} \sum_{k=0}^{N-1} \omega_N^{k(m - n)} = \delta_{mn}.
$$

Consequently, the inverse DFT formula recovers the input signal identically ($x_j^{\mathrm{inv}} = x_j$ for all $j$), and the normalized matrix $\frac{1}{\sqrt{N}} F_N$ with $(F_N)_{kj} = \omega_N^{kj}$ is unitary.

:::proof

Let $r = \omega_N^{m - n} = e^{-2\pi i (m - n)/N}$. If $m = n$, then $r = 1$ and $\frac{1}{N}\sum_{k=0}^{N-1} 1^k = \frac{N}{N} = 1$. If $m \neq n$, then $0 < |m - n| < N$, so $\frac{m-n}{N}$ is not an integer and $r \neq 1$. Meanwhile $r^N = e^{-2\pi i (m - n)} = 1$, so the finite geometric series evaluates to

$$
\frac{1}{N} \sum_{k=0}^{N-1} r^k = \frac{1}{N} \cdot \frac{r^N - 1}{r - 1} = \frac{1}{N} \cdot \frac{1 - 1}{r - 1} = 0.
$$

Substituting $X_k = \sum_{\ell=0}^{N-1} x_\ell \omega_N^{\ell k}$ into the inverse DFT and exchanging the finite sums yields

$$
\frac{1}{N} \sum_{k=0}^{N-1} X_k \omega_N^{-jk} = \sum_{\ell=0}^{N-1} x_\ell \left( \frac{1}{N} \sum_{k=0}^{N-1} \omega_N^{k(\ell - j)} \right) = \sum_{\ell=0}^{N-1} x_\ell \, \delta_{\ell j} = x_j.
$$

Setting $V_{kj} = \omega_N^{kj}/\sqrt{N}$ gives $(V^\ast V)_{mn} = \frac{1}{N} \sum_{k=0}^{N-1} \omega_N^{-km} \omega_N^{kn} = \delta_{mn}$, so $V^\ast V = I_N$ and $V$ is a unitary isometry on $\mathbb{C}^N$ with orthonormal columns (L09). $\square$

:::

:::

### Count arithmetic on a fixed-size representation

With $T(1) = \Theta(1)$, splitting a length-$N = 2^m$ sequence into even and odd sub-arrays creates $\log_2 N$ recursion levels doing $\Theta(N)$ butterfly operations per level. Note that unlike classical FFTs writing out all $N$ coefficients in $\Theta(N\log N)$ work, the quantum Fourier transform encodes amplitudes inside a coherent quantum state where extracting every explicit entry is a separate measurement task.

:::theorem Cooley–Tukey Butterfly Identity and $\Theta(N \log N)$ Complexity

Let $N = 2M$ be even, and let $E_k$ and $O_k$ ($0 \le k < M$) be the half-length DFTs of the even samples $e_\ell = x_{2\ell}$ and odd samples $o_\ell = x_{2\ell + 1}$ ($\ell = 0, \dots, M-1$). Then for every $0 \le k < N/2$:

$$
X_k = E_k + \omega_N^k O_k, \qquad X_{k + N/2} = E_k - \omega_N^k O_k.
$$

For $N = 2^m$ ($m \ge 0$), if $T(1) = c_0$ and splitting obeys $T(N) = 2 T(N/2) + d N$ complex arithmetic operations, then $T(N) = (c_0 + d \log_2 N) N = \Theta(N \log N)$.

:::proof

Partition the sum $X_k = \sum_{j=0}^{N-1} x_j \omega_N^{jk}$ into even indices $j = 2\ell$ and odd indices $j = 2\ell + 1$ ($\ell = 0, \dots, M - 1$, where $M = N/2$). Using $\omega_N^2 = e^{-4\pi i / N} = e^{-2\pi i / M} = \omega_M$,

$$
X_k = \sum_{\ell=0}^{M-1} x_{2\ell} \omega_N^{2\ell k} + \omega_N^k \sum_{\ell=0}^{M-1} x_{2\ell+1} \omega_N^{2\ell k} = \sum_{\ell=0}^{M-1} e_\ell \omega_M^{\ell k} + \omega_N^k \sum_{\ell=0}^{M-1} o_\ell \omega_M^{\ell k} = E_k + \omega_N^k O_k.
$$

Replacing $k$ with $k + M = k + N/2$, observe that $\omega_M^{\ell(k+M)} = \omega_M^{\ell k} (\omega_M^M)^\ell = \omega_M^{\ell k}$ (periodicity modulo $M$) while $\omega_N^{k + N/2} = \omega_N^k e^{-2\pi i (N/2)/N} = e^{-\pi i} \omega_N^k = -\omega_N^k$. Hence $X_{k + N/2} = E_k - \omega_N^k O_k$. Because one evaluation of $E_k$, one of $O_k$, one complex multiplication $\omega_N^k O_k$, and one addition/subtraction produce both $X_k$ and $X_{k+N/2}$, computing all $N$ outputs takes two size-$N/2$ DFTs plus $d N$ operations ($d$ constant).

We prove $T(2^m) = (c_0 + d m) 2^m$ by induction on $m \ge 0$ (L71). At $m = 0$ ($N = 1$), $T(1) = c_0 = (c_0 + 0)2^0$. Assuming the formula for $m - 1$,

$$
T(2^m) = 2 T(2^{m-1}) + d \cdot 2^m = 2(c_0 + d(m - 1))2^{m-1} + d \cdot 2^m = (c_0 + d m - d + d)2^m = (c_0 + d \log_2 N) N. \quad \square
$$

:::

:::`
  },

  'L89-conditional-probability-bayes': {
    theory: String.raw`### Normalize the joint probabilities

Observations refine beliefs over competing hypotheses by keeping only outcomes consistent with the evidence and renormalizing their joint weights to sum to $1$.

:::definition Conditional Probability, Partition of Hypotheses, and Conditional Independence

Let $(\Omega, \Pr)$ be a probability space.
1. For events $A, B$ with $\Pr(B) > 0$, the **conditional probability** of $A$ given $B$ is $\Pr(A \mid B) = \frac{\Pr(A \cap B)}{\Pr(B)}$.
2. Events $\{A_1, \dots, A_k\}$ form a **positive-probability partition** of $\Omega$ if they are pairwise disjoint ($A_i \cap A_j = \emptyset$ for $i \neq j$), exhaustive ($\bigcup_{i=1}^k A_i = \Omega$), and $\Pr(A_i) > 0$ for each $i$.
3. Events $B_1, B_2$ are **conditionally independent given $A_i$** if $\Pr(B_1 \cap B_2 \mid A_i) = \Pr(B_1 \mid A_i) \Pr(B_2 \mid A_i)$.

:::

:::theorem Law of Total Probability and Bayes' Rule Over a Partition

Let $\{A_1, \dots, A_k\}$ be a positive-probability partition of hypotheses and let $B$ be an event with $\Pr(B) > 0$. Then:

$$
\Pr(B) = \sum_{j=1}^k \Pr(B \mid A_j)\Pr(A_j), \qquad \Pr(A_i \mid B) = \frac{\Pr(B \mid A_i)\Pr(A_i)}{\sum_{j=1}^k \Pr(B \mid A_j)\Pr(A_j)}.
$$

:::proof

Since $\{A_j\}_{j=1}^k$ partitions $\Omega$, intersecting with $B$ yields $B = B \cap \Omega = \bigcup_{j=1}^k (A_j \cap B)$, where the pieces $A_j \cap B$ are pairwise disjoint ($A_i \cap A_j = \emptyset \implies (A_i \cap B) \cap (A_j \cap B) = \emptyset$). By finite additivity of probability and the product rule $\Pr(A_j \cap B) = \Pr(B \mid A_j)\Pr(A_j)$ (valid because $\Pr(A_j) > 0$),

$$
\Pr(B) = \sum_{j=1}^k \Pr(A_j \cap B) = \sum_{j=1}^k \Pr(B \mid A_j)\Pr(A_j).
$$

Because $\Pr(B) > 0$, dividing $\Pr(A_i \cap B) = \Pr(B \mid A_i)\Pr(A_i)$ by $\Pr(B)$ yields

$$
\Pr(A_i \mid B) = \frac{\Pr(A_i \cap B)}{\Pr(B)} = \frac{\Pr(B \mid A_i)\Pr(A_i)}{\sum_{j=1}^k \Pr(B \mid A_j)\Pr(A_j)}. \quad \square
$$

:::

:::

### State which variables are independent

Two repeated observations that are conditionally independent given a fixed hypothesis $A_i$ multiply cleanly inside the likelihood $\Pr(B_1 \cap B_2 \mid A_i) = \Pr(B_1 \mid A_i)\Pr(B_2 \mid A_i)$, yet averaging over the unknown hypothesis can still make those observations strongly dependent overall.

:::theorem Sequential Conditional-Independence Updating and Non-Implication of Marginal Independence

1. If observations $B_1, B_2$ are conditionally independent given every hypothesis $A_i$ and $\Pr(B_1 \cap B_2) > 0$, then posterior updating factors sequentially:
   $$
   \Pr(A_i \mid B_1 \cap B_2) = \frac{\Pr(B_2 \mid A_i)\Pr(A_i \mid B_1)}{\sum_{j=1}^k \Pr(B_2 \mid A_j)\Pr(A_j \mid B_1)}.
   $$
2. However, conditional independence given each $A_i$ does **not** imply unconditional independence $\Pr(B_1 \cap B_2) = \Pr(B_1)\Pr(B_2)$.

:::proof

For (1), substitute $\Pr(B_1 \cap B_2 \mid A_j) = \Pr(B_2 \mid A_j)\Pr(B_1 \mid A_j)$ into Bayes' rule for event $B_1 \cap B_2$:

$$
\Pr(A_i \mid B_1 \cap B_2) = \frac{\Pr(B_2 \mid A_i)\bigl(\Pr(B_1 \mid A_i)\Pr(A_i)\bigr)}{\sum_{j=1}^k \Pr(B_2 \mid A_j)\bigl(\Pr(B_1 \mid A_j)\Pr(A_j)\bigr)}.
$$

Dividing both numerator and denominator by $\Pr(B_1) > 0$ replaces $\frac{\Pr(B_1 \mid A_j)\Pr(A_j)}{\Pr(B_1)}$ with $\Pr(A_j \mid B_1)$, proving that the first-stage posterior acts directly as the prior for $B_2$.

For (2), construct an explicit counterexample (L69): choose hypothesis $A$ with prior $\Pr(A) = 1/5$ and $A^c$ with $\Pr(A^c) = 4/5$, and take two conditionally independent draws with replacement having red probabilities $\Pr(R_t \mid A) = 3/4$ and $\Pr(R_t \mid A^c) = 1/4$ ($t = 1, 2$). By the Law of Total Probability,

$$
\Pr(R_1) = \Pr(R_2) = \frac{1}{5}\cdot\frac{3}{4} + \frac{4}{5}\cdot\frac{1}{4} = \frac{7}{20},
$$

whereas conditional independence on each hypothesis gives

$$
\Pr(R_1 \cap R_2) = \frac{1}{5}\cdot\left(\frac{3}{4}\right)^2 + \frac{4}{5}\cdot\left(\frac{1}{4}\right)^2 = \frac{9 + 4}{80} = \frac{13}{80} = \frac{65}{400} \neq \frac{49}{400} = \Pr(R_1)\Pr(R_2).
$$

Because $R_1$ increases the posterior weight on the higher-red hypothesis $A$, it predicts a higher chance of seeing red on draw $2$. $\square$

:::

:::`
  },

  'L90-monte-carlo-variance': {
    theory: String.raw`### Estimate an expectation with repeated draws

When an expectation $\mu = \mathbb{E}[X]$ is difficult to integrate analytically or sum over exponentially many configurations, repeated independent draws convert expectation estimation into sample averaging with predictable error decay.

:::definition Expectation, Variance, Covariance, and Monte Carlo Sample Mean

For square-integrable real random variables $X, Y$ with finite means $\mu_X = \mathbb{E}[X]$ and $\mu_Y = \mathbb{E}[Y]$:
1. **Variance and Standard Deviation:** $\operatorname{Var}(X) = \mathbb{E}[(X - \mu_X)^2] = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$.
2. **Covariance:** $\operatorname{Cov}(X, Y) = \mathbb{E}[(X - \mu_X)(Y - \mu_Y)] = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y]$.
3. **Monte Carlo Estimator:** Given $m$ draws $X_1, \dots, X_m$ identically distributed to $X$, the sample mean is $\bar{X}_m = \frac{1}{m}\sum_{i=1}^m X_i$, and its **standard error** is $\operatorname{SE}(\bar{X}_m) = \sqrt{\operatorname{Var}(\bar{X}_m)}$.

:::

:::theorem Unbiasedness and $1/\sqrt{m}$ Standard-Error Law for Independent Sampling

Let $X_1, \dots, X_m$ be independent draws with common mean $\mu = \mathbb{E}[X_i]$ and finite variance $\sigma^2 = \operatorname{Var}(X_i) < \infty$. Then $\mathbb{E}[\bar{X}_m] = \mu$, $\operatorname{Var}(\bar{X}_m) = \frac{\sigma^2}{m}$, and $\operatorname{SE}(\bar{X}_m) = \frac{\sigma}{\sqrt{m}}$.

:::proof

By linearity of expectation, $\mathbb{E}[\bar{X}_m] = \frac{1}{m}\sum_{i=1}^m \mathbb{E}[X_i] = \frac{m\mu}{m} = \mu$. Next, writing $\bar{X}_m - \mu = \frac{1}{m}\sum_{i=1}^m (X_i - \mu)$ and expanding the square of the sum gives

$$
\operatorname{Var}(\bar{X}_m) = \mathbb{E}\!\left[\left(\frac{1}{m}\sum_{i=1}^m (X_i - \mu)\right)^2\right] = \frac{1}{m^2}\sum_{i=1}^m \sum_{j=1}^m \mathbb{E}[(X_i - \mu)(X_j - \mu)].
$$

For $i \neq j$, independence of $X_i$ and $X_j$ implies $\mathbb{E}[(X_i - \mu)(X_j - \mu)] = \mathbb{E}[X_i - \mu]\,\mathbb{E}[X_j - \mu] = 0 \cdot 0 = 0$. Only the $m$ diagonal terms $i = j$ survive, each equal to $\operatorname{Var}(X_i) = \sigma^2$:

$$
\operatorname{Var}(\bar{X}_m) = \frac{m \sigma^2}{m^2} = \frac{\sigma^2}{m}, \qquad \operatorname{SE}(\bar{X}_m) = \sqrt{\frac{\sigma^2}{m}} = \frac{\sigma}{\sqrt{m}}. \quad \square
$$

:::

:::

### Keep covariance when you share randomness

Comparing two estimators or parameter settings $X$ and $Y$ often reuses the same underlying random numbers across both runs (**common random numbers**). Whether shared randomness helps or hurts depends directly on the sign of $\operatorname{Cov}(X, Y)$.

:::theorem Bilinear Covariance Expansion and Common-Random-Numbers Comparison

For any real scalars $a, b \in \mathbb{R}$ and finite-variance random variables $X, Y$,

$$
\operatorname{Var}(aX + bY) = a^2\operatorname{Var}(X) + b^2\operatorname{Var}(Y) + 2ab\operatorname{Cov}(X, Y).
$$

Consequently, for $m$ independent identically distributed pairs $(X_1, Y_1), \dots, (X_m, Y_m)$ (where $X_i$ and $Y_i$ within the same pair may share randomness),

$$
\operatorname{Var}(\overline{X + Y}) = \frac{\operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)}{m}, \qquad \operatorname{Var}(\overline{X - Y}) = \frac{\operatorname{Var}(X) + \operatorname{Var}(Y) - 2\operatorname{Cov}(X, Y)}{m}.
$$

In particular, positive covariance $\operatorname{Cov}(X, Y) > 0$ strictly decreases the variance of the difference $\overline{X - Y}$ below independent pairing, while strictly increasing the variance of the sum $\overline{X + Y}$.

:::proof

By linearity of expectation, $\mathbb{E}[aX + bY] = a\mu_X + b\mu_Y$, so the centered linear combination is $(aX + bY) - \mathbb{E}[aX + bY] = a(X - \mu_X) + b(Y - \mu_Y)$. Squaring and taking expectation gives

$$
\begin{aligned}
\operatorname{Var}(aX + bY) &= \mathbb{E}\!\left[a^2(X - \mu_X)^2 + b^2(Y - \mu_Y)^2 + 2ab(X - \mu_X)(Y - \mu_Y)\right] \\
&= a^2\operatorname{Var}(X) + b^2\operatorname{Var}(Y) + 2ab\operatorname{Cov}(X, Y).
\end{aligned}
$$

Applying this to $Z_i = X_i + Y_i$ ($a = b = 1$) and $W_i = X_i - Y_i$ ($a = 1, b = -1$) and then applying the independent Monte Carlo variance formula $\operatorname{Var}(\bar{Z}_m) = \operatorname{Var}(Z_1)/m$ and $\operatorname{Var}(\bar{W}_m) = \operatorname{Var}(W_1)/m$ across the $m$ independent pairs yields both displayed formulas. Comparing against independent draws ($\operatorname{Cov}(X, Y) = 0$) confirms that $\operatorname{Cov}(X, Y) > 0$ reduces $\operatorname{Var}(\overline{X - Y})$ by $\frac{2\operatorname{Cov}(X, Y)}{m}$ while inflating $\operatorname{Var}(\overline{X + Y})$ by the same amount. $\square$

:::

:::`
  },

  'L91-concentration-sample-complexity': {
    theory: String.raw`### Choose the accuracy statement first

Standard error controls average squared fluctuations, not tail failure probability on a fixed confidence budget. Setting an explicit additive tolerance $\epsilon > 0$ and failure probability $\delta \in (0, 1)$ turns boundedness into an explicit sample count via Hoeffding's inequality.

:::definition $(\epsilon, \delta)$-Sample Complexity and Bounded Variables

Given independent identically distributed observations $X_1, \dots, X_m \in [a, b]$ with common mean $\mu = \mathbb{E}[X_i]$, tolerance $\epsilon > 0$, and confidence parameter $\delta \in (0, 1)$, a sample size $m$ achieves an **$m$-shot $(\epsilon, \delta)$ guarantee** if $\Pr(|\bar{X}_m - \mu| \ge \epsilon) \le \delta$.

:::

:::theorem Hoeffding's Exponential Bound and Sufficient $(\epsilon, \delta)$ Shot Budget

Let $X_1, \dots, X_m$ be independent random variables taking values in $[a, b]$ ($a < b$) with common mean $\mu = \mathbb{E}[X_i]$. Then for every $\epsilon > 0$,

$$
\Pr\bigl(|\bar{X}_m - \mu| \ge \epsilon\bigr) \le 2 \exp\!\left(-\frac{2m\epsilon^2}{(b - a)^2}\right).
$$

Therefore any sample budget

$$
m \ge \left\lceil \frac{(b - a)^2}{2\epsilon^2} \ln\!\left(\frac{2}{\delta}\right) \right\rceil
$$

suffices to guarantee $\Pr(|\bar{X}_m - \mu| \ge \epsilon) \le \delta$ uniformly over all distributions supported on $[a, b]$ (for $[0, 1]$ variables, $b - a = 1$).

:::proof

First prove **Hoeffding's Lemma**: for any zero-mean variable $W = X - \mu$ with $X \in [a, b]$ ($W \in [a - \mu, b - \mu]$) and any $s \in \mathbb{R}$, we claim $\mathbb{E}[e^{s W}] \le e^{s^2(b - a)^2 / 8}$. Indeed, by convexity of $t \mapsto e^{st}$ on $[a, b]$, every $x = (1 - \alpha)a + \alpha b \in [a, b]$ ($\alpha = \frac{x - a}{b - a} \in [0, 1]$) satisfies

$$
e^{sx} \le \frac{b - x}{b - a} e^{sa} + \frac{x - a}{b - a} e^{sb}.
$$

Taking expectation and setting $p := \frac{\mu - a}{b - a} \in [0, 1]$ and $u := s(b - a)$ yields

$$
\mathbb{E}[e^{s(X - \mu)}] \le e^{-s\mu}\bigl((1 - p)e^{sa} + p e^{sb}\bigr) = e^{-pu}\bigl(1 - p + p e^u\bigr) =: e^{\psi(u)},
$$

where $\psi(u) = -pu + \ln(1 - p + p e^u)$. Direct differentiation gives $\psi(0) = 0$, $\psi'(u) = -p + \frac{p e^u}{1 - p + p e^u}$ so $\psi'(0) = 0$, and

$$
\psi''(u) = \frac{p e^u (1 - p)}{(1 - p + p e^u)^2} = \theta(u)\bigl(1 - \theta(u)\bigr) \le \frac{1}{4} \qquad \text{for all } u \in \mathbb{R},
$$

where $\theta(u) = \frac{p e^u}{1 - p + p e^u} \in [0, 1]$ (since $\theta(1-\theta) = \frac{1}{4} - (\theta - \frac{1}{2})^2 \le \frac{1}{4}$). By Taylor's theorem, there exists $\xi$ between $0$ and $u$ such that $\psi(u) = \psi(0) + \psi'(0)u + \frac{1}{2}\psi''(\xi) u^2 \le \frac{u^2}{8} = \frac{s^2(b - a)^2}{8}$.

Now bound the upper tail via Chernoff's method. For any $s > 0$, Markov's inequality applied to the nonnegative random variable $e^{s \sum_{i=1}^m (X_i - \mu)}$ together with independence gives

$$
\Pr(\bar{X}_m - \mu \ge \epsilon) = \Pr\!\left(e^{s\sum_{i=1}^m (X_i - \mu)} \ge e^{s m \epsilon}\right) \le e^{-sm\epsilon} \prod_{i=1}^m \mathbb{E}[e^{s(X_i - \mu)}] \le \exp\!\left(-s m \epsilon + \frac{m s^2(b - a)^2}{8}\right).
$$

Minimizing the quadratic exponent over $s > 0$ at $s = \frac{4\epsilon}{(b - a)^2}$ yields $\Pr(\bar{X}_m - \mu \ge \epsilon) \le \exp\!\left(-\frac{2m\epsilon^2}{(b - a)^2}\right)$. Applying the identical argument to $-X_i \in [-b, -a]$ gives $\Pr(\bar{X}_m - \mu \le -\epsilon) \le \exp\!\left(-\frac{2m\epsilon^2}{(b - a)^2}\right)$. Adding both disjoint tail events yields the factor-$2$ two-sided bound. Finally, solving $2\exp\!\left(-\frac{2m\epsilon^2}{(b - a)^2}\right) \le \delta$ for integer $m$ gives $m \ge \left\lceil \frac{(b - a)^2}{2\epsilon^2}\ln(2/\delta) \right\rceil$. $\square$

:::

:::

### Require several estimates to succeed together

:::theorem Simultaneous Union-Bound Budget Across $k$ Potentially Correlated Estimates

Suppose an experiment estimates $k \ge 1$ quantities $\mu^{(1)}, \dots, \mu^{(k)}$ from bounded variables in $[a, b]$, where each single estimate uses $m$ i.i.d. draws satisfying Hoeffding's bound. Regardless of any statistical dependence across the $k$ estimators, allocating $m \ge \left\lceil \frac{(b - a)^2}{2\epsilon^2} \ln\!\left(\frac{2k}{\delta}\right) \right\rceil$ shots per estimate guarantees $\Pr\bigl(\max_{1 \le r \le k} |\bar{X}^{(r)} - \mu^{(r)}| \ge \epsilon\bigr) \le \delta$.

:::proof

Let $E_r = \{|\bar{X}^{(r)} - \mu^{(r)}| \ge \epsilon\}$ denote failure on the $r$-th estimate. Because indicator random variables satisfy $\mathbf{1}_{\bigcup_{r=1}^k E_r} \le \sum_{r=1}^k \mathbf{1}_{E_r}$ pointwise on every sample outcome without requiring independence of $E_1, \dots, E_k$, taking expectations gives Boole's union bound:

$$
\Pr\!\left(\max_{1 \le r \le k} |\bar{X}^{(r)} - \mu^{(r)}| \ge \epsilon\right) = \Pr\!\left(\bigcup_{r=1}^k E_r\right) = \mathbb{E}\!\left[\mathbf{1}_{\bigcup_{r=1}^k E_r}\right] \le \sum_{r=1}^k \mathbb{E}[\mathbf{1}_{E_r}] = \sum_{r=1}^k \Pr(E_r).
$$

With $m \ge \frac{(b - a)^2}{2\epsilon^2} \ln(2k/\delta)$, Hoeffding's bound makes $\Pr(E_r) \le 2 \exp\!\left(-\frac{2m\epsilon^2}{(b - a)^2}\right) \le \frac{\delta}{k}$ for each $r = 1, \dots, k$, so summing over $r = 1, \dots, k$ bounds the simultaneous failure probability by $k \cdot \frac{\delta}{k} = \delta$. $\square$

:::

:::`
  },

  'L92-markov-chains-mixing-mcmc': {
    theory: String.raw`### Specify the update and its limiting law

A finite Markov chain evolves an initial row probability distribution $\mu^{(0)}$ over state space $\Omega$ via stochastic transition matrix $P$ ($P_{ij} \ge 0$, $\sum_{j \in \Omega} P_{ij} = 1$) according to $\mu^{(t+1)} = \mu^{(t)} P$.

:::definition Stationary Law, Detailed Balance, and Total Variation Distance

1. A probability row vector $\pi$ on finite $\Omega$ is **stationary** for $P$ if $\pi P = \pi$.
2. A pair $(P, \pi)$ satisfies **detailed balance** (is **reversible**) if $\pi_i P_{ij} = \pi_j P_{ji}$ for all $i, j \in \Omega$.
3. The **total variation distance** between distributions $\mu$ and $\nu$ on $\Omega$ is
   $$
   d_{\mathrm{TV}}(\mu, \nu) = \frac{1}{2} \sum_{x \in \Omega} |\mu(x) - \nu(x)|.
   $$

:::

:::theorem Reversibility Guarantees Stationarity and Metropolis–Hastings Correctness

1. If $(P, \pi)$ satisfies detailed balance, then $\pi$ is a stationary distribution of $P$.
2. Let $\pi$ be any strictly positive target distribution on $\Omega$ and let $Q$ be any proposal transition matrix with $Q_{ij} > 0 \iff Q_{ji} > 0$. Defining the **Metropolis–Hastings** transition kernel for $i \neq j$ by
   $$
   P_{ij} = Q_{ij} \, \alpha(i \to j), \qquad \alpha(i \to j) = \min\!\left(1, \frac{\pi_j Q_{ji}}{\pi_i Q_{ij}}\right), \qquad P_{ii} = 1 - \sum_{j \neq i} P_{ij},
   $$
   yields a valid stochastic matrix obeying detailed balance with respect to $\pi$ (reducing for symmetric $Q_{ij} = Q_{ji}$ to $\alpha(i \to j) = \min(1, \pi_j / \pi_i)$).

:::proof

For (1), compute the $j$-th component of the row vector $\pi P$ by summing detailed balance over $i \in \Omega$:

$$
(\pi P)_j = \sum_{i \in \Omega} \pi_i P_{ij} = \sum_{i \in \Omega} \pi_j P_{ji} = \pi_j \sum_{i \in \Omega} P_{ji} = \pi_j \cdot 1 = \pi_j,
$$

because every row $j$ of $P$ sums to $1$.

For (2), since $0 \le \alpha(i \to j) \le 1$, we have $P_{ij} \ge 0$ for $j \neq i$ and $\sum_{j \neq i} P_{ij} \le \sum_{j \neq i} Q_{ij} \le 1$, so $P_{ii} \ge 0$ and $\sum_j P_{ij} = 1$. Detailed balance holds trivially when $i = j$; when $i \neq j$ and $Q_{ij}, Q_{ji} > 0$, multiplying through by $\pi_i Q_{ij}$ gives

$$
\pi_i P_{ij} = \pi_i Q_{ij} \min\!\left(1, \frac{\pi_j Q_{ji}}{\pi_i Q_{ij}}\right) = \min(\pi_i Q_{ij}, \pi_j Q_{ji}),
$$

which is symmetric under exchanging $i \leftrightarrow j$, hence equals $\pi_j P_{ji}$ (and both sides are $0$ if $Q_{ij} = Q_{ji} = 0$). $\square$

:::

:::

### Separate start-up bias from correlation

An irreducible chain (every state reachable from every other with positive probability) that is aperiodic ($\gcd$ of return times equals $1$) converges to its unique stationary law from every start; yet approaching $\pi$ in total variation still leaves consecutive chain samples correlated.

:::theorem Event-Bound Characterization, Contractivity of Total Variation, and Autocorrelated Chain Variance

1. **Maximal Event Bias:** For any two distributions $\mu, \nu$ on finite $\Omega$, $d_{\mathrm{TV}}(\mu, \nu) = \max_{A \subseteq \Omega} |\mu(A) - \nu(A)|$, and applying one Markov step never increases TV distance: $d_{\mathrm{TV}}(\mu P, \nu P) \le d_{\mathrm{TV}}(\mu, \nu)$.
2. **Stationary Chain Average Variance:** If a chain runs in stationarity ($\mathbb{E}[f(X_t)] = \mathbb{E}_\pi[f]$ and $\gamma(k) := \operatorname{Cov}(f(X_t), f(X_{t+k}))$), then the $m$-sample estimator $\bar{f}_m = \frac{1}{m}\sum_{t=1}^m f(X_t)$ has variance
   $$
   \operatorname{Var}(\bar{f}_m) = \frac{1}{m}\left(\gamma(0) + 2\sum_{k=1}^{m-1} \left(1 - \frac{k}{m}\right)\gamma(k)\right),
   $$
   so positive lag covariances $\gamma(k) > 0$ shrink the **effective sample size** below $m$.

:::proof

For (1), define $B = \{x \in \Omega : \mu(x) \ge \nu(x)\}$ and $B^c = \Omega \setminus B$. Because $\sum_{x \in \Omega} (\mu(x) - \nu(x)) = 1 - 1 = 0$, we have $\sum_{x \in B} (\mu(x) - \nu(x)) = \sum_{x \in B^c} (\nu(x) - \mu(x)) = d_{\mathrm{TV}}(\mu, \nu)$. For any subset $A \subseteq \Omega$,

$$
\mu(A) - \nu(A) \le \sum_{x \in A \cap B} (\mu(x) - \nu(x)) \le \sum_{x \in B} (\mu(x) - \nu(x)) = d_{\mathrm{TV}}(\mu, \nu),
$$

and symmetrically $\nu(A) - \mu(A) \le d_{\mathrm{TV}}(\mu, \nu)$, with equality attained at $A = B$. Moreover, by the triangle inequality and $\sum_{j \in \Omega} P_{ij} = 1$ ($P_{ij} \ge 0$),

$$
d_{\mathrm{TV}}(\mu P, \nu P) = \frac{1}{2}\sum_{j \in \Omega} \left|\sum_{i \in \Omega} (\mu_i - \nu_i) P_{ij}\right| \le \frac{1}{2}\sum_{i \in \Omega} |\mu_i - \nu_i| \sum_{j \in \Omega} P_{ij} = d_{\mathrm{TV}}(\mu, \nu).
$$

For (2), by bilinearity of covariance (L90),

$$
\operatorname{Var}(\bar{f}_m) = \frac{1}{m^2} \sum_{s=1}^m \sum_{t=1}^m \operatorname{Cov}(f(X_s), f(X_t)) = \frac{1}{m^2}\left( m \gamma(0) + 2 \sum_{k=1}^{m-1} (m - k)\gamma(k) \right),
$$

because there are $m$ diagonal pairs ($s = t$) and $2(m - k)$ off-diagonal pairs with $|s - t| = k$ ($1 \le k \le m - 1$). Factoring out $\frac{1}{m}$ yields the exact autocorrelation formula, showing directly how consecutive dependence limits information per retained draw. $\square$

:::

:::`
  },

  'L93-hamiltonian-time-evolution': {
    theory: String.raw`### Evolve energy components by phase

Time evolution under a closed quantum system maps initial state $|\psi(0)\rangle$ according to the Schrödinger equation $i\hbar \partial_t |\psi(t)\rangle = H |\psi(t)\rangle$, preserving normalization via a unitary propagator (L11).

:::definition Schrödinger Time-Evolution Operator and Heisenberg Commutator Rate

For a time-independent Hermitian Hamiltonian $H = H^\dagger$ on $\mathbb{C}^d$ with spectral decomposition $H = \sum_j E_j |E_j\rangle\langle E_j|$, the **time-evolution propagator** is

$$
U(t) = e^{-iHt/\hbar} = \sum_j e^{-i E_j t/\hbar} |E_j\rangle\langle E_j|.
$$

If the Hamiltonian is piecewise constant with $H_1$ applied for duration $t_1$ followed by $H_2$ for duration $t_2$, the combined action on a ket is $U_2 U_1 |\psi\rangle$ where $U_r = e^{-it_r H_r/\hbar}$.

:::

:::theorem Unitarity, Spectral Phase Evolution, and Reference-Energy Invariance

For any finite-dimensional Hermitian Hamiltonian $H = H^\dagger$:
1. $|\psi(t)\rangle = U(t)|\psi(0)\rangle$ solves $i\hbar \partial_t |\psi(t)\rangle = H|\psi(t)\rangle$, and $U(t)$ is unitary for every $t \in \mathbb{R}$.
2. Expanding $|\psi(0)\rangle = \sum_j c_j |E_j\rangle$ in an orthonormal energy eigenbasis gives $|\psi(t)\rangle = \sum_j c_j e^{-i E_j t/\hbar} |E_j\rangle$, where shifting $H \mapsto H + c I$ ($c \in \mathbb{R}$) multiplies $|\psi(t)\rangle$ by the global phase $e^{-i c t/\hbar}$ and leaves all measurement probabilities unchanged.

:::proof

By the Hermitian spectral theorem (L09), choose an orthonormal eigenbasis $\{|E_j\rangle\}_{j=1}^d$ satisfying $H|E_j\rangle = E_j|E_j\rangle$ with real $E_j \in \mathbb{R}$ and completeness $\sum_j |E_j\rangle\langle E_j| = I$. Taking the adjoint gives

$$
U(t)^\dagger = \sum_j e^{+i E_j t/\hbar} |E_j\rangle\langle E_j| = U(-t),
$$

so by orthonormality $\langle E_j | E_k \rangle = \delta_{jk}$, $U(t)^\dagger U(t) = \sum_j e^{i E_j t/\hbar} e^{-i E_j t/\hbar} |E_j\rangle\langle E_j| = I = U(t) U(t)^\dagger$, proving unitarity (L11). Applying $i\hbar \partial_t$ to $|\psi(t)\rangle = \sum_j c_j e^{-i E_j t/\hbar} |E_j\rangle$ brings down $i\hbar (-i E_j/\hbar) = E_j$, giving $\sum_j c_j E_j e^{-i E_j t/\hbar} |E_j\rangle = H|\psi(t)\rangle$ with initial condition $|\psi(0)\rangle = \sum_j c_j |E_j\rangle$.

Finally, because $H$ and $cI$ commute ($H(cI) = (cI)H$), shifting $H \mapsto H + cI$ shifts every eigenvalue $E_j \mapsto E_j + c$, so $e^{-i(H + cI)t/\hbar} = e^{-ict/\hbar} U(t)$. For any projective measurement outcome $\Pi_m$, Born probabilities $\langle \psi(t) | \Pi_m | \psi(t) \rangle$ cancel $|e^{-ict/\hbar}|^2 = 1$; observable interference fringes depend solely on energy differences $(E_j - E_k)t/\hbar$. $\square$

:::

:::

### Use a commutator to identify conserved expectations

:::theorem Ehrenfest Conservation Theorem and Non-Commuting Segment Order Sensitivity

1. For any observable $A = A^\dagger$ with no explicit time dependence and any solution $|\psi(t)\rangle = U(t)|\psi(0)\rangle$,
   $$
   \frac{d}{dt}\langle A \rangle(t) = \frac{i}{\hbar} \langle \psi(t) | [H, A] | \psi(t) \rangle.
   $$
   Consequently, if $[H, A] = 0$, then $\langle A \rangle(t)$ (and every moment $\langle A^k \rangle(t)$) is conserved for all initial states.
2. When two Hamiltonian segments do not commute ($[H_1, H_2] \neq 0$), sequential propagators $e^{-it_2 H_2/\hbar} e^{-it_1 H_1/\hbar}$ differ from $e^{-i(t_1 H_1 + t_2 H_2)/\hbar}$ at second order, with leading discrepancy $-\frac{t_1 t_2}{2\hbar^2}[H_2, H_1]$.

:::proof

For (1), differentiate $\langle A \rangle(t) = \langle \psi(t) | A | \psi(t) \rangle$ via the product rule, using $\frac{d}{dt}|\psi(t)\rangle = -\frac{i}{\hbar} H|\psi(t)\rangle$ and taking the adjoint $\frac{d}{dt}\langle\psi(t)| = +\frac{i}{\hbar}\langle\psi(t)| H^\dagger = +\frac{i}{\hbar}\langle\psi(t)| H$:

$$
\frac{d}{dt}\langle \psi(t) | A | \psi(t) \rangle = \left(\frac{i}{\hbar}\langle \psi(t)| H\right) A |\psi(t)\rangle + \langle\psi(t)| A \left(-\frac{i}{\hbar} H |\psi(t)\rangle\right) = \frac{i}{\hbar}\langle \psi(t) | (HA - AH) | \psi(t) \rangle.
$$

If $[H, A] = 0$, then $\frac{d}{dt}\langle A \rangle(t) = 0$ identically; moreover $[H, A^k] = 0$ by induction on $k$, conserving every eigenvalue probability as well.

For (2), set $B_1 = -\frac{i t_1}{\hbar} H_1$ and $B_2 = -\frac{i t_2}{\hbar} H_2$. Expanding $e^{B_2} e^{B_1}$ and $e^{B_1 + B_2}$ in their convergent matrix Taylor series up to quadratic terms yields

$$
e^{B_2} e^{B_1} - e^{B_1 + B_2} = \left(I + B_2 + \frac{B_2^2}{2}\right)\left(I + B_1 + \frac{B_1^2}{2}\right) - \left(I + B_1 + B_2 + \frac{(B_1 + B_2)^2}{2}\right) + O(\|t\|^3) = \frac{1}{2}[B_2, B_1] + O(\|t\|^3),
$$

since $\frac{1}{2}(B_1 + B_2)^2 = \frac{1}{2}(B_1^2 + B_2^2 + B_1 B_2 + B_2 B_1)$ while $e^{B_2} e^{B_1}$ carries $B_2 B_1$. Substituting $B_1, B_2$ leaves $-\frac{t_1 t_2}{2\hbar^2}[H_2, H_1] \neq 0$, proving order matters whenever $[H_1, H_2] \neq 0$. $\square$

:::

:::`
  },

  'L94-spin-measurement-rotations': {
    theory: String.raw`### Represent the measured component

A spin-$1/2$ particle carries spin components $S_i = \frac{\hbar}{2}\sigma_i$ ($i \in \{x, y, z\}$), and for any unit analyzer vector $\mathbf{n} = (n_x, n_y, n_z) \in \mathbb{R}^3$ ($\|\mathbf{n}\|_2 = 1$), the measured component along $\mathbf{n}$ is $S_{\mathbf{n}} = \frac{\hbar}{2}\,\mathbf{n}\cdot\boldsymbol{\sigma}$.

:::definition Directional Spin Observable, Projectors, and Bloch State Representation

1. For unit vector $\mathbf{n} \in \mathbb{R}^3$, define the Hermitian observable $S_{\mathbf{n}} = \frac{\hbar}{2}(\mathbf{n}\cdot\boldsymbol{\sigma}) = \frac{\hbar}{2}(n_x X + n_y Y + n_z Z)$ and **analyzer projectors**
   $$
   P_\pm(\mathbf{n}) = \frac{I \pm \mathbf{n}\cdot\boldsymbol{\sigma}}{2}.
   $$
2. Any single-qubit density operator writes uniquely in **Bloch form** $\rho = \frac{1}{2}(I + \mathbf{r}\cdot\boldsymbol{\sigma})$ with real Bloch vector $\mathbf{r} \in \mathbb{R}^3$, $\|\mathbf{r}\|_2 \le 1$.

:::

:::theorem Pauli Vector Multiplication, Analyzer Projector Spectrum, and Stern–Gerlach Probability Law

For any vectors $\mathbf{a}, \mathbf{b} \in \mathbb{R}^3$:
1. **Pauli Multiplication Identity:** $(\mathbf{a}\cdot\boldsymbol{\sigma})(\mathbf{b}\cdot\boldsymbol{\sigma}) = (\mathbf{a}\cdot\mathbf{b}) I + i (\mathbf{a}\times\mathbf{b})\cdot\boldsymbol{\sigma}$.
2. **Projector Decomposition:** $P_+(\mathbf{n})$ and $P_-(\mathbf{n})$ are mutually orthogonal rank-$1$ projectors summing to $I$ and satisfying $S_{\mathbf{n}} = \frac{\hbar}{2}P_+(\mathbf{n}) - \frac{\hbar}{2}P_-(\mathbf{n})$.
3. **Analyzer Probability Law:** Measuring $S_{\mathbf{n}}$ on state $\rho = \frac{1}{2}(I + \mathbf{r}\cdot\boldsymbol{\sigma})$ yields $+\hbar/2$ with probability $P_{\mathbf{n}}(+) = \frac{1 + \mathbf{n}\cdot\mathbf{r}}{2}$ (reducing to $\cos^2(\theta/2)$ for $\mathbf{r} = \hat{z}$ tilted by angle $\theta$ from $\mathbf{n}$).

:::proof

Using $\sigma_j \sigma_k = \delta_{jk} I + i \sum_{\ell=1}^3 \varepsilon_{jk\ell} \sigma_\ell$ from L15 (where $\varepsilon_{jk\ell}$ is the Levi-Civita symbol),

$$
(\mathbf{a}\cdot\boldsymbol{\sigma})(\mathbf{b}\cdot\boldsymbol{\sigma}) = \sum_{j,k=1}^3 a_j b_k \sigma_j \sigma_k = \left(\sum_{j=1}^3 a_j b_j\right) I + i \sum_{\ell=1}^3 \left(\sum_{j,k=1}^3 \varepsilon_{jk\ell} a_j b_k\right) \sigma_\ell = (\mathbf{a}\cdot\mathbf{b}) I + i (\mathbf{a}\times\mathbf{b})\cdot\boldsymbol{\sigma}.
$$

Setting $\mathbf{a} = \mathbf{b} = \mathbf{n}$ ($\mathbf{n}\cdot\mathbf{n} = 1$, $\mathbf{n}\times\mathbf{n} = \mathbf{0}$) yields $(\mathbf{n}\cdot\boldsymbol{\sigma})^2 = I$. Therefore $P_\pm(\mathbf{n})^\dagger = P_\pm(\mathbf{n})$, $P_\pm(\mathbf{n})^2 = \frac{1}{4}(I \pm 2\mathbf{n}\cdot\boldsymbol{\sigma} + I) = P_\pm(\mathbf{n})$, $P_+(\mathbf{n})P_-(\mathbf{n}) = \frac{1}{4}(I - (\mathbf{n}\cdot\boldsymbol{\sigma})^2) = 0$, $P_+(\mathbf{n}) + P_-(\mathbf{n}) = I$, $\operatorname{Tr}(P_\pm(\mathbf{n})) = 1$ (since $\operatorname{Tr}(\sigma_j) = 0$), and $\frac{\hbar}{2}(P_+(\mathbf{n}) - P_-(\mathbf{n})) = \frac{\hbar}{2}\mathbf{n}\cdot\boldsymbol{\sigma} = S_{\mathbf{n}}$.

For (3), using $\operatorname{Tr}(I) = 2$, $\operatorname{Tr}(\sigma_j) = 0$, and $(\mathbf{n}\cdot\boldsymbol{\sigma})(\mathbf{r}\cdot\boldsymbol{\sigma}) = (\mathbf{n}\cdot\mathbf{r})I + i(\mathbf{n}\times\mathbf{r})\cdot\boldsymbol{\sigma}$, Born's rule (L13) computes

$$
P_{\mathbf{n}}(+) = \operatorname{Tr}\bigl(P_+(\mathbf{n})\rho\bigr) = \frac{1}{4}\operatorname{Tr}\bigl((I + \mathbf{n}\cdot\boldsymbol{\sigma})(I + \mathbf{r}\cdot\boldsymbol{\sigma})\bigr) = \frac{1}{4}\bigl(2 + 2(\mathbf{n}\cdot\mathbf{r})\bigr) = \frac{1 + \mathbf{n}\cdot\mathbf{r}}{2}.
$$

When $\mathbf{r} = \hat{z}$ and $\mathbf{n}\cdot\hat{z} = \cos\theta$, $\frac{1 + \cos\theta}{2} = \cos^2(\theta/2)$. $\square$

:::

:::

### Connect rotations to the spin Hamiltonian

By L93, evolving under a magnetic-field Hamiltonian proportional to $\mathbf{k}\cdot\boldsymbol{\sigma}$ generates an active $\mathrm{SU}(2)$ spin rotation $U(\mathbf{k}, \theta) = e^{-i\theta\,\mathbf{k}\cdot\boldsymbol{\sigma}/2}$.

:::theorem Spin-1/2 Rotation Identity, $2\pi$ Sign Flip, and Bloch Rodrigues Action

Let $\mathbf{k} \in \mathbb{R}^3$ be a unit axis and $\theta \in \mathbb{R}$. Then:
1. **Euler Spinor Formula:** $U(\mathbf{k}, \theta) = e^{-i(\theta/2)\mathbf{k}\cdot\boldsymbol{\sigma}} = \cos(\theta/2) I - i\sin(\theta/2)(\mathbf{k}\cdot\boldsymbol{\sigma})$, so in particular $U(\mathbf{k}, 2\pi) = -I$.
2. **Adjoint Bloch Rotation (Rodrigues' Formula):** Conjugating a Bloch vector operator gives $U(\mathbf{k}, \theta)(\mathbf{r}\cdot\boldsymbol{\sigma})U(\mathbf{k}, \theta)^\dagger = (R_{\mathbf{k}}(\theta)\mathbf{r})\cdot\boldsymbol{\sigma}$, where
   $$
   R_{\mathbf{k}}(\theta)\mathbf{r} = \mathbf{r}\cos\theta + (\mathbf{k}\times\mathbf{r})\sin\theta + \mathbf{k}(\mathbf{k}\cdot\mathbf{r})(1 - \cos\theta).
   $$

:::proof

Because $(\mathbf{k}\cdot\boldsymbol{\sigma})^2 = I$, even powers satisfy $(\mathbf{k}\cdot\boldsymbol{\sigma})^{2m} = I$ and odd powers satisfy $(\mathbf{k}\cdot\boldsymbol{\sigma})^{2m+1} = \mathbf{k}\cdot\boldsymbol{\sigma}$. Grouping even and odd terms in the matrix exponential series gives

$$
e^{-i(\theta/2)\mathbf{k}\cdot\boldsymbol{\sigma}} = \sum_{m=0}^\infty \frac{(-1)^m (\theta/2)^{2m}}{(2m)!} I - i \sum_{m=0}^\infty \frac{(-1)^m (\theta/2)^{2m+1}}{(2m+1)!}(\mathbf{k}\cdot\boldsymbol{\sigma}) = \cos\!\left(\frac{\theta}{2}\right) I - i \sin\!\left(\frac{\theta}{2}\right)(\mathbf{k}\cdot\boldsymbol{\sigma}),
$$

which at $\theta = 2\pi$ evaluates to $(-1) I - 0 = -I$.

For (2), write $c = \cos(\theta/2)$, $s = \sin(\theta/2)$, $K = \mathbf{k}\cdot\boldsymbol{\sigma}$, and $R = \mathbf{r}\cdot\boldsymbol{\sigma}$, and expand $(cI - isK)R(cI + isK) = c^2 R + i s c (RK - KR) + s^2 K R K$. Using Theorem 1, $RK - KR = -2i(\mathbf{k}\times\mathbf{r})\cdot\boldsymbol{\sigma}$, so $i s c (RK - KR) = 2sc (\mathbf{k}\times\mathbf{r})\cdot\boldsymbol{\sigma} = \sin\theta\,(\mathbf{k}\times\mathbf{r})\cdot\boldsymbol{\sigma}$. Similarly, multiplying $K R = (\mathbf{k}\cdot\mathbf{r})I + i(\mathbf{k}\times\mathbf{r})\cdot\boldsymbol{\sigma}$ on the right by $K$ gives

$$
K R K = (\mathbf{k}\cdot\mathbf{r})K + i\bigl((\mathbf{k}\times\mathbf{r})\cdot\mathbf{k}\bigr)I - \bigl((\mathbf{k}\times\mathbf{r})\times\mathbf{k}\bigr)\cdot\boldsymbol{\sigma} = (\mathbf{k}\cdot\mathbf{r})K - \bigl(\mathbf{r} - \mathbf{k}(\mathbf{k}\cdot\mathbf{r})\bigr)\cdot\boldsymbol{\sigma} = \bigl(2\mathbf{k}(\mathbf{k}\cdot\mathbf{r}) - \mathbf{r}\bigr)\cdot\boldsymbol{\sigma}.
$$

Combining terms with $c^2 - s^2 = \cos\theta$ and $2s^2 = 1 - \cos\theta$ yields

$$
U(\mathbf{k}, \theta)(\mathbf{r}\cdot\boldsymbol{\sigma})U(\mathbf{k}, \theta)^\dagger = \bigl(\mathbf{r}\cos\theta + (\mathbf{k}\times\mathbf{r})\sin\theta + \mathbf{k}(\mathbf{k}\cdot\mathbf{r})(1 - \cos\theta)\bigr)\cdot\boldsymbol{\sigma},
$$

which is an active $\mathrm{SO}(3)$ rotation of $\mathbf{r}$ by angle $\theta$ about $\mathbf{k}$. Notice $U(\mathbf{k}, 2\pi) = -I$ leaves $\rho \mapsto (-I)\rho(-I) = \rho$ invariant on an isolated spin while contributing a detectable $-1$ relative phase against an unrotated interferometer reference branch. $\square$

:::

:::`
  },

  'L95-quantum-thermal-states': {
    theory: String.raw`### Weight eigenstates by energy

At canonical thermal equilibrium temperature $T > 0$ with inverse temperature $\beta = 1/(k_{\mathrm{B}} T)$, the Boltzmann factor $e^{-\beta H}$ assigns higher relative statistical weight to lower-energy eigenstates of a finite Hamiltonian $H$.

:::definition Canonical Gibbs State, Partition Function, and Von Neumann Entropy

Let $H = \sum_{j=1}^d E_j |j\rangle\langle j|$ be a finite-dimensional Hermitian Hamiltonian with orthonormal energy basis $\{|j\rangle\}$ and eigenvalues $E_1 \le \dots \le E_d$, and let $\beta > 0$.
1. The **partition function** is $Z(\beta) = \operatorname{Tr}(e^{-\beta H}) = \sum_{j=1}^d e^{-\beta E_j}$.
2. The **canonical Gibbs density operator** is $\rho_\beta = \frac{e^{-\beta H}}{Z(\beta)} = \sum_{j=1}^d p_j(\beta) |j\rangle\langle j|$, where $p_j(\beta) = \frac{e^{-\beta E_j}}{Z(\beta)}$.
3. For any density operator $\sigma \succeq 0$ ($\operatorname{Tr}(\sigma) = 1$), its dimensionless **von Neumann entropy** is $S_{\mathrm{vN}}(\sigma) = -\operatorname{Tr}(\sigma \ln \sigma)$ (with $0\ln 0 := 0$) and its **Helmholtz free energy** at inverse temperature $\beta$ is $F(\sigma) = \operatorname{Tr}(H\sigma) - \frac{1}{\beta} S_{\mathrm{vN}}(\sigma)$.

:::

### Differentiate the normalizer

All equilibrium energy moments follow directly by differentiating $\ln Z(\beta)$ with respect to $\beta$ while holding $H$ fixed.

:::theorem Partition-Function Energy Mean and Variance Identities

For every fixed Hamiltonian $H$ and $\beta > 0$, letting $\langle A \rangle_\beta := \operatorname{Tr}(A\rho_\beta)$:

$$
\langle H \rangle_\beta = -\frac{\partial}{\partial \beta} \ln Z(\beta), \qquad \operatorname{Var}_\beta(H) := \langle H^2 \rangle_\beta - \langle H \rangle_\beta^2 = \frac{\partial^2}{\partial \beta^2} \ln Z(\beta) = -\frac{\partial}{\partial \beta} \langle H \rangle_\beta \ge 0.
$$

:::proof

Differentiating the finite smooth sum $Z(\beta) = \sum_{j=1}^d e^{-\beta E_j}$ term by term gives $Z'(\beta) = -\sum_{j=1}^d E_j e^{-\beta E_j}$ and $Z''(\beta) = \sum_{j=1}^d E_j^2 e^{-\beta E_j}$. By the chain rule,

$$
-\frac{\partial}{\partial \beta} \ln Z(\beta) = -\frac{Z'(\beta)}{Z(\beta)} = \sum_{j=1}^d E_j \frac{e^{-\beta E_j}}{Z(\beta)} = \sum_{j=1}^d E_j p_j(\beta) = \operatorname{Tr}(H \rho_\beta) = \langle H \rangle_\beta.
$$

Differentiating once more with the quotient rule produces

$$
-\frac{\partial}{\partial \beta}\langle H \rangle_\beta = \frac{\partial^2}{\partial \beta^2} \ln Z(\beta) = \frac{Z''(\beta) Z(\beta) - (Z'(\beta))^2}{Z(\beta)^2} = \sum_{j=1}^d E_j^2 p_j(\beta) - \left(\sum_{j=1}^d E_j p_j(\beta)\right)^2 = \langle H^2 \rangle_\beta - \langle H \rangle_\beta^2.
$$

Since $\langle H^2 \rangle_\beta - \langle H \rangle_\beta^2 = \sum_{j=1}^d p_j(\beta)(E_j - \langle H \rangle_\beta)^2 \ge 0$, the variance is always nonnegative and $\langle H \rangle_\beta$ is nonincreasing with $\beta$ (nondecreasing with temperature $T$). $\square$

:::

:::

:::theorem Gibbs Free-Energy Variational Principle and Temperature Limits

1. **Free-Energy Minimization:** For every density matrix $\sigma$ on $\mathbb{C}^d$, the quantum relative entropy $S(\sigma \| \rho_\beta) := \operatorname{Tr}(\sigma(\ln \sigma - \ln \rho_\beta)) \ge 0$ (Klein's inequality), and consequently
   $$
   F(\sigma) \ge F(\rho_\beta) = -\frac{1}{\beta} \ln Z(\beta),
   $$
   with equality if and only if $\sigma = \rho_\beta$. Moreover, $\operatorname{Tr}(H\sigma) \ge E_1$ for every normalized state $\sigma$.
2. **Asymptotic Temperature Limits:** As $\beta \to 0^+$, $\rho_\beta \to \frac{1}{d} I$ (maximally mixed uniform populations); as $\beta \to \infty$, letting $\Pi_1$ project onto the $g_1$-dimensional ground eigenspace at energy $E_1$, $\rho_\beta \to \frac{1}{g_1}\Pi_1$.

:::proof

To prove Klein's inequality $S(\sigma \| \rho_\beta) \ge 0$, diagonalize $\sigma = \sum_{a=1}^d s_a |\phi_a\rangle\langle\phi_a|$ ($s_a \ge 0$, $\sum_a s_a = 1$) alongside $\rho_\beta = \sum_{b=1}^d r_b |b\rangle\langle b|$ ($r_b = e^{-\beta E_b}/Z(\beta) > 0$), and define overlaps $P_{ab} = |\langle \phi_a | b \rangle|^2 \ge 0$. By completeness of both orthonormal bases, $\sum_{b=1}^d P_{ab} = 1$ and $\sum_{a=1}^d P_{ab} = 1$. For every $a$ with $s_a > 0$ and every $b$, the elementary tangent inequality $\ln u \le u - 1$ ($u > 0$, with equality iff $u = 1$) applied at $u = r_b / s_a$ gives $s_a \ln(r_b/s_a) \le r_b - s_a$. Multiplying by $P_{ab}$ and summing over all $b$ and all $a$ with $s_a > 0$ yields

$$
-S(\sigma \| \rho_\beta) = \sum_{a : s_a > 0} \sum_{b=1}^d P_{ab} \, s_a \ln\!\left(\frac{r_b}{s_a}\right) \le \sum_{a : s_a > 0} \sum_{b=1}^d P_{ab}(r_b - s_a) \le \sum_{b=1}^d \left(\sum_{a=1}^d P_{ab}\right) r_b - \sum_{a : s_a > 0} s_a \sum_{b=1}^d P_{ab} = 1 - 1 = 0,
$$

hence $S(\sigma \| \rho_\beta) \ge 0$, with equality iff every $s_a > 0$ satisfies $s_a = r_b$ whenever $P_{ab} > 0$, forcing $\sigma = \rho_\beta$. Substituting $\ln \rho_\beta = -\beta H - (\ln Z(\beta))I$ into $\operatorname{Tr}(\sigma(\ln\sigma - \ln\rho_\beta)) \ge 0$ gives

$$
\beta \operatorname{Tr}(H\sigma) + \operatorname{Tr}(\sigma \ln \sigma) + \ln Z(\beta) \ge 0 \implies F(\sigma) = \operatorname{Tr}(H\sigma) + \frac{1}{\beta}\operatorname{Tr}(\sigma \ln \sigma) \ge -\frac{1}{\beta}\ln Z(\beta) = F(\rho_\beta).
$$

For $\operatorname{Tr}(H\sigma) \ge E_1$, expand $\operatorname{Tr}(H\sigma) = \sum_b E_b \langle b|\sigma|b\rangle \ge E_1 \sum_b \langle b|\sigma|b\rangle = E_1 \operatorname{Tr}(\sigma) = E_1$.

Finally, for (2), as $\beta \to 0^+$, $e^{-\beta E_j} \to 1$ for every $j$, so $Z(\beta) \to d$ and $p_j(\beta) \to 1/d$, giving $\rho_\beta \to I/d$. Multiplying numerator and denominator of $p_j(\beta)$ by $e^{+\beta E_1}$ gives $p_j(\beta) = \frac{e^{-\beta(E_j - E_1)}}{g_1 + \sum_{E_k > E_1} e^{-\beta(E_k - E_1)}}$; as $\beta \to \infty$, every excited exponential $e^{-\beta(E_k - E_1)} \to 0$, sending $p_j(\beta) \to 1/g_1$ for ground states ($E_j = E_1$) and $0$ otherwise, so $\rho_\beta \to \Pi_1 / g_1$. $\square$

:::

:::`
  },

  'L96-adiabatic-evolution-gaps': {
    theory: String.raw`### Distinguish a moving eigenvector from the moving state

Given a smoothly varying Hamiltonian family $H(s) = H(s)^\dagger$ parameterized by normalized time $s = t / T \in [0, 1]$ over total duration $T > 0$, Schrödinger's equation $i\hbar \partial_t |\psi\rangle = H |\psi\rangle$ becomes, by the chain rule $\frac{d}{dt} = \frac{1}{T}\frac{d}{ds}$,

$$
\frac{i\hbar}{T}\frac{d}{ds}|\psi(s)\rangle = H(s)|\psi(s)\rangle.
$$

:::definition Instantaneous Eigenbasis, Spectral Gap, and Adiabatic Path

Suppose for each $s \in [0, 1]$, $H(s)$ has orthonormal instantaneous eigenstates $\{|E_n(s)\rangle\}_{n=0}^{d-1}$ with eigenvalues $E_0(s) < E_1(s) \le \dots \le E_{d-1}(s)$ (chosen smoothly in $s$). The **instantaneous ground-state gap** is $\Delta(s) = E_1(s) - E_0(s) > 0$, with minimum gap $\Delta_{\min} = \min_{s \in [0, 1]} \Delta(s)$.

:::

### See where transitions enter the equation

When a state starts in $|E_0(0)\rangle$, transitions into excited state $|E_m(s)\rangle$ ($m \neq 0$) depend directly on how fast the eigenstates turn relative to the energy splitting $E_m(s) - E_0(s)$.

:::theorem Non-Adiabatic Coupling Identity and First-Order Transition Amplitude

For any smooth non-degenerate eigenpair family $H(s)|E_n(s)\rangle = E_n(s)|E_n(s)\rangle$:
1. **Coupling Identity:** For every $m \neq n$,
   $$
   \langle E_m(s) | \partial_s E_n(s) \rangle = \frac{\langle E_m(s) | \partial_s H(s) | E_n(s) \rangle}{E_n(s) - E_m(s)}.
   $$
2. **Adiabatic Amplitude Dynamics:** Expanding $|\psi(s)\rangle = \sum_{n=0}^{d-1} c_n(s) e^{i\theta_n(s)} |E_n(s)\rangle$ with dynamical phase $\theta_n(s) = -\frac{T}{\hbar}\int_0^s E_n(u)\,du$ and parallel-transport gauge $\langle E_n(s) | \partial_s E_n(s) \rangle = 0$ yields
   $$
   \frac{d c_m}{ds} = -\sum_{n \neq m} c_n(s) \frac{\langle E_m(s) | \partial_s H(s) | E_n(s) \rangle}{E_n(s) - E_m(s)} e^{i(\theta_n(s) - \theta_m(s))}.
   $$
   Consequently, integrating rapidly oscillating phase factors $e^{i T \int (E_m - E_n)du / \hbar}$ by parts makes excited-state leakage vanish as $O(1 / (T \Delta_{\min}^2))$ (for smooth paths with bounded derivatives) as $T \to \infty$.

:::proof

For (1), differentiate the instantaneous eigenvalue equation $H(s)|E_n(s)\rangle = E_n(s)|E_n(s)\rangle$ with respect to $s$:

$$
(\partial_s H(s))|E_n(s)\rangle + H(s)|\partial_s E_n(s)\rangle = (\partial_s E_n(s))|E_n(s)\rangle + E_n(s)|\partial_s E_n(s)\rangle.
$$

Projecting on the left with $\langle E_m(s)|$ for $m \neq n$, use orthogonality $\langle E_m(s) | E_n(s) \rangle = 0$ and Hermiticity $\langle E_m(s)|H(s)|\partial_s E_n(s)\rangle = (H(s)|E_m(s)\rangle)^\dagger |\partial_s E_n(s)\rangle = E_m(s)\langle E_m(s)|\partial_s E_n(s)\rangle$:

$$
\langle E_m(s)|\partial_s H(s)|E_n(s)\rangle = \bigl(E_n(s) - E_m(s)\bigr)\langle E_m(s)|\partial_s E_n(s)\rangle.
$$

Dividing by $E_n(s) - E_m(s) \neq 0$ establishes (1).

For (2), first notice we may enforce $\langle E_n(s) | \partial_s E_n(s) \rangle = 0$ cleanly by rephasing $|E_n(s)\rangle \mapsto e^{-i\gamma_n(s)}|E_n(s)\rangle$ with $\gamma_n'(s) = -i\langle E_n(s)|\partial_s E_n(s)\rangle \in \mathbb{R}$ (which is real because $0 = \partial_s \langle E_n|E_n\rangle = 2\operatorname{Re}\langle E_n|\partial_s E_n\rangle$). Next substitute $|\psi(s)\rangle = \sum_n c_n(s) e^{i\theta_n(s)} |E_n(s)\rangle$ into $\frac{i\hbar}{T}\partial_s |\psi\rangle = H(s)|\psi\rangle$; using $\frac{i\hbar}{T}\dot{\theta}_n(s) = -E_n(s)$, the $H(s)$ and $\dot{\theta}_n$ terms cancel identically, leaving

$$
\sum_{n=0}^{d-1} e^{i\theta_n(s)} \bigl(\dot{c}_n(s)|E_n(s)\rangle + c_n(s)|\partial_s E_n(s)\rangle\bigr) = 0.
$$

Taking the inner product with $\langle E_m(s)| e^{-i\theta_m(s)}$ and using $\langle E_m|\partial_s E_m\rangle = 0$ gives $\dot{c}_m(s) = -\sum_{n \neq m} c_n(s)\langle E_m|\partial_s E_n\rangle e^{i(\theta_n(s) - \theta_m(s))}$. Substituting (1) completes the formula. When $T \gg 1$ and $E_n - E_m \neq 0$, writing $e^{i(\theta_n - \theta_m)} = \frac{\hbar}{i T (E_m - E_n)} \frac{d}{ds} e^{i(\theta_n - \theta_m)}$ and integrating from $0$ to $1$ by parts introduces one extra factor of $\frac{\hbar}{T(E_m - E_n)}$, explaining why both the driving derivative $\langle E_m|\partial_s H|E_n\rangle$ and inverse-square gap $\Delta(s)^{-2}$ govern transition errors. $\square$

:::

:::

:::theorem Avoided Crossing Gap vs. Commuting Gap-Closure Breakdown

1. **Interpolating Field Avoided Crossing:** For $H(s) = -E\bigl[(1 - s)Z + s X\bigr]$ ($E > 0$, $s \in [0, 1]$), the exact energy gap is $\Delta(s) = 2E\sqrt{(1 - s)^2 + s^2}$, attaining positive minimum $\Delta_{\min} = \sqrt{2} E > 0$ at $s = 1/2$, while a sudden switch ($T \to 0$) leaves initial ground state $|0\rangle$ with final ground overlap $|\langle + | 0 \rangle|^2 = 1/2$.
2. **Commuting Gap Closure:** By contrast, for $H_{\mathrm{cross}}(s) = -E(1 - 2s)Z$, the gap vanishes at $s = 1/2$, and for **every** schedule duration $T > 0$, time evolution from $|0\rangle$ yields $0$ probability of reaching the final ground state $|1\rangle$.

:::proof

For (1), since $\{X, Z\} = 0$ and $X^2 = Z^2 = I$ (L15), squaring $H(s)$ cancels the cross term:

$$
H(s)^2 = E^2\bigl((1-s)^2 Z^2 + s^2 X^2 + s(1-s)\{X, Z\}\bigr) = E^2\bigl((1-s)^2 + s^2\bigr)I.
$$

Because $\operatorname{Tr}(H(s)) = 0$ (traceless combination of $X$ and $Z$), its two eigenvalues are $\pm E\sqrt{(1-s)^2 + s^2}$, so their gap is $\Delta(s) = 2E\sqrt{(1-s)^2 + s^2}$. Completing the square $(1-s)^2 + s^2 = 2(s - 1/2)^2 + 1/2$ shows the unique minimum occurs at $s = 1/2$ with $\Delta(1/2) = 2E/\sqrt{2} = \sqrt{2} E > 0$. At $s = 0$, $H(0) = -EZ$ has ground state $|0\rangle$ (eigenvalue $-E$); at $s = 1$, $H(1) = -EX$ has ground state $|+\rangle = \frac{|0\rangle + |1\rangle}{\sqrt{2}}$. An instantaneous quench leaves $|\psi(1)\rangle = |0\rangle$, giving overlap $|\langle + | 0 \rangle|^2 = 1/2$, whereas $T \to \infty$ converges to $|\langle + | \psi(1)\rangle|^2 \to 1$.

For (2), the eigenvalues of $H_{\mathrm{cross}}(s) = -E(1 - 2s)Z$ are $\mp E(1 - 2s)$, which cross at $s = 1/2$ ($\Delta(1/2) = 0$) and swap ground state from $|0\rangle$ ($s < 1/2$) to $|1\rangle$ ($s > 1/2$). Because $H_{\mathrm{cross}}(s)$ is proportional to the fixed diagonal operator $Z$ for all $s$, $[H_{\mathrm{cross}}(s_1), H_{\mathrm{cross}}(s_2)] = 0$ and $|0\rangle$ is an instantaneous eigenstate at every time ($H_{\mathrm{cross}}(s)|0\rangle = -E(1-2s)|0\rangle$). Integrating Schrödinger's equation directly gives $|\psi(s)\rangle = e^{i\phi(s)} |0\rangle$ (a pure phase), so $|\langle 1 | \psi(1)\rangle|^2 = |e^{i\phi(1)}\langle 1 | 0\rangle|^2 = 0$ regardless of $T$. $\square$

:::

:::`
  }
};
