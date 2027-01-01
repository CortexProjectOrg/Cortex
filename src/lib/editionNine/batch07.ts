import type { EditionNineContentUpgrade } from './types';

export const EDITION_NINE_BATCH_07: Record<string, EditionNineContentUpgrade> = {
  'L73-quantum-lc-resonator': {
    lemmaSection: String.raw`### Supporting Lemma: Positive Semidefiniteness and Number-Basis Shift Rules

The algebraic ladder diagonalization $H = \hbar\omega(a^\dagger a + \frac{1}{2}I)$ relies on proving that $[a, a^\dagger] = I$ with vacuum condition $a|0\rangle = 0$ creates a strict ladder of orthogonal eigenstates spaced by $\hbar\omega$.

:::lemma Fock Orthonormality and Creation/Annihilation Norm Identity

Suppose $[a, a^\dagger] = I$ on Hilbert space $\mathcal{H}$ with unit vacuum $|0\rangle$ obeying $a|0\rangle = 0$, and define unnormalized vectors $\tilde{v}_n = (a^\dagger)^n |0\rangle$ ($n \ge 0$). Then for every integer $n \ge 0$:
1. $(a^\dagger a)\tilde{v}_n = n \tilde{v}_n$.
2. $a \tilde{v}_n = n \tilde{v}_{n-1}$ (with $\tilde{v}_{-1} = 0$), and $\|\tilde{v}_n\|_2^2 = n!$, making $|n\rangle = \tilde{v}_n / \sqrt{n!}$ orthonormal with $a|n\rangle = \sqrt{n}|n-1\rangle$ and $a^\dagger|n\rangle = \sqrt{n+1}|n+1\rangle$.

:::proof

Induct on $n \ge 0$ (L71). For $n = 0$, $a\tilde{v}_0 = a|0\rangle = 0$, $(a^\dagger a)\tilde{v}_0 = 0$, and $\|\tilde{v}_0\|_2^2 = 1 = 0!$.
Assuming the claims for $n$, use $[a, a^\dagger] = I \iff a a^\dagger = a^\dagger a + I$ to evaluate $a \tilde{v}_{n+1} = a a^\dagger \tilde{v}_n = (a^\dagger a + I)\tilde{v}_n = (n + 1)\tilde{v}_n$. Multiplying on the left by $a^\dagger$ yields $(a^\dagger a)\tilde{v}_{n+1} = (n + 1)a^\dagger \tilde{v}_n = (n + 1)\tilde{v}_{n+1}$. Computing the norm gives
$$
\|\tilde{v}_{n+1}\|_2^2 = \langle a^\dagger \tilde{v}_n, a^\dagger \tilde{v}_n \rangle = \langle \tilde{v}_n, a \tilde{v}_{n+1} \rangle = (n + 1)\|\tilde{v}_n\|_2^2 = (n + 1) \cdot n! = (n + 1)!.
$$
Because Hermitian number operator $N = a^\dagger a$ has distinct integer eigenvalues $n$, states $|m\rangle, |n\rangle$ for $m \neq n$ are orthogonal (L08/L131). Rescaling by $\sqrt{n!}$ yields $a|n\rangle = \frac{n \tilde{v}_{n-1}}{\sqrt{n!}} = \sqrt{n}|n-1\rangle$ and $a^\dagger|n\rangle = \frac{\tilde{v}_{n+1}}{\sqrt{n!}} = \sqrt{n+1}|n+1\rangle$. $\square$

:::

:::`,
    exercise: String.raw`Prove canonical commutation bounds, Fock-cutoff defects, and LC scaling laws.

**Exercise 1 — Proof of Finite-Dimensional Canonical Commutator No-Go ($[A, B] = I$ Impossible on Finite Matrices).**
Let $N \ge 1$ and let $A, B \in \mathbb{C}^{N \times N}$ be *any* finite-dimensional square matrices. Prove rigorously using trace cyclicity that $[A, B] = c I_N$ forces $c = 0$, proving why a harmonic oscillator obeying $[a, a^\dagger] = I$ necessarily requires an infinite-dimensional Hilbert space and explaining the boundary defect in $a_N$ at cutoff $|N\rangle$.

:::hint
Take $\operatorname{Tr}(AB - BA) = \operatorname{Tr}(AB) - \operatorname{Tr}(BA) = 0$ and compare with $\operatorname{Tr}(c I_N) = c N$!
:::

:::solution
**Formal Proof.**
By linearity and cyclic invariance of the trace on finite matrices ($\operatorname{Tr}(AB) = \operatorname{Tr}(BA)$, L05/L130):
$$
\operatorname{Tr}([A, B]) = \operatorname{Tr}(AB - BA) = \operatorname{Tr}(AB) - \operatorname{Tr}(BA) = 0.
$$
If $[A, B] = c I_N$, then $0 = \operatorname{Tr}(c I_N) = c N$, forcing $c = 0$ since $N \ge 1$.
For the truncated Fock projector $\Pi_N = \sum_{n=0}^N |n\rangle\langle n|$ (space dimension $N + 1$) with $a_N = \Pi_N a \Pi_N$ and $a_N^\dagger = \Pi_N a^\dagger \Pi_N$, we compute $\operatorname{Tr}([a_N, a_N^\dagger]) = 0$, consistent with the cutoff defect formula $\operatorname{Tr}(\Pi_N - (N+1)|N\rangle\langle N|) = (N+1) - (N+1) = 0$: every level $0 \le n < N$ contributes $+1$, while the ceiling state $|N\rangle$ absorbs the entire defect $-N$ because $a_N^\dagger|N\rangle = 0$! $\square$
:::

**Exercise 2 — Three-Level Truncation Commutator Defect at $|2\rangle$.**
Retain states $\{|0\rangle, |1\rangle, |2\rangle\}$ ($N = 2$ cutoff).
(a) Compute explicitly $a_2 a_2^\dagger |2\rangle$ and $a_2^\dagger a_2 |2\rangle$, prove that $[a_2, a_2^\dagger]|2\rangle = -2|2\rangle$, and verify $\operatorname{Tr}([a_2, a_2^\dagger]) = 1 + 1 - 2 = 0$.
(b) Prove mathematically why significant $|2\rangle$-level population signals Fock-truncation error under a coherent drive or nonlinear coupling into $|3\rangle$.

:::hint
Since $a_2^\dagger|2\rangle = \Pi_2(\sqrt{3}|3\rangle) = 0$, evaluate $(a_2 a_2^\dagger - a_2^\dagger a_2)|2\rangle$.
:::

:::solution
**Formal Proof.**
(a) On the truncated $3$-level subspace $\mathcal{H}_2 = \operatorname{span}\{|0\rangle, |1\rangle, |2\rangle\}$, $a_2|2\rangle = \sqrt{2}|1\rangle$ and $a_2^\dagger|1\rangle = \sqrt{2}|2\rangle$, so $a_2^\dagger a_2|2\rangle = 2|2\rangle$. However, in the untruncated oscillator $a^\dagger|2\rangle = \sqrt{3}|3\rangle \perp \mathcal{H}_2$, so applying projector $\Pi_2$ annihilates it: $a_2^\dagger|2\rangle = \Pi_2 a^\dagger |2\rangle = 0$, making $a_2 a_2^\dagger|2\rangle = 0$. Therefore $[a_2, a_2^\dagger]|2\rangle = 0 - 2|2\rangle = -2|2\rangle$, matching $+1$ on $|0\rangle, |1\rangle$ and $-2$ on $|2\rangle$ with trace $0$.

(b) In any physical drive $H_{\mathrm{drive}} \propto (a + a^\dagger)$, the transition matrix element $\langle 3 | a^\dagger | 2 \rangle = \sqrt{3}$ out of $|2\rangle$ to $|3\rangle$ is *larger* than $\langle 2 | a^\dagger | 1 \rangle = \sqrt{2}$. Setting $\Pi_2 a^\dagger |2\rangle = 0$ artificially builds an unphysical hard reflecting wall at $N = 2$ with reversed commutator eigenvalue $-2$ instead of $+1$, reflecting population back downward rather than leaking naturally into $|3\rangle$. $\square$
:::`,
    reflectionPrompts: [
      'Why does Tr([a_N, a_N*]) = 0 automatically force the truncated ceiling eigenvalue -N to cancel the N lower levels +1?',
      'Which physical parameter omega = 1/sqrt(LC) sets the energy spacing hbar*omega between adjacent Fock rungs?'
    ]
  },
  'L74-coherent-drives-rabi-oscillations': {
    lemmaSection: String.raw`### Supporting Lemma: Closed-Form SU(2) Rotation Identity for Pauli Axis Drives

Integrating the rotating-wave Schrödinger equation $i\hbar \dot{\psi} = H_{\mathrm{rot}}\psi$ via the matrix exponential (L140) reduces to expanding $e^{-i (\theta/2) (\hat{n} \cdot \vec{\sigma})}$ via Taylor parity on $(\hat{n} \cdot \vec{\sigma})^2 = I$.

:::lemma SU(2) Axis-Angle Exponential Identity ($\exp(-i\frac{\theta}{2}\hat{n}\cdot\vec{\sigma})$)

For any unit vector $\hat{n} = (n_x, n_y, n_z) \in \mathbb{R}^3$ ($n_x^2 + n_y^2 + n_z^2 = 1$) and any angle $\theta \in \mathbb{R}$, let $P_{\hat{n}} = \hat{n} \cdot \vec{\sigma} = n_x X + n_y Y + n_z Z$. Then $P_{\hat{n}}^2 = I$, and consequently
$$
\exp\left(-i\frac{\theta}{2} P_{\hat{n}}\right) = \cos\left(\frac{\theta}{2}\right) I - i \sin\left(\frac{\theta}{2}\right) P_{\hat{n}}.
$$

:::proof

Because distinct Paulis anticommute ($\{X, Y\} = \{Y, Z\} = \{Z, X\} = 0$, L15) and square to identity ($X^2 = Y^2 = Z^2 = I$), expanding $P_{\hat{n}}^2$ eliminates all cross terms:
$$
P_{\hat{n}}^2 = (n_x^2 + n_y^2 + n_z^2) I + n_x n_y \{X, Y\} + n_x n_z \{X, Z\} + n_y n_z \{Y, Z\} = 1 \cdot I + 0 = I.
$$
By induction (L71), $P_{\hat{n}}^{2m} = I$ and $P_{\hat{n}}^{2m+1} = P_{\hat{n}}$ for all $m \ge 0$. Grouping even and odd powers in the matrix exponential power series (L137, L140, L141) gives
$$
\sum_{k=0}^\infty \frac{(-i\theta/2)^k}{k!} P_{\hat{n}}^k = \left(\sum_{m=0}^\infty \frac{(-1)^m (\theta/2)^{2m}}{(2m)!}\right) I - i\left(\sum_{m=0}^\infty \frac{(-1)^m (\theta/2)^{2m+1}}{(2m+1)!}\right) P_{\hat{n}} = \cos\left(\frac{\theta}{2}\right) I - i \sin\left(\frac{\theta}{2}\right) P_{\hat{n}}. \quad \square
$$

:::

:::`,
    exercise: String.raw`Prove Rabi transition probability laws and separate pulse duration vs. azimuthal drive phase.

**Exercise 1 — Proof of Resonant vs. Detuned Rabi Formula $P_1(t) = \frac{\Omega^2}{\Omega^2+\Delta^2}\sin^2(\frac{\Omega_{\mathrm{eff}}t}{2})$.**
Using $U_{\mathrm{rot}}(t) = \cos\left(\frac{\Omega_{\mathrm{eff}}t}{2}\right) I - i\sin\left(\frac{\Omega_{\mathrm{eff}}t}{2}\right)\frac{\Omega(\cos\phi X + \sin\phi Y) - \Delta Z}{\Omega_{\mathrm{eff}}}$ acting on $|0\rangle$ ($Z|0\rangle = |0\rangle$, $X|0\rangle = |1\rangle$, $Y|0\rangle = i|1\rangle$), prove cleanly that:
(a) $|\langle 1 | U_{\mathrm{rot}}(t) | 0 \rangle|^2 = \frac{\Omega^2}{\Omega^2 + \Delta^2}\sin^2\left(\frac{\Omega_{\mathrm{eff}} t}{2}\right)$.
(b) Prove $P_1(t)$ attains maximum $1$ iff $\Delta = 0$ (exact resonance), and is strictly independent of the drive phase $\phi \in \mathbb{R}$.

:::hint
Inspect ONLY the coefficient of $|1\rangle$ in $U_{\mathrm{rot}}(t)|0\rangle$: neither $I$ nor $Z$ sends $|0\rangle$ to $|1\rangle$, leaving only $\Omega(\cos\phi + i\sin\phi) = \Omega e^{i\phi}$!
:::

:::solution
**Formal Proof.**
(a) Apply $U_{\mathrm{rot}}(t)$ to $|0\rangle$, noting $I|0\rangle = |0\rangle$, $Z|0\rangle = |0\rangle$, $X|0\rangle = |1\rangle$, and $Y|0\rangle = i|1\rangle$:
$$
U_{\mathrm{rot}}(t)|0\rangle = \left[\cos\left(\frac{\Omega_{\mathrm{eff}}t}{2}\right) + i\frac{\Delta}{\Omega_{\mathrm{eff}}}\sin\left(\frac{\Omega_{\mathrm{eff}}t}{2}\right)\right]|0\rangle - i\frac{\Omega}{\Omega_{\mathrm{eff}}}\sin\left(\frac{\Omega_{\mathrm{eff}}t}{2}\right)(\cos\phi + i\sin\phi)|1\rangle.
$$
Taking the squared modulus of the $|1\rangle$ amplitude (where $|\cos\phi + i\sin\phi| = |e^{i\phi}| = 1$ and $\Omega_{\mathrm{eff}}^2 = \Omega^2 + \Delta^2$) yields
$$
P_1(t) = |\langle 1 | U_{\mathrm{rot}}(t) | 0 \rangle|^2 = \frac{\Omega^2}{\Omega^2 + \Delta^2} \sin^2\left(\frac{\Omega_{\mathrm{eff}}t}{2}\right).
$$
(b) Because $\sin^2(\cdot) \le 1$, the maximum over $t$ is $\frac{\Omega^2}{\Omega^2 + \Delta^2}$, which equals $1$ iff $\Delta = 0$. Since $|e^{i\phi}|^2 = 1$ for every $\phi \in \mathbb{R}$, both computational-basis populations $P_0(t)$ and $P_1(t)$ are completely independent of $\phi$. $\square$
:::

**Exercise 2 — Half-Pi Pulse Superposition and Phase-Shifted Axis Proof.**
A resonant pulse ($\Delta = 0$) at phase $\phi = 0$ achieves full inversion $|0\rangle \to -i|1\rangle$ at duration $T_\pi = 100\,\text{ns}$ ($\Omega T_\pi = \pi$).
(a) Determine the exact duration $T_{\pi/2}$ yielding equal computational populations $P_0 = P_1 = 1/2$, and write the normalized states at $T_{\pi/2}$ for $\phi = 0$ vs. $\phi = \pi/2$.
(b) Prove mathematically using the Pauli observables $X$ and $Y$ why a $Z$-basis histogram cannot distinguish $\phi = 0$ from $\phi = \pi/2$, whereas an $X$-basis or $Y$-basis measurement separates them completely ($\langle Y \rangle = -1$ vs. $\langle X \rangle = +1$).

:::hint
At $\phi = 0$ and $\Omega t = \pi/2$, $U = R_x(\pi/2) = \frac{1}{\sqrt{2}}(I - iX)$; at $\phi = \pi/2$, $U = R_y(\pi/2) = \frac{1}{\sqrt{2}}(I - iY)$.
:::

:::solution
**Formal Proof.**
(a) Since $\Delta = 0$, $P_1(t) = \sin^2(\Omega t / 2)$ hits $1/2$ at $\Omega t / 2 = \pi / 4 \implies \Omega t = \pi / 2$. Since $\Omega T_\pi = \pi$ with $T_\pi = 100\,\text{ns}$, we get $T_{\pi/2} = T_\pi / 2 = 50\,\text{ns}$.
- At $\phi = 0$: $R_x(\pi/2)|0\rangle = \frac{1}{\sqrt{2}}(|0\rangle - i|1\rangle) = |{-i}\rangle_Y$ (eigenstate of $Y$ with eigenvalue $-1$).
- At $\phi = \pi/2$: $R_y(\pi/2)|0\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle) = |+\rangle$ (since $-i Y |0\rangle = -i(i|1\rangle) = +|1\rangle$, eigenstate of $X$ with eigenvalue $+1$).
(b) Both states have identical $Z$-populations $P_0 = |1/\sqrt{2}|^2 = 1/2$ and $P_1 = |\pm i \text{ or } 1|^2 / 2 = 1/2$, so $Z$-measurements yield indistinguishable uniform coin flips. Checking $\langle X \rangle$ and $\langle Y \rangle$: for $\phi = 0$, $\langle X \rangle = \frac{1}{2}(i - i) = 0$ while $\langle Y \rangle = -1$; for $\phi = \pi/2$, $\langle X \rangle = +1$ while $\langle Y \rangle = 0$! Rotating $\phi$ rotates the equatorial axis in the Bloch $xy$-plane by $\pi/2$ without changing polar latitude $Z$. $\square$
:::`,
    reflectionPrompts: [
      'Why does off-resonant detuning Delta > 0 simultaneously speed up the Rabi oscillation frequency Omega_eff and cap its contrast strictly below 1?',
      'Notice how phase shift phi -> phi + pi/2 changes X-axis rotation R_x into Y-axis rotation R_y, only detectable after projecting onto an orthogonal equatorial axis.'
    ]
  },
  'L75-transmon-anharmonicity-leakage': {
    lemmaSection: String.raw`### Supporting Lemma: Ladder Expectation of the Quartic Josephson Perturbation $\varphi^4$

First-order perturbation theory extracts the transmon anharmonicity $\alpha \approx -E_C$ directly from the diagonal expectation value of $\varphi^4 = \varphi_{\mathrm{zpf}}^4 (a + a^\dagger)^4$ in Fock state $|n\rangle$. Only the balanced terms with two $a$'s and two $a^\dagger$'s preserve $n$ and contribute on the diagonal!

:::lemma Diagonal Fock Matrix Elements of $(a + a^\dagger)^4$

Let $[a, a^\dagger] = I$ on Fock states $|n\rangle$ ($n \ge 0$) with $N = a^\dagger a$. Among the $2^4 = 16$ operator monomials in $(a + a^\dagger)^4$, precisely $6$ preserve particle number, and their sum has exact diagonal expectation value
$$
\langle n | (a + a^\dagger)^4 | n \rangle = 6n^2 + 6n + 3.
$$

:::proof

Every monomial with $k$ factors of $a^\dagger$ and $4 - k$ factors of $a$ shifts particle number by $2k - 4$, which vanishes diagonally unless $k = 2$. Exactly $\binom{4}{2} = 6$ ordered strings contain two $a$'s and two $a^\dagger$'s:
- $a a a^\dagger a^\dagger |n\rangle = (n + 1)(n + 2)|n\rangle$;
- $a^\dagger a^\dagger a a |n\rangle = n(n - 1)|n\rangle$;
- $a^\dagger a a^\dagger a |n\rangle = n^2 |n\rangle$;
- $a a^\dagger a a^\dagger |n\rangle = (n + 1)^2 |n\rangle$;
- $a^\dagger a a a^\dagger |n\rangle = n(n + 1)|n\rangle$;
- $a a^\dagger a^\dagger a |n\rangle = (n + 1)n |n\rangle$.
Verify each directly via $a^\dagger a |n\rangle = n|n\rangle$ and $a a^\dagger |n\rangle = (n + 1)|n\rangle$ (Supporting Lemma L73)! Summing all six quadratic polynomials:
$$
(n^2 + 3n + 2) + (n^2 - n) + n^2 + (n^2 + 2n + 1) + (n^2 + n) + (n^2 + n) = 6n^2 + 6n + 3. \quad \square
$$

:::

:::`,
    exercise: String.raw`Derive transmon anharmonicity from quartic perturbation and analyze DRAG pulse bandwidth scaling.

**Exercise 1 — Deriving Negative Anharmonicity $\alpha = E_{12} - E_{01} \approx -E_C$ From $\langle n|\varphi^4|n\rangle$.**
Set the harmonic oscillator Hamiltonian $H_0 = 4E_C n^2 + \frac{1}{2} E_J \varphi^2$ (with $\hbar\omega_p = \sqrt{8 E_J E_C}$ and zero-point phase $\varphi_{\mathrm{zpf}} = (2E_C / E_J)^{1/4}$, where $\varphi = \varphi_{\mathrm{zpf}}(a + a^\dagger)$), and take first-order quartic perturbation $V = -\frac{E_J}{24} \varphi^4$.
(a) Using $\langle n | (a + a^\dagger)^4 | n \rangle = 6n^2 + 6n + 3$ (Supporting Lemma), compute the first-order energy correction $\Delta E_n = \langle n | V | n \rangle$ explicitly in terms of $E_C$ and $n$.
(b) Prove cleanly that the transition frequency step satisfies $E_{12} - E_{01} = (E_2 - E_1) - (E_1 - E_0) = -E_C$ (negative anharmonicity independent of $E_J$ at leading order!).

:::hint
Compute $\frac{E_J}{24} \varphi_{\mathrm{zpf}}^4 = \frac{E_J}{24} \cdot \frac{2 E_C}{E_J} = \frac{E_C}{12}$, multiply by $(6n^2 + 6n + 3)$, and evaluate $\Delta E_2 - 2\Delta E_1 + \Delta E_0$ (since $H_0$ is equally spaced)!
:::

:::solution
**Formal Proof.**
(a) Substitute $\varphi_{\mathrm{zpf}}^4 = \frac{2 E_C}{E_J}$ into $\Delta E_n = -\frac{E_J}{24}\varphi_{\mathrm{zpf}}^4 \langle n|(a+a^\dagger)^4|n\rangle$:
$$
\Delta E_n = -\frac{E_J}{24} \cdot \frac{2 E_C}{E_J} (6n^2 + 6n + 3) = -\frac{E_C}{12}(6n^2 + 6n + 3) = -\frac{E_C}{2}\left(n^2 + n + \frac{1}{2}\right).
$$
(b) In the harmonic Hamiltonian $H_0 = \hbar\omega_p(N + \frac{1}{2})$, consecutive level spacings $(E_2^{(0)} - E_1^{(0)}) - (E_1^{(0)} - E_0^{(0)}) = \hbar\omega_p - \hbar\omega_p = 0$. Therefore at first order in $V$,
$$
\alpha := E_{12} - E_{01} = \Delta E_2 - 2\Delta E_1 + \Delta E_0.
$$
Evaluating at $n = 0, 1, 2$ gives $\Delta E_0 = -\frac{1}{4}E_C$, $\Delta E_1 = -\frac{5}{4}E_C$, and $\Delta E_2 = -\frac{13}{4}E_C$, hence
$$
\alpha = -\frac{13}{4} E_C - 2\left(-\frac{5}{4} E_C\right) + \left(-\frac{1}{4} E_C\right) = \frac{-13 + 10 - 1}{4} E_C = -E_C < 0.
$$
Because $\varphi_{\mathrm{zpf}}^4 E_J \propto E_C$, the Josephson energy $E_J$ cancels cleanly from the leading anharmonicity! $\square$
:::

**Exercise 2 — Time-Frequency Pulse Compression ($40\,\text{ns} \to 10\,\text{ns}$) and Why Amplitude Alone Misses Leakage.**
Suppose a smooth pulse envelope $\Omega_1(t)$ on $[0, T_1]$ with $T_1 = 40\,\text{ns}$ implements a $\pi$-pulse ($\int \Omega_1(t)\,dt = \pi$), and we define a compressed same-shape pulse $\Omega_2(t) = c\,\Omega_1(c t)$ over $[0, T_2]$ with $T_2 = 10\,\text{ns}$ ($c = T_1 / T_2 = 4$).
(a) Prove by change of variables (L136) that preserving pulse area $\int_0^{T_2} \Omega_2(t)\,dt = \pi$ forces peak amplitude $c = 4$ and scales the Fourier transform magnitude $|\widehat{\Omega}_2(\omega)| = |\widehat{\Omega}_1(\omega / c)|$ so spectral bandwidth widens by factor $c = 4$.
(b) Prove mathematically (via first-order Dyson integral for $|1\rangle \to |2\rangle$) why simply knowing the $4\times$ amplitude and bandwidth increase does not uniquely fix exact leakage probability $L = |\langle 2 | \psi(T) \rangle|^2$ without evaluating spectral weight at detuning $\omega = \alpha$, relative transition dipole ratio ($\sqrt{2}$ in harmonic limit), and accumulated dynamical phase!

:::hint
Compute $\int_0^{T/c} c\Omega_1(ct)\,e^{-i\omega t}\,dt$ via $u = ct$ ($du = c\,dt$)!
:::

:::solution
**Formal Proof.**
(a) Substituting $u = c t$ ($du = c\,dt$, $t \in [0, T_1/c] \leftrightarrow u \in [0, T_1]$) yields
$$
\int_0^{T_1/c} c\,\Omega_1(c t)\,dt = \int_0^{T_1} \Omega_1(u)\,du = \pi,
$$
confirming that peak amplitude must multiply by $c = 40/10 = 4$ to preserve $\pi$-pulse area. Taking the Fourier transform gives
$$
\widehat{\Omega}_2(\omega) = \int_{-\infty}^\infty c\,\Omega_1(ct)\,e^{-i\omega t}\,dt = \int_{-\infty}^\infty \Omega_1(u)\,e^{-i(\omega/c)u}\,du = \widehat{\Omega}_1\!\left(\frac{\omega}{c}\right).
$$
Any frequency cutoff $\omega_{1}$ satisfying $|\widehat{\Omega}_1(\omega_1)| = \delta$ shifts fourfold outward to $\omega_2 = c\,\omega_1 = 4\omega_1$, quadrupling the spectral bandwidth.

(b) In the rotating interaction frame of the $|1\rangle \leftrightarrow |2\rangle$ transition detuned by $\alpha$, first-order time-dependent perturbation gives transition amplitude proportional to $\lambda_{12} \int_0^T \Omega(t) b_1(t) e^{-i\alpha t}\,dt$, where $\lambda_{12} = \sqrt{2}$ is the $|1\rangle\leftrightarrow |2\rangle$ dipole ratio, $b_1(t)$ is the instantaneous $|1\rangle$ amplitude driven dynamically by $|0\rangle \leftrightarrow |1\rangle$, and interference at detuning $\alpha$ depends critically on how fast the envelope tails decay right at $\omega = \alpha$ (e.g. boxcar $O(1/\alpha)$ vs. Gaussian/raised-cosine $O(1/\alpha^k)$ or DRAG quadrature canceling $\widehat{\Omega}(\alpha) = 0$!). Thus scalar peak/bandwidth numbers alone cannot determine final $|2\rangle$-leakage without the specific frequency evaluation at $\alpha$, matrix elements, and state phase trajectory. $\square$
:::`,
    reflectionPrompts: [
      'Why is negative anharmonicity alpha = -E_C around -200 to -300 MHz large enough for DRAG-shaped ~20 ns gates yet small enough that fast 5 ns square pulses spill spectral energy into |2>?',
      'Notice how DRAG quadrature Omega_Q proportional to dOmega_I/dt acts in Fourier space as (1 - omega / (-alpha)) * Omega_hat(omega), zeroing weight directly at the leakage frequency!'
    ]
  },
  'L76-dispersive-readout': {
    lemmaSection: String.raw`### Supporting Lemma: Second-Order Schrieffer–Wolff Generator Elimination

When detuning $|\Delta| = |\omega_q - \omega_r|$ greatly exceeds resonator-qubit coupling $g$, an anti-Hermitian generator $S$ transforms $H_{\mathrm{JC}} = H_0 + V$ into $H_{\mathrm{eff}} = e^S H e^{-S}$ with $V$ eliminated at first order, replacing flip-flop exchange by a diagonal Stark/dispersive shift $\chi a^\dagger a Z$.

:::lemma First-Order Cancellation and Second-Order Commutator Expansion ($[S, H_0] = -V$)

Let $H_{\mathrm{JC}} = H_0 + V$ where $Z = |0\rangle\langle 0| - |1\rangle\langle 1|$, $\sigma_+ = |1\rangle\langle 0|$, $\sigma_- = |0\rangle\langle 1|$, $H_0/\hbar = \omega_r a^\dagger a - \frac{\omega_q}{2} Z$ (assigning ground state $|0\rangle$ energy $-\hbar\omega_q/2$ and excited state $|1\rangle$ energy $+\hbar\omega_q/2$), and $V/\hbar = g(a\sigma_+ + a^\dagger\sigma_-)$. Define the anti-Hermitian generator $S = \frac{g}{\Delta}(a\sigma_+ - a^\dagger\sigma_-)$ ($\Delta = \omega_q - \omega_r \neq 0$). Using $[a, a^\dagger] = I$, $[Z, \sigma_\pm] = \mp 2\sigma_\pm$, $\sigma_+\sigma_- = |1\rangle\langle 1|$, and $\sigma_-\sigma_+ = |0\rangle\langle 0|$:
1. $[S, H_0] = -V$, eliminating first-order off-diagonal exchange coupling identically.
2. $\frac{1}{2}[S, V] = \hbar\frac{g^2}{\Delta}\bigl(-a^\dagger a Z + |1\rangle\langle 1|\bigr) = -\hbar\frac{g^2}{\Delta}\left(\left(a^\dagger a + \frac{1}{2}\right)Z - \frac{1}{2}I\right)$.

:::proof

1. First evaluate $[S, a^\dagger a] = \frac{g}{\Delta}([a, a^\dagger a]\sigma_+ - [a^\dagger, a^\dagger a]\sigma_-) = \frac{g}{\Delta}(a\sigma_+ + a^\dagger\sigma_-)$ since $[a, a^\dagger a] = a$ and $[a^\dagger, a^\dagger a] = -a^\dagger$. Next, since $Z\sigma_+ = -\sigma_+$ and $\sigma_+ Z = +\sigma_+$, we have $[Z, \sigma_+] = -2\sigma_+ \implies [\sigma_+, -Z/2] = -\sigma_+$ and symmetrically $[-\sigma_-, -Z/2] = -\sigma_-$. Combining with weights $\omega_r$ and $\omega_q$:
$$
[S, H_0/\hbar] = \frac{g}{\Delta}(\omega_r - \omega_q)(a\sigma_+ + a^\dagger\sigma_-) = -\frac{g}{\Delta}\Delta (a\sigma_+ + a^\dagger\sigma_-) = -V/\hbar.
$$
2. Evaluate $[a\sigma_+ - a^\dagger\sigma_-, a\sigma_+ + a^\dagger\sigma_-] = 2[a\sigma_+, a^\dagger\sigma_-]$ (since $\sigma_+^2 = \sigma_-^2 = 0$). Expanding the commutator using $a a^\dagger = a^\dagger a + I$, $\sigma_+\sigma_- = |1\rangle\langle 1|$, and $\sigma_-\sigma_+ = |0\rangle\langle 0|$ yields
$$
[a\sigma_+, a^\dagger\sigma_-] = a a^\dagger \sigma_+ \sigma_- - a^\dagger a \sigma_- \sigma_+ = (a^\dagger a + I)|1\rangle\langle 1| - a^\dagger a |0\rangle\langle 0| = -a^\dagger a Z + |1\rangle\langle 1|.
$$
Multiplying by $\frac{\hbar g^2}{2\Delta}$ and substituting $|1\rangle\langle 1| = \frac{I - Z}{2}$ produces $\frac{1}{2}[S, V] = -\hbar\frac{g^2}{\Delta}\bigl((a^\dagger a + \frac{1}{2})Z - \frac{1}{2}I\bigr)$, shifting the resonator frequency by $\mp g^2/\Delta$ conditioned on qubit state $|0\rangle$ vs. $|1\rangle$. $\square$

:::

:::`,
    exercise: String.raw`Prove readout assignment inversion conditions, error propagation, and prior bias formulas.

**Exercise 1 — Assignment Matrix Analysis on Empirical Calibration Counts ($25/1000$ and $80/1000$).**
Out of $1{,}000$ ideal $|0\rangle$ preparations, a classifier labels $25$ as $\hat{1}$; out of $1{,}000$ ideal $|1\rangle$ preparations, it labels $80$ as $\hat{0}$.
(a) Write down the exact readout assignment matrix $M_{\mathrm{assign}}$, compute $e_{01}$, $e_{10}$, the equal-prior mean assignment error $\bar{e} = \frac{1}{2}(e_{01} + e_{10})$, and verify $M_{\mathrm{assign}}$ is invertible with explicit inverse $M_{\mathrm{assign}}^{-1}$.
(b) Suppose an unknown circuit produces measured probabilities $\hat{p} = (0.70, 0.30)^T$. Apply $M_{\mathrm{assign}}^{-1}$ to reconstruct the de-biased preparation probabilities $(p_0, p_1)^T$ and verify $p_0 + p_1 = 1$.

:::hint
$M_{\mathrm{assign}} = \begin{pmatrix} 1 - e_{01} & e_{10} \\ e_{01} & 1 - e_{10} \end{pmatrix}$. Note $\det(M_{\mathrm{assign}}) = 1 - e_{01} - e_{10}$.
:::

:::solution
**Formal Proof.**
(a) From the calibration trials: $e_{01} = \frac{25}{1000} = 0.025$ ($2.5\%$) and $e_{10} = \frac{80}{1000} = 0.080$ ($8.0\%$). Equal-prior average error is $\bar{e} = \frac{0.025 + 0.080}{2} = 0.0525$ ($5.25\%$). Notice $e_{01} < e_{10}$ primarily due to $T_1$ relaxation decaying $|1\rangle \to |0\rangle$ during the integration window, so tracking both rates separately avoids erasing asymmetric $|1\rangle$ decay bias! The assignment matrix and its determinant are
$$
M_{\mathrm{assign}} = \begin{pmatrix} 0.975 & 0.080 \\ 0.025 & 0.920 \end{pmatrix}, \qquad \det(M_{\mathrm{assign}}) = 1 - 0.025 - 0.080 = 0.895 \neq 0.
$$
By $2 \times 2$ cofactor inversion,
$$
M_{\mathrm{assign}}^{-1} = \frac{1}{0.895}\begin{pmatrix} 0.920 & -0.080 \\ -0.025 & 0.975 \end{pmatrix}.
$$
(b) Applying $M_{\mathrm{assign}}^{-1}$ to $\hat{p} = (0.70, 0.30)^T$ yields
$$
p_0 = \frac{0.920(0.70) - 0.080(0.30)}{0.895} = \frac{0.644 - 0.024}{0.895} = \frac{0.620}{0.895} \approx 0.6927,
$$
$$
p_1 = \frac{-0.025(0.70) + 0.975(0.30)}{0.895} = \frac{-0.0175 + 0.2925}{0.895} = \frac{0.275}{0.895} \approx 0.3073.
$$
Summing gives $p_0 + p_1 = \frac{0.620 + 0.275}{0.895} = \frac{0.895}{0.895} = 1$, because every column of $M_{\mathrm{assign}}$ sums to $1$ ($(1, 1) M_{\mathrm{assign}} = (1, 1) \implies (1, 1) M_{\mathrm{assign}}^{-1} = (1, 1)$). $\square$
:::

**Exercise 2 — Proof of Invertibility Equivalence ($\det M = 1 - e_{01} - e_{10} \neq 0$) and Shot-Noise Amplification.**
Prove algebraically that $\det(M_{\mathrm{assign}}) = 1 - e_{01} - e_{10}$ and deduce that whenever $e_{01} + e_{10} \ge 1$ ($e_{01} + e_{10} = 1$ makes both columns identical!), mitigation becomes impossible or label-inverted. Furthermore prove that mitigating empirical frequency $\hat{p}_1$ with $N_{\mathrm{shots}}$ binomial samples multiplies standard error by $\frac{1}{|1 - e_{01} - e_{10}|}$.

:::hint
Compute $(1 - e_{01})(1 - e_{10}) - e_{01} e_{10}$ and compute $p_1 = \frac{\hat{p}_1 - e_{01}}{1 - e_{01} - e_{10}}$ using $\hat{p}_0 = 1 - \hat{p}_1$!
:::

:::solution
**Formal Proof.**
Expanding $\det(M_{\mathrm{assign}})$ gives
$$
\det(M_{\mathrm{assign}}) = (1 - e_{01})(1 - e_{10}) - e_{01} e_{10} = 1 - e_{01} - e_{10} + e_{01} e_{10} - e_{01} e_{10} = 1 - e_{01} - e_{10}.
$$
Hence $M_{\mathrm{assign}}$ is invertible iff $e_{01} + e_{10} \neq 1$. When $e_{01} + e_{10} = 1$, we have $1 - e_{01} = e_{10}$ and $e_{01} = 1 - e_{10}$, making both columns identical (the readout channel erases all dependence on input bit $0$ vs. $1$).
Substituting $\hat{p}_0 = 1 - \hat{p}_1$ into the second row of $M_{\mathrm{assign}}^{-1} \hat{p}$ simplifies to
$$
p_1 = \frac{-e_{01}(1 - \hat{p}_1) + (1 - e_{01})\hat{p}_1}{1 - e_{01} - e_{10}} = \frac{\hat{p}_1 - e_{01}}{1 - e_{01} - e_{10}}.
$$
Holding $(e_{01}, e_{10})$ calibrated and fluctuating $\hat{p}_1$ by $\delta\hat{p}_1$ (with binomial standard deviation $\sigma_{\hat{p}_1} = \sqrt{\hat{p}_1(1-\hat{p}_1)/N_{\mathrm{shots}}}$) yields $\operatorname{SD}(p_1) = \frac{\operatorname{SD}(\hat{p}_1)}{|1 - e_{01} - e_{10}|}$, so weak readout separability ($1 - e_{01} - e_{10} \ll 1$) inflates sampling variance quadratically as $(1 - e_{01} - e_{10})^{-2}$. $\square$
:::`,
    reflectionPrompts: [
      'Why does asymmetry e_10 > e_01 naturally arise from finite T_1 energy decay during dispersive measurement integration?',
      'Notice how linear assignment inversion can transiently produce small negative probabilities when finite-shot sampling fluctuations push p_hat outside the convex cone of M_assign!'
    ]
  },
  'L77-three-qubit-repetition-code': {
    lemmaSection: String.raw`### Supporting Lemma: CPTP Completeness of the Bit-Flip Syndrome Recovery Channel

The 3-qubit repetition recovery $\mathcal{R}(\rho) = \sum_{s \in \mathbb{F}_2^2} (R_s \Pi_s) \rho (R_s \Pi_s)^\dagger$ performs projective syndrome measurement $\Pi_s$ on $\{Z_1 Z_2, Z_2 Z_3\}$ followed by Pauli correction $R_s$. Why is $\mathcal{R}$ guaranteed to be trace-preserving across *every* input state $\rho$, corrupted or not?

:::lemma Resolution of the Identity by Bit-Flip Syndrome Projectors

Let $\Pi_{(s_1, s_2)} = \frac{I + (-1)^{s_1} Z_1 Z_2}{2} \cdot \frac{I + (-1)^{s_2} Z_2 Z_3}{2}$ ($s_1, s_2 \in \{0, 1\}$), with unitary Pauli recovery $R_s$ ($R_s^\dagger R_s = I$). Define Kraus operators $K_s = R_s \Pi_s$. Then:
1. The four $\Pi_s$ are mutually orthogonal projectors summing cleanly to $I^{\otimes 3}$: $\sum_{s \in \mathbb{F}_2^2} \Pi_s = I^{\otimes 3}$.
2. $\sum_{s \in \mathbb{F}_2^2} K_s^\dagger K_s = I^{\otimes 3}$, proving $\mathcal{R}$ is trace-preserving CPTP.

:::proof

1. Define two commuting spectral projector pairs: $P_\pm^{(12)} = \frac{I \pm Z_1 Z_2}{2}$ and $P_\pm^{(23)} = \frac{I \pm Z_2 Z_3}{2}$. Clearly $P_+^{(12)} + P_-^{(12)} = I$ and $P_+^{(23)} + P_-^{(23)} = I$, and $(P_a^{(12)})^2 = P_a^{(12)}$, $P_+^{(12)} P_-^{(12)} = 0$ (since $(Z_1 Z_2)^2 = I$). Because $[Z_1 Z_2, Z_2 Z_3] = 0$, the product projections $\Pi_{(s_1, s_2)} = P_{(-1)^{s_1}}^{(12)} P_{(-1)^{s_2}}^{(23)}$ satisfy $\Pi_s^\dagger = \Pi_s$, $\Pi_s \Pi_{s'} = \delta_{s, s'} \Pi_s$, and
$$
\sum_{s_1, s_2 \in \{0, 1\}} \Pi_{(s_1, s_2)} = (P_+^{(12)} + P_-^{(12)})(P_+^{(23)} + P_-^{(23)}) = I \cdot I = I^{\otimes 3}.
$$
2. Because each correction $R_s \in \{I, X_1, X_2, X_3\}$ is unitary ($R_s^\dagger R_s = I^{\otimes 3}$) and $\Pi_s^\dagger = \Pi_s = \Pi_s^2$:
$$
\sum_{s \in \mathbb{F}_2^2} K_s^\dagger K_s = \sum_{s \in \mathbb{F}_2^2} \Pi_s^\dagger R_s^\dagger R_s \Pi_s = \sum_{s \in \mathbb{F}_2^2} \Pi_s^2 = \sum_{s \in \mathbb{F}_2^2} \Pi_s = I^{\otimes 3}. \quad \square
$$

:::

:::`,
    exercise: String.raw`Trace syndrome decoding on weight-1 and weight-2 errors and prove logical failure thresholds.

**Exercise 1 — Algebraic Tracking of Weight-2 Mistaken Repair ($E = X_1 X_2$).**
Let an encoded state be $|\psi_L\rangle = \alpha|000\rangle + \beta|111\rangle$ ($|\alpha|^2 + |\beta|^2 = 1$), and suppose two bit flips strike wires $1$ and $2$ ($E = X_1 X_2$).
(a) Compute the binary parity syndrome $s = (s_1, s_2)$ measured by $(Z_1 Z_2, Z_2 Z_3)$ on $X_1 X_2|\psi_L\rangle$ both directly via state action and via $\mathbb{F}_2$-linear syndrome additivity $s(E_1 E_2) = s(E_1) \oplus s(E_2)$.
(b) Apply the single-flip recovery unitary $R_s$ matching $s$ to $E|\psi_L\rangle$, and prove rigorously that recovery finishes with the logical bit-flip error $X_L |\psi_L\rangle = \alpha|111\rangle + \beta|000\rangle$.

:::hint
Since $X_1 X_2|\psi_L\rangle = \alpha|110\rangle + \beta|001\rangle$, check parities of wires $(1,2)$ and $(2,3)$ directly!
:::

:::solution
**Formal Proof.**
(a) By single-flip syndromes relative to $(Z_1 Z_2, Z_2 Z_3)$: $X_1$ anticommutes only with $Z_1 Z_2$, giving $s(X_1) = (1, 0)$; $X_2$ anticommutes with *both*, giving $s(X_2) = (1, 1)$; and $X_3$ anticommutes only with $Z_2 Z_3$, giving $s(X_3) = (0, 1)$. By commutation phase linearity on Paulis,
$$
s(X_1 X_2) = s(X_1) \oplus s(X_2) = (1, 0) \oplus (1, 1) = (0, 1).
$$
Checking directly on the state $E|\psi_L\rangle = X_1 X_2(\alpha|000\rangle + \beta|111\rangle) = \alpha|110\rangle + \beta|001\rangle$: on $|110\rangle$, bits $1$ and $2$ agree ($s_1 = 0$) while bits $2$ and $3$ differ ($s_2 = 1$); on $|001\rangle$, bits $1$ and $2$ agree ($s_1 = 0$) while bits $2$ and $3$ differ ($s_2 = 1$). Both terms lie in $\operatorname{im}\Pi_{(0, 1)}$.

(b) The minimum-weight lookup table assigns syndrome $(0, 1)$ to recovery $R_{(0, 1)} = X_3$. Applying $X_3$ to $E|\psi_L\rangle$ yields
$$
R_{(0,1)} (X_1 X_2|\psi_L\rangle) = (X_3 X_1 X_2)(\alpha|000\rangle + \beta|111\rangle) = (X_1 X_2 X_3)|\psi_L\rangle = \alpha|111\rangle + \beta|000\rangle = X_L|\psi_L\rangle.
$$
Two physical errors fool the distance-3 decoder into completing the third flip, applying logical $X_L$. $\square$
:::

**Exercise 2 — Break-Even Physical Error Probability $p < 1/2$ Under i.i.d. Bit-Flip Noise.**
Suppose each of the three physical qubits suffers an independent $X$-flip with probability $p \in [0, 1/2]$ and ideal recovery $\mathcal{R}$ is applied. Express the exact logical failure probability $P_{\mathrm{fail}}(p)$ (the event of $2$ or $3$ physical bit flips) as a polynomial in $p$, factor $P_{\mathrm{fail}}(p) - p$, and prove cleanly that $P_{\mathrm{fail}}(p) < p$ for every $0 < p < 1/2$, establishing the $p^2$ suppression threshold.

:::hint
Write $P_{\mathrm{fail}}(p) = 3p^2(1 - p) + p^3 = 3p^2 - 2p^3$, then factor $p - (3p^2 - 2p^3) = p(1 - p)(1 - 2p)$!
:::

:::solution
**Formal Proof.**
Out of $3$ independent $\operatorname{Bernoulli}(p)$ errors, $0$ flips ($\Pr = (1-p)^3$) and $1$ flip ($\Pr = 3p(1-p)^2$) restore exact $|\psi_L\rangle$, whereas $2$ or $3$ flips yield logical error $X_L$:
$$
P_{\mathrm{fail}}(p) = \binom{3}{2} p^2 (1 - p) + \binom{3}{3} p^3 = 3p^2 - 2p^3.
$$
Compare $P_{\mathrm{fail}}(p)$ to the unencoded failure rate $p$ by factoring their difference:
$$
p - P_{\mathrm{fail}}(p) = p(1 - 3p + 2p^2) = p(1 - p)(1 - 2p).
$$
For every $p \in (0, 1/2)$, each factor satisfies $p > 0$, $1 - p > 0$, and $1 - 2p > 0$, so $p - P_{\mathrm{fail}}(p) > 0$, i.e., $P_{\mathrm{fail}}(p) < p$ strictly (achieving $O(p^2)$ quadratic error suppression as $p \to 0$, and breaking even cleanly at $p = 1/2$). $\square$
:::`,
    reflectionPrompts: [
      'Why does the 3-qubit repetition code fail immediately against even a SINGLE Z_j phase flip despite correcting all single X_j bit flips?',
      'Notice how factoring p - (3p^2 - 2p^3) = p(1-p)(1-2p) pinpoints the break-even threshold p = 1/2 cleanly without calculus approximation.'
    ]
  },
  'L78-knill-laflamme-conditions': {
    lemmaSection: String.raw`### Supporting Lemma: Orthogonal Coset Polar Decomposition Behind Knill–Laflamme Recovery

To prove sufficiency of $P E_a^\dagger E_b P = c_{ab} P$, we first unitary-diagonalize the Hermitian scalar matrix $c$ so that transformed Kraus errors $F_k$ satisfy $P F_j^\dagger F_k P = d_k \delta_{jk} P$, making orthogonal error subspaces disjoint so polar decomposition defines isometric syndrome recovery!

:::lemma Diagonalizing the Knill–Laflamme Gram Matrix $c = (c_{ab})$

Suppose $P \neq 0$ is an orthogonal projector onto code space $\mathcal{C} \subseteq \mathcal{H}$ and Kraus operators $\{E_a\}_{a=1}^M$ satisfy $P E_a^\dagger E_b P = c_{ab} P$ for a scalar matrix $c = (c_{ab}) \in \mathbb{C}^{M \times M}$. Then:
1. $c$ is Hermitian and positive semidefinite ($c = U D U^\dagger$ with $U$ unitary and $d_k \ge 0$).
2. Defining transformed errors $F_k = \sum_{a=1}^M U_{ak} E_a$ leaves the quantum channel unchanged ($\sum_k F_k \rho F_k^\dagger = \sum_a E_a \rho E_a^\dagger$) and satisfies $P F_j^\dagger F_k P = d_k \delta_{jk} P$.

:::proof

1. Taking the adjoint of $P E_a^\dagger E_b P = c_{ab} P$ gives $P E_b^\dagger E_a P = \overline{c_{ab}} P$, while by definition it equals $c_{ba} P$; since $P \neq 0$, $c_{ba} = \overline{c_{ab}}$ ($c^\dagger = c$). For any $w \in \mathbb{C}^M$ and unit code state $|\psi\rangle \in \mathcal{C}$ ($P|\psi\rangle = |\psi\rangle$):
$$
w^\dagger c w = \sum_{a, b} \overline{w_a} c_{ab} w_b \langle \psi | P | \psi \rangle = \left\langle \psi \middle| \left(\sum_a \overline{w_a} P E_a^\dagger\right)\left(\sum_b w_b E_b P\right) \middle| \psi \right\rangle = \left\|\left(\sum_b w_b E_b\right)|\psi\rangle\right\|_2^2 \ge 0,
$$
proving $c \succeq 0$. By the spectral decomposition of Hermitian matrices (L08–L09), write $c = U D U^\dagger$ with unitary $U$ and real eigenvalues $d_k \ge 0$.
2. Unitary freedom of Kraus operators (L61) shows $\sum_k F_k \rho F_k^\dagger = \sum_{a, b} \left(\sum_k U_{ak} \overline{U_{bk}}\right) E_a \rho E_b^\dagger = \sum_a E_a \rho E_a^\dagger$. Computing $P F_j^\dagger F_k P$:
$$
P F_j^\dagger F_k P = \sum_{a, b} \overline{U_{aj}} U_{bk} (P E_a^\dagger E_b P) = \left(\sum_{a, b} (U^\dagger)_{ja} c_{ab} U_{bk}\right) P = (U^\dagger c U)_{jk} P = d_k \delta_{jk} P. \quad \square
$$

:::

:::`,
    exercise: String.raw`Test Knill–Laflamme conditions on degenerate vs. non-degenerate error pairs and prove polar recovery.

**Exercise 1 — Degenerate Errors on the 3-Qubit Repetition Code ($I$ vs. $Z_1 Z_2$).**
Consider the 3-qubit code $\mathcal{C} = \operatorname{span}\{|000\rangle, |111\rangle\}$ with code projector $P = |000\rangle\langle 000| + |111\rangle\langle 111|$, and compare errors $E_1 = I$ and $E_2 = Z_1 Z_2$.
(a) Compute explicitly the $2 \times 2$ scalar overlap matrix $c_{ab}$ defined by $P E_a^\dagger E_b P = c_{ab} P$ for $a, b \in \{1, 2\}$, verifying that $c$ is **rank-$1$ (degenerate)** yet satisfies all Knill–Laflamme conditions.
(b) Prove cleanly why adding $E_3 = X_1$ preserves Knill–Laflamme ($c = \operatorname{diag}\left(\begin{pmatrix}1&1\\1&1\end{pmatrix}, 1\right)$), whereas adding $E_4 = Z_1$ violates Knill–Laflamme ($P I Z_1 P \neq \lambda P$).

:::hint
Since $Z_1 Z_2 |000\rangle = +|000\rangle$ and $Z_1 Z_2 |111\rangle = +|111\rangle$, check $Z_1 Z_2 P = P$! Meanwhile check $\langle 000 | Z_1 | 000 \rangle$ vs $\langle 111 | Z_1 | 111 \rangle$!
:::

:::solution
**Formal Proof.**
(a) Since $E_1 = I$ and $E_2 = Z_1 Z_2$ both fix every basis vector of $\mathcal{C}$ ($Z_1 Z_2|000\rangle = |000\rangle$ and $Z_1 Z_2|111\rangle = (-1)^2 |111\rangle = |111\rangle$), we have $E_2 P = P E_2 = P$. Computing all four overlaps yields:
$$
P E_1^\dagger E_1 P = P, \qquad P E_1^\dagger E_2 P = P, \qquad P E_2^\dagger E_1 P = P, \qquad P E_2^\dagger E_2 P = P.
$$
Thus $c = \begin{pmatrix}1&1\\1&1\end{pmatrix}$ satisfies $P E_a^\dagger E_b P = c_{ab} P$, is Hermitian PSD with eigenvalues $\{2, 0\}$ (rank $1$, degenerate!), and requires NO distinction between $I$ and $Z_1 Z_2$—applying $I$ recovers both identically!

(b) For $E_3 = X_1$, $X_1|000\rangle = |100\rangle \perp \mathcal{C}$ and $X_1|111\rangle = |011\rangle \perp \mathcal{C}$, so $P E_1^\dagger X_1 P = 0$ and $P E_2^\dagger X_1 P = P X_1 P = 0$ while $P X_1^\dagger X_1 P = P$, keeping $c = \begin{pmatrix}1&1&0\\1&1&0\\0&0&1\end{pmatrix} \succeq 0$.
By contrast, for $E_4 = Z_1$: $Z_1|000\rangle = +|000\rangle$ and $Z_1|111\rangle = -|111\rangle$, giving $P I^\dagger Z_1 P = |000\rangle\langle 000| - |111\rangle\langle 111|$, which is NOT a scalar multiple of $P = |000\rangle\langle 000| + |111\rangle\langle 111|$ ($+1 \neq -1$ on $|0_L\rangle$ vs $|1_L\rangle$)! Thus $\{I, Z_1\}$ cannot be simultaneously corrected because $Z_1$ distinguishes logical $|0_L\rangle$ from $|1_L\rangle$. $\square$
:::

**Exercise 2 — Necessity Proof: Correctability Forces $P E_a^\dagger E_b P = c_{ab} P$.**
Suppose a CPTP recovery channel $\mathcal{R}(\sigma) = \sum_{k=1}^R R_k \sigma R_k^\dagger$ satisfies $\mathcal{R}(\mathcal{E}(\rho)) = \rho$ (more generally $\alpha \rho$ if unnormalized) for all states $\rho$ supported on code space $\mathcal{C}$ (i.e. $P \rho P = \rho$). Prove rigorously by evaluating pure states $|\psi\rangle\langle\psi|$ inside $\mathcal{C}$ why each operator $A_{k, a} := R_k E_a P$ must equal $\lambda_{ka} P$ on $\mathcal{C}$, and deduce $P E_a^\dagger E_b P = c_{ab} P$ with $c_{ab} = \sum_k \overline{\lambda_{ka}} \lambda_{kb}$.

:::hint
Write $\sum_{k, a} (R_k E_a) |\psi\rangle\langle\psi| (R_k E_a)^\dagger = |\psi\rangle\langle\psi|$ for arbitrary unit $|\psi\rangle \in \mathcal{C}$. Project orthogonally onto $|\psi\rangle^\perp$ to force $R_k E_a |\psi\rangle$ proportional to $|\psi\rangle$ for *every* $|\psi\rangle \in \mathcal{C}$!
:::

:::solution
**Formal Proof.**
For every normalized $|\psi\rangle \in \mathcal{C}$, exact recovery requires $\sum_{k, a} (R_k E_a |\psi\rangle)(R_k E_a |\psi\rangle)^\dagger = |\psi\rangle\langle\psi|$. Taking an arbitrary unit vector $|\psi^\perp\rangle \perp |\psi\rangle$ gives
$$
0 = \langle \psi^\perp | \psi \rangle \langle \psi | \psi^\perp \rangle = \sum_{k, a} |\langle \psi^\perp | R_k E_a | \psi \rangle|^2 \implies \langle \psi^\perp | R_k E_a | \psi \rangle = 0 \quad \forall k, a.
$$
Hence for every $|\psi\rangle \in \mathcal{C}$, $R_k E_a |\psi\rangle = \lambda_{ka}(\psi) |\psi\rangle$ for some scalar $\lambda_{ka}(\psi)$. For any two linearly independent vectors $|\psi_1\rangle, |\psi_2\rangle \in \mathcal{C}$, applying $R_k E_a P$ to $|\psi_1\rangle + |\psi_2\rangle$ yields
$$
\lambda_{ka}(\psi_1 + \psi_2)(|\psi_1\rangle + |\psi_2\rangle) = \lambda_{ka}(\psi_1)|\psi_1\rangle + \lambda_{ka}(\psi_2)|\psi_2\rangle \implies \lambda_{ka}(\psi_1) = \lambda_{ka}(\psi_1+\psi_2) = \lambda_{ka}(\psi_2),
$$
proving $\lambda_{ka}$ is a constant scalar on $\mathcal{C}$, i.e., $R_k E_a P = \lambda_{ka} P$ directly (since $R_k E_a|\psi\rangle \in \mathcal{C}$ for every $|\psi\rangle \in \mathcal{C}$). Taking inner products and summing over $k$ (using CPTP completeness $\sum_{k=1}^R R_k^\dagger R_k = I$) yields
$$
P E_a^\dagger E_b P = P E_a^\dagger \left(\sum_{k=1}^R R_k^\dagger R_k\right) E_b P = \sum_{k=1}^R (R_k E_a P)^\dagger (R_k E_b P) = \left(\sum_{k=1}^R \overline{\lambda_{ka}} \lambda_{kb}\right) P = c_{ab} P,
$$
where $c = \Lambda^\dagger \Lambda \succeq 0$. $\square$
:::`,
    reflectionPrompts: [
      'Why does Exercise 2 prove that quantum information can NEVER be cloned or probed even linearly by the environment: P E_a* E_b P = c_{ab} P ensures environment amplitudes cannot depend on logical |psi>?',
      'Notice how degenerate codes (rank c < number of Kraus errors) outperform classical Hamming bounds by lumping indistinguishable stabilizers together.'
    ]
  },
  'L79-css-steane-code': {
    lemmaSection: String.raw`### Supporting Lemma: Symplectic CSS Orthogonality and Logical Qubit Count

Combining two classical linear codes $C_1 = \ker H_Z$ and $C_2^\perp = \operatorname{row}(H_X) \subseteq C_1$ produces commuting $X$-checks and $Z$-checks. How does the binary symplectic inner product reduce quantum commutation directly to classical matrix orthogonality $H_X H_Z^T = 0 \pmod 2$, and count $k$ logical qubits?

:::lemma CSS Parity-Check Commutation Identity and Dimension Formula $k = n - r_X - r_Z$

Let $H_X \in \mathbb{F}_2^{r_X \times n}$ and $H_Z \in \mathbb{F}_2^{r_Z \times n}$ have full row ranks $r_X$ and $r_Z$, with stabilizer generators $S_i^X = X^{(H_X)_{i,\cdot}}$ ($1 \le i \le r_X$) and $S_j^Z = Z^{(H_Z)_{j,\cdot}}$ ($1 \le j \le r_Z$). Then:
1. All $r_X + r_Z$ generators mutually commute if and only if $H_X H_Z^T = 0 \pmod 2$, and if so $-I^{\otimes n} \notin S$ and their symplectic vectors are linearly independent.
2. When valid, the encoded logical subspace has exact dimension $2^k$ with $k = n - r_X - r_Z$ (and $k = \dim_{\mathbb{F}_2}(C_Z / C_X^\perp)$).

:::proof

1. All $S_i^X$ commute with each other (pure $X$-tensors) and all $S_j^Z$ commute with each other (pure $Z$-tensors). Between an $X$-check row $a_i = (H_X)_{i,\cdot}$ ($z = 0$) and a $Z$-check row $b_j = (H_Z)_{j,\cdot}$ ($x = 0$), the symplectic inner product (L18) evaluates to
$$
\langle v(S_i^X), v(S_j^Z) \rangle_s = a_i \cdot b_j + 0 \cdot 0 = (H_X H_Z^T)_{ij} \pmod 2.
$$
Hence pairwise commutation holds across all generators iff $H_X H_Z^T = 0 \pmod 2$. Notice each generator has $+1$ scalar coefficient and acts purely as $X$ or purely as $Z$, so multiplying any subset of $X$-checks by $Z$-checks yields $(-1)^{\text{sign}} X^u Z^w$, which equals $\pm I^{\otimes n}$ only when $u = 0$ and $w = 0$: full row rank of $H_X$ and $H_Z$ forces the combination coefficients to be $0$, leaving $+I^{\otimes n}$ and never $-I^{\otimes n}$! Because $X$-vectors live in $\mathbb{F}_2^n \oplus 0$ and $Z$-vectors in $0 \oplus \mathbb{F}_2^n$, their combined rank in $\mathbb{F}_2^{2n}$ equals $\operatorname{rank}(H_X) + \operatorname{rank}(H_Z) = r_X + r_Z$.
2. By L27, $r_X + r_Z$ independent stabilizer generators restrict $n$ qubits to $k = n - (r_X + r_Z)$ logical qubits ($\dim V_S = 2^{n - r_X - r_Z}$). Noting $r_X = \dim C_X^\perp$ and $n - r_Z = \dim \ker H_Z = \dim C_Z$ (since $H_X H_Z^T = 0 \iff C_X^\perp \subseteq C_Z$), we get $k = \dim C_Z - \dim C_X^\perp = \dim(C_Z / C_X^\perp)$. $\square$

:::

:::`,
    exercise: String.raw`Prove Steane $[[7,1,3]]$ code parameters, dual-containment, and syndrome ambiguity beyond distance.

**Exercise 1 — Proof of Dual Containment ($H H^T = 0 \bmod 2$) and Distance $d = 3$ for Steane Code.**
Let $H \in \mathbb{F}_2^{3 \times 7}$ be the $[7, 4, 3]$ Hamming parity-check matrix whose columns are the $3$-bit binary expansions of $1, 2, \dots, 7$.
(a) Prove cleanly by checking row pairs (and self-weights) that $H H^T = 0 \pmod 2$, $\operatorname{rank}_{\mathbb{F}_2}(H) = 3$, and determine $k = 7 - 3 - 3 = 1$ logical qubit.
(b) Prove that every nonzero codeword in $C = \ker_{\mathbb{F}_2}(H)$ has Hamming weight at least $3$ (by proving why no two distinct columns sum to $0$ while columns $1, 2, 3$ sum to $0$), and verify that $w = (1, 1, 1, 0, 0, 0, 0) \in C \setminus C^\perp$ represents a weight-$3$ logical operator.

:::hint
Columns of $H$ are all $7$ distinct nonzero vectors in $\mathbb{F}_2^3$. Each row of $H$ has $4$ ones (even weight) and any two rows share $2$ ones (also even!). What about $c_1 + c_2 = 0$ mod $2$? No two distinct columns are equal!
:::

:::solution
**Formal Proof.**
(a) Look at the $3$ rows of $H$: row $1$ marks columns $\{4,5,6,7\}$ ($4$ ones), row $2$ marks $\{2,3,6,7\}$ ($4$ ones), and row $3$ marks $\{1,3,5,7\}$ ($4$ ones). Thus every diagonal entry $(H H^T)_{ii} = 4 \equiv 0 \pmod 2$. Pairwise intersections are $\{6,7\}$, $\{5,7\}$, and $\{3,7\}$, each of size $2 \equiv 0 \pmod 2$, so $(H H^T)_{ij} \equiv 0 \pmod 2$ for all $i \neq j$, proving $H H^T = 0 \pmod 2$. Since columns $1 = (0,0,1)^T, 2 = (0,1,0)^T, 4 = (1,0,0)^T$ form the $3 \times 3$ identity, $\operatorname{rank}_{\mathbb{F}_2}(H) = 3$. Using $H_X = H_Z = H$, the CSS formula gives $k = 7 - 3 - 3 = 1$ logical qubit.

(b) No vector $v \in C = \ker(H) \setminus \{0\}$ can have weight $1$ (columns of $H$ are all nonzero) nor weight $2$ (columns of $H$ are all pairwise distinct, so $h_i \oplus h_j \neq 0$ for $i \neq j$). However, columns $1, 2, 3$ satisfy $(0,0,1)^T \oplus (0,1,0)^T \oplus (0,1,1)^T = 0$, so $w = (1, 1, 1, 0, 0, 0, 0)^T \in C$ has weight $3$. Because every nonzero vector in $C^\perp = \operatorname{row}(H)$ (sums of $1$, $2$, or $3$ rows all have weight $4$: single rows have weight $4$, pairwise symmetric differences overlap on $2$ coordinates giving weight $4 + 4 - 2\cdot 2 = 4$, and $\{4,5,6,7\} \triangle \{2,3,6,7\} \triangle \{1,3,5,7\} = \{1,2,4,7\}$ has weight $4$) has even weight $4$, the odd-weight vector $w \in C$ cannot lie in $C^\perp$ (and $w \cdot w = 3 \equiv 1 \pmod 2$ confirms $\{Z_1 Z_2 Z_3, X_1 X_2 X_3\} = 0$). Hence $\min_{v \in C \setminus C^\perp} \operatorname{wt}(v) = 3$, giving $[[7, 1, 3]]$. $\square$
:::

**Exercise 2 — Syndrome Aliasing Beyond Distance ($Z_1 Z_2$ vs. $Z_3$ in Steane).**
Consider the Steane $[[7, 1, 3]]$ code with $X$-check matrix $H_X = H$.
(a) Compute the $3$-bit $X$-check syndrome of the weight-$2$ phase error $E = Z_1 Z_2$, identify the unique single-qubit error $Z_j$ producing the exact same $3$-bit syndrome, and compute the residual operator after decoding.
(b) Prove mathematically why weight-$\lfloor(d-1)/2\rfloor = 1$ limits unique error decoding and connects $Z_1 Z_2 Z_3$ back to Exercise 1(b).

:::hint
Since $X$-check syndrome of $Z^e$ is $H e^T \pmod 2$, sum column $1$ ($001$) and column $2$ ($010$)!
:::

:::solution
**Formal Proof.**
(a) For phase error $E = Z_1 Z_2$ ($e = e_1 + e_2$), the $X$-check syndrome is
$$
s_X(Z_1 Z_2) = H(e_1 + e_2) = (0, 0, 1)^T \oplus (0, 1, 0)^T = (0, 1, 1)^T.
$$
Because column $3$ of $H$ equals $(0, 1, 1)^T$ (binary expansion of $3$), the single-qubit error $Z_3$ produces the exact same syndrome $(0, 1, 1)^T$. A minimum-weight decoder correcting weight-$1$ errors applies $R = Z_3$ to $E|\psi_L\rangle$, leaving the net residual operator $(Z_3)(Z_1 Z_2) = Z_1 Z_2 Z_3$.
(b) By Exercise 1(b), $(1, 1, 1, 0, 0, 0, 0) \in C \setminus C^\perp$ has odd overlap $1$ with $X_1 X_2 X_3$, meaning $Z_1 Z_2 Z_3 \in N(S) \setminus S$ is a weight-$3$ **nontrivial logical $Z_L$ operator**! Because $7$ qubits with $3$ parity bits hold only $2^3 = 8$ syndromes—exactly partitioned into $1$ trivial syndrome ($I$) plus $7$ single-qubit syndromes ($Z_1, \dots, Z_7$)—no syndrome remains available for weight-$2$ errors, proving that a perfect $1$-error Hamming code must misclassify every weight-$2$ error into its weight-$3$ logical coset complement. $\square$
:::`,
    reflectionPrompts: [
      'Why does the Hamming [7, 4, 3] matrix satisfy C^perp subset C cleanly with even weights 4 on every nonzero stabilizer?',
      'Notice how in Steane [[7, 1, 3]] all 2^3 = 8 X-syndromes are saturated by 1 trivial + 7 weight-1 syndromes, making it a quantum perfect code at distance 3!'
    ]
  },
  'L80-surface-code-repeated-syndromes': {
    lemmaSection: String.raw`### Supporting Lemma: Boundary Nilpotency ($\partial_1 \circ \partial_2 = 0$) on Cell Lattices

The planar surface code embeds $X$-checks on vertices ($\partial_0$ stars) and $Z$-checks on plaquette faces ($\partial_2$ faces) around edge-qubits. Why do *every* vertex check and plaquette check commute identically regardless of lattice size $d$? Topologically, the boundary of a boundary always vanishes over $\mathbb{F}_2$.

:::lemma Checkerboard Overlap and $\partial_1 \circ \partial_2 = 0 \pmod 2$ on Planar Grids

Let $\mathcal{M}$ be any $2$-dimensional rectangular cell complex where each plaquette $f$ has edge boundary $\partial_2 f \in C_1(\mathcal{M}; \mathbb{F}_2)$ (its $4$ surrounding edges) and each edge $e = \{u, v\}$ has vertex boundary $\partial_1 e = u \oplus v \in C_0(\mathcal{M}; \mathbb{F}_2)$ (omitting rough boundary endpoints). Then:
1. For every plaquette $f$ and every interior vertex $v$, $|\{e \in \partial_2 f : v \in \partial_1 e\}| \in \{0, 2\}$.
2. Consequently $\partial_1(\partial_2 f) = 0 \pmod 2$, forcing $H_X H_Z^T = 0 \pmod 2$ for every planar surface code!

:::proof

1. Consider a plaquette square $f$ and any interior lattice vertex $v$. Either $v$ is not a corner of square $f$ (sharing $0$ edges of $f$), or $v$ is one of the $4$ corners of square $f$, where *exactly two* edges of $f$ meet (one horizontal edge and one vertical edge incident to corner $v$).
2. Evaluate the $v$-coordinate of $\partial_1(\partial_2 f) = \sum_{e \in \partial_2 f} \partial_1 e \pmod 2$: it counts $|\{e \in \partial_2 f : v \in \partial_1 e\}| \pmod 2$. Since every vertex $v$ meets either $0$ or $2$ edges of $f$, and $0 \equiv 2 \equiv 0 \pmod 2$, every component vanishes! Taking matrices $H_X$ (rows = interior vertices $v$, $\partial_1^T$) and $H_Z$ (rows = plaquettes $f$, $\partial_2$), we get $(H_X H_Z^T)_{v, f} = (\partial_1 \partial_2 f)_v = 0 \pmod 2$. By L79 Lemma, all vertex $X$-checks and plaquette $Z$-checks mutually commute cleanly. $\square$

:::

:::`,
    exercise: String.raw`Analyze spatial vs. temporal fault chains and prove homological decoding thresholds on spacetime graphs.

**Exercise 1 — Distinguishing Spatial Data Faults from Temporal Readout Faults via Detection Events.**
Suppose parity check matrix $H$ measures stabilizer syndromes $s(t) \in \mathbb{F}_2^r$ at rounds $t = 1, 2, 3, 4$, and defines detector events $d_j(t) = s_j(t) \oplus s_j(t - 1)$ (with $s_j(0) = 0$).
(a) Suppose a *single spatial data error* strikes qubit $q$ adjacent to checks $j_1, j_2$ cleanly between rounds $2$ and $3$ (and persists uncorrected). Write out the syndrome histories $s_{j_1}(t), s_{j_2}(t)$ for $t = 1, 2, 3, 4$ and prove that $d_j(t)$ lights up ONLY at the two vertices $(j_1, 3)$ and $(j_2, 3)$ (connected by a spatial edge).
(b) Suppose instead a *single measurement readout fault* flips only the reported outcome of check $j_1$ in round $3$ while the physical state stays error-free. Prove that $d_{j_1}(t)$ lights up ONLY at the two vertices $(j_1, 3)$ and $(j_1, 4)$ (connected by a temporal edge), proving why $d$ rounds are required to diagnose faults across time.

:::hint
Substitute $s(t) = (0, 0, 1, 1)$ for persistent data error vs $s(t) = (0, 0, 1, 0)$ for a transient readout error into $d(t) = s(t) \oplus s(t-1)$!
:::

:::solution
**Formal Proof.**
(a) Let $q$ touch two checks $j_1, j_2$. For rounds $t = 1, 2$ no error is present, so $s_{j_1} = (0, 0, \dots)$ and $s_{j_2} = (0, 0, \dots)$. When the persistent data Pauli occurs before round $3$, both checks stay flipped at rounds $3$ and $4$: $s_{j_1} = (0, 0, 1, 1)$ and $s_{j_2} = (0, 0, 1, 1)$. Evaluating $d(t) = s(t) \oplus s(t - 1)$ gives
$$
d_{j_1} = (0, 0, 1\oplus 0, 1\oplus 1) = (0, 0, 1, 0), \qquad d_{j_2} = (0, 0, 1, 0).
$$
Thus detection events appear solely as the horizontal spatial pair $\{(j_1, 3), (j_2, 3)\}$ at $t = 3$.

(b) Under a single readout error on check $j_1$ at round $3$ (without disturbing the data qubit), $s_{j_1} = (0, 0, 1, 0)$ (it flips in round $3$ and returns to $0$ in round $4$) while $s_{j_2} = (0, 0, 0, 0)$. Evaluating $d_{j_1}(t) = s_{j_1}(t) \oplus s_{j_1}(t-1)$ yields
$$
d_{j_1} = (0, 0, 1\oplus 0, 0\oplus 1) = (0, 0, 1, 1), \qquad d_{j_2} = (0, 0, 0, 0).
$$
Thus detection events form the vertical temporal pair $\{(j_1, 3), (j_1, 4)\}$ joined by a time-like edge—completely localized to check $j_1$ across consecutive rounds! Had only $1$ measurement round been taken, a transient readout error could mimic a boundary data error with probability $O(p_{\text{meas}})$, defeating $O(p^{(d+1)/2})$ suppression. $\square$
:::

**Exercise 2 — Proof of Even Detector Parity Modulo $2$ and Homological Failure Condition.**
In the spacetime detector graph $G = (V_{\mathrm{det}} \cup \{b\}, E_{\mathrm{det}})$ ($b$ absorbing open boundary edges) where every internal fault edge flips two endpoints in $V_{\mathrm{det}}$ (or one interior detector and boundary $b$), prove cleanly:
1. If fault chain $F \subseteq E_{\mathrm{det}}$ contains NO boundary edges touching $b$, then $|D| = |\partial_G F \cap V_{\mathrm{det}}|$ must be **even**!
2. Prove why pairing $D$ via a correction chain $F'$ causes a logical failure if and only if the symmetric difference $F \triangle F'$ forms a nontrivial relative $1$-cycle spanning across opposing spatial boundaries (a nonzero element of $H_1(\mathcal{M}, \partial)$).

:::hint
Count detector-edge incidences $\sum_{v \in D} 1 \equiv \sum_{e \in F} |\partial e \cap V_{\mathrm{det}}| \pmod 2$ (double counting / Handshaking on $F$!).
:::

:::solution
**Formal Proof.**
1. On the subgraph spanned by $F \subseteq E_{\mathrm{det}}$ restricted to interior vertices $V_{\mathrm{det}}$, every non-boundary fault edge $e = \{u, w\} \in F$ touches $2$ vertices in $V_{\mathrm{det}}$, so the sum of $F$-degrees over $V_{\mathrm{det}}$ satisfies
$$
\sum_{v \in V_{\mathrm{det}}} \deg_F(v) = 2 |F| \equiv 0 \pmod 2.
$$
By definition of XOR detection, $v \in D \iff \deg_F(v) \equiv 1 \pmod 2$, so $|D| \equiv \sum_{v \in V_{\mathrm{det}}} \deg_F(v) \equiv 0 \pmod 2$, forcing $|D|$ to be even whenever no boundary fault touches $b$!
2. Suppose decoder chooses $F' \subseteq E_{\mathrm{det}}$ matching the exact same interior detector boundary: $\partial_G F' \cap V_{\mathrm{det}} = D = \partial_G F \cap V_{\mathrm{det}}$. Then the net combined Pauli fault $C := F \triangle F' = F \oplus F'$ (over $\mathbb{F}_2$) satisfies $\partial_G C \cap V_{\mathrm{det}} = \partial_G F \oplus \partial_G F' = 0$: every stabilizer check is satisfied ($\mathbb{F}_2$-closed cycle inside $V_{\mathrm{det}}$, commuting with all checks $S$). Notice also temporal edges simply cancel phases / identity on data, projecting spatial edges onto a $1$-cycle (relative cycle between opposite boundaries) on $\mathcal{M}$: if $C$ is a homologically trivial sum of stabilizer plaquette boundaries ($\partial_2$-image $\in S$), $C$ acts trivially on logical states; iff $C$ lies in the nontrivial relative homology class $H_1(\mathcal{M}, \partial_{\mathrm{rough}}; \mathbb{F}_2) \neq 0$, $C$ implements a logical operator ($Z_L$ or $X_L$). $\square$
:::`,
    reflectionPrompts: [
      'Notice how spacetime detector pairing turns fault diagnosis across noisy repeated syndrome rounds into a pure matching problem on a 3D lattice!',
      'Why must physical measurement rounds scale proportionally to code distance d (T = Theta(d)) so a vertical temporal chain of wrong readouts does not limit logical error rate?'
    ]
  },
  'L81-relaxation-ramsey-echo': {
    lemmaSection: String.raw`### Supporting Lemma: Bloch-Equation Separation of Longitudinal $T_1$ and Transverse $T_2$

Under the Markovian Lindblad generator $\dot{\rho} = -i[-\frac{\Delta}{2}Z, \rho] + \gamma_\downarrow \mathcal{D}[\sigma_-](\rho) + \gamma_\uparrow \mathcal{D}[\sigma_+](\rho) + \frac{\gamma_\phi}{2}\mathcal{D}[Z](\rho)$, diagonal populations decouple cleanly from off-diagonal coherences, yielding two exact linear scalar ODEs (L140) and the universal constraint $T_2 \le 2T_1$.

:::lemma Exact Population and Coherence ODEs Under Markovian Relaxation + Dephasing

Set $1/T_1 = \gamma_\downarrow + \gamma_\uparrow$, $P_{\mathrm{eq}} = \gamma_\uparrow T_1$, and $1/T_2 = \frac{1}{2T_1} + \gamma_\phi$. Under the Lindblad dissipator $\mathcal{D}[L](\rho) = L\rho L^\dagger - \frac{1}{2}\{L^\dagger L, \rho\}$, matrix elements $P_1(t) = \langle 1 | \rho(t) | 1 \rangle$ and $\rho_{01}(t) = \langle 0 | \rho(t) | 1 \rangle$ obey
$$
\frac{d P_1}{dt} = -\frac{1}{T_1}\bigl(P_1(t) - P_{\mathrm{eq}}\bigr), \qquad \frac{d \rho_{01}}{dt} = \left(i\Delta - \frac{1}{T_2}\right)\rho_{01}(t).
$$

:::proof

First note $[Z, |1\rangle\langle 1|] = 0$, while evaluating $\langle 0 | (-i H \rho + i \rho H)/\hbar | 1 \rangle$ with $H/\hbar = -\frac{\Delta}{2}Z$ ($Z|0\rangle = +|0\rangle$, $Z|1\rangle = -|1\rangle$) gives $-i\bigl(-\frac{\Delta}{2} - (+\frac{\Delta}{2})\bigr)\rho_{01} = +i\Delta\rho_{01}$.
For the diagonal dissipators on $\rho_{11} = \langle 1 | \rho | 1 \rangle$:
- $\sigma_- = |0\rangle\langle 1|$ ($\sigma_-^\dagger\sigma_- = |1\rangle\langle 1|$): $\langle 1|\sigma_- \rho \sigma_+ |1\rangle = 0$ and $\langle 1|\frac{1}{2}\{|1\rangle\langle 1|, \rho\}|1\rangle = P_1$, contributing $-\gamma_\downarrow P_1$.
- $\sigma_+ = |1\rangle\langle 0|$ ($\sigma_+^\dagger\sigma_+ = |0\rangle\langle 0|$): $\langle 1|\sigma_+ \rho \sigma_- |1\rangle = P_0 = 1 - P_1$ and anticommutator on $|1\rangle$ vanishes, contributing $+\gamma_\uparrow(1 - P_1)$.
- $Z$: $Z|1\rangle = -|1\rangle$ gives $(-1)^2 \rho_{11} - \rho_{11} = 0$, so pure dephasing touches populations zero! Combining gives $\dot{P}_1 = -(\gamma_\downarrow + \gamma_\uparrow)P_1 + \gamma_\uparrow = -\frac{1}{T_1}(P_1 - P_{\mathrm{eq}})$.
For the coherence $\rho_{01} = \langle 0 | \rho | 1 \rangle$:
- $\langle 0|\sigma_- \rho \sigma_+ |1\rangle = \langle 1|\rho|0\rangle \cdot 0 = 0$ (both jump terms leave $|0\rangle\langle 0|$ or $|1\rangle\langle 1|$, ZERO off-diagonal feeding!), while anticommutator $-\frac{1}{2}(\gamma_\downarrow\langle 0|\rho|1\rangle + \gamma_\uparrow\langle 0|\rho|1\rangle) = -\frac{\gamma_\downarrow + \gamma_\uparrow}{2}\rho_{01} = -\frac{1}{2T_1}\rho_{01}$.
- In $\frac{\gamma_\phi}{2}\mathcal{D}[Z](\rho)$, $\langle 0|Z \rho Z|1\rangle = (+1)(-1)\rho_{01} = -\rho_{01}$, while $\frac{1}{2}\langle 0|\{I, \rho\}|1\rangle = \rho_{01}$, contributing $\frac{\gamma_\phi}{2}(-1 - 1)\rho_{01} = -\gamma_\phi \rho_{01}$.
Summing gives $\dot{\rho}_{01} = (i\Delta - \frac{1}{2T_1} - \gamma_\phi)\rho_{01} = (i\Delta - \frac{1}{T_2})\rho_{01}$. Because $\gamma_\phi \ge 0$, $\frac{1}{T_2} \ge \frac{1}{2T_1} \implies T_2 \le 2T_1$. $\square$

:::

:::`,
    exercise: String.raw`Prove Ramsey fringe, Hahn echo refocusing, and experimental drift-isolation properties.

**Exercise 1 — Proof That Hahn Echo Refocuses Static Frequency Offsets ($\delta \sim \mathcal{N}(0, \sigma^2)$).**
Suppose a qubit evolves over total duration $t$ with static random detuning offset $\omega_{\mathrm{tot}} = \Delta + \delta$ ($\rho_{01} \to \rho_{01} e^{i\omega_{\mathrm{tot}}\tau - \tau/T_2}$ per free interval of length $\tau$). Compare:
1. A Ramsey experiment of free duration $t$: show that averaging over Gaussian static jitter $\delta \sim \mathcal{N}(0, \sigma^2)$ multiplies coherence by $\mathbb{E}[e^{i\delta t}] = e^{-\sigma^2 t^2 / 2}$, degrading $T_2 \to T_2^* \ll T_2$ (Gaussian decay $e^{-t^2/(T_2^*)^2}$).
2. A Hahn echo sequence $R_x(\pi/2) \to \text{idle}(t/2) \to R_x(\pi) \to \text{idle}(t/2) \to R_\phi(\pi/2)$: prove algebraically that the $\pi$-pulse conjugates $\rho_{01} \mapsto \rho_{10} = \overline{\rho_{01}}$, causing the second half's phase $e^{+i\omega_{\mathrm{tot}} t/2}$ to cancel the first half's conjugate $e^{-i\omega_{\mathrm{tot}} t/2}$ identically, restoring pure $e^{-t/T_2}$ decay independent of $\delta$!

:::hint
Recall $X(|0\rangle\langle 1|)X = |1\rangle\langle 0|$ conjugates off-diagonal coherence! Track $\rho_{01}$ through $t/2$, then conjugate $\rho \mapsto X\rho X$, then evolve another $t/2$!
:::

:::solution
**Formal Proof.**
1. On $\frac{1}{2}(|0\rangle\langle 0| + |1\rangle\langle 1| + |0\rangle\langle 1| + |1\rangle\langle 0|)$ after $R_x(\pi/2)$, free evolution over $t$ shifts $\rho_{01}(t) = \frac{1}{2}e^{i(\Delta + \delta)t - t/T_2}$. Measuring $\sigma_\phi$ returns fringe signal $\propto \operatorname{Re}(\rho_{01} e^{-i\phi})$. Averaging over static offset $\delta \sim \mathcal{N}(0, \sigma^2)$ using the Gaussian characteristic function / MGF ($\mathbb{E}[e^{i\delta t}] = e^{-\sigma^2 t^2/2}$) yields additional inhomogeneous Gaussian damping $e^{-\sigma^2 t^2/2}$ alongside $e^{-t/T_2}$.

2. In the Hahn echo sequence, after the first $t/2$ interval, $\rho_{01}(t/2) = \frac{1}{2}e^{i\omega_{\mathrm{tot}}t/2 - t/(2T_2)}$. Applying the central $R_x(\pi) = -i X$ swaps $|0\rangle \leftrightarrow |1\rangle$, mapping $\rho_{01}|0\rangle\langle 1| + \rho_{10}|1\rangle\langle 0| \mapsto \rho_{01}|1\rangle\langle 0| + \rho_{10}|0\rangle\langle 1|$, so the new off-diagonal element becomes $\tilde{\rho}_{01}(t/2^+) = \rho_{10}(t/2) = \overline{\rho_{01}(t/2)} = \frac{1}{2}e^{-i\omega_{\mathrm{tot}}t/2 - t/(2T_2)}$ (also swapping $P_0 \leftrightarrow P_1$, though note dephasing factor $e^{-t/(2T_2)}$ stays untouched). Evolving for the second $t/2$ multiplies by $e^{+i\omega_{\mathrm{tot}}t/2 - t/(2T_2)}$:
$$
\rho_{01}(t) = \frac{1}{2}e^{-i\omega_{\mathrm{tot}}t/2 - t/(2T_2)} \cdot e^{+i\omega_{\mathrm{tot}}t/2 - t/(2T_2)} = \frac{1}{2} e^{-t/T_2}.
$$
Static detuning $\omega_{\mathrm{tot}} = \Delta + \delta$ cancels completely regardless of $\delta$, recovering pure Markovian $e^{-t/T_2}$ echo decay! $\square$
:::

**Exercise 2 — Statistical Proof of Interleaving Bias Elimination in Relaxation Scans.**
Suppose calibration readout contrast drifts monotonically over wall-clock time as $c(k) = c_0 - \alpha k$ across $k = 1, \dots, M$ sequentially ordered idle times $t_1 < t_2 < \dots < t_M$. Prove mathematically why scanning $(t_1, \dots, t_M)$ in monotonic order shifts the fitted apparent decay rate $1/\widehat{T}_1$, and prove that shuffling / interleaving the delay order randomly removes systematic bias in $\mathbb{E}[\widehat{P}_1(t_j)]$ via calibration randomization.

:::hint
Compare linear correlation $\operatorname{Cov}(t_k, c(k)) < 0$ in sorted order vs. $\mathbb{E}[c(\pi(k))] = \bar{c}$ independent of $t_j$ under uniform random permutation $\pi \in S_M$!
:::

:::solution
**Formal Proof.**
If measurements are gathered in strictly increasing delay order $t_k = k \Delta t$, then linear readout baseline drift $\alpha t_k$ multiplies the true decay $e^{-t_k/T_1} + (c_0 - \alpha k)$, producing negative covariance between delay $t_k$ and drift offset—for instance on small $t_k/T_1$, $(1 - t_k/T_1) - \alpha' t_k \approx e^{-t_k(1/T_1 + \alpha')}$, biasing the fitted rate $1/\widehat{T}_1$ systematically upward (or toward the drift direction) with zero statistical replication warning inside the residuals!
By contrast, drawing a uniform random permutation $\pi \in S_M$ (symmetric group, L128) assigns delay $t_j$ to measurement slot $\pi(j)$ uniformly over $\{1, \dots, M\}$, making $\mathbb{E}[c(\pi(j))] = \frac{1}{M}\sum_{k=1}^M c(k) = \bar{c}$ completely constant independent of $t_j$! Adding fresh interleaved $|0\rangle/|1\rangle$ calibration blocks converts slow temporal drift from a coherent slope bias into zero-mean symmetric variance that shrinks cleanly across randomized repetitions. $\square$
:::`,
    reflectionPrompts: [
      'Why is T_2 <= 2 T_1 an algebraic identity rather than a hardware engineering coincidence?',
      'Notice how randomizing measurement delay order and bracketing with calibration baselines separates true relaxation from instrument drift.'
    ]
  },
  'L82-randomized-benchmarking': {
    lemmaSection: String.raw`### Supporting Lemma: Schur Twirl Invariance Under Transitive Clifford Permutation of Non-Identity Paulis

Clifford Randomized Benchmarking averages a fixed noise channel $\Lambda$ over the finite Clifford group $\overline{\mathcal{C}}_n$. Why does this group twirl automatically force every non-identity Pauli $P_a$ ($a \neq 0$) to share the *exact same* shrinkage eigenvalue $p$, transforming arbitrary coherent or biased gate noise into a pure isotropic depolarizing channel?

:::lemma 1-Design & Pauli-Transitive Clifford Twirling Formula ($\mathcal{T}_{\mathcal{C}}(\Lambda)$)

Let $\Lambda(\rho) = \sum_{a, b \in \mathbb{F}_2^{2n}} \chi_{ab} P_a \rho P_b$ be any linear map on $n$-qubit operators ($P_0 = I^{\otimes n}$, and $\{P_a\}$ Hermitian Paulis). Define the Clifford twirl $\mathcal{T}_{\mathcal{C}}(\Lambda)(\rho) := \frac{1}{|\overline{\mathcal{C}}_n|} \sum_{C \in \overline{\mathcal{C}}_n} C^\dagger \Lambda(C \rho C^\dagger) C$. Then:
1. *(Pauli averaging kills cross terms)* $\frac{1}{|\overline{\mathcal{P}}_n|}\sum_{Q \in \overline{\mathcal{P}}_n} Q^\dagger P_a Q P_b Q^\dagger$ vanishes unless $a = b$. (Even simpler: twirling first over $\overline{\mathcal{P}}_n \trianglelefteq \overline{\mathcal{C}}_n$ makes $\Lambda$ diagonal in the Pauli basis!)
2. *(Symplectic transitivity averages all $4^n - 1$ non-identity diagonal coefficients)* Because $\mathrm{Sp}(2n, \mathbb{F}_2)$ acts transitively on $\mathbb{F}_2^{2n} \setminus \{0\}$ (L26), all non-identity Paulis collapse to their uniform average:
$$
\mathcal{T}_{\mathcal{C}}(\Lambda)(P_x) = \begin{cases} P_0 & \text{if } x = 0 \text{ (when } \Lambda \text{ is trace-preserving)}, \\ p\, P_x & \text{if } x \neq 0, \quad p = \dfrac{1}{4^n - 1}\displaystyle\sum_{y \neq 0} \frac{1}{2^n}\operatorname{Tr}\bigl(P_y \Lambda(P_y)\bigr). \end{cases}
$$

:::proof

Check both steps carefully using exact subgroup factoring $\overline{\mathcal{P}}_n \trianglelefteq \overline{\mathcal{C}}_n$ (L23) and $P_x$ Pauli-basis action:
1. Let $\Lambda_{\mathrm{P}}(\rho) := \frac{1}{4^n}\sum_{Q \in \overline{\mathcal{P}}_n} Q \Lambda(Q \rho Q) Q$ be the Pauli twirl inside $\mathcal{T}_{\mathcal{C}}(\Lambda)$. Because every Clifford $C$ satisfies $Q C \in \overline{\mathcal{C}}_n$, averaging over cosets shows $\mathcal{T}_{\mathcal{C}}(\Lambda) = \mathcal{T}_{\mathcal{C}}(\Lambda_{\mathrm{P}})$. Evaluating $\Lambda_{\mathrm{P}}(P_x)$ directly via $Q P_x Q = (-1)^{\langle v(Q), x \rangle_s} P_x$ gives:
$$
\frac{1}{4^n} \sum_{Q \in \overline{\mathcal{P}}_n} Q \Lambda(Q P_x Q) Q = \frac{1}{4^n} \sum_{v \in \mathbb{F}_2^{2n}} (-1)^{\langle v, x \rangle_s} P(v) \left(\sum_y \Lambda_{y x} P_y\right) P(v) = \sum_y \Lambda_{yx} \left(\frac{1}{4^n}\sum_v (-1)^{\langle v, x \oplus y \rangle_s}\right) P_y = \Lambda_{xx} P_x.
$$
Because $\sum_{v \in \mathbb{F}_2^{2n}} (-1)^{\langle v, w \rangle_s} = 4^n \delta_{w, 0}$ (character orthogonality on $\mathbb{F}_2^{2n}$), Pauli twirling eliminates every off-diagonal matrix element $\Lambda_{yx}$ ($y \neq x$), leaving $\Lambda_{\mathrm{P}}(P_x) = \lambda_x P_x$ strictly diagonal with Pauli eigenvalues $\lambda_x = \frac{1}{2^n}\operatorname{Tr}(P_x \Lambda(P_x))$.
2. Now twirl $\Lambda_{\mathrm{P}}$ over the quotient $\overline{\mathcal{C}}_n / \overline{\mathcal{P}}_n \cong \mathrm{Sp}(2n, \mathbb{F}_2)$: for $x = 0$ and trace-preserving $\Lambda$, $\Lambda_{\mathrm{P}}(I) = \frac{1}{4^n}\sum_Q Q \Lambda(I) Q = \frac{\operatorname{Tr}(\Lambda(I))}{2^n} I = I$ (every non-identity Pauli term in $\Lambda(I)$ averages to zero under Pauli twirling, even for non-unital CPTP channels), so $C^\dagger \Lambda_{\mathrm{P}}(I) C = I$. For $x \neq 0$, writing $C P_x C^\dagger = \pm P_{Fx}$ gives
$$
C^\dagger \Lambda_{\mathrm{P}}(C P_x C^\dagger) C = C^\dagger (\lambda_{Fx} (\pm P_{Fx})) C = \lambda_{Fx} P_x,
$$
where the signs $(\pm 1)^2 = +1$ cancel! Averaging over $F \in \mathrm{Sp}(2n, \mathbb{F}_2)$, transitivity of $\mathrm{Sp}(2n, \mathbb{F}_2)$ on $\mathbb{F}_2^{2n} \setminus \{0\}$ (L26 Lemma!) visits every nonzero $y \in \mathbb{F}_2^{2n} \setminus \{0\}$ the exact same number of times $|\mathrm{Sp}| / (4^n - 1)$, yielding $\mathcal{T}_{\mathcal{C}}(\Lambda)(P_x) = p\, P_x$ with uniform depolarizing parameter $p = \frac{1}{4^n - 1}\sum_{y \neq 0} \lambda_y$. $\square$

:::

:::`,
    exercise: String.raw`Prove exact exponential decay under Clifford twirling and analyze grouped sequence bootstrap resampling.

**Exercise 1 — Proof of Depolarizing Parameter Relation to Average Gate Fidelity ($r = \frac{d-1}{d}(1 - p)$).**
Let $d = 2^n$, and let the Clifford-twirled channel $\mathcal{D}_p(\rho) = p\,\rho + (1 - p)\frac{I}{d}$ satisfy $\mathcal{D}_p(P_x) = p P_x$ for all $x \neq 0$ and $\mathcal{D}_p(I) = I$.
(a) Compute the exact entanglement fidelity $F_e(\mathcal{D}_p) = \frac{1}{d^2}\sum_{x \in \mathbb{F}_2^{2n}} \frac{1}{d}\operatorname{Tr}(P_x \mathcal{D}_p(P_x))$ (using Pauli-transfer trace identity $\operatorname{Tr}(\mathcal{D}_p) = 1 + (d^2 - 1)p$), and show via Horodecki's identity $\bar{F}(\mathcal{E}) = \frac{d\, F_e(\mathcal{E}) + 1}{d + 1}$ that $r(\mathcal{D}_p) := 1 - \bar{F}(\mathcal{D}_p) = \frac{d - 1}{d}(1 - p)$.
(b) Prove by induction on $m \ge 0$ that applying $m$ independent twirled noise steps yields $\mathcal{D}_p^m(\rho) = p^m \rho + (1 - p^m)\frac{I}{d}$, so any preparation and readout matrix yields the exact RB decay curve $F_{\mathrm{seq}}(m) = A p^m + B$.

:::hint
Compute $1 - \frac{d \cdot \frac{1 + (d^2-1)p}{d^2} + 1}{d + 1}$ carefully using algebra of fractions: $(d^2 - 1) = (d - 1)(d + 1)$!
:::

:::solution
**Formal Proof.**
(a) Expanding any operator $\sigma$ in orthogonal Paulis $\{P_x\}$ gives $F_e(\mathcal{D}_p) = \frac{1}{d^2}\left(1 + (d^2 - 1)p\right)$. Substituting into Horodecki's Haar-average formula $\bar{F}(\mathcal{E}) = \frac{d F_e(\mathcal{E}) + 1}{d + 1}$ gives
$$
\bar{F}(\mathcal{D}_p) = \frac{\frac{1 + (d^2 - 1)p}{d} + 1}{d + 1} = \frac{(d + 1) + (d - 1)(d + 1)p}{d(d + 1)} = \frac{1 + (d - 1)p}{d},
$$
because $(d^2 - 1) = (d - 1)(d + 1)$ cancels $(d + 1)$ identically! Therefore average gate infidelity is
$$
r(\mathcal{D}_p) = 1 - \frac{1 + (d - 1)p}{d} = \frac{d - 1}{d}(1 - p).
$$
(b) Induct on $m \ge 0$ (L71): for $m = 0$, $p^0 \rho + (1 - p^0)I/d = \rho$. Assuming $\mathcal{D}_p^m(\rho) = p^m\rho + (1 - p^m)I/d$, apply $\mathcal{D}_p$ using $\mathcal{D}_p(I) = I$ and linearity:
$$
\mathcal{D}_p^{m+1}(\rho) = p\left(p^m \rho + (1 - p^m)\frac{I}{d}\right) + (1 - p)\frac{I}{d} = p^{m+1}\rho + \bigl(p - p^{m+1} + 1 - p\bigr)\frac{I}{d} = p^{m+1}\rho + (1 - p^{m+1})\frac{I}{d}.
$$
Pairing with SPAM-affected observable $E_{\mathrm{meas}}$ and initial state $\rho_0$ yields survival probability $\operatorname{Tr}(E_{\mathrm{meas}}\mathcal{D}_p^m(\rho_0)) = p^m\bigl(\operatorname{Tr}(E_{\mathrm{meas}}\rho_0) - \frac{\operatorname{Tr}(E_{\mathrm{meas}})}{d}\bigr) + \frac{\operatorname{Tr}(E_{\mathrm{meas}})}{d} = A p^m + B$. $\square$
:::

**Exercise 2 — Clustered Variance Proof for Hierarchical RB Resampling ($K = 30$ Sequences × $S = 500$ Shots).**
In an RB experiment at length $m$, suppose each random sequence $\mathcal{S}_i$ ($i = 1, \dots, 30$) has true survival probability $P_i$ with $\operatorname{Var}_{\text{seq}}(P_i) = \sigma_{\text{seq}}^2 > 0$ (across random circuits due to coherent/non-Markovian fluctuations), and given $\mathcal{S}_i$, each of the $S = 500$ shots is $\operatorname{Bernoulli}(P_i)$.
Using the Law of Total Variance ($\operatorname{Var}(\hat{P}_i) = \sigma_{\text{seq}}^2 + \frac{\mathbb{E}[P_i(1-P_i)]}{S}$), prove cleanly why naive shot-level bootstrap resampling all $15{,}000$ draws *treats* variance as $\frac{P(1-P)}{15{,}000}$ and severely underestimates uncertainty whenever $\sigma_{\text{seq}}^2 \gg \frac{1}{2000}$, whereas sequence-level cluster resampling of the $30$ sequences preserves true total variance $\frac{1}{30}\left(\sigma_{\text{seq}}^2 + \frac{\bar{\tau}}{500}\right)$.

:::hint
Compute $\operatorname{Var}(\bar{P}) = \frac{1}{K} \operatorname{Var}(\hat{P}_1)$ across the $K = 30$ i.i.d. sequence averages $\hat{P}_1, \dots, \hat{P}_{30}$!
:::

:::solution
**Formal Proof.**
Each sequence's $500$-shot sample mean $\hat{P}_i = \frac{1}{S}\sum_{r=1}^S Y_{ir}$ satisfies $\mathbb{E}[\hat{P}_i \mid P_i] = P_i$ and $\operatorname{Var}(\hat{P}_i \mid P_i) = \frac{P_i(1 - P_i)}{S}$. By the Law of Total Variance across the random Clifford sequence choice $P_i$,
$$
\operatorname{Var}(\hat{P}_i) = \operatorname{Var}(\mathbb{E}[\hat{P}_i \mid P_i]) + \mathbb{E}[\operatorname{Var}(\hat{P}_i \mid P_i)] = \sigma_{\text{seq}}^2 + \frac{\mathbb{E}[P_i(1 - P_i)]}{S}.
$$
Since the $K = 30$ random sequences are drawn independently, the overall estimator $\bar{P} = \frac{1}{K}\sum_{i=1}^K \hat{P}_i$ has exact true variance
$$
\operatorname{Var}(\bar{P}) = \frac{1}{K}\operatorname{Var}(\hat{P}_1) = \frac{\sigma_{\text{seq}}^2}{30} + \frac{\mathbb{E}[P_1(1 - P_1)]}{15{,}000}.
$$
Resampling individual shots pooled across sequences treats all $KS = 15{,}000$ Bernoulli outcomes as independent draws from a single fixed coin $\mu$, yielding variance $\le \frac{\mu(1-\mu)}{15{,}000}$ and omitting the $\sigma_{\text{seq}}^2 / 30$ sequence-to-sequence dispersion completely. By contrast, resampling the $K = 30$ sequence groups $\hat{P}_i$ (cluster bootstrap) preserves both variance terms simultaneously and yields valid confidence intervals for $p$. $\square$
:::`,
    reflectionPrompts: [
      'Why does Clifford twirling erase off-diagonal coherent error bias at individual gate level ONLY inside an averaged ensemble, leaving sequence-to-sequence variance sigma_seq^2 > 0?',
      'Notice how separating SPAM offsets A and B from geometric decay base p^m isolates gate infidelity from preparation and readout imperfections.'
    ]
  },
  'L83-coherent-stochastic-errors': {
    lemmaSection: String.raw`### Supporting Lemma: Bloch-Matrix Unitarity and Quadratic vs. Linear Diamond Scaling

Two single-qubit channels with *equal* average gate infidelity $r(\mathcal{U}_\epsilon) = r(\mathcal{E}_q) = \frac{2}{3}\sin^2(\epsilon/2)$ behave dramatically differently over repeated compositions: coherent rotations sum angles linearly ($\propto m\epsilon$, probability $\propto m^2\epsilon^2$), whereas stochastic bit flips mix incoherently ($\propto m q$). Evaluating the unitarity $u(\mathcal{E}) = \frac{1}{3}\operatorname{Tr}(M^T M)$ cleanly separates them!

:::lemma Matched-Infidelity Unitarity Gap and Diamond Distance Separation

Let $q = \sin^2(\epsilon/2)$ ($\epsilon \in (0, \pi)$), with coherent overrotation $\mathcal{U}_\epsilon(\rho) = R_x(\epsilon)\rho R_x(\epsilon)^\dagger$ and stochastic bit flip $\mathcal{E}_q(\rho) = (1-q)\rho + q X \rho X$. Then:
1. Both channels have identical Pauli-transfer trace $1 + \operatorname{Tr}(M) = 1 + (1 + 2\cos\epsilon) = 4\cos^2(\epsilon/2)$, yielding identical average gate infidelity $r = \frac{2}{3}\sin^2(\epsilon/2)$.
2. On unitarity $u(\mathcal{E}) = \frac{1}{3}\operatorname{Tr}(M^T M)$, $u(\mathcal{U}_\epsilon) = 1$, whereas $u(\mathcal{E}_q) = 1 - \frac{8}{3}q(1 - q) < 1$.

:::proof

1. Act on the three Pauli Bloch axes $(X, Y, Z)$:
   - Under $\mathcal{U}_\epsilon = e^{-i\epsilon X/2}$: $X \mapsto X$, $Y \mapsto \cos\epsilon\, Y + \sin\epsilon\, Z$, and $Z \mapsto -\sin\epsilon\, Y + \cos\epsilon\, Z$ (by L74/adjoint rotation). Thus
     $$
     M_{\mathcal{U}_\epsilon} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\epsilon & -\sin\epsilon \\ 0 & \sin\epsilon & \cos\epsilon \end{pmatrix}, \qquad \operatorname{Tr}(M_{\mathcal{U}_\epsilon}) = 1 + 2\cos\epsilon = 3 - 4\sin^2(\epsilon/2) = 3 - 4q.
     $$
   - Under $\mathcal{E}_q$: $X \mapsto X$, $Y \mapsto (1 - 2q) Y$, and $Z \mapsto (1 - 2q) Z$. Thus
     $$
     M_{\mathcal{E}_q} = \operatorname{diag}(1, 1 - 2q, 1 - 2q), \qquad \operatorname{Tr}(M_{\mathcal{E}_q}) = 1 + 2(1 - 2q) = 3 - 4q.
     $$
   Because average gate infidelity for any single-qubit unital channel equals $r(\mathcal{E}) = \frac{1}{6}(3 - \operatorname{Tr}(M))$ (matching L82 at $d=2$: $p = \operatorname{Tr}(M)/3 \implies \frac{1}{2}(1 - \frac{\operatorname{Tr} M}{3}) = \frac{3 - \operatorname{Tr} M}{6}$!), both give the exact same infidelity $\frac{4q}{6} = \frac{2q}{3}$.
2. Compute unitarity $u(\mathcal{E}) = \frac{1}{3}\operatorname{Tr}(M^T M)$:
   - Since $M_{\mathcal{U}_\epsilon} \in \mathrm{SO}(3)$ is orthogonal ($M^T M = I_3$), $u(\mathcal{U}_\epsilon) = \frac{1}{3}\operatorname{Tr}(I_3) = 1$.
   - Meanwhile $M_{\mathcal{E}_q}^T M_{\mathcal{E}_q} = \operatorname{diag}(1, (1-2q)^2, (1-2q)^2)$, so
     $$
     u(\mathcal{E}_q) = \frac{1 + 2(1 - 4q + 4q^2)}{3} = \frac{3 - 8q + 8q^2}{3} = 1 - \frac{8}{3}q(1 - q).
     $$
   Because $0 < q < 1$, $u(\mathcal{E}_q) < 1$ strictly, separating stochastic decoherence from unitary coherence! $\square$

:::

:::`,
    exercise: String.raw`Prove repeated error accumulation laws ($m^2 \epsilon^2$ vs. $m q$) and analyze alternating-sign cancellation.

**Exercise 1 — Exact Closed-Form Accumulation of Coherent Rotations vs. Stochastic Bit Flips ($m$ Repetitions).**
Start from $\rho(0) = |0\rangle\langle 0|$ and apply either $\mathcal{U}_\epsilon$ ($R_x(\epsilon)$) or $\mathcal{E}_q$ ($q = \sin^2(\epsilon/2)$) repeatedly $m \ge 1$ times.
(a) Prove by induction on $m$ that $\mathcal{U}_\epsilon^m(|0\rangle\langle 0|)$ yields $P_1^{\mathrm{coh}}(m) = \sin^2\left(\frac{m\epsilon}{2}\right)$, whereas $\mathcal{E}_q^m(|0\rangle\langle 0|)$ yields $P_1^{\mathrm{stoch}}(m) = \frac{1 - (1 - 2q)^m}{2}$.
(b) Prove cleanly using small-angle bounds ($|\epsilon| \ll 1/m$, so $q \approx \epsilon^2 / 4$) that $P_1^{\mathrm{coh}}(m) = \Theta(m^2 \epsilon^2)$ grows **quadratically** faster than $P_1^{\mathrm{stoch}}(m) = \Theta(m q) = \Theta(m \epsilon^2)$.

:::hint
Compute $(1 - 2q)^m$ from $M_{\mathcal{E}_q}^m = \operatorname{diag}(1, (1-2q)^m, (1-2q)^m)$ acting on Bloch vector $v_0 = (0, 0, 1)^T$, and $R_x(\epsilon)^m = R_x(m\epsilon)$!
:::

:::solution
**Formal Proof.**
(a) Because $R_x(\epsilon) = e^{-i\epsilon X/2}$ generates a one-parameter subgroup ($R_x(\epsilon)^m = R_x(m\epsilon)$, L140), applying it to $|0\rangle$ gives $\cos(m\epsilon/2)|0\rangle - i\sin(m\epsilon/2)|1\rangle$, so $P_1^{\mathrm{coh}}(m) = \sin^2(m\epsilon/2)$.
Meanwhile, $\rho(0) = \frac{1}{2}(I + Z)$ has Bloch vector $v_0 = (0, 0, 1)^T$. Applying $M_{\mathcal{E}_q} = \operatorname{diag}(1, 1-2q, 1-2q)$ $m$ times maps $v_m = (0, 0, (1-2q)^m)^T$, so $\rho_m = \frac{1}{2}(I + (1-2q)^m Z)$ and
$$
P_1^{\mathrm{stoch}}(m) = \langle 1 | \rho_m | 1 \rangle = \frac{1 - (1 - 2q)^m}{2}.
$$
(b) For small $\epsilon > 0$ with $m\epsilon \ll 1$:
- $\sin^2(m\epsilon/2) = \frac{m^2 \epsilon^2}{4} + O(m^4 \epsilon^4) = \Theta(m^2 \epsilon^2)$.
- Using $q = \sin^2(\epsilon/2) = \frac{\epsilon^2}{4} + O(\epsilon^4)$ and binomial / Taylor expansion $(1 - 2q)^m = 1 - 2mq + O(m^2 q^2)$ gives
  $$
  P_1^{\mathrm{stoch}}(m) = m q + O(m^2 q^2) = \frac{m \epsilon^2}{4} + O(m^2 \epsilon^4) = \Theta(m \epsilon^2).
  $$
Thus for equal per-gate average infidelity $2q/3$, coherent errors accumulate an extra factor of $m$ faster than stochastic Pauli flips! $\square$
:::

**Exercise 2 — Sign-Alternating Cancellation ($R_x(\epsilon), R_x(-\epsilon)$) vs. Parity Robustness of Stochastic Flips.**
Suppose every odd step applies $R_x(+\epsilon)$ (or stochastic $\mathcal{E}_q$ paired with $X$-flip) and every even step reverses sign to $R_x(-\epsilon)$ (or stochastic $\mathcal{E}'_q(\rho) = (1-q)\rho + q X(-\text{sign? i.e. } R_x(-\epsilon) \leftrightarrow (-X)\text{ phase, } q = \sin^2(-\epsilon/2))$) for total even step count $m = 2k$.
(a) Prove that for coherent alternating rotations $(R_x(-\epsilon) R_x(+\epsilon))^k = I$, resulting in $P_1^{\mathrm{coh}}(2k) = 0$ identically!
(b) Prove cleanly why the stochastic channel matching $R_x(-\epsilon)$ (via Pauli twirling) STILL has bit-flip probability $q' = \sin^2(-\epsilon/2) = \sin^2(\epsilon/2) = q$, leaving the $2k$-step stochastic excitation rate at $\frac{1 - (1 - 2q)^{2k}}{2} > 0$!

:::hint
$R_x(-\epsilon) = R_x(\epsilon)^{-1}$, whereas Pauli twirling squares amplitudes $|(-i\sin(-\epsilon/2))|^2 = \sin^2(\epsilon/2)$ erasing sign!
:::

:::solution
**Formal Proof.**
(a) Under coherent alternating rotations, each pair cancels via unitarity $R_x(-\epsilon) R_x(+\epsilon) = e^{+i\epsilon X/2} e^{-i\epsilon X/2} = I$, so applying $m = 2k$ alternating gates evaluates to $(I)^k = I$. Starting in $|0\rangle$ yields $P_1^{\mathrm{coh}}(2k) = |\langle 1 | I | 0 \rangle|^2 = 0$ cleanly (echo/dynamical-decoupling cancellation!).
(b) By contrast, computing the stochastic channel induced by Pauli-twirling $R_x(-\epsilon) = \cos(\epsilon/2) I + i\sin(\epsilon/2) X$ depends on the squared off-diagonal Pauli weight $q' = |\pm i \sin(-\epsilon/2)|^2 = \sin^2(\epsilon/2) = q$. Thus the odd-step and even-step stochastic channels are both identically $\mathcal{E}_q$. Composing $2k$ independent copies acts on Bloch vector $(0,0,1)^T$ as $(1-2q)^{2k}$, keeping excitation probability at $\frac{1 - (1 - 2q)^{2k}}{2} \approx 2kq > 0$: incoherent Markovian errors never interfere destructively! $\square$
:::`,
    reflectionPrompts: [
      'Why does Pauli twirling (randomizing Clifford/Pauli signs between layers) convert dangerous O(m^2 eps^2) coherent buildup into milder O(m eps^2) random walks?',
      'Notice how diamond distance ||U_eps - I||_diamond = Theta(|eps|) = Theta(sqrt(r)) can be orders of magnitude larger than average infidelity r = Theta(eps^2)!'
    ]
  },
  'L84-noise-spectroscopy-filter-functions': {
    lemmaSection: String.raw`### Supporting Lemma: Spectral Convolution Identity Connecting Time Switching $y(t)$ to Phase Variance

Under stationary Gaussian pure-dephasing noise $\delta(t)$ with power spectral density $S(\omega) = \int_{-\infty}^\infty C(\tau) e^{-i\omega\tau}\,d\tau$ ($C(\tau) = \mathbb{E}[\delta(t+\tau)\delta(t)]$), the phase-variance integral $\mathbb{E}[\varphi(T)^2]$ transforms cleanly via Plancherel/Parseval (L144) into an overlap integral of $S(\omega)$ against $|Y(\omega)|^2 = \left|\int_0^T y(t) e^{i\omega t}\,dt\right|^2$.

:::lemma Spectral Filter Integral Identity $\mathbb{E}[\varphi(T)^2] = \int \frac{d\omega}{2\pi} S(\omega) |Y(\omega)|^2$

Let $\varphi(T) = \int_0^T y(t)\,\delta(t)\,dt$, where $y \in L^1([0, T])$ is bounded piecewise constant ($y(t) \in \{\pm 1\}$) and $\delta(t)$ has real integrable autocovariance $C(\tau) = \frac{1}{2\pi}\int_{-\infty}^\infty S(\omega) e^{i\omega\tau}\,d\omega$ (inverse Fourier transform). Then:
$$
\mathbb{E}[\varphi(T)^2] = \int_{-\infty}^\infty \frac{d\omega}{2\pi}\, S(\omega)\, |Y(\omega)|^2, \qquad Y(\omega) := \int_0^T y(t) e^{i\omega t}\,dt.
$$

:::proof

First expand $\mathbb{E}[\varphi(T)^2]$ by Fubini's theorem (L139) swapping $\mathbb{E}$ with the bounded double time integral over $[0, T]^2$:
$$
\mathbb{E}[\varphi(T)^2] = \int_0^T \int_0^T y(t_1) y(t_2)\,\mathbb{E}[\delta(t_1)\delta(t_2)]\,dt_1\,dt_2 = \int_0^T \int_0^T y(t_1) y(t_2)\, C(t_1 - t_2)\,dt_1\,dt_2.
$$
Substitute the Fourier representation $C(t_1 - t_2) = \frac{1}{2\pi}\int_{-\infty}^\infty S(\omega) e^{i\omega(t_1 - t_2)}\,d\omega$ and invoke Fubini again (justified by $S \in L^1(\mathbb{R})$ and boundedness $|y(t_1)y(t_2)| \le 1$ on finite $[0, T]^2$):
$$
\begin{aligned}
\mathbb{E}[\varphi(T)^2] &= \frac{1}{2\pi} \int_{-\infty}^\infty S(\omega) \left(\int_0^T y(t_1) e^{i\omega t_1}\,dt_1\right)\left(\int_0^T y(t_2) e^{-i\omega t_2}\,dt_2\right) d\omega \\
&= \int_{-\infty}^\infty \frac{d\omega}{2\pi}\, S(\omega)\, Y(\omega)\,\overline{Y(\omega)} = \int_{-\infty}^\infty \frac{d\omega}{2\pi}\, S(\omega)\, |Y(\omega)|^2,
\end{aligned}
$$
since $y(t)$ is real-valued so $\overline{Y(\omega)} = \int_0^T y(t_2) e^{-i\omega t_2}\,dt_2$. $\square$

:::

:::`,
    exercise: String.raw`Derive canonical filter spectra and prove why pulse timing controls passband frequency vs. spectral leakage.

**Exercise 1 — Exact Fourier Filter Derivation for Hahn Echo vs. Asymmetric $\pi$-Pulse Timing.**
Let $y(t) = +1$ for $t \in [0, t_1)$ and $y(t) = -1$ for $t \in [t_1, T]$ ($0 < t_1 < T$).
(a) Evaluate $Y(\omega) = \int_0^T y(t) e^{i\omega t}\,dt$ explicitly for $\omega \neq 0$ and at $\omega = 0$, proving $Y(0) = 2t_1 - T$, which cancels DC noise ($Y(0) = 0$) uniquely when $t_1 = T/2$.
(b) At symmetric midpoint $t_1 = T/2$, prove cleanly that $|Y_{\mathrm{Echo}}(\omega)|^2 = \frac{16 \sin^4(\omega T / 4)}{\omega^2}$, and show by Taylor expansion near $\omega \to 0$ that $|Y_{\mathrm{Echo}}(\omega)|^2 = O(\omega^2 T^4)$ vanishes quadratically faster than Ramsey $|Y_{\mathrm{Ramsey}}(\omega)|^2 \to T^2$!

:::hint
Compute $\int_0^{t_1} e^{i\omega t}\,dt - \int_{t_1}^T e^{i\omega t}\,dt = \frac{2e^{i\omega t_1} - 1 - e^{i\omega T}}{i\omega}$, and at $t_1 = T/2$ factor $-(1 - e^{i\omega T/2})^2$!
:::

:::solution
**Formal Proof.**
(a) At $\omega = 0$, $Y(0) = \int_0^{t_1} (+1)\,dt + \int_{t_1}^T (-1)\,dt = t_1 - (T - t_1) = 2t_1 - T$, which equals $0$ iff $t_1 = T/2$.
For $\omega \neq 0$, integrating directly gives
$$
Y(\omega) = \frac{e^{i\omega t_1} - 1}{i\omega} - \frac{e^{i\omega T} - e^{i\omega t_1}}{i\omega} = \frac{2e^{i\omega t_1} - 1 - e^{i\omega T}}{i\omega}.
$$
(b) Substituting $t_1 = T/2$, note the numerator factors as a perfect square:
$$
2e^{i\omega T/2} - 1 - e^{i\omega T} = -\bigl(e^{i\omega T/2} - 1\bigr)^2 = -e^{i\omega T/2}\bigl(e^{i\omega T/4} - e^{-i\omega T/4}\bigr)^2 = 4 e^{i\omega T/2} \sin^2\!\left(\frac{\omega T}{4}\right).
$$
Taking the squared modulus gives
$$
|Y_{\mathrm{Echo}}(\omega)|^2 = \frac{16 \sin^4(\omega T / 4)}{\omega^2}.
$$
Expanding $\sin(\omega T/4) = \frac{\omega T}{4} + O(\omega^3 T^3)$ as $\omega \to 0$ yields $|Y_{\mathrm{Echo}}(\omega)|^2 = \frac{16 (\omega T/4)^4}{\omega^2}(1 + O(\omega^2 T^2)) = \frac{1}{16} \omega^2 T^4 + O(\omega^4 T^6)$, whereas $|Y_{\mathrm{Ramsey}}(\omega)|^2 = \frac{4\sin^2(\omega T/2)}{\omega^2} \to T^2 > 0$! $\square$
:::

**Exercise 2 — Passband Shift and Finite-Duration Side-Lobe Limitation in Equal-Time CPMG Sequences.**
Compare two equal-duration ($T$ fixed) CPMG sequences with $m_2 > m_1$ pulses (hence shorter inter-pulse spacing $\tau_2 = T / m_2 < \tau_1 = T / m_1$).
(a) Using the fundamental Bragg resonance condition $\omega_{\mathrm{peak}} \tau = \pi$ (where the switching function alternates synchronously every half-period $\tau = \pi / \omega$), prove why shortening $\tau \to \tau / c$ shifts the primary sensitivity frequency band strictly upward by factor $c$: $\omega_{\mathrm{peak}}^{(2)} = \frac{\pi}{\tau_2} > \frac{\pi}{\tau_1}$.
(b) Prove mathematically why *no* finite-duration ($T < \infty$) sequence $y(t) \in \{\pm 1\}$ can isolate a single Dirac delta frequency $\delta(\omega - \omega_0)$ in $|Y(\omega)|^2$ (so measured $\mathbb{E}[\varphi(T)^2]$ always integrates $S(\omega)$ against both a $\Delta\omega \sim 2\pi / T$ finite main lobe and higher odd-harmonic peaks $(2k+1)\pi/\tau$!).

:::hint
Because $y(t)$ is compactly supported on $[0, T]$ with square-wave jumps, its Fourier transform $Y(\omega)$ has nonzero width $\sim 1/T$ (uncertainty principle, L144!) plus odd harmonics from square-wave step edges!
:::

:::solution
**Formal Proof.**
(a) Under periodic sign reversals every $\tau = T/m$ seconds, a monochromatic wave $\cos(\omega t)$ integrates constructively when each $\tau$-interval captures one half-cycle $\omega \tau = \pi$, locking the fundamental passband frequency at $\omega_0 = \frac{\pi}{\tau} = \frac{\pi m}{T}$ (higher harmonics align at $(2k+1)\pi/\tau$). Decreasing inter-pulse spacing $\tau_2 < \tau_1$ increases $\omega_0^{(2)} = \pi/\tau_2 > \pi/\tau_1$, sliding the sensitivity window cleanly to higher frequencies.
(b) Because $y(t)$ is supported on the compact time window $[0, T]$, its Fourier transform $Y(\omega)$ is smooth/analytic with nonzero uncertainty bandwidth $\Delta\omega \ge \Omega(1/T)$ (L144 Exercise 3): specifically, multiplying the infinite periodic square wave of frequency $\omega_0 = \pi/\tau$ (whose Fourier series contains *all* odd harmonics $(2k+1)\omega_0$ with coefficients $\propto \frac{1}{2k+1}$) by window $\mathbf{1}_{[0, T]}$ convolves every odd-harmonic delta spike with the sinc kernel $T e^{i\omega T/2}\operatorname{sinc}(\omega T / 2)$. Therefore $|Y(\omega)|^2$ retains finite lobe width $\sim 2\pi/T$ plus sidelobe/harmonic peaks at $(2k+1)\pi/\tau$, meaning any single decay rate integrates weighted contributions from $S(\omega)$ across multiple finite bands rather than reading one point value $S(\omega_0)$. $\square$
:::`,
    reflectionPrompts: [
      'Why does CPMG noise spectroscopy invert a linear system of decay rates across multiple pulse counts m (accounting for 3rd/5th harmonic aliasing) to recover S(omega)?',
      'Notice how L84 unifies L144 Fourier Uncertainty directly with qubit coherence decay exp(-E[phi^2]/2)!'
    ]
  }
};
