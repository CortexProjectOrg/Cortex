export const EDITION_EIGHT_BATCH_07: Record<string, { theory: string }> = {
  'L73-quantum-lc-resonator': {
    theory: String.raw`### From flux and charge to an energy ladder

In an ideal superconducting LC circuit, the capacitor stores electric energy $Q^2/(2C)$ and the inductor stores magnetic energy $\Phi^2/(2L)$, where the node flux is the integrated voltage $\Phi(t) = \int^t V(t')\,dt'$ and the capacitor charge is $Q = CV = C\dot{\Phi}$. Quantizing these observables promotes $\Phi$ and $Q$ to self-adjoint operators on a Hilbert space $\mathcal{H}$ whose canonical commutator sets the scale of energy quanta.

:::definition Quantized LC Mode and Ladder Operators

Let $L > 0$ and $C > 0$ be the inductance and capacitance of a single LC mode with angular frequency $\omega = 1/\sqrt{LC}$, linear frequency $f = \omega/(2\pi)$, and characteristic mode impedance $Z_0 = \sqrt{L/C}$. Let $\Phi = \Phi^\dagger$ and $Q = Q^\dagger$ be self-adjoint operators on $\mathcal{H}$ satisfying the canonical commutation relation

$$
[\Phi, Q] = \Phi Q - Q \Phi = i\hbar I,
$$

with Hamiltonian

$$
H = \frac{Q^2}{2C} + \frac{\Phi^2}{2L}.
$$

Define the annihilation and creation (ladder) operators $a$ and $a^\dagger$ by

$$
a = \frac{1}{\sqrt{2\hbar}}\left(\frac{\Phi}{\sqrt{Z_0}} + i\sqrt{Z_0}\,Q\right), \qquad a^\dagger = \frac{1}{\sqrt{2\hbar}}\left(\frac{\Phi}{\sqrt{Z_0}} - i\sqrt{Z_0}\,Q\right),
$$

or equivalently $\Phi = \sqrt{\hbar Z_0/2}\,(a + a^\dagger)$ and $Q = i\sqrt{\hbar/(2Z_0)}\,(a^\dagger - a)$, and define the excitation number operator by $\hat{n} = a^\dagger a$.

:::

:::theorem Canonical Ladder Commutator and Harmonic Fock Spectrum

Assume there exists a normalized vacuum state $|0\rangle \in \mathcal{H}$ with $\langle 0|0\rangle = 1$ and $a|0\rangle = 0$. Then:

1. The ladder operators satisfy $[a, a^\dagger] = I$, and conversely $[a, a^\dagger] = I$ implies $[\Phi, Q] = i\hbar I$.
2. The Hamiltonian takes the diagonalized form $H = \hbar\omega\left(a^\dagger a + \tfrac{1}{2}I\right)$, and satisfies $[H, a^\dagger] = \hbar\omega\, a^\dagger$ and $[H, a] = -\hbar\omega\, a$.
3. The Fock states $|n\rangle = \frac{(a^\dagger)^n}{\sqrt{n!}}|0\rangle$ ($n \ge 0$) form an orthonormal family ($\langle m|n\rangle = \delta_{mn}$) satisfying

$$
a|n\rangle = \sqrt{n}|n-1\rangle \;\; (n \ge 1), \qquad a^\dagger|n\rangle = \sqrt{n+1}|n+1\rangle, \qquad a^\dagger a|n\rangle = n|n\rangle,
$$

and $H|n\rangle = \hbar\omega\left(n + \tfrac{1}{2}\right)|n\rangle$. Thus the vacuum $|0\rangle$ has zero-point energy $\hbar\omega/2$, and each added photon raises the energy by $\hbar\omega = hf$.

:::proof

For (1), expand $[a, a^\dagger]$ by bilinearity using $[\Phi, \Phi] = [Q, Q] = 0$ and $[Q, \Phi] = -[\Phi, Q] = -i\hbar I$:

$$
[a, a^\dagger] = \frac{1}{2\hbar}\left(-i[\Phi, Q] + i[Q, \Phi]\right) = \frac{1}{2\hbar}\left(-i(i\hbar I) + i(-i\hbar I)\right) = I.
$$

Conversely, substituting $\Phi = \sqrt{\hbar Z_0/2}\,(a + a^\dagger)$ and $Q = i\sqrt{\hbar/(2Z_0)}\,(a^\dagger - a)$ gives

$$
[\Phi, Q] = \frac{i\hbar}{2}[a + a^\dagger, a^\dagger - a] = \frac{i\hbar}{2}\left([a, a^\dagger] - [a^\dagger, a]\right) = i\hbar[a, a^\dagger] = i\hbar I.
$$

For (2), note that $1/(C Z_0) = \sqrt{1/(LC)} = \omega$ and $Z_0/L = \sqrt{1/(LC)} = \omega$. Expanding the two energy terms yields

$$
\frac{\Phi^2}{2L} = \frac{\hbar\omega}{4}\left(a^2 + aa^\dagger + a^\dagger a + (a^\dagger)^2\right), \qquad \frac{Q^2}{2C} = \frac{\hbar\omega}{4}\left(-a^2 + aa^\dagger + a^\dagger a - (a^\dagger)^2\right).
$$

Adding the two terms cancels $a^2$ and $(a^\dagger)^2$:

$$
H = \frac{\hbar\omega}{2}\left(a a^\dagger + a^\dagger a\right) = \frac{\hbar\omega}{2}\left(2a^\dagger a + [a, a^\dagger]\right) = \hbar\omega\left(a^\dagger a + \tfrac{1}{2}I\right).
$$

Using the derivation identity $[AB, C] = A[B, C] + [A, C]B$, we obtain

$$
[a^\dagger a, a^\dagger] = a^\dagger[a, a^\dagger] + [a^\dagger, a^\dagger]a = a^\dagger, \qquad [a^\dagger a, a] = a^\dagger[a, a] + [a^\dagger, a]a = -a,
$$

so $[H, a^\dagger] = \hbar\omega\, a^\dagger$ and $[H, a] = -\hbar\omega\, a$.

For (3), define $u_n = (a^\dagger)^n|0\rangle$. First prove by induction on $n \ge 1$ that $[a, (a^\dagger)^n] = n(a^\dagger)^{n-1}$: the base case $n=1$ is $[a, a^\dagger] = I$, and assuming the claim for $n-1$,

$$
[a, (a^\dagger)^n] = [a, a^\dagger](a^\dagger)^{n-1} + a^\dagger[a, (a^\dagger)^{n-1}] = (a^\dagger)^{n-1} + (n-1)(a^\dagger)^{n-1} = n(a^\dagger)^{n-1}.
$$

Since $a|0\rangle = 0$, it follows that $a u_n = [a, (a^\dagger)^n]|0\rangle = n u_{n-1}$ for every $n \ge 1$. Taking the inner product with $u_n$ and using the adjoint relation $\langle u_n, u_n\rangle = \langle a^\dagger u_{n-1}, u_n\rangle = \langle u_{n-1}, a u_n\rangle$ from Hilbert-space geometry gives $\langle u_n|u_n\rangle = n\langle u_{n-1}|u_{n-1}\rangle$. By induction on $n$ with $\langle u_0|u_0\rangle = 1$, we get $\langle u_n|u_n\rangle = n!$. Setting $|n\rangle = u_n/\sqrt{n!}$ therefore ensures $\langle n|n\rangle = 1$, and directly gives

$$
a^\dagger|n\rangle = \frac{u_{n+1}}{\sqrt{n!}} = \sqrt{n+1}|n+1\rangle, \qquad a|n\rangle = \frac{n u_{n-1}}{\sqrt{n!}} = \sqrt{n}|n-1\rangle \;\; (n \ge 1).
$$

Hence $a^\dagger a|n\rangle = n|n\rangle$ for all $n \ge 0$ (since $a|0\rangle = 0$). Because $a^\dagger a$ is self-adjoint, eigenstates with distinct eigenvalues $m \neq n$ satisfy $(m-n)\langle m|n\rangle = \langle m|a^\dagger a|n\rangle - \langle a^\dagger a\, m|n\rangle = 0$, proving $\langle m|n\rangle = \delta_{mn}$. Finally, $H|n\rangle = \hbar\omega(a^\dagger a + \tfrac{1}{2}I)|n\rangle = \hbar\omega(n + \tfrac{1}{2})|n\rangle$, so every adjacent transition has energy difference $E_{n+1} - E_n = \hbar\omega = hf$. $\square$

:::

:::

### What a simulation cutoff changes

The infinite harmonic ladder has no highest state, so numerical simulations truncate to a finite Fock basis. That truncation alters the algebraic commutator at the top boundary of the retained subspace.

:::definition Truncated Fock Subspace and Projected Ladder Operators

For a cutoff integer $N \ge 1$, let $\mathcal{H}_N = \operatorname{span}\{|0\rangle, |1\rangle, \dots, |N\rangle\}$ with orthogonal projector $\Pi_N = \sum_{n=0}^N |n\rangle\langle n|$. The truncated ladder operators on $\mathcal{H}_N$ are $a_N = \Pi_N a \Pi_N$ and $a_N^\dagger = \Pi_N a^\dagger \Pi_N$.

:::

:::theorem Cutoff Commutator Defect

On the truncated subspace $\mathcal{H}_N$, the commutator of the projected ladder operators satisfies

$$
[a_N, a_N^\dagger] = \Pi_N - (N+1)|N\rangle\langle N|.
$$

In particular, $[a_N, a_N^\dagger]|n\rangle = |n\rangle$ for $0 \le n \le N-1$, whereas $a_N^\dagger|N\rangle = 0$ and $[a_N, a_N^\dagger]|N\rangle = -N|N\rangle$, yielding $\operatorname{Tr}_{\mathcal{H}_N}([a_N, a_N^\dagger]) = 0$.

:::proof

For every $0 \le n \le N$, $a|n\rangle = \sqrt{n}|n-1\rangle \in \mathcal{H}_N$ (with $a|0\rangle = 0$), so $a_N|n\rangle = a|n\rangle$ and $a_N^\dagger a_N|n\rangle = n|n\rangle$. For $0 \le n \le N-1$, $a^\dagger|n\rangle = \sqrt{n+1}|n+1\rangle \in \mathcal{H}_N$, giving $a_N^\dagger|n\rangle = \sqrt{n+1}|n+1\rangle$ and $a_N a_N^\dagger|n\rangle = (n+1)|n\rangle$. At the cutoff state $|N\rangle$, however, $a^\dagger|N\rangle = \sqrt{N+1}|N+1\rangle$ is orthogonal to $\mathcal{H}_N$, so $a_N^\dagger|N\rangle = \Pi_N a^\dagger|N\rangle = 0$ and therefore $a_N a_N^\dagger|N\rangle = 0$. Subtracting on the orthonormal basis $\{|0\rangle, \dots, |N\rangle\}$ yields

$$
[a_N, a_N^\dagger]|n\rangle = \begin{cases} |n\rangle, & 0 \le n \le N-1, \\ -N|N\rangle = \big(1 - (N+1)\big)|N\rangle, & n = N, \end{cases}
$$

which equals $\big(\Pi_N - (N+1)|N\rangle\langle N|\big)|n\rangle$. Summing diagonal entries over $\mathcal{H}_N$ gives $\sum_{n=0}^{N-1} 1 - N = 0$, consistent with the vanishing trace of any commutator on a finite-dimensional space. $\square$

:::

:::

When simulating a driven resonator, monitor population near $|N\rangle$ and repeat with a larger cutoff $N$ whenever a drive can populate high Fock levels.`
  },

  'L74-coherent-drives-rabi-oscillations': {
    theory: String.raw`### Choose axes in the drive frame

Use $Z|0\rangle = |0\rangle$ and $Z|1\rangle = -|1\rangle$ with a bare qubit Hamiltonian $-\hbar\omega_q Z/2$, so $|0\rangle$ is the ground state and $|1\rangle$ is the excited state separated by $\hbar\omega_q$. A microwave drive near $\omega_q$ induces unitary rotations whose axis and speed are easiest to analyze in a frame co-rotating at the drive frequency.

:::definition Driven Qubit Hamiltonian and Rotating-Wave Frame

Let $\omega_q > 0$ be the qubit transition angular frequency, $\omega_d > 0$ the carrier angular frequency of a constant-envelope drive with resonant Rabi frequency $\Omega \ge 0$ and phase $\phi \in \mathbb{R}$, and $\Delta = \omega_q - \omega_d$ the detuning. The laboratory-frame Hamiltonian is

$$
H_{\mathrm{lab}}(t) = -\frac{\hbar\omega_q}{2} Z + \hbar\Omega\cos(\omega_d t - \phi)\,X.
$$

The rotating frame at frequency $\omega_d$ is defined by the unitary transformation $U_{\mathrm{frame}}(t) = \exp\!\left(i\frac{\omega_d t}{2} Z\right)$, mapping $|\psi_{\mathrm{lab}}(t)\rangle$ to $|\psi_{\mathrm{rot}}(t)\rangle = U_{\mathrm{frame}}(t)^\dagger |\psi_{\mathrm{lab}}(t)\rangle$.

:::

:::theorem Rotating-Wave Approximation (RWA) Hamiltonian

In the rotating frame defined by $U_{\mathrm{frame}}(t)$, the state $|\psi_{\mathrm{rot}}(t)\rangle$ obeys $i\hbar\frac{d}{dt}|\psi_{\mathrm{rot}}(t)\rangle = H_{\mathrm{frame}}(t)|\psi_{\mathrm{rot}}(t)\rangle$ with exact Hamiltonian

$$
H_{\mathrm{frame}}(t)/\hbar = \frac{1}{2}\big[-\Delta Z + \Omega(\cos\phi\, X + \sin\phi\, Y)\big] + \frac{\Omega}{2}\big(\cos(2\omega_d t - \phi)\,X + \sin(2\omega_d t - \phi)\,Y\big).
$$

Discarding the rapidly oscillating $2\omega_d$ terms (valid when $\Omega, |\Delta| \ll \omega_d$) gives the time-independent RWA Hamiltonian

$$
H_{\mathrm{rot}}/\hbar = \frac{1}{2}\big[-\Delta Z + \Omega(\cos\phi\, X + \sin\phi\, Y)\big].
$$

:::proof

Differentiating $|\psi_{\mathrm{rot}}(t)\rangle = U_{\mathrm{frame}}(t)^\dagger |\psi_{\mathrm{lab}}(t)\rangle$ and using $i\hbar\frac{d}{dt}|\psi_{\mathrm{lab}}(t)\rangle = H_{\mathrm{lab}}(t)|\psi_{\mathrm{lab}}(t)\rangle$ together with $U_{\mathrm{frame}}(t)^\dagger = \exp\!\left(-i\frac{\omega_d t}{2}Z\right)$ yields

$$
i\hbar\frac{d}{dt}|\psi_{\mathrm{rot}}(t)\rangle = \left(U_{\mathrm{frame}}(t)^\dagger H_{\mathrm{lab}}(t) U_{\mathrm{frame}}(t) + \frac{\hbar\omega_d}{2} Z\right)|\psi_{\mathrm{rot}}(t)\rangle.
$$

Because $Z$ commutes with $U_{\mathrm{frame}}(t)$, the diagonal contribution is $-\frac{\hbar\omega_q}{2}Z + \frac{\hbar\omega_d}{2}Z = -\frac{\hbar\Delta}{2}Z$. For the transverse drive term, set $\theta = \omega_d t/2$. Since $ZX = -XZ$, we have $e^{-i\theta Z}X = X e^{i\theta Z}$, and hence by $Z^2 = I$ and the Pauli identity $XZ = -iY$,

$$
U_{\mathrm{frame}}(t)^\dagger X U_{\mathrm{frame}}(t) = X e^{2i\theta Z} = X\big(\cos(\omega_d t)I + i\sin(\omega_d t)Z\big) = \cos(\omega_d t)X + \sin(\omega_d t)Y.
$$

Multiplying by $\Omega\cos(\omega_d t - \phi)$ and applying the product-to-sum identities

$$
\cos(\omega_d t - \phi)\cos(\omega_d t) = \frac{1}{2}\big[\cos\phi + \cos(2\omega_d t - \phi)\big], \qquad \cos(\omega_d t - \phi)\sin(\omega_d t) = \frac{1}{2}\big[\sin\phi + \sin(2\omega_d t - \phi)\big]
$$

produces the exact $H_{\mathrm{frame}}(t)/\hbar$. Dropping the counter-rotating $2\omega_d$ terms leaves $H_{\mathrm{rot}}/\hbar$. $\square$

:::

:::

On resonance ($\Delta = 0$), setting $\phi = 0$ generates an $X$ rotation, while increasing the pulse phase by $\pi/2$ shifts the rotation axis to $Y$.

### Detuning tilts the rotation axis

For a constant-amplitude pulse under the RWA, $H_{\mathrm{rot}}$ is time-independent, so its propagator is an exact single-qubit $SU(2)$ rotation whose axis tilts toward $Z$ whenever $\Delta \neq 0$.

:::definition Generalized Rabi Vector and Effective Frequency

For detuning $\Delta$ and Rabi drive $(\Omega, \phi)$, define the generalized Rabi angular frequency $\Omega_{\mathrm{eff}} = \sqrt{\Omega^2 + \Delta^2}$. When $\Omega_{\mathrm{eff}} > 0$, define the unit rotation axis $\hat{n} = (\Omega\cos\phi, \Omega\sin\phi, -\Delta)/\Omega_{\mathrm{eff}} \in \mathbb{R}^3$ and the Pauli vector $\vec{\sigma} = (X, Y, Z)$, so that $H_{\mathrm{rot}}/\hbar = \frac{\Omega_{\mathrm{eff}}}{2}(\hat{n}\cdot\vec{\sigma})$.

:::

:::theorem Rabi Unitary Evolution and Excited-State Population

Under the constant RWA Hamiltonian $H_{\mathrm{rot}}$, the time-evolution unitary $U_{\mathrm{rot}}(t) = \exp(-it H_{\mathrm{rot}}/\hbar)$ is

$$
U_{\mathrm{rot}}(t) = \cos\!\left(\frac{\Omega_{\mathrm{eff}} t}{2}\right) I - i\sin\!\left(\frac{\Omega_{\mathrm{eff}} t}{2}\right)(\hat{n}\cdot\vec{\sigma}).
$$

Starting from $|0\rangle$, the excited-state population at pulse duration $t$ is

$$
P_1(t) = |\langle 1|U_{\mathrm{rot}}(t)|0\rangle|^2 = \frac{\Omega^2}{\Omega^2 + \Delta^2}\sin^2\!\left(\frac{t}{2}\sqrt{\Omega^2 + \Delta^2}\right).
$$

On resonance ($\Delta = 0$), a $\pi$ pulse of duration $t = \pi/\Omega$ maps $|0\rangle \mapsto -ie^{i\phi}|1\rangle$.

:::proof

From the Pauli anticommutation relation $\{\sigma_j, \sigma_k\} = 2\delta_{jk}I$ and $\|\hat{n}\|_2^2 = 1$,

$$
(\hat{n}\cdot\vec{\sigma})^2 = \frac{1}{2}\sum_{j,k=1}^3 n_j n_k \{\sigma_j, \sigma_k\} = \left(\sum_{j=1}^3 n_j^2\right) I = I.
$$

Consequently $(\hat{n}\cdot\vec{\sigma})^{2m} = I$ and $(\hat{n}\cdot\vec{\sigma})^{2m+1} = \hat{n}\cdot\vec{\sigma}$ for all integers $m \ge 0$. Expanding the matrix exponential $U_{\mathrm{rot}}(t) = \exp\!\left(-i\frac{\Omega_{\mathrm{eff}} t}{2}(\hat{n}\cdot\vec{\sigma})\right)$ in its power series and separating even and odd powers gives

$$
U_{\mathrm{rot}}(t) = \sum_{m=0}^\infty \frac{(-1)^m}{(2m)!}\left(\frac{\Omega_{\mathrm{eff}} t}{2}\right)^{2m} I - i\sum_{m=0}^\infty \frac{(-1)^m}{(2m+1)!}\left(\frac{\Omega_{\mathrm{eff}} t}{2}\right)^{2m+1}(\hat{n}\cdot\vec{\sigma}) = \cos\!\left(\frac{\Omega_{\mathrm{eff}} t}{2}\right) I - i\sin\!\left(\frac{\Omega_{\mathrm{eff}} t}{2}\right)(\hat{n}\cdot\vec{\sigma}).
$$

Using $\langle 1|I|0\rangle = 0$, $\langle 1|Z|0\rangle = 0$, $\langle 1|X|0\rangle = 1$, and $\langle 1|Y|0\rangle = i$, the transition amplitude is

$$
\langle 1|U_{\mathrm{rot}}(t)|0\rangle = -i\sin\!\left(\frac{\Omega_{\mathrm{eff}} t}{2}\right)\frac{\Omega(\cos\phi + i\sin\phi)}{\Omega_{\mathrm{eff}}} = -i e^{i\phi}\frac{\Omega}{\Omega_{\mathrm{eff}}}\sin\!\left(\frac{\Omega_{\mathrm{eff}} t}{2}\right).
$$

Taking the squared modulus immediately yields $P_1(t) = \frac{\Omega^2}{\Omega^2+\Delta^2}\sin^2\!\left(\frac{t}{2}\sqrt{\Omega^2+\Delta^2}\right)$. When $\Delta = 0$ and $t = \pi/\Omega$, $\Omega_{\mathrm{eff}} = \Omega$ and $\Omega_{\mathrm{eff}} t/2 = \pi/2$, so $\langle 0|U_{\mathrm{rot}}(\pi/\Omega)|0\rangle = \cos(\pi/2) = 0$ and $U_{\mathrm{rot}}(\pi/\Omega)|0\rangle = -ie^{i\phi}|1\rangle$. $\square$

:::

:::

With detuning, the oscillation frequency $\sqrt{\Omega^2 + \Delta^2}$ increases while the peak population $\Omega^2/(\Omega^2 + \Delta^2)$ drops below $1$, because the tilted axis $\hat{n}$ no longer passes through the south pole $|1\rangle$ of the Bloch sphere.`
  },

  'L75-transmon-anharmonicity-leakage': {
    theory: String.raw`### The Josephson term changes the spacings

A harmonic LC oscillator cannot isolate the $|0\rangle \leftrightarrow |1\rangle$ qubit transition by frequency alone because every adjacent transition has energy $\hbar\omega$. Replacing the linear inductor with a nonlinear Josephson junction creates unequal level spacings while preserving weak sensitivity to charge noise at large Josephson-to-charging energy ratio.

:::definition Transmon Hamiltonian and Anharmonicity

In a Cooper-pair box, let $E_C = e^2/(2C_\Sigma) > 0$ be the charging energy, $E_J > 0$ the Josephson energy, $n_g \in \mathbb{R}$ the dimensionless offset charge, and let $n$ (Cooper-pair number) and $\varphi$ (superconducting phase) satisfy $[\varphi, n] = iI$. The circuit Hamiltonian is

$$
H = 4E_C(n - n_g)^2 - E_J\cos\varphi.
$$

For ordered energy eigenstates $|0\rangle, |1\rangle, |2\rangle, \dots$ with energies $E_0 < E_1 < E_2 < \dots$, define the transition angular frequencies $\omega_{m,m+1} = (E_{m+1} - E_m)/\hbar$ and the qubit anharmonicity

$$
\alpha = \omega_{12} - \omega_{01} = \frac{E_2 - 2E_1 + E_0}{\hbar}.
$$

:::

In the transmon regime $E_J/E_C \gg 1$, phase fluctuations around $\varphi = 0$ are small and charge-dispersion sensitivity to $n_g$ is exponentially suppressed, allowing us to expand the cosine potential around $\varphi = 0$ (with $n_g$ gauged out in the local potential well).

:::theorem Leading Transmon Spectrum and Negative Anharmonicity

Under the quartic Taylor expansion $-\cos\varphi \approx -1 + \frac{1}{2}\varphi^2 - \frac{1}{24}\varphi^4$ of the transmon potential with $n_g = 0$, split $H_{\mathrm{quartic}} = H_0 + V$ into the harmonic oscillator $H_0 = -E_J I + 4E_C n^2 + \frac{1}{2}E_J\varphi^2$ and quartic perturbation $V = -\frac{1}{24}E_J\varphi^4$. Then:

1. $H_0 = -E_J I + \hbar\omega_p\left(b^\dagger b + \tfrac{1}{2}I\right)$ with plasma energy $\hbar\omega_p = \sqrt{8E_J E_C}$ and ladder operators $[b, b^\dagger] = I$.
2. To first order in perturbation theory ($E_m^{(1)} = \langle m|H_{\mathrm{quartic}}|m\rangle$ on the Fock eigenstates $|m\rangle$ of $H_0$), the energy levels are

$$
E_m^{(1)} = -E_J + \sqrt{8E_J E_C}\left(m + \tfrac{1}{2}\right) - \frac{E_C}{2}\left(m^2 + m + \tfrac{1}{2}\right),
$$

giving $\hbar\omega_{01} \approx \sqrt{8E_J E_C} - E_C$ and leading anharmonicity $\alpha \approx -E_C/\hbar < 0$.

:::proof

Define the zero-point phase fluctuation $\varphi_{\mathrm{zpf}} = (2E_C/E_J)^{1/4} > 0$ and introduce ladder operators

$$
\varphi = \varphi_{\mathrm{zpf}}(b + b^\dagger), \qquad n = \frac{i}{2\varphi_{\mathrm{zpf}}}(b^\dagger - b).
$$

To verify $[b, b^\dagger] = I$: inverting gives $b = \frac{1}{2\varphi_{\mathrm{zpf}}}\varphi + i\varphi_{\mathrm{zpf}} n$ and $b^\dagger = \frac{1}{2\varphi_{\mathrm{zpf}}}\varphi - i\varphi_{\mathrm{zpf}} n$, so from $[\varphi, n] = iI$,

$$
[b, b^\dagger] = \frac{-i}{2}[\varphi, n] + \frac{i}{2}[n, \varphi] = \frac{-i(iI) + i(-iI)}{2} = I.
$$

Note that $\frac{E_C}{\varphi_{\mathrm{zpf}}^2} = \frac{E_J}{2}\varphi_{\mathrm{zpf}}^2 = \sqrt{\frac{E_J E_C}{2}}$. Substituting $\varphi$ and $n$ into $H_0$ gives

$$
H_0 = -E_J I + \sqrt{\frac{E_J E_C}{2}}\Big(-(b^\dagger - b)^2 + (b + b^\dagger)^2\Big) = -E_J I + \sqrt{8E_J E_C}\left(b^\dagger b + \tfrac{1}{2}I\right),
$$

since $-(b^\dagger-b)^2 + (b+b^\dagger)^2 = 2(bb^\dagger + b^\dagger b) = 4b^\dagger b + 2I$. This proves (1).

For (2), if $E_m(\lambda)$ and $|\psi_m(\lambda)\rangle$ are smooth eigenpairs of $H_0 + \lambda V$ with $|\psi_m(0)\rangle = |m\rangle$ and $H_0|m\rangle = E_m^{(0)}|m\rangle$, differentiating $(H_0 + \lambda V)|\psi_m(\lambda)\rangle = E_m(\lambda)|\psi_m(\lambda)\rangle$ at $\lambda=0$ and projecting onto $\langle m|$ yields $\langle m|V|m\rangle + \langle m|(H_0 - E_m^{(0)})|\psi_m'(0)\rangle = E_m'(0)$. Because $H_0$ is self-adjoint, $\langle m|(H_0 - E_m^{(0)}) = 0$, so the first-order shift is $\langle m|V|m\rangle$.

Using $E_J\varphi_{\mathrm{zpf}}^4 = 2E_C$, the perturbation is $V = -\frac{E_C}{12}(b + b^\dagger)^4$. In the expansion of $(b + b^\dagger)^4$, only the $\binom{4}{2} = 6$ products containing two $b$'s and two $b^\dagger$'s preserve the Fock level $|m\rangle$ and contribute to $\langle m|(b+b^\dagger)^4|m\rangle$:

$$
\begin{aligned}
\langle m|bb b^\dagger b^\dagger|m\rangle &= (m+1)(m+2), & \langle m|bb^\dagger b b^\dagger|m\rangle &= (m+1)^2, \\
\langle m|bb^\dagger b^\dagger b|m\rangle &= m(m+1), & \langle m|b^\dagger b b b^\dagger|m\rangle &= m(m+1), \\
\langle m|b^\dagger b b^\dagger b|m\rangle &= m^2, & \langle m|b^\dagger b^\dagger b b|m\rangle &= m(m-1),
\end{aligned}
$$

whose values follow from $b|k\rangle = \sqrt{k}|k-1\rangle$ and $b^\dagger|k\rangle = \sqrt{k+1}|k+1\rangle$ (with terms containing $b|0\rangle = 0$ vanishing at $m=0$). Summing all six terms gives

$$
(m^2+3m+2) + (m^2+2m+1) + 2(m^2+m) + m^2 + (m^2-m) = 6m^2 + 6m + 3.
$$

Hence $\langle m|V|m\rangle = -\frac{E_C}{12}(6m^2 + 6m + 3) = -\frac{E_C}{2}\left(m^2 + m + \tfrac{1}{2}\right)$, giving $E_m^{(1)}$. Subtracting adjacent levels with $(m+1)^2 + (m+1) - (m^2 + m) = 2(m+1)$ gives

$$
E_{m+1}^{(1)} - E_m^{(1)} = \sqrt{8E_J E_C} - (m+1)E_C.
$$

Setting $m=0$ yields $\hbar\omega_{01} \approx \sqrt{8E_J E_C} - E_C$, setting $m=1$ yields $\hbar\omega_{12} \approx \sqrt{8E_J E_C} - 2E_C$, and subtracting gives $\hbar\alpha = \hbar(\omega_{12} - \omega_{01}) \approx -E_C$. $\square$

:::

:::

Report energy frequencies in consistent linear ($\alpha/h$, $\mathrm{GHz}$) or angular ($\omega = 2\pi f$) units when combining $E_J/h$ and $E_C/h$.

### Why the pulse shape matters

During a gate, the microwave drive couples both $|0\rangle \leftrightarrow |1\rangle$ and $|1\rangle \leftrightarrow |2\rangle$. Compressing a pulse in time broadens its frequency spectrum and increases spectral weight near $\omega_{12}$.

:::definition Computational-Subspace Leakage and DRAG Quadrature

In a multilevel transmon with computational projector $P_c = |0\rangle\langle 0| + |1\rangle\langle 1|$, the leakage of a state $\rho$ is $L(\rho) = 1 - \operatorname{Tr}(P_c \rho) = \sum_{m \ge 2}\langle m|\rho|m\rangle$. Given a primary in-phase pulse envelope $\Omega_I(t)$ on $[0, T]$, a Derivative Removal by Adiabatic Gate (DRAG) pulse adds an orthogonal quadrature component $\Omega_Q(t) = \lambda_{\mathrm{DRAG}}\,\dot{\Omega}_I(t)/\alpha$.

:::

:::theorem Pulse-Compression Bandwidth Scaling and DRAG Leakage Suppression

Consider a three-level RWA model on $\{|0\rangle, |1\rangle, |2\rangle\}$ driven on the $|0\rangle \leftrightarrow |1\rangle$ resonance by complex envelope $\Omega(t) = \Omega_I(t) + i\Omega_Q(t)$:

$$
H_{\mathrm{3lvl}}(t)/\hbar = \alpha |2\rangle\langle 2| + \frac{1}{2}\big[\Omega(t)|1\rangle\langle 0| + \eta\Omega(t)|2\rangle\langle 1| + \mathrm{h.c.}\big],
$$

where $\eta \approx \sqrt{2}$ is the $|1\rangle \leftrightarrow |2\rangle$ dipole ratio and $\alpha = \omega_{12} - \omega_{01} \neq 0$.

1. *(Pulse compression)* Compressing a fixed-area pulse $\Omega_1(t)$ on $[0, T]$ by factor $s > 1$ via $\Omega_s(t) = s\,\Omega_1(st)$ on $[0, T/s]$ preserves $\int \Omega_s(t)\,dt = \int \Omega_1(u)\,du$, increases the peak amplitude by $s$, and scales its Fourier spectrum as $\widehat{\Omega}_s(\omega) = \widehat{\Omega}_1(\omega/s)$, widening its characteristic bandwidth by $s$.
2. *(First-order DRAG cancellation)* Starting from $c_2(0) = 0$, the exact $|2\rangle$ amplitude satisfies $c_2(T) = -i\frac{\eta}{2}e^{-i\alpha T}\int_0^T e^{i\alpha t}\Omega(t)c_1(t)\,dt$. If $\Omega_I(0) = \Omega_I(T) = 0$ and $\Omega_Q(t) = -\dot{\Omega}_I(t)/\alpha$, then integrating by parts cancels the leading $O(\Omega_I/\alpha)$ integral, leaving

$$
c_2(T) = \frac{\eta}{2\alpha}e^{-i\alpha T}\int_0^T e^{i\alpha t}\Omega_I(t)\dot{c}_1(t)\,dt.
$$

:::proof

For (1), the substitution $u = st$ ($du = s\,dt$) gives $\int_0^{T/s} s\Omega_1(st)\,dt = \int_0^T \Omega_1(u)\,du$, while $\max_t |\Omega_s(t)| = s\max_u |\Omega_1(u)|$. For the Fourier transform,

$$
\widehat{\Omega}_s(\omega) = \int_0^{T/s} s\Omega_1(st)e^{i\omega t}\,dt = \int_0^T \Omega_1(u)e^{i(\omega/s)u}\,du = \widehat{\Omega}_1(\omega/s),
$$

so any characteristic spectral width in $\omega$ scales linearly with $s$.

For (2), writing $|\psi(t)\rangle = c_0(t)|0\rangle + c_1(t)|1\rangle + c_2(t)|2\rangle$, the Schrödinger equation $i\hbar\frac{d}{dt}|\psi(t)\rangle = H_{\mathrm{3lvl}}(t)|\psi(t)\rangle$ gives for the $|2\rangle$ component

$$
i\dot{c}_2(t) = \alpha c_2(t) + \frac{\eta}{2}\Omega(t)c_1(t) \implies \frac{d}{dt}\big(e^{i\alpha t}c_2(t)\big) = -i\frac{\eta}{2}e^{i\alpha t}\Omega(t)c_1(t).
$$

Integrating from $0$ to $T$ with $c_2(0) = 0$ yields $c_2(T) = -i\frac{\eta}{2}e^{-i\alpha T}\int_0^T e^{i\alpha t}\Omega(t)c_1(t)\,dt$. Integrating the $\Omega_I(t)$ term by parts with $\Omega_I(0) = \Omega_I(T) = 0$ gives

$$
\int_0^T e^{i\alpha t}\Omega_I(t)c_1(t)\,dt = \left[\frac{e^{i\alpha t}}{i\alpha}\Omega_I(t)c_1(t)\right]_0^T - \frac{1}{i\alpha}\int_0^T e^{i\alpha t}\big(\dot{\Omega}_I(t)c_1(t) + \Omega_I(t)\dot{c}_1(t)\big)\,dt = \frac{i}{\alpha}\int_0^T e^{i\alpha t}\big(\dot{\Omega}_I(t)c_1(t) + \Omega_I(t)\dot{c}_1(t)\big)\,dt.
$$

Adding $i\Omega_Q(t) = -i\dot{\Omega}_I(t)/\alpha$ cancels the $\dot{\Omega}_I(t)c_1(t)$ integrand identically, yielding

$$
c_2(T) = -i\frac{\eta}{2}e^{-i\alpha T}\cdot\frac{i}{\alpha}\int_0^T e^{i\alpha t}\Omega_I(t)\dot{c}_1(t)\,dt = \frac{\eta}{2\alpha}e^{-i\alpha T}\int_0^T e^{i\alpha t}\Omega_I(t)\dot{c}_1(t)\,dt. \quad \square
$$

:::

:::

In practice, calibrated DRAG pulses also compensate drive-induced AC-Stark phase errors, and both leakage and computational-subspace phase still require independent calibration on hardware.`
  },

  'L76-dispersive-readout': {
    theory: String.raw`### A virtual exchange shifts the resonator

When a qubit of frequency $\omega_q$ couples to a readout resonator of frequency $\omega_r$ with large detuning $\Delta = \omega_q - \omega_r$, direct photon exchange is suppressed, yet virtual transitions shift the resonator frequency by a state-dependent amount $\pm\chi$. Measuring the resonator's amplitude and phase then distinguishes $|0\rangle$ from $|1\rangle$ without directly projecting on $Z$ in the bare basis.

:::definition Jaynes–Cummings Coupling and Dispersive Regime

Let a resonator mode $a$ ($[a, a^\dagger] = I$) of frequency $\omega_r$ couple to a two-level qubit ($\sigma_- = |0\rangle\langle 1|$, $\sigma_+ = |1\rangle\langle 0|$, $Z = |0\rangle\langle 0| - |1\rangle\langle 1|$) of frequency $\omega_q$ with coupling strength $g > 0$ and detuning $\Delta = \omega_q - \omega_r \neq 0$:

$$
H_{\mathrm{JC}}/\hbar = H_0/\hbar + V/\hbar, \qquad H_0/\hbar = \omega_r a^\dagger a - \frac{\omega_q}{2}Z, \qquad V/\hbar = g(a^\dagger\sigma_- + a\sigma_+).
$$

The dispersive regime is defined by $g\sqrt{n+1} \ll |\Delta|$, where $n$ is the resonator photon number, corresponding to photon occupations well below the critical scale $n_{\mathrm{crit}} = \Delta^2/(4g^2)$.

:::

:::theorem Schrieffer–Wolff Dispersive Shift (Two-Level and Transmon)

1. *(Two-level dispersive Hamiltonian)* Under the anti-Hermitian Schrieffer–Wolff generator $S = \frac{g}{\Delta}(a\sigma_+ - a^\dagger\sigma_-)$, expanding $H_{\mathrm{eff}} = e^S H_{\mathrm{JC}} e^{-S}$ to second order in $g/\Delta$ eliminates $V$ at first order and yields

$$
H_{\mathrm{eff}}^{(2)}/\hbar = (\omega_r - \chi Z)a^\dagger a - \frac{1}{2}(\omega_q + \chi)Z + \frac{\chi}{2}I, \qquad \chi = \frac{g^2}{\Delta}.
$$

Consequently, the resonator transition frequency conditioned on $|0\rangle$ is $\omega_r - \chi$ and on $|1\rangle$ is $\omega_r + \chi$, separated by $2|\chi|$.

2. *(Multilevel transmon dispersive shift)* For a transmon with bare transition energies $\omega_{01}, \omega_{12} = \omega_{01} + \alpha$, coupling strengths $g_0 = g$ ($|0\rangle \leftrightarrow |1\rangle$) and $g_1 \approx \sqrt{2}g$ ($|1\rangle \leftrightarrow |2\rangle$), and detunings $\Delta = \omega_{01} - \omega_r$ and $\Delta + \alpha = \omega_{12} - \omega_r$ satisfying $g\sqrt{n+1} \ll |\Delta|, |\Delta + \alpha|$, the second-order resonator shifts give half-separation

$$
\chi \approx \frac{g^2 \alpha}{\Delta(\Delta + \alpha)}.
$$

:::proof

Using Baker–Campbell–Hausdorff $e^S H e^{-S} = H + [S, H] + \frac{1}{2}[S, [S, H]] + \cdots$, decompose $H_{\mathrm{JC}} = H_0 + V$ and choose $S = -S^\dagger$ so that $[S, H_0] = -V$. Then the first-order term $V + [S, H_0]$ vanishes and the second-order term reduces to $[S, V] + \frac{1}{2}[S, -V] = \frac{1}{2}[S, V]$.

For (1), evaluate $[a^\dagger\sigma_-, H_0/\hbar]$: using $[a^\dagger, a^\dagger a] = -a^\dagger$ and $\sigma_- Z = -\sigma_-$, $Z\sigma_- = \sigma_-$ (so $[\sigma_-, -\frac{1}{2}Z] = \sigma_-$),

$$
[a^\dagger\sigma_-, \omega_r a^\dagger a - \tfrac{\omega_q}{2}Z] = (\omega_q - \omega_r)a^\dagger\sigma_- = \Delta\, a^\dagger\sigma_-,
$$

and taking the adjoint gives $[a\sigma_+, H_0/\hbar] = -\Delta\, a\sigma_+$. Hence $S = \frac{g}{\Delta}(a\sigma_+ - a^\dagger\sigma_-)$ satisfies $[S, H_0] = -V$. Computing the second-order correction gives

$$
\frac{1}{2\hbar}[S, V] = \frac{g^2}{2\Delta}\big[a\sigma_+ - a^\dagger\sigma_-,\; a^\dagger\sigma_- + a\sigma_+\big] = \frac{g^2}{\Delta}[a\sigma_+, a^\dagger\sigma_-].
$$

Since $(a\sigma_+)(a^\dagger\sigma_-) = a a^\dagger |1\rangle\langle 1| = (a^\dagger a + I)|1\rangle\langle 1|$ and $(a^\dagger\sigma_-)(a\sigma_+) = a^\dagger a |0\rangle\langle 0|$,

$$
[a\sigma_+, a^\dagger\sigma_-] = a^\dagger a(|1\rangle\langle 1| - |0\rangle\langle 0|) + |1\rangle\langle 1| = -a^\dagger a\, Z + \frac{1}{2}(I - Z).
$$

Adding $H_0/\hbar$ and setting $\chi = g^2/\Delta$ yields $H_{\mathrm{eff}}^{(2)}/\hbar = (\omega_r - \chi Z)a^\dagger a - \frac{1}{2}(\omega_q + \chi)Z + \frac{\chi}{2}I$. In the exact block $\{|1, n\rangle, |0, n+1\rangle\}$ of $H_{\mathrm{JC}}$, the off-diagonal coupling is $g\sqrt{n+1}$ against splitting $\Delta$, so the exact splitting $\sqrt{\Delta^2 + 4g^2(n+1)}$ admits linear Taylor expansion in $4g^2(n+1)/\Delta^2$ precisely when $n + 1 \ll \Delta^2/(4g^2) = n_{\mathrm{crit}}$.

For (2), replace the qubit with the transmon ladder $H_0^{\mathrm{tr}}/\hbar = \omega_r a^\dagger a + \sum_{m \ge 0}\omega_m|m\rangle\langle m|$ and $V^{\mathrm{tr}}/\hbar = \sum_{m \ge 0}g_m(a^\dagger|m\rangle\langle m+1| + a|m+1\rangle\langle m|)$, with $\Delta_m = (\omega_{m+1} - \omega_m) - \omega_r$. Defining $S^{\mathrm{tr}} = \sum_{m\ge 0}\frac{g_m}{\Delta_m}(a|m+1\rangle\langle m| - a^\dagger|m\rangle\langle m+1|)$ satisfies $[S^{\mathrm{tr}}, H_0^{\mathrm{tr}}] = -V^{\mathrm{tr}}$ by the same commutator check on each transition $|m\rangle \leftrightarrow |m+1\rangle$. Keeping the number-conserving diagonal part of $\frac{1}{2\hbar}[S^{\mathrm{tr}}, V^{\mathrm{tr}}]$ yields

$$
H_{2,\mathrm{diag}}^{\mathrm{tr}}/\hbar = \sum_{m \ge 0}\frac{g_m^2}{\Delta_m}\Big((a^\dagger a + I)|m+1\rangle\langle m+1| - a^\dagger a|m\rangle\langle m|\Big).
$$

Collecting the coefficient of $a^\dagger a$ in $|0\rangle$ gives $\omega_r^{(0)} = \omega_r - \chi_0$ with $\chi_0 = g_0^2/\Delta_0 = g^2/\Delta$, and in $|1\rangle$ gives $\omega_r^{(1)} = \omega_r + \chi_0 - \chi_1$ with $\chi_1 = g_1^2/\Delta_1 \approx 2g^2/(\Delta + \alpha)$. Half the difference between the two conditioned resonator frequencies is therefore

$$
\chi = \frac{\omega_r^{(1)} - \omega_r^{(0)}}{2} = \chi_0 - \frac{\chi_1}{2} \approx \frac{g^2}{\Delta} - \frac{g^2}{\Delta + \alpha} = \frac{g^2 \alpha}{\Delta(\Delta + \alpha)}. \quad \square
$$

:::

:::

Comparing $2|\chi|$ against the resonator linewidth $\kappa$ determines how cleanly the two conditioned pointer states separate in the in-phase and quadrature readout plane.

### Calibrate the measurement record

Integrating the outgoing in-phase and quadrature signals over the readout window yields two empirical distributions for reference $|0\rangle$ and $|1\rangle$ preparations. A decision boundary maps each record to a classical bit $\hat{0}$ or $\hat{1}$, producing empirical confusion probabilities $P(\hat{1}|0)$ and $P(\hat{0}|1)$.

:::definition Readout Assignment Matrix

For prepared computational basis states $a \in \{0, 1\}$ and classifier outputs $b \in \{0, 1\}$, let $e_{01} = P(\hat{1}|0) \in [0,1]$ and $e_{10} = P(\hat{0}|1) \in [0,1]$. The readout assignment matrix is

$$
M_{\mathrm{assign}} = \begin{pmatrix} 1 - e_{01} & e_{10} \\ e_{01} & 1 - e_{10} \end{pmatrix},
$$

mapping a true preparation probability vector $p = (p_0, p_1)^{\mathsf{T}}$ to the observed output distribution $\hat{p} = M_{\mathrm{assign}}p$.

:::

:::theorem Assignment Matrix Invertibility and Prior-Weighted Error

The assignment matrix $M_{\mathrm{assign}}$ is invertible if and only if $e_{01} + e_{10} \neq 1$, with exact inverse

$$
M_{\mathrm{assign}}^{-1} = \frac{1}{1 - e_{01} - e_{10}}\begin{pmatrix} 1 - e_{10} & -e_{10} \\ -e_{01} & 1 - e_{01} \end{pmatrix}.
$$

For input priors $(p_0, p_1)$ ($p_0 + p_1 = 1$), the overall misclassification probability is $p_0 e_{01} + p_1 e_{10}$, which reduces to the balanced assignment error $\frac{1}{2}(e_{01} + e_{10})$ when $p_0 = p_1 = 1/2$.

:::proof

The determinant of the $2\times 2$ matrix $M_{\mathrm{assign}}$ is

$$
\det(M_{\mathrm{assign}}) = (1 - e_{01})(1 - e_{10}) - e_{01} e_{10} = 1 - e_{01} - e_{10},
$$

which is nonzero if and only if $e_{01} + e_{10} \neq 1$. Direct matrix multiplication confirms

$$
\frac{1}{1 - e_{01} - e_{10}}\begin{pmatrix} 1 - e_{10} & -e_{10} \\ -e_{01} & 1 - e_{01} \end{pmatrix}\begin{pmatrix} 1 - e_{01} & e_{10} \\ e_{01} & 1 - e_{10} \end{pmatrix} = \frac{1}{1 - e_{01} - e_{10}}\begin{pmatrix} 1 - e_{01} - e_{10} & 0 \\ 0 & 1 - e_{01} - e_{10} \end{pmatrix} = I_2.
$$

Misclassification occurs when $|0\rangle$ is assigned $\hat{1}$ (joint probability $p_0 e_{01}$) or $|1\rangle$ is assigned $\hat{0}$ (joint probability $p_1 e_{10}$), giving total error probability $p_0 e_{01} + p_1 e_{10}$ and equal-prior mean $\frac{1}{2}(e_{01}+e_{10})$. $\square$

:::

:::

Preparation infidelity and energy relaxation during the readout integration window both contribute to $e_{01}$ and $e_{10}$, so always report the calibration protocol alongside both conditional error rates.`
  },

  'L77-three-qubit-repetition-code': {
    theory: String.raw`### Encode a superposition

A quantum error-correcting code protects a logical qubit by embedding it into a higher-dimensional stabilizer subspace where parity checks detect local faults without learning anything about the encoded superposition amplitudes.

:::definition Three-Qubit Bit-Flip Code and Syndrome Recovery Map

Define the stabilizer subgroup $S = \langle ZZI, IZZ \rangle = \{III, ZZI, IZZ, ZIZ\} \subset \mathcal{P}_3$, where $ZZI = Z_1 Z_2$ and $IZZ = Z_2 Z_3$. Its stabilizer code space $\mathcal{C} = V_S = \operatorname{span}\{|000\rangle, |111\rangle\}$ encodes logical basis states $|0_L\rangle = |000\rangle$ and $|1_L\rangle = |111\rangle$ via $\alpha|0\rangle + \beta|1\rangle \mapsto \alpha|000\rangle + \beta|111\rangle$, with code projector $P = |000\rangle\langle 000| + |111\rangle\langle 111|$.

For outcome signs $(m_1, m_2) \in \{+1, -1\}^2$ of $(ZZI, IZZ)$, define the binary syndrome $s = (s_1, s_2) \in \mathbb{F}_2^2$ via $m_k = (-1)^{s_k}$ and the syndrome projectors

$$
\Pi_s = \frac{I + (-1)^{s_1} ZZI}{2}\,\frac{I + (-1)^{s_2} IZZ}{2}.
$$

Associate to each $s \in \mathbb{F}_2^2$ the single-qubit bit-flip recovery $R_{(0,0)} = I$, $R_{(1,0)} = X_1$, $R_{(1,1)} = X_2$, $R_{(0,1)} = X_3$, and define the recovery channel $\mathcal{R}(\sigma) = \sum_{s \in \mathbb{F}_2^2} R_s \Pi_s \sigma \Pi_s R_s^\dagger$.

:::

:::theorem Exact Single-Bit-Flip Recovery Without Measuring Logical Amplitudes

Let $\mathcal{E}_X = \{E_{(0,0)} = I,\; E_{(1,0)} = X_1,\; E_{(1,1)} = X_2,\; E_{(0,1)} = X_3\}$. Then:

1. $\mathcal{R}$ is a valid completely positive trace-preserving (CPTP) channel ($\sum_{s \in \mathbb{F}_2^2} (R_s\Pi_s)^\dagger(R_s\Pi_s) = I$).
2. For every normalized code state $|\psi_L\rangle = \alpha|000\rangle + \beta|111\rangle \in \mathcal{C}$ and every $a \in \mathbb{F}_2^2$, measuring $(ZZI, IZZ)$ on $E_a|\psi_L\rangle$ deterministically returns syndrome $s = a$ with zero information about $(\alpha, \beta)$, and $R_a E_a|\psi_L\rangle = |\psi_L\rangle$.
3. For any density matrix $\rho$ supported on $\mathcal{C}$ ($P\rho P = \rho$) and any probability distribution $\{p_a\}_{a \in \mathbb{F}_2^2}$ (or any coherent linear combination $E = \sum_a c_a E_a$ normalized to $\sum_a |c_a|^2 = 1$), the recovery restores $\rho$ exactly:

$$
\mathcal{R}\!\left(\sum_{a \in \mathbb{F}_2^2} p_a E_a \rho E_a^\dagger\right) = \rho, \qquad \mathcal{R}\!\left(E\rho E^\dagger\right) = \rho.
$$

:::proof

For (1), the projectors $\Pi_s$ are orthogonal ($\Pi_s^\dagger = \Pi_s = \Pi_s^2$) and sum to $\sum_{s\in\mathbb{F}_2^2}\Pi_s = \left(\frac{I+ZZI}{2} + \frac{I-ZZI}{2}\right)\left(\frac{I+IZZ}{2} + \frac{I-IZZ}{2}\right) = I$. Since each $R_s$ is unitary ($R_s^\dagger R_s = I$),

$$
\sum_{s \in \mathbb{F}_2^2} (R_s\Pi_s)^\dagger(R_s\Pi_s) = \sum_{s \in \mathbb{F}_2^2} \Pi_s R_s^\dagger R_s \Pi_s = \sum_{s \in \mathbb{F}_2^2} \Pi_s = I,
$$

confirming $\mathcal{R}$ is CPTP.

For (2), let $g_1 = ZZI$ and $g_2 = IZZ$. Both $g_1$ and $g_2$ fix $|000\rangle$ and $|111\rangle$, so $g_k|\psi_L\rangle = |\psi_L\rangle$ for any $|\psi_L\rangle \in \mathcal{C}$. Since $X_j Z_j = -Z_j X_j$ and $X_j$ commutes with $Z_\ell$ for $\ell \neq j$:
- $I$ commutes with $g_1, g_2$ ($a = (0,0)$);
- $X_1$ anticommutes with $g_1 = Z_1 Z_2$ and commutes with $g_2 = Z_2 Z_3$ ($a = (1,0)$);
- $X_2$ anticommutes with both $g_1$ and $g_2$ ($a = (1,1)$);
- $X_3$ commutes with $g_1$ and anticommutes with $g_2$ ($a = (0,1)$).

Thus $g_k E_a = (-1)^{a_k} E_a g_k$ for $k = 1, 2$, which gives $g_k(E_a|\psi_L\rangle) = (-1)^{a_k} E_a g_k|\psi_L\rangle = (-1)^{a_k}(E_a|\psi_L\rangle)$. Substituting into $\Pi_s$ yields $\Pi_s E_a|\psi_L\rangle = \delta_{s,a} E_a|\psi_L\rangle$, so the outcome probability $\langle\psi_L|E_a^\dagger \Pi_s E_a|\psi_L\rangle = \delta_{s,a}$ is independent of $(\alpha, \beta)$. Applying $R_a = E_a$ uses $E_a^2 = I$ to give $R_a E_a|\psi_L\rangle = |\psi_L\rangle$.

For (3), write $\rho = \sum_i q_i |\psi_i\rangle\langle\psi_i|$ with $|\psi_i\rangle \in \mathcal{C}$. By linearity and $\Pi_s E_a P = \delta_{s,a} E_a P$, every coherent error $E = \sum_a c_a E_a$ satisfies $\Pi_s E P = c_s E_s P$, so $R_s \Pi_s E \rho E^\dagger \Pi_s R_s^\dagger = |c_s|^2 R_s E_s \rho E_s^\dagger R_s^\dagger = |c_s|^2 \rho$. Summing over $s \in \mathbb{F}_2^2$ gives $\mathcal{R}(E\rho E^\dagger) = \left(\sum_s |c_s|^2\right)\rho = \rho$. Applying the same relation to each pure branch $E_a$ with probability $p_a$ yields $\mathcal{R}\!\left(\sum_a p_a E_a \rho E_a^\dagger\right) = \sum_a p_a \rho = \rho$. $\square$

:::

:::

### What the syndrome misses

Two parity checks on three qubits cannot diagnose every error channel: single-qubit phase flips commute with both checks, and weight-two bit flips mimic single-qubit bit flips on the remaining qubit.

:::theorem Phase Blindness and Two-Flip Logical Failure Rate

1. Every single-qubit phase error $Z_j$ ($j \in \{1, 2, 3\}$) commutes with $ZZI$ and $IZZ$, produces syndrome $(0,0)$, and restricts on $\mathcal{C}$ to the logical phase flip $Z_L = Z_1 Z_2 Z_3$, mapping $\alpha|000\rangle + \beta|111\rangle \mapsto \alpha|000\rangle - \beta|111\rangle$.
2. Under independent bit flips of probability $p \in [0, 1]$ per qubit and ideal recovery $\mathcal{R}$, any two-qubit error $X_j X_k$ ($j \neq k$) triggers the same syndrome as $X_\ell$ on the third qubit $\ell \notin \{j, k\}$ and is mapped by $\mathcal{R}$ to logical bit flip $X_L = X_1 X_2 X_3$, yielding exact logical failure probability

$$
P_L = 3p^2(1 - p) + p^3 = 3p^2 - 2p^3.
$$

:::proof

Because all $Z$-type Pauli operators commute, $[Z_j, ZZI] = [Z_j, IZZ] = 0$ for every $j \in \{1, 2, 3\}$, so $\Pi_{(0,0)} Z_j P = Z_j P$ and $\mathcal{R}(Z_j \rho Z_j) = Z_j \rho Z_j$. On the basis states of $\mathcal{C}$, $Z_j|000\rangle = |000\rangle$ and $Z_j|111\rangle = -|111\rangle$, matching $Z_1 Z_2 Z_3$.

For the bit-flip channel $\mathcal{E}_p^{\otimes 3}$ with single-qubit flip probability $p$, the Pauli errors are $\bigotimes_{j=1}^3 X_j^{x_j}$ ($x \in \mathbb{F}_2^3$) with probability $p^{\operatorname{wt}(x)}(1-p)^{3-\operatorname{wt}(x)}$. Weight-$0$ and weight-$1$ errors (total probability $(1-p)^3 + 3p(1-p)^2$) lie in $\mathcal{E}_X$ and recover to $I$. For any weight-$2$ error $X_j X_k$ with $\{j, k, \ell\} = \{1, 2, 3\}$, note that $X_1 X_2 X_3$ commutes with both $ZZI$ and $IZZ$ (each check overlaps on two qubits), so $X_j X_k = (X_1 X_2 X_3)X_\ell$ has the exact same syndrome as $X_\ell$. The decoder therefore applies $R_s = X_\ell$, leaving $X_\ell X_j X_k = X_1 X_2 X_3 = X_L$, which flips $|000\rangle \leftrightarrow |111\rangle$. Likewise $X_1 X_2 X_3$ has syndrome $(0,0)$, receives $R_{(0,0)} = I$, and leaves $X_L$. Summing the probabilities of all weight-$2$ and weight-$3$ events gives $P_L = 3p^2(1-p) + p^3 = 3p^2 - 2p^3$. $\square$

:::

:::

When $p < 1/2$, $3p^2 - 2p^3 < p$, so encoding suppresses logical bit flips while remaining vulnerable to single-qubit $Z$ errors.`
  },

  'L78-knill-laflamme-conditions': {
    theory: String.raw`### Test overlaps on the code space

Exact quantum error correction requires that the physical noise neither irreversibly destroys orthogonal code states nor leaks information about the encoded state into the environment. The Knill–Laflamme conditions express this geometric requirement as an exact operator identity on the code projector.

:::definition Code Space and Exact Error Correctability

Let $\mathcal{C} \subseteq \mathcal{H}$ be a code subspace of dimension $d_C \ge 1$ with orthogonal projector $P = P^\dagger = P^2$. Let $\mathcal{E}(\rho) = \sum_{a=1}^M E_a \rho E_a^\dagger$ be a quantum operation ($\sum_{a=1}^M E_a^\dagger E_a \preceq I$; trace-preserving when $\sum_{a=1}^M E_a^\dagger E_a = I$). The channel $\mathcal{E}$ (or its error operator set $\{E_a\}$) is **exactly correctable** on $\mathcal{C}$ if there exists a CPTP recovery channel $\mathcal{R}(\sigma) = \sum_{r=1}^R R_r \sigma R_r^\dagger$ ($\sum_{r=1}^R R_r^\dagger R_r = I$) and a scalar $\alpha > 0$ (with $\alpha = 1$ when $\mathcal{E}$ is trace-preserving) such that for every density operator $\rho$ supported on $\mathcal{C}$ ($P\rho P = \rho$),

$$
\mathcal{R}(\mathcal{E}(\rho)) = \alpha\rho.
$$

:::

For a Stinespring isometric dilation $V = \sum_a E_a \otimes |a\rangle_E$ of a CPTP channel, the reduced environment state on input $|\psi\rangle \in \mathcal{C}$ has matrix entries $(\rho_E)_{ab} = \langle\psi|E_b^\dagger E_a|\psi\rangle$. Perfect recovery requires the environment state to carry zero record of $|\psi\rangle$, meaning these quadratic forms must be constant on unit code states.

:::theorem The Knill–Laflamme Conditions

Let $\mathcal{C} \subseteq \mathcal{H}$ have orthogonal projector $P \neq 0$, and let $\mathcal{E}(\rho) = \sum_{a=1}^M E_a\rho E_a^\dagger$ be a nonzero quantum operation on $\mathcal{C}$. Then $\mathcal{E}$ is exactly correctable on $\mathcal{C}$ if and only if there exists a Hermitian positive semidefinite scalar matrix $c = (c_{ab})_{a,b=1}^M \in \mathbb{C}^{M \times M}$ (with $\operatorname{Tr}(c) = 1$ when $\mathcal{E}$ is CPTP) such that

$$
P E_a^\dagger E_b P = c_{ab} P \qquad \text{for all } 1 \le a, b \le M.
$$

Moreover, when this condition holds for a finite set of operators $\{E_a\}_{a=1}^M$, the same constructed recovery $\mathcal{R}$ corrects every channel whose Kraus operators lie in $\operatorname{span}\{E_a\}$.

:::proof

**Forward direction (Necessity).** Suppose there exists a CPTP recovery $\mathcal{R}(\sigma) = \sum_{r=1}^R R_r \sigma R_r^\dagger$ with $\sum_{r=1}^R R_r^\dagger R_r = I$ and $\alpha > 0$ such that $\mathcal{R}(\mathcal{E}(\rho)) = \alpha\rho$ for every density operator $\rho$ with $P\rho P = \rho$. Define $A_{r,a} = R_r E_a P$. For any unit vector $|\psi\rangle \in \mathcal{C}$ and any vector $|\psi_\perp\rangle \in \mathcal{H}$ orthogonal to $|\psi\rangle$ ($\langle\psi_\perp|\psi\rangle = 0$), taking $\rho = |\psi\rangle\langle\psi|$ gives

$$
\sum_{r=1}^R \sum_{a=1}^M |\langle\psi_\perp|A_{r,a}|\psi\rangle|^2 = \langle\psi_\perp|\mathcal{R}(\mathcal{E}(|\psi\rangle\langle\psi|))|\psi_\perp\rangle = \alpha|\langle\psi_\perp|\psi\rangle|^2 = 0.
$$

Because every term in the sum is nonnegative, $\langle\psi_\perp|A_{r,a}|\psi\rangle = 0$ for all $|\psi_\perp\rangle \perp |\psi\rangle$ and all $(r,a)$. Hence each $A_{r,a}|\psi\rangle$ is proportional to $|\psi\rangle$:

$$
A_{r,a}|\psi\rangle = \lambda_{r,a}(\psi)|\psi\rangle.
$$

To verify that $\lambda_{r,a}(\psi)$ is independent of $|\psi\rangle \in \mathcal{C}$, if $\dim\mathcal{C} = 1$ all unit vectors differ by a scalar phase so $\lambda_{r,a}$ is constant; if $\dim\mathcal{C} \ge 2$ and $|u\rangle, |v\rangle \in \mathcal{C}$ are linearly independent unit vectors, linearity gives

$$
\lambda_{r,a}(u+v)(|u\rangle + |v\rangle) = A_{r,a}(|u\rangle + |v\rangle) = \lambda_{r,a}(u)|u\rangle + \lambda_{r,a}(v)|v\rangle,
$$

which forces $\lambda_{r,a}(u) = \lambda_{r,a}(u+v) = \lambda_{r,a}(v)$ by linear independence (and proportional unit vectors give the same scalar by linearity). Thus there exist constants $\lambda_{r,a} \in \mathbb{C}$ independent of $|\psi\rangle$ such that $R_r E_a P = \lambda_{r,a} P$.

Using the completeness relation $\sum_{r=1}^R R_r^\dagger R_r = I$, we obtain for every $a, b$:

$$
P E_a^\dagger E_b P = P E_a^\dagger \left(\sum_{r=1}^R R_r^\dagger R_r\right) E_b P = \sum_{r=1}^R (R_r E_a P)^\dagger (R_r E_b P) = \left(\sum_{r=1}^R \overline{\lambda_{r,a}}\,\lambda_{r,b}\right) P = c_{ab} P,
$$

with $c_{ab} = \sum_{r=1}^R \overline{\lambda_{r,a}}\,\lambda_{r,b}$. This matrix $c = \Lambda^\dagger\Lambda$ (where $\Lambda_{ra} = \lambda_{r,a}$) is manifestly Hermitian and positive semidefinite ($w^\dagger c\, w = \|\Lambda w\|_2^2 \ge 0$). Taking $a=b$ and summing when $\mathcal{E}$ is CPTP gives $(\sum_a c_{aa})P = P(\sum_a E_a^\dagger E_a)P = P$, so $\operatorname{Tr}(c) = 1$.

Note also the equivalent Stinespring polarization argument: if $\langle\psi|E_a^\dagger E_b|\psi\rangle = c_{ab}$ for all unit $|\psi\rangle \in \mathcal{C}$, then for any $|\phi\rangle, |\psi\rangle \in \mathcal{C}$ the polarization identity

$$
\langle\phi|P E_a^\dagger E_b P|\psi\rangle = \frac{1}{4}\sum_{k=0}^3 i^{-k}\langle\phi + i^k\psi|E_a^\dagger E_b|\phi + i^k\psi\rangle = \frac{c_{ab}}{4}\sum_{k=0}^3 i^{-k}\|\phi + i^k\psi\|^2 = c_{ab}\langle\phi|\psi\rangle
$$

directly implies $P E_a^\dagger E_b P = c_{ab} P$.

**Reverse direction (Sufficiency via environment-matrix diagonalization and polar decomposition).** Conversely, assume $P E_a^\dagger E_b P = c_{ab} P$ for all $1 \le a, b \le M$, with $\alpha = \sum_a c_{aa} > 0$. First verify $c \succeq 0$: taking adjoints of $P E_a^\dagger E_b P = c_{ab} P$ yields $c_{ba}P = \overline{c_{ab}}P$, so $c = c^\dagger$ because $P \neq 0$; and for any unit $|\psi\rangle \in \mathcal{C}$ and $w \in \mathbb{C}^M$, setting $E_w = \sum_a w_a E_a$ gives

$$
w^\dagger c\, w = \sum_{a,b=1}^M \overline{w_a} c_{ab} w_b \langle\psi|P|\psi\rangle = \langle\psi|P E_w^\dagger E_w P|\psi\rangle = \|E_w|\psi\rangle\|^2 \ge 0.
$$

By the spectral theorem, there exists a unitary $M \times M$ matrix $u$ and eigenvalues $d_1, \dots, d_M \ge 0$ such that $u^\dagger c\, u = \operatorname{diag}(d_1, \dots, d_M)$, i.e., $\sum_{a,b} \overline{u_{aj}}\, c_{ab}\, u_{bk} = d_j \delta_{jk}$. Define the unitarily mixed error operators

$$
F_j = \sum_{a=1}^M u_{aj} E_a \qquad (1 \le j \le M).
$$

Since $\sum_j u_{aj}\overline{u_{bj}} = \delta_{ab}$, they represent the same map $\sum_{j=1}^M F_j \rho F_j^\dagger = \sum_{a=1}^M E_a \rho E_a^\dagger = \mathcal{E}(\rho)$, and satisfy

$$
P F_j^\dagger F_k P = \sum_{a,b=1}^M \overline{u_{aj}}\, u_{bk} (P E_a^\dagger E_b P) = \left(\sum_{a,b=1}^M \overline{u_{aj}}\, c_{ab}\, u_{bk}\right) P = d_j \delta_{jk} P.
$$

For indices with $d_j = 0$, $\|F_j P|\psi\rangle\|^2 = \langle\psi|P F_j^\dagger F_j P|\psi\rangle = 0$ for all $|\psi\rangle$, so $F_j P = 0$. For each $j$ in the nonempty index set $J_+ = \{j : d_j > 0\}$ (nonempty since $\sum_j d_j = \operatorname{Tr}(c) = \alpha > 0$), define the polar-factor operator

$$
U_j = \frac{1}{\sqrt{d_j}} F_j P, \qquad \text{so that } F_j P = U_j (\sqrt{d_j} P).
$$

Because $U_j^\dagger U_k = \frac{1}{\sqrt{d_j d_k}} P F_j^\dagger F_k P = \delta_{jk} P$, each $U_j$ is a partial isometry sending $\mathcal{C}$ unitarily onto $\mathcal{C}_j = U_j(\mathcal{C})$ with orthogonal range projector $P_j = U_j U_j^\dagger$ ($P_j^\dagger = P_j$, $P_j^2 = U_j P U_j^\dagger = P_j$), and distinct ranges are mutually orthogonal:

$$
P_j P_k = U_j(U_j^\dagger U_k)U_k^\dagger = \delta_{jk} P_j.
$$

Let $P_\perp = I - \sum_{j \in J_+} P_j$ be the orthogonal complement projector, and define the recovery Kraus operators $R_j = U_j^\dagger$ ($j \in J_+$) and $R_0 = P_\perp$. They satisfy the CPTP completeness relation

$$
\sum_{j \in J_+} R_j^\dagger R_j + R_0^\dagger R_0 = \sum_{j \in J_+} U_j U_j^\dagger + P_\perp = \sum_{j \in J_+} P_j + P_\perp = I.
$$

For any $\rho$ with $P\rho P = \rho$, note that $R_0 U_j = P_\perp P_j U_j = 0$ and $R_k U_j = U_k^\dagger U_j = \delta_{kj} P$. Since $\mathcal{E}(\rho) = \sum_{j \in J_+} F_j P \rho P F_j^\dagger = \sum_{j \in J_+} d_j U_j \rho U_j^\dagger$, applying $\mathcal{R}$ yields

$$
\mathcal{R}(\mathcal{E}(\rho)) = \sum_{k \in J_+} \sum_{j \in J_+} d_j (U_k^\dagger U_j)\rho(U_k^\dagger U_j)^\dagger = \sum_{j \in J_+} d_j P\rho P = \left(\sum_{j \in J_+} d_j\right)\rho = \alpha\rho.
$$

Finally, since $u$ is unitary, $E_a P = \sum_j \overline{u_{aj}} F_j P = \sum_{j \in J_+} \overline{u_{aj}}\sqrt{d_j} U_j$. Thus for any operator $E = \sum_a \gamma_a E_a \in \operatorname{span}\{E_a\}$, each $R_k E P$ is a scalar multiple of $P$ and $R_0 E P = 0$, so $\mathcal{R}(E\rho E^\dagger) = \left(\sum_{j \in J_+} d_j\big|\sum_a \gamma_a \overline{u_{aj}}\big|^2\right)\rho$, correcting every channel formed from linear combinations of $\{E_a\}$. $\square$

:::

:::

### Why that is enough

The diagonalization step in the proof shows how degeneracy works: when $c$ has rank strictly smaller than $M$, some rotated combinations $F_j$ have $d_j = 0$ and vanish on the code space. Two distinct physical errors $E_a$ and $E_b$ can therefore produce identical syndrome subspaces ($F_j(\mathcal{C})$) and act identically on encoded states, allowing a single recovery $\mathcal{R}$ to repair both without ever distinguishing which physical error occurred.`
  },

  'L79-css-steane-code': {
    theory: String.raw`### Translate a row into a check

Calderbank–Shor–Steane (CSS) codes construct quantum stabilizer codes directly from pairs of classical binary linear codes by assigning $X$-type checks to one parity-check matrix and $Z$-type checks to another.

:::definition CSS Parity-Check Construction and Syndromes

Let $H_X \in \mathbb{F}_2^{r_X \times n}$ and $H_Z \in \mathbb{F}_2^{r_Z \times n}$ be binary parity-check matrices with classical codes $C_X = \ker H_X \subseteq \mathbb{F}_2^n$ and $C_Z = \ker H_Z \subseteq \mathbb{F}_2^n$, and dual codes (row spaces) $C_X^\perp = \operatorname{row}(H_X)$ and $C_Z^\perp = \operatorname{row}(H_Z)$.

In the binary symplectic representation $(x \mid z) \in \mathbb{F}_2^{2n}$ of $X^x Z^z = \bigotimes_{q=1}^n X^{x_q} Z^{z_q}$, each row $u$ of $H_X$ defines the $X$-type check $X^u = (u \mid 0)$, and each row $v$ of $H_Z$ defines the $Z$-type check $Z^v = (0 \mid v)$. For any Pauli operator $E \propto X^x Z^z$, its $X$-check syndrome is $s_X(E) = H_X z \in \mathbb{F}_2^{r_X}$ and its $Z$-check syndrome is $s_Z(E) = H_Z x \in \mathbb{F}_2^{r_Z}$.

:::

:::theorem CSS Commutation, Dual-Containing Codes, and Distance Formula

1. *(Valid CSS stabilizer)* All $X$-type and $Z$-type checks mutually commute and generate a valid stabilizer subgroup $S$ ($-I^{\otimes n} \notin S$) if and only if

$$
H_X H_Z^{\mathsf{T}} = 0 \pmod{2}, \qquad \text{equivalently } C_Z^\perp \subseteq C_X \text{ (and } C_X^\perp \subseteq C_Z\text{)}.
$$

In particular, any classical $[n, k_c]$ linear code $C = \ker H$ that is **dual-containing** ($C^\perp \subseteq C$, i.e., $H H^{\mathsf{T}} = 0 \pmod{2}$) yields a valid CSS code via $H_X = H_Z = H$ encoding $k = n - 2\operatorname{rank}(H) = 2k_c - n$ logical qubits.

2. *(CSS distance)* When $H_X H_Z^{\mathsf{T}} = 0 \pmod{2}$, the code encodes $k = n - \operatorname{rank}(H_X) - \operatorname{rank}(H_Z)$ logical qubits and has quantum code distance

$$
d = \min\big\{d(C_Z \setminus C_Z^\perp),\; d(C_X \setminus C_X^\perp)\big\},
$$

where $d(A) = \min_{w \in A}\operatorname{wt}(w)$ is the minimum Hamming weight in $A$ (with $d = \infty$ if $k = 0$).

3. *(Knill–Laflamme error-correction radius)* Any set of Pauli operators $\{E_a\}$ satisfying $\operatorname{wt}(E_a^\dagger E_b) < d$ for all $a, b$ obeys the Knill–Laflamme condition $P E_a^\dagger E_b P = c_{ab} P$, so a distance-$d$ CSS code corrects all Pauli errors of weight $t \le \lfloor(d-1)/2\rfloor$.

:::proof

For (1), any two $X$-type checks commute and any two $Z$-type checks commute. On each shared qubit $q$ where $u_q = v_q = 1$, $X_q Z_q = -Z_q X_q$, while non-overlapping qubits commute; hence $X^u Z^v = (-1)^{u \cdot v} Z^v X^u$. All checks commute iff $u \cdot v = 0 \pmod{2}$ for every row $u$ of $H_X$ and row $v$ of $H_Z$, which is $H_X H_Z^{\mathsf{T}} = 0 \pmod{2}$ (i.e., $C_Z^\perp \subseteq \ker H_X = C_X$, and taking transpose gives $C_X^\perp \subseteq C_Z$). Under this condition, $X^{u_1} Z^{v_1} X^{u_2} Z^{v_2} = (-1)^{v_1 \cdot u_2} X^{u_1 \oplus u_2} Z^{v_1 \oplus v_2} = +X^{u_1 \oplus u_2} Z^{v_1 \oplus v_2}$ for all $u_1, u_2 \in C_X^\perp$ and $v_1, v_2 \in C_Z^\perp$, so every element of $S = \{X^u Z^v : u \in C_X^\perp, v \in C_Z^\perp\}$ carries coefficient $+1$ and $-I^{\otimes n} \notin S$. The number of independent generators is $\operatorname{rank}(H_X) + \operatorname{rank}(H_Z)$, leaving $k = n - \operatorname{rank}(H_X) - \operatorname{rank}(H_Z)$ logical qubits. When $H_X = H_Z = H$ with $C = \ker H$ of dimension $k_c = n - \operatorname{rank}(H)$, $H H^{\mathsf{T}} = 0 \pmod{2}$ means $C^\perp \subseteq C$ and $k = n - 2(n - k_c) = 2k_c - n$.

For (2), a Pauli $E \propto X^x Z^z$ commutes with all checks in $S$ iff $s_Z(E) = H_Z x = 0$ ($x \in C_Z$) and $s_X(E) = H_X z = 0$ ($z \in C_X$). Modulo phases $\{\pm 1, \pm i\}$, $E$ lies outside $S$ iff $(x, z) \notin C_Z^\perp \times C_X^\perp$, meaning either $x \in C_Z \setminus C_Z^\perp$ or $z \in C_X \setminus C_X^\perp$. Its Pauli weight is $\operatorname{wt}(x \vee z) = |\{q : x_q = 1 \text{ or } z_q = 1\}| \ge \max\{\operatorname{wt}(x), \operatorname{wt}(z)\}$. Thus:
- if $x \in C_Z \setminus C_Z^\perp$, $\operatorname{wt}(x \vee z) \ge \operatorname{wt}(x) \ge d(C_Z \setminus C_Z^\perp)$;
- if $z \in C_X \setminus C_X^\perp$, $\operatorname{wt}(x \vee z) \ge \operatorname{wt}(z) \ge d(C_X \setminus C_X^\perp)$.

Conversely, choosing $z = 0 \in C_X^\perp$ with a minimal-weight $x \in C_Z \setminus C_Z^\perp$ gives $X^x \in N(S) \setminus \langle iI\rangle S$ of weight $d(C_Z \setminus C_Z^\perp)$, and choosing $x = 0 \in C_Z^\perp$ with a minimal-weight $z \in C_X \setminus C_X^\perp$ gives $Z^z$ of weight $d(C_X \setminus C_X^\perp)$. Hence $d = \min\{d(C_Z \setminus C_Z^\perp), d(C_X \setminus C_X^\perp)\}$.

For (3), let $P = \frac{1}{|S|}\sum_{M \in S} M$ be the stabilizer projector and set $Q = E_a^\dagger E_b$, with $\operatorname{wt}(Q) < d$. If $Q$ anticommutes with some $g \in S$, then $gP = Pg = P$ and $gQ = -Qg$ give $PQP = PgQP = -PQPg = -PQP$, so $PQP = 0$. Otherwise $Q \in N(S)$; since $\operatorname{wt}(Q) < d$, $Q$ cannot lie in $N(S)\setminus \langle iI\rangle S$, so $Q = \omega M$ with $\omega \in \{\pm 1, \pm i\}$ and $M \in S$, yielding $PQP = \omega PMP = \omega P$. By the Knill–Laflamme theorem, any error set with $\operatorname{wt}(E_a), \operatorname{wt}(E_b) \le \lfloor(d-1)/2\rfloor$ (giving $\operatorname{wt}(E_a^\dagger E_b) \le d-1 < d$) is exactly correctable. $\square$

:::

:::

### Use one Hamming matrix twice

Applying the dual-containing CSS construction to the classical $[7, 4, 3]$ Hamming code produces the $[[7, 1, 3]]$ Steane code, the smallest CSS code protecting one logical qubit against every single-qubit Pauli error.

:::definition The Steane $[[7,1,3]]$ Code

Let $H \in \mathbb{F}_2^{3 \times 7}$ be the classical Hamming parity-check matrix whose $7$ columns are the binary representations of $1, \dots, 7$ (all nonzero vectors in $\mathbb{F}_2^3$):

$$
H = \begin{pmatrix}
0 & 0 & 0 & 1 & 1 & 1 & 1 \\
0 & 1 & 1 & 0 & 0 & 1 & 1 \\
1 & 0 & 1 & 0 & 1 & 0 & 1
\end{pmatrix}.
$$

The **Steane code** is the CSS code defined by $H_X = H_Z = H$, with classical code $C = \ker H \subseteq \mathbb{F}_2^7$.

:::

:::theorem Parameters and Distance of the Steane Code

The Steane code is a valid $[[7, 1, 3]]$ CSS stabilizer code:

1. $H H^{\mathsf{T}} = 0 \pmod{2}$ and $\operatorname{rank}(H) = 3$, so its $6$ check generators commute and are independent, encoding $k = 1$ logical qubit.
2. Every nonzero vector in $C^\perp = \operatorname{row}(H)$ has Hamming weight $4$, while $d(C) = 3$ (attained by e.g. $1110000 \in C \setminus C^\perp$).
3. The quantum code distance is $d = 3$, with logical operators $X_L = X^{\otimes 7}$ and $Z_L = Z^{\otimes 7}$ (equivalent modulo $S$ to weight-$3$ operators such as $X_1 X_2 X_3$ and $Z_1 Z_2 Z_3$).

:::proof

For (1), each row of $H$ has Hamming weight $4 \equiv 0 \pmod{2}$, and each pair of distinct rows shares $2 \equiv 0 \pmod{2}$ ones (rows $1,2$ overlap at columns $6,7$; rows $1,3$ at $5,7$; rows $2,3$ at $3,7$). Thus $H H^{\mathsf{T}} = 0 \pmod{2}$, so $C^\perp \subseteq C$ and the checks generate a valid stabilizer group. Columns $4, 2, 1$ of $H$ are $(1,0,0)^{\mathsf{T}}, (0,1,0)^{\mathsf{T}}, (0,0,1)^{\mathsf{T}}$, so the $3$ rows of $H$ are linearly independent over $\mathbb{F}_2$, giving $\operatorname{rank}(H) = 3$, $6$ independent stabilizer generators, and $k = 7 - 6 = 1$.

For (2), any nonzero element of $C^\perp = \operatorname{row}(H)$ has the form $u^{\mathsf{T}} H$ for some $u \in \mathbb{F}_2^3 \setminus \{0\}$, whose $j$-th entry is $u \cdot h_j \pmod{2}$. Since $\{h_1, \dots, h_7\} = \mathbb{F}_2^3 \setminus \{0\}$ and the kernel $\{v \in \mathbb{F}_2^3 : u \cdot v = 0\}$ is a $2$-dimensional subspace of size $4$ containing $0$, exactly $3$ columns satisfy $u \cdot h_j = 0$ and the remaining $7 - 3 = 4$ columns satisfy $u \cdot h_j = 1$. Hence every nonzero codeword in $C^\perp$ has weight $4$. Meanwhile, for $C = \ker H$, no weight-$1$ vector lies in $\ker H$ because every column $h_j \neq 0$, and no weight-$2$ vector lies in $\ker H$ because $h_j + h_\ell = 0 \pmod{2} \iff h_j = h_\ell$, contradicting that all $7$ columns are distinct. Since $h_1 + h_2 + h_3 = (0,0,1)^{\mathsf{T}} + (0,1,0)^{\mathsf{T}} + (0,1,1)^{\mathsf{T}} = 0 \pmod{2}$, the vector $1110000$ belongs to $C$ and has weight $3$, proving $d(C) = 3$.

For (3), every nonzero vector in $C \setminus C^\perp$ lies in $C \setminus \{0\}$ and therefore has weight at least $d(C) = 3$. Because $1110000 \in C$ has weight $3$ while every nonzero element of $C^\perp$ has weight $4$, $1110000 \in C \setminus C^\perp$, so $d(C \setminus C^\perp) = 3$. By the CSS distance theorem, $d = \min\{d(C \setminus C^\perp), d(C \setminus C^\perp)\} = 3$. Finally, $1111111 = 1110000 \oplus 0001111 \in C \setminus C^\perp$ (its weight is $7$, odd, whereas $C^\perp$ has only weights $0$ and $4$), so $X^{\otimes 7}$ and $Z^{\otimes 7}$ belong to $N(S) \setminus S$ and anticommute ($7$ shared positions), realizing $X_L$ and $Z_L$ and differing from $X_1 X_2 X_3$ and $Z_1 Z_2 Z_3$ by the row-1 stabilizer $0001111$. $\square$

:::

:::

Because $d = 3$, a mixed Pauli error $Y_q = i X_q Z_q$ produces identical nonzero syndromes in both the $X$ and $Z$ blocks (the $q$-th column of $H$), distinguishing single-qubit $X$, $Y$, and $Z$ errors while remaining susceptible to weight-$2$ faults.`
  },

  'L80-surface-code-repeated-syndromes': {
    theory: String.raw`### Compare rounds

In a planar surface-code patch, local $X$ and $Z$ checks act on nearby data qubits, with reduced-weight checks along the boundaries. A bulk $X$ fault flips incident $Z$ checks, a bulk $Z$ fault flips incident $X$ checks, and $Y$ flips both. At a boundary that absorbs a given syndrome type, a local fault adjacent to that boundary flips only one check of that type. Because syndrome measurements themselves can fail, a decoder compares consecutive measurement rounds rather than trusting any single round in isolation.

:::definition Planar Surface-Code Chain Complex and Detection Events

For an integer distance $d \ge 2$, consider the $d \times (d-1)$ planar rectangular cell complex $\mathcal{M} = [0, d] \times [0, d-1]$ with $n = d^2 + (d-1)^2$ data qubits placed on the edges $E$ ($d^2$ horizontal edges at $y \in \{0,\dots,d-1\}$ and $(d-1)^2$ interior vertical edges at $x \in \{1,\dots,d-1\}$), rough left/right boundaries $\partial_{\mathrm{rough}} = \{0, d\} \times [0, d-1]$ (omitting $X$-checks), and smooth top/bottom boundaries $\partial_{\mathrm{smooth}} = [0, d] \times \{0, d-1\}$.

Let $C_1 = \mathbb{F}_2^{|E|}$ be the edge chain space, $C_0^X = \mathbb{F}_2^{d(d-1)}$ the space of interior vertices $V_X = \{1, \dots, d-1\} \times \{0, \dots, d-1\}$ carrying $X$-checks, and $C_2^Z = \mathbb{F}_2^{d(d-1)}$ the space of plaquettes $F_Z$ carrying $Z$-checks. Define the relative boundary map $\partial_1 : C_1 \to C_0^X$ (mapping each edge to its endpoints in $V_X$, discarding $\partial_{\mathrm{rough}}$) and the plaquette boundary map $\partial_2 : C_2^Z \to C_1$ (mapping each plaquette to its $4$ bulk or $3$ rough-boundary data edges). Then $H_X = \partial_1$ and $H_Z = \partial_2^{\mathsf{T}}$.

For repeated rounds $t = 1, \dots, T$ with check outcomes $s_{j,t} \in \{+1, -1\}$ (and known initial values $s_{j,0} = +1$), a **detection event** occurs at check $j$ and round $t$ when $s_{j,t}s_{j,t-1} = -1$, encoded as the binary detector bit $d_{j,t} = (1 - s_{j,t}s_{j,t-1})/2 \in \mathbb{F}_2$.

:::

:::theorem Planar Surface-Code Homology and Logical Operators

The planar surface code satisfies $\partial_1 \circ \partial_2 = 0$ over $\mathbb{F}_2$ (so $H_X H_Z^{\mathsf{T}} = 0 \pmod{2}$), encodes $k = 1$ logical qubit, and has $Z$-type logical equivalence classes given by the relative $\mathbb{F}_2$-homology group

$$
H_1(\mathcal{M}, \partial_{\mathrm{rough}}; \mathbb{F}_2) = \frac{\ker \partial_1}{\operatorname{im} \partial_2} \cong \mathbb{F}_2,
$$

and dually $X$-type logical equivalence classes given by $H_1(\mathcal{M}^*, \partial_{\mathrm{smooth}}^*; \mathbb{F}_2) = \ker(\partial_2^{\mathsf{T}})/\operatorname{im}(\partial_1^{\mathsf{T}}) \cong \mathbb{F}_2$, yielding code distance $d$.

:::proof

Every plaquette $p \in F_Z$ is a closed unit square in $\mathbb{R}^2$, so at each vertex $v \in V_X$ incident to $p$ either zero or two data edges of $p$ meet at $v$ (an edge along $\partial_{\mathrm{rough}}$ is omitted from $C_1$, and its endpoints do not lie in $V_X$). Hence $\partial_1(\partial_2 p) = 0 \pmod{2}$, giving $\partial_1 \circ \partial_2 = 0$ and $H_X H_Z^{\mathsf{T}} = \partial_1 \partial_2 = 0 \pmod{2}$.

By the CSS construction, $Z$-type checks and $X$-type checks commute. Count independent generators: starting from any $Z$-plaquette adjacent to the top smooth boundary and propagating row by row, or observing that the dual complex $\mathcal{M}^*$ is connected with $d(d-1)$ $Z$-plaquettes and no closed loop of plaquettes can sum to zero because every plaquette chain has a boundary on the unconstrained rough-boundary horizontal edges, all $d(d-1)$ rows of $H_Z$ are independent; symmetrically all $d(d-1)$ rows of $H_X$ are independent (no subset of $V_X$ can have zero coboundary because $\mathcal{M}$ connects every vertex in $V_X$ to $\partial_{\mathrm{rough}}$). Thus $\operatorname{rank}(H_X) = \operatorname{rank}(H_Z) = d(d-1)$, leaving $k = [d^2 + (d-1)^2] - 2d(d-1) = 1$ logical qubit.

By the CSS distance theorem, $Z$-type normalizer elements modulo $Z$-stabilizers are precisely $C_X / C_Z^\perp = \ker \partial_1 / \operatorname{im} \partial_2 = H_1(\mathcal{M}, \partial_{\mathrm{rough}}; \mathbb{F}_2)$, which has dimension $k = 1$ over $\mathbb{F}_2$, so $H_1(\mathcal{M}, \partial_{\mathrm{rough}}; \mathbb{F}_2) \cong \mathbb{F}_2$. Any nontrivial $z \in \ker \partial_1 \setminus \operatorname{im} \partial_2$ cannot have zero net $\mathbb{F}_2$ flux across all vertical cuts $x \in [i, i+1]$ ($0 \le i \le d-1$): if $z$ had even intersection with some vertical cut, pairing its boundary crossings along each cut via $\partial_1 z = 0$ would bound a union of plaquettes and reduce $z$ modulo $\operatorname{im} \partial_2$ to avoid that cut, separating $\partial_{\mathrm{rough}}$ at $x=0$ from $x=d$. Hence every nontrivial $Z$-logical must cross all $d$ horizontal columns and has weight at least $d$, achieved by a single horizontal row of $d$ edges. Dually, $X$-type logicals correspond to $H_1(\mathcal{M}^*, \partial_{\mathrm{smooth}}^*; \mathbb{F}_2) \cong \mathbb{F}_2$ and must cross all $d$ dual rows between the two smooth boundaries, giving minimum weight $d$. $\square$

:::

:::

### Pair events across space and time

Viewing each detection event $(j, t)$ as a vertex in a spacetime graph turns fault decoding into a graph-homology and matching problem. In the phenomenological noise model, a single data-qubit fault in round $t$ creates a spatial edge between two neighboring checks of the opposite type in round $t$ (or a single event paired with the absorbing boundary), whereas a readout error on check $j$ in round $t$ creates a temporal edge between $(j, t)$ and $(j, t+1)$.

:::definition Spacetime Detector Graph and Phenomenological Matching

Given $T$ stabilizer measurement rounds for a single sector ($X$-checks or $Z$-checks), construct the **detector graph** $G = (V_{\mathrm{det}} \cup \{b\}, E_{\mathrm{det}})$, where $V_{\mathrm{det}} = \{(j, t) : j \text{ check},\; 1 \le t \le T\}$ and $b$ is a virtual boundary node representing absorbing spatial boundaries (and the final boundary after round $T$ when terminated by data readout).

Each elementary phenomenological fault $e \in E_{\mathrm{det}}$ connects the pair of detection events it flips:
- a bulk data fault at round $t$: spatial edge $\{(j, t), (j', t)\}$;
- a boundary data fault near an absorbing edge at round $t$: boundary edge $\{(j, t), b\}$;
- a readout fault at check $j$ in round $t < T$: temporal edge $\{(j, t), (j, t+1)\}$ (and if round $T$ is followed by a reconstructed terminal stabilizer $s_{j, T+1}$, edge $\{(j, T), b\}$).

Assign edge weight $w_e = \ln\!\big((1 - p_e)/p_e\big) > 0$ for independent fault probability $0 < p_e < 1/2$.

:::

:::theorem Spacetime Syndrome Pairing and Homological Equivalence

Let $D \subseteq V_{\mathrm{det}}$ be an observed set of detection events produced by an unknown fault chain $F \subseteq E_{\mathrm{det}}$ (modeled as a binary $1$-chain in $C_1(G; \mathbb{F}_2)$):

1. *(Pairing condition)* $D$ equals the interior boundary $\partial_G F \cap V_{\mathrm{det}}$, and every connected component of $G$ contains an even number of vertices in $D$ whenever no boundary node $b$ is used; with $b$ included, every subset $D \subseteq V_{\mathrm{det}}$ admits at least one $1$-chain $F$ with $\partial_G F \cap V_{\mathrm{det}} = D$ (pairs of events matched internally or to $b$).
2. *(Homological success criterion)* Let $\pi(F) \in C_1(\mathcal{M}; \mathbb{F}_2)$ (for $Z$-faults, or $C_1(\mathcal{M}^*; \mathbb{F}_2)$ for $X$-faults) be the $\mathbb{F}_2$ sum of the spatial data-qubit faults in $F$ projected across all rounds $t$. Two fault chains $F$ and $F'$ explain the same detection record $D$ if and only if $F \oplus F'$ is a relative cycle in $Z_1(G, \{b\}; \mathbb{F}_2)$. When they explain the same $D$, $\pi(F \oplus F')$ lies in $\ker \partial_1$ (a spatial cycle), and recovery via $F'$ produces the **exact same logical effect** as $F$ if and only if $\pi(F \oplus F')$ belongs to the trivial homology class $[0] \in H_1(\mathcal{M}, \partial_{\mathrm{rough}}; \mathbb{F}_2)$ (respectively $H_1(\mathcal{M}^*, \partial_{\mathrm{smooth}}^*; \mathbb{F}_2)$).
3. *(Minimum-weight decoding)* Under independent edge faults with $0 < p_e < 1/2$, the most probable fault chain $F$ consistent with $D$ minimizes $\sum_{e \in F} w_e$ over chains satisfying $\partial_G F \cap V_{\mathrm{det}} = D$.

:::proof

For (1), each edge $e \in E_{\mathrm{det}}$ flips either two vertices in $V_{\mathrm{det}}$ or one vertex in $V_{\mathrm{det}}$ and the boundary node $b$. Summing mod $2$ over $e \in F$, the triggered interior vertices are $\partial_G F \cap V_{\mathrm{det}}$. In any graph without $b$, the handshake identity $\sum_{v \in V_{\mathrm{det}}} \deg_F(v) = 2|F| \equiv 0 \pmod{2}$ forces every connected component to contain an even number of odd-degree vertices ($D$). With $b$ connected to every component (or pairing odd-parity components to $b$), pairing events along paths in $G$ produces a chain $F$ with $\partial_G F \cap V_{\mathrm{det}} = D$.

For (2), $\partial_G F \cap V_{\mathrm{det}} = \partial_G F' \cap V_{\mathrm{det}} \iff \partial_G(F \oplus F') \cap V_{\mathrm{det}} = 0$, which defines the relative cycle space $Z_1(G, \{b\}; \mathbb{F}_2)$. Under spatial projection $\pi$, temporal readout edges project to $0$, and summing $\partial_G(F \oplus F')$ over $t = 1, \dots, T$ telescopes the temporal edges $(s_{j,t}s_{j,t-1})$ at every interior check $j$: each interior check $j$ changes total parity $\sum_{t=1}^T d_{j,t} \pmod{2} = 0$, meaning $\partial_1(\pi(F \oplus F'))_j = 0 \pmod{2}$. Hence $\pi(F \oplus F') \in \ker \partial_1$. Applying recovery $\pi(F')$ after error $\pi(F)$ leaves net Pauli operator $\pi(F \oplus F')$ on the data qubits, which acts trivially on the code space (up to stabilizer signs) iff $\pi(F \oplus F')$ is a stabilizer, i.e., lies in $\operatorname{im}\partial_2$, so $[\pi(F \oplus F')] = [0]$ in $H_1(\mathcal{M}, \partial_{\mathrm{rough}}; \mathbb{F}_2)$.

For (3), the likelihood of fault subset $F \subseteq E_{\mathrm{det}}$ under independent edge probabilities $\{p_e\}$ is

$$
\Pr(F) = \prod_{e \in F} p_e \prod_{e \notin F} (1 - p_e) = \left(\prod_{e \in E_{\mathrm{det}}} (1 - p_e)\right)\prod_{e \in F}\frac{p_e}{1 - p_e}.
$$

Taking $-\ln\Pr(F)$ removes the constant prefactor $-\sum_e \ln(1-p_e)$ and converts the maximization of $\Pr(F)$ over $\{F : \partial_G F \cap V_{\mathrm{det}} = D\}$ into minimizing $\sum_{e \in F} \ln\!\big((1-p_e)/p_e\big) = \sum_{e \in F} w_e$, with $w_e > 0$ since $p_e < 1/2$. $\square$

:::

:::

Real circuit-level noise introduces diagonal spacetime hook and correlated edges, so practical decoders construct the detector graph and edge weights directly from the syndrome-extraction circuit.`
  },

  'L81-relaxation-ramsey-echo': {
    theory: String.raw`### Measure energy relaxation with an idle

A qubit prepared in $|1\rangle$ exchanges energy with its environment over an idle duration $t$, driving its excited-state population toward thermal equilibrium. In a Markovian model with time-independent transition rates, both population relaxation and homogeneous phase coherence follow exponential laws constrained by a fundamental inequality.

:::definition Markovian Relaxation Rate $1/T_1$ and Pure Dephasing Rate $1/T_\phi$

Consider a two-level qubit governed by the Lindblad master equation $\dot{\rho} = \mathcal{L}(\rho)$ in the rotating frame with Hamiltonian $H = -\frac{\Delta}{2}Z$ (where $Z|0\rangle = |0\rangle$, $Z|1\rangle = -|1\rangle$, and $\Delta$ is static detuning in $\mathrm{rad/s}$) and three jump operators:

$$
L_\downarrow = \sqrt{\gamma_\downarrow}\,|0\rangle\langle 1|, \qquad L_\uparrow = \sqrt{\gamma_\uparrow}\,|1\rangle\langle 0|, \qquad L_\phi = \sqrt{\frac{\gamma_\phi}{2}}\,Z,
$$

with nonnegative rates $\gamma_\downarrow, \gamma_\uparrow, \gamma_\phi \ge 0$ and $\gamma_\downarrow + \gamma_\uparrow > 0$. Define the longitudinal relaxation rate $1/T_1 = \gamma_\downarrow + \gamma_\uparrow$, the equilibrium excited population $P_{\mathrm{eq}} = \gamma_\uparrow / (\gamma_\downarrow + \gamma_\uparrow)$, the pure dephasing rate $1/T_\phi = \gamma_\phi$, and the transverse coherence decay rate $1/T_2$ governing $|\rho_{01}(t)| = |\rho_{01}(0)|e^{-t/T_2}$.

:::

:::theorem Exponential $T_1$ Decay and the $T_2 \le 2T_1$ Coherence Bound

1. Under the Markovian Lindblad dynamics above, the excited-state population $P_1(t) = \rho_{11}(t)$ and off-diagonal coherence $\rho_{01}(t) = \langle 0|\rho(t)|1\rangle$ evolve as

$$
P_1(t) = P_{\mathrm{eq}} + [P_1(0) - P_{\mathrm{eq}}]e^{-t/T_1}, \qquad \rho_{01}(t) = \rho_{01}(0)e^{i\Delta t - t/T_2},
$$

where the coherence rates obey

$$
\frac{1}{T_2} = \frac{1}{2T_1} + \frac{1}{T_\phi}, \qquad \text{and hence} \qquad T_2 \le 2T_1,
$$

with equality $T_2 = 2T_1$ if and only if $1/T_\phi = 0$.

2. More generally, for any trace-preserving positive dynamics with $P_{\mathrm{eq}} = 0$ and population decay $\rho_{11}(t) = \rho_{11}(0)e^{-t/T_1}$, positive semidefiniteness $\rho(t) \succeq 0$ alone enforces $|\rho_{01}(t)| \le \sqrt{\rho_{11}(0)}\,e^{-t/(2T_1)}$, forcing any exponential coherence envelope $e^{-t/T_2}$ to satisfy $T_2 \le 2T_1$.

:::proof

For (1), evaluate $\dot{\rho} = -i[H, \rho] + \sum_{j \in \{\downarrow, \uparrow, \phi\}}\big(L_j\rho L_j^\dagger - \frac{1}{2}L_j^\dagger L_j\rho - \frac{1}{2}\rho L_j^\dagger L_j\big)$ in the basis $\{|0\rangle, |1\rangle\}$. Since $H = -\frac{\Delta}{2}(|0\rangle\langle 0| - |1\rangle\langle 1|)$ is diagonal, $-i[H, \rho]_{11} = 0$ and $-i[H, \rho]_{01} = -i(-\frac{\Delta}{2} - \frac{\Delta}{2})\rho_{01} = i\Delta\rho_{01}$.

For the dissipators:
- $L_\downarrow = \sqrt{\gamma_\downarrow}|0\rangle\langle 1|$ gives $L_\downarrow^\dagger L_\downarrow = \gamma_\downarrow|1\rangle\langle 1|$ and $L_\downarrow\rho L_\downarrow^\dagger = \gamma_\downarrow\rho_{11}|0\rangle\langle 0|$, contributing $-\gamma_\downarrow\rho_{11}$ to $\dot{\rho}_{11}$ and $-\frac{\gamma_\downarrow}{2}\rho_{01}$ to $\dot{\rho}_{01}$.
- $L_\uparrow = \sqrt{\gamma_\uparrow}|1\rangle\langle 0|$ gives $L_\uparrow^\dagger L_\uparrow = \gamma_\uparrow|0\rangle\langle 0|$ and $L_\uparrow\rho L_\uparrow^\dagger = \gamma_\uparrow\rho_{00}|1\rangle\langle 1|$, contributing $+\gamma_\uparrow(1 - \rho_{11})$ to $\dot{\rho}_{11}$ (using $\rho_{00} = 1 - \rho_{11}$) and $-\frac{\gamma_\uparrow}{2}\rho_{01}$ to $\dot{\rho}_{01}$.
- $L_\phi = \sqrt{\gamma_\phi/2}\,Z$ gives $\frac{\gamma_\phi}{2}(Z\rho Z - \rho)$, which vanishes on diagonal entries ($Z|k\rangle\langle k|Z = |k\rangle\langle k|$) and equals $-\gamma_\phi\rho_{01}$ on the off-diagonal entry ($Z|0\rangle\langle 1|Z = -|0\rangle\langle 1|$).

Combining these contributions produces two decoupled linear first-order differential equations:

$$
\dot{\rho}_{11} = -(\gamma_\downarrow + \gamma_\uparrow)\rho_{11} + \gamma_\uparrow = -\frac{1}{T_1}(\rho_{11} - P_{\mathrm{eq}}), \qquad \dot{\rho}_{01} = \left(i\Delta - \frac{1}{2T_1} - \frac{1}{T_\phi}\right)\rho_{01}.
$$

Integrating the first equation yields $\rho_{11}(t) - P_{\mathrm{eq}} = [\rho_{11}(0) - P_{\mathrm{eq}}]e^{-t/T_1}$. Integrating the second yields $\rho_{01}(t) = \rho_{01}(0)e^{i\Delta t - t/T_2}$ with $\frac{1}{T_2} = \frac{1}{2T_1} + \frac{1}{T_\phi}$. Since $\gamma_\phi = 1/T_\phi \ge 0$, we obtain $\frac{1}{T_2} \ge \frac{1}{2T_1}$, i.e., $T_2 \le 2T_1$, with equality iff $1/T_\phi = 0$.

For (2), choose the initial pure state $|+\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |1\rangle)$, where $\rho_{11}(0) = 1/2$ and $|\rho_{01}(0)| = 1/2$. Because $\rho(t)$ is positive semidefinite, every $2 \times 2$ principal minor is nonnegative: $\det\rho(t) = \rho_{00}(t)\rho_{11}(t) - |\rho_{01}(t)|^2 \ge 0$. Using $\rho_{00}(t) \le 1$ and $\rho_{11}(t) = \frac{1}{2}e^{-t/T_1}$ gives

$$
|\rho_{01}(t)| \le \sqrt{\rho_{00}(t)\rho_{11}(t)} \le \frac{1}{\sqrt{2}}e^{-t/(2T_1)}.
$$

If $|\rho_{01}(t)| = \frac{1}{2}e^{-t/T_2}$, then $e^{-t/T_2} \le \sqrt{2}e^{-t/(2T_1)}$ for all $t \ge 0$, which holds only if $1/T_2 \ge 1/(2T_1)$, so $T_2 \le 2T_1$. $\square$

:::

:::

Readout and preparation errors shift the fitted baseline and amplitude of $P_1(t)$, and $P_{\mathrm{eq}}$ should be measured or fitted independently whenever thermal excitation is non-negligible.

### Use Ramsey fringes and an echo to probe phase

Ramsey interferometry maps accumulated relative phase onto computational-basis population, exposing both homogeneous dephasing $T_2$ and slow shot-to-shot frequency fluctuations ($T_2^*$). Adding a central refocusing $\pi$ pulse reverses static phase accumulation in a Hahn echo sequence.

:::definition Ramsey and Hahn Echo Sequences

Starting from $|0\rangle$, an ideal **Ramsey sequence** of free-evolution time $t$ applies $R_x(\pi/2) = \exp(-i\frac{\pi}{4}X)$, evolves under the idle channel $\mathcal{E}_t$ for duration $t$, and applies $R_\phi(\pi/2) = \exp\!\big(-i\frac{\pi}{4}(\cos\phi\,X + \sin\phi\,Y)\big)$ before $Z$-basis measurement.

An ideal **Hahn echo sequence** splits the idle into two equal intervals of length $t/2$ separated by an instantaneous refocusing $\pi$ pulse $R_x(\pi) = -iX$:

$$
R_\phi(\pi/2) \;\circ\; \mathcal{E}_{t/2} \;\circ\; R_x(\pi) \;\circ\; \mathcal{E}_{t/2} \;\circ\; R_x(\pi/2).
$$

:::

:::theorem Ramsey Fringe Formula and Hahn Echo Phase Cancellation

Under the Lindblad idle channel $\mathcal{E}_t$ above with static detuning $\Delta$:

1. *(Ramsey fringes)* The Ramsey excited-state probability is

$$
P_1^{\mathrm{Ramsey}}(t) = \frac{1}{2} + \frac{1}{2}e^{-t/T_2}\cos(\Delta t + \phi).
$$

If an additional random static frequency offset $\delta \sim \mathcal{N}(0, \sigma^2)$ varies across repetitions, averaging over $\delta$ multiplies the cosine envelope by $e^{-\sigma^2 t^2/2}$, producing a Gaussian decay $C(t) = e^{-t/T_2 - \sigma^2 t^2/2}$ (defining $T_2^*$ from the fitted envelope).

2. *(Hahn echo phase cancellation)* The central $R_x(\pi)$ pulse conjugates the accumulated phase, cancelling any static detuning $\Delta$ (and any shot-to-shot static offset $\delta$) identically:

$$
\rho_{01}^{\mathrm{echo}}(t^-) = -\frac{i}{2}e^{-t/T_2}, \qquad P_1^{\mathrm{echo}}(t) = \frac{1}{2} - \frac{1}{2}e^{-t/T_2}\cos\phi.
$$

In particular, in the absence of dynamic pure dephasing ($1/T_\phi = 0$), the Hahn echo recovers the relaxation-limited envelope $e^{-t/(2T_1)}$ even under arbitrary static inhomogeneous broadening.

:::proof

After the initial $R_x(\pi/2) = \frac{1}{\sqrt{2}}(I - iX)$ pulse, $|0\rangle \mapsto \frac{1}{\sqrt{2}}(|0\rangle - i|1\rangle)$, whose density matrix $\rho(0^+)$ has $\rho_{01}(0^+) = i/2$. Just before readout, the final $R_\phi(\pi/2)$ pulse satisfies

$$
R_\phi(\pi/2)^\dagger|1\rangle = \frac{1}{\sqrt{2}}\big(I + i(\cos\phi\,X + \sin\phi\,Y)\big)|1\rangle = \frac{1}{\sqrt{2}}\big(|1\rangle + i e^{-i\phi}|0\rangle\big),
$$

so for any pre-pulse density matrix $\sigma$, using $\sigma_{00} + \sigma_{11} = 1$ and $\sigma_{10} = \overline{\sigma_{01}}$,

$$
\langle 1|R_\phi(\pi/2)\sigma R_\phi(\pi/2)^\dagger|1\rangle = \frac{1}{2}\big(\sigma_{11} + \sigma_{00} + ie^{-i\phi}\sigma_{10} - ie^{i\phi}\sigma_{01}\big) = \frac{1}{2} + \operatorname{Im}\!\big(e^{i\phi}\sigma_{01}\big).
$$

For (1) (Ramsey), evolving for time $t$ yields $\rho_{01}(t^-) = \frac{i}{2}e^{i\Delta t - t/T_2}$. Multiplying by $e^{i\phi}$ gives $\operatorname{Im}\!\big(\frac{i}{2}e^{i(\Delta t+\phi)}e^{-t/T_2}\big) = \frac{1}{2}e^{-t/T_2}\cos(\Delta t + \phi)$, proving $P_1^{\mathrm{Ramsey}}(t)$. When a random static shift $\delta \sim \mathcal{N}(0, \sigma^2)$ is added to $\Delta$, taking the expectation $\mathbb{E}[\operatorname{Re}(e^{i(\Delta t + \phi)}e^{i\delta t})] = \operatorname{Re}\big(e^{i(\Delta t+\phi)}\mathbb{E}[e^{i\delta t}]\big)$ and completing the square in the Gaussian integral gives $\mathbb{E}[e^{i\delta t}] = e^{-\sigma^2 t^2/2}$.

For (2) (Hahn echo), evolving for $t/2$ gives $\rho_{01}(t/2^-) = \frac{i}{2}e^{i\Delta t/2 - t/(2T_2)}$. Conjugating by the central $R_x(\pi) = -iX$ swaps $|0\rangle \leftrightarrow |1\rangle$, transforming $\rho_{01}$ to $\rho_{10} = \overline{\rho_{01}}$:

$$
\rho_{01}(t/2^+) = \langle 0|(-iX)\rho(t/2^-)(iX)|1\rangle = \langle 1|\rho(t/2^-)|0\rangle = \overline{\rho_{01}(t/2^-)} = -\frac{i}{2}e^{-i\Delta t/2 - t/(2T_2)}.
$$

Evolving through the second idle of duration $t/2$ multiplies $\rho_{01}$ by $e^{i\Delta t/2 - t/(2T_2)}$, canceling $e^{-i\Delta t/2}e^{i\Delta t/2} = 1$ identically regardless of $\Delta$:

$$
\rho_{01}^{\mathrm{echo}}(t^-) = -\frac{i}{2}e^{-t/T_2}.
$$

Inserting this into $\frac{1}{2} + \operatorname{Im}(e^{i\phi}\sigma_{01})$ gives $P_1^{\mathrm{echo}}(t) = \frac{1}{2} - \frac{1}{2}e^{-t/T_2}\cos\phi$. When $1/T_\phi = 0$, $1/T_2 = 1/(2T_1)$, so the decay envelope is $e^{-t/(2T_1)}$. $\square$

:::

:::

Notice that in a Ramsey fit $B + A\,C(t)\cos(\Delta t + \phi)$, one must keep $\Delta$ in angular units ($\mathrm{rad/s}$) or write $2\pi\delta f$ explicitly, and a Gaussian $T_2^*$ from slow drift cannot be inserted directly into the exponential rate identity $1/T_2 = 1/(2T_1) + 1/T_\phi$.`
  },

  'L82-randomized-benchmarking': {
    theory: String.raw`### Undo a random sequence

Standard randomized benchmarking (RB) estimates an average gate error per Clifford independently of state-preparation and measurement (SPAM) errors by running random sequences of length $m$ followed by their ideal inverse and fitting the return probability against $m$.

:::definition Clifford Randomized Benchmarking Protocol and Twirl

Let $d = 2^n$ and let $\overline{\mathcal{C}}_n = \mathcal{C}_n/\mathrm{U}(1)$ be the finite projective Clifford group on $n$ qubits, with $\mathcal{C}(\rho) = C\rho C^\dagger$ denoting conjugation by $C \in \overline{\mathcal{C}}_n$.

For a sequence length $m \ge 0$:
1. Sample $C_1, \dots, C_m$ independently and uniformly from $\overline{\mathcal{C}}_n$, and append the inverting Clifford $C_{m+1} = (C_m \cdots C_1)^\dagger$.
2. Execute the noisy gates on an initial state $\rho_0$ and measure the return effect $E_0$.

Under **gate-independent, time-stationary Markovian noise**, each noisy Clifford is $\widetilde{\mathcal{C}}_k = \Lambda \circ \mathcal{C}_k$ for a fixed CPTP noise channel $\Lambda$. The **Clifford twirl** of $\Lambda$ is the averaged channel

$$
\mathcal{T}_{\mathcal{C}}(\Lambda)(\rho) = \frac{1}{|\overline{\mathcal{C}}_n|}\sum_{C \in \overline{\mathcal{C}}_n} \mathcal{C}^\dagger\big(\Lambda(\mathcal{C}(\rho))\big) = \frac{1}{|\overline{\mathcal{C}}_n|}\sum_{C \in \overline{\mathcal{C}}_n} C^\dagger \Lambda(C\rho C^\dagger) C.
$$

:::

:::theorem Clifford Twirling Depolarizing Formula and Exponential RB Decay

Let $\Lambda$ be a CPTP channel on $n$ qubits ($d = 2^n$) with unsigned Pauli expansion $\Lambda(\rho) = \sum_{a,b \in \mathbb{F}_2^{2n}} \chi_{ab} P_a \rho P_b$ (where $P_a \in \{I, X, Y, Z\}^{\otimes n}$ and $P_0 = I^{\otimes n}$). Then:

1. *(Clifford twirl is depolarizing)*

$$
\mathcal{T}_{\mathcal{C}}(\Lambda)(\rho) = \mathcal{D}_p(\rho) := p\rho + (1 - p)\frac{I}{d}, \qquad p = \frac{d^2 \chi_{00} - 1}{d^2 - 1}.
$$

2. *(Average gate infidelity)* Defining average gate fidelity $F_{\mathrm{avg}}(\Lambda, \mathcal{I}) = \int d\psi\,\langle\psi|\Lambda(|\psi\rangle\langle\psi|)|\psi\rangle$ over the unitarily invariant Haar measure $d\psi$ on pure states, the average gate infidelity is

$$
r = 1 - F_{\mathrm{avg}}(\Lambda, \mathcal{I}) = \frac{(d - 1)(1 - p)}{d}.
$$

3. *(Exponential RB survival)* Under gate-independent, time-stationary Markovian noise with noisy preparation $\rho_0$ and measurement effect $E_0$, the sequence-averaged return probability is

$$
\Pr(\mathrm{return} \mid m) = A p^m + B, \qquad B = \operatorname{Tr}\!\left[E_0\,\Lambda\!\left(\frac{I}{d}\right)\right], \qquad A = \operatorname{Tr}\!\left[E_0\,\Lambda\!\left(\rho_0 - \frac{I}{d}\right)\right].
$$

:::proof

For (1), recall that the $d^2 = 4^n$ unsigned Paulis $P_a \in \mathcal{P}_n^\circ$ satisfy $\operatorname{Tr}(P_a P_b) = d\,\delta_{ab}$, so trace preservation of $\Lambda$ gives $d = \operatorname{Tr}\Lambda(I) = \sum_{a,b}\chi_{ab}\operatorname{Tr}(P_a P_b) = d\sum_a \chi_{aa}$, hence $\sum_a \chi_{aa} = 1$.

Because the projective Pauli group $\overline{\mathcal{P}}_n$ is a subgroup of $\overline{\mathcal{C}}_n$, replacing $C$ by $C Q$ for $Q \in \mathcal{P}_n^\circ$ leaves the uniform average over $\overline{\mathcal{C}}_n$ invariant, so $\mathcal{T}_{\mathcal{C}}(\Lambda) = \mathcal{T}_{\mathcal{C}}(\mathcal{T}_{\mathcal{P}}(\Lambda))$ where $\mathcal{T}_{\mathcal{P}}$ is the Pauli twirl:

$$
\mathcal{T}_{\mathcal{P}}(\Lambda)(\rho) = \frac{1}{4^n}\sum_{q \in \mathbb{F}_2^{2n}} P_q \Lambda(P_q \rho P_q) P_q = \sum_{a,b} \chi_{ab}\left(\frac{1}{4^n}\sum_{q \in \mathbb{F}_2^{2n}} (-1)^{\langle q, a \oplus b\rangle_s}\right) P_a \rho P_b,
$$

using $P_q P_a P_q = (-1)^{\langle q, a\rangle_s} P_a$ from the symplectic inner product. For $a \neq b$, the nondegenerate linear functional $q \mapsto \langle q, a \oplus b\rangle_s$ takes values $0$ and $1$ equally often on $\mathbb{F}_2^{2n}$, so the inner sum equals $\delta_{ab}$. Thus $\mathcal{T}_{\mathcal{P}}(\Lambda)(\rho) = \sum_a \chi_{aa} P_a \rho P_a$.

Next average over $C \in \overline{\mathcal{C}}_n$. Conjugation fixes $P_0 = I$ and satisfies $C^\dagger P_a C = \pm P_{\pi_C(a)}$, where the $\pm$ sign squares to $+1$ in $(C^\dagger P_a C)\rho(C^\dagger P_a C)$. By the uniform symplectic-frame construction from uniform Clifford sampling, every nonzero vector $a \in \mathbb{F}_2^{2n}\setminus\{0\}$ is mapped uniformly to every nonzero $b \in \mathbb{F}_2^{2n}\setminus\{0\}$ as $C$ varies uniformly over $\overline{\mathcal{C}}_n$. Hence for every $a \neq 0$,

$$
\frac{1}{|\overline{\mathcal{C}}_n|}\sum_{C \in \overline{\mathcal{C}}_n} C^\dagger P_a (C\rho C^\dagger) P_a C = \frac{1}{|\overline{\mathcal{C}}_n|}\sum_{C \in \overline{\mathcal{C}}_n} (C^\dagger P_a C)\rho(C^\dagger P_a C) = \frac{1}{d^2 - 1}\sum_{b \neq 0} P_b \rho P_b.
$$

Expanding $\rho = \frac{1}{d}\sum_c \operatorname{Tr}(P_c\rho)P_c$ and using $\sum_b P_b P_c P_b = d^2\delta_{c,0}I$ (every non-identity $P_c$ commutes with half of $\mathcal{P}_n^\circ$ and anticommutes with the other half) gives $\frac{1}{d^2}\sum_{b \in \mathbb{F}_2^{2n}} P_b\rho P_b = \frac{\operatorname{Tr}(\rho)}{d}I = \frac{I}{d}$ for $\operatorname{Tr}(\rho) = 1$, and therefore $\sum_{b \neq 0} P_b\rho P_b = dI - \rho$. Substituting $\sum_{a \neq 0}\chi_{aa} = 1 - \chi_{00}$ yields

$$
\mathcal{T}_{\mathcal{C}}(\Lambda)(\rho) = \chi_{00}\rho + (1 - \chi_{00})\frac{dI - \rho}{d^2 - 1} = \left(\chi_{00} - \frac{1-\chi_{00}}{d^2 - 1}\right)\rho + \frac{d^2(1 - \chi_{00})}{d^2 - 1}\frac{I}{d} = p\rho + (1 - p)\frac{I}{d},
$$

with $p = \frac{d^2\chi_{00} - 1}{d^2 - 1}$ and $1 - p = \frac{d^2(1-\chi_{00})}{d^2 - 1}$.

For (2), unitary invariance of the Haar measure ($|C\psi\rangle$ has the same distribution as $|\psi\rangle$ for every fixed $C \in \overline{\mathcal{C}}_n$) implies

$$
F_{\mathrm{avg}}(\Lambda, \mathcal{I}) = \frac{1}{|\overline{\mathcal{C}}_n|}\sum_{C \in \overline{\mathcal{C}}_n}\int d\psi\,\langle\psi|C^\dagger\Lambda(C|\psi\rangle\langle\psi|C^\dagger)C|\psi\rangle = \int d\psi\,\langle\psi|\mathcal{D}_p(|\psi\rangle\langle\psi|)|\psi\rangle = p + \frac{1 - p}{d},
$$

because every pure state gives $\langle\psi|\big(p|\psi\rangle\langle\psi| + (1-p)\frac{I}{d}\big)|\psi\rangle = p + \frac{1-p}{d}$. Hence $r = 1 - F_{\mathrm{avg}}(\Lambda, \mathcal{I}) = \frac{(d-1)(1-p)}{d}$.

For (3), define cumulative ideal Cliffords $D_k = C_k \cdots C_1$ for $1 \le k \le m$, so $C_1 = D_1$, $C_k = D_k D_{k-1}^\dagger$ ($2 \le k \le m$), and $C_{m+1} = D_m^\dagger$. Since $(C_1, \dots, C_m) \mapsto (D_1, \dots, D_m)$ is a bijection on $\overline{\mathcal{C}}_n^m$, the $D_k$ are independent and uniform on $\overline{\mathcal{C}}_n$. Writing the noisy sequence superoperator in terms of $\mathcal{D}_k(\sigma) = D_k\sigma D_k^\dagger$ gives

$$
\widetilde{\mathcal{S}}_m = (\Lambda \circ \mathcal{D}_m^\dagger) \circ (\Lambda \circ \mathcal{D}_m \circ \mathcal{D}_{m-1}^\dagger) \circ \cdots \circ (\Lambda \circ \mathcal{D}_1) = \Lambda \circ (\mathcal{D}_m^\dagger \circ \Lambda \circ \mathcal{D}_m) \circ \cdots \circ (\mathcal{D}_1^\dagger \circ \Lambda \circ \mathcal{D}_1).
$$

Because $D_1, \dots, D_m$ are independent and uniform, expectation factors over $k = 1, \dots, m$:

$$
\mathbb{E}[\widetilde{\mathcal{S}}_m] = \Lambda \circ \big(\mathcal{T}_{\mathcal{C}}(\Lambda)\big)^m = \Lambda \circ \mathcal{D}_p^m.
$$

By induction on $m$ (using $\mathcal{D}_p(I/d) = I/d$), $\mathcal{D}_p^m(\rho_0) = p^m\rho_0 + (1 - p^m)\frac{I}{d} = p^m(\rho_0 - \frac{I}{d}) + \frac{I}{d}$. Applying $\Lambda$ and taking $\operatorname{Tr}(E_0 \cdot)$ yields $\Pr(\mathrm{return} \mid m) = A p^m + B$. $\square$

:::

:::

### Check the model against the data

Inspect fit residuals and compare runs separated in time. Leakage outside the $d$-dimensional computational space, strong gate dependence ($\Lambda_C$ varying with $C$), or parameter drift can violate the single-exponential model $A p^m + B$.

For uncertainty quantification, keep the random sequences—not individual measurement shots—as the primary sampling units. With $K$ sequences of $N_{\mathrm{shots}}$ shots each, resampling whole sequences captures sequence-to-sequence variance, whereas extra shots only shrink per-sequence binomial readout noise. Moreover, because each Clifford compiles into multiple native physical pulses, translating $r$ into a primitive gate error or isolating a single gate via interleaved RB requires additional assumptions.`
  },

  'L83-coherent-stochastic-errors': {
    theory: String.raw`### Match the single-use error

Average gate infidelity $r$ averages survival over all pure inputs and thus hides whether a noise process is unitary (coherent) or probabilistic (stochastic). Two channels with identical single-use infidelity can accumulate dramatically differently in deep circuits and exhibit qualitatively different worst-case distances.

:::definition Matched Coherent Overrotation and Stochastic Bit-Flip Channels

For a small angle $\epsilon \in (-\pi, \pi]$, define the coherent $X$-axis overrotation unitary channel and the matched stochastic bit-flip channel by

$$
\mathcal{U}_\epsilon(\rho) = R_x(\epsilon)\rho R_x(\epsilon)^\dagger, \qquad R_x(\epsilon) = e^{-i\epsilon X/2} = \cos\!\left(\frac{\epsilon}{2}\right)I - i\sin\!\left(\frac{\epsilon}{2}\right)X,
$$

$$
\mathcal{E}_q(\rho) = (1 - q)\rho + q X\rho X, \qquad q = \sin^2\!\left(\frac{\epsilon}{2}\right) \in [0, 1].
$$

For any superoperator $\Phi$ on $\mathbb{C}^{d \times d}$, its **diamond norm** is $\|\Phi\|_\diamond = \sup_{\|\sigma\|_1 \le 1} \|(\Phi \otimes \mathcal{I}_d)(\sigma)\|_1$, where $\|A\|_1 = \operatorname{Tr}\sqrt{A^\dagger A}$ is the trace norm.

:::

:::theorem Matched Average Infidelity vs. Quadratic/Linear Diamond-Norm Scaling

With $q = \sin^2(\epsilon/2)$, the coherent channel $\mathcal{U}_\epsilon$ and stochastic channel $\mathcal{E}_q$ have identical average gate infidelity

$$
r(\mathcal{U}_\epsilon) = r(\mathcal{E}_q) = \frac{2q}{3},
$$

yet their diamond-norm distances from the identity channel $\mathcal{I}$ scale linearly versus as a square root in $q$ (and $r$):

$$
\|\mathcal{E}_q - \mathcal{I}\|_\diamond = 2q = 3r, \qquad \|\mathcal{U}_\epsilon - \mathcal{I}\|_\diamond = 2|\sin(\epsilon/2)| = 2\sqrt{q} = \sqrt{6r}.
$$

:::proof

For a unital single-qubit channel $\mathcal{N}$ ($\mathcal{N}(I) = I$) with Bloch matrix $M_{jk} = \frac{1}{2}\operatorname{Tr}(\sigma_j\mathcal{N}(\sigma_k))$ ($j, k \in \{1, 2, 3\}$), the Clifford twirl preserves the trace of $M$ because each Clifford conjugation acts as an orthogonal rotation $R_C \in SO(3)$ on $(X, Y, Z)$, giving $\operatorname{Tr}(R_C^{\mathsf{T}} M R_C) = \operatorname{Tr}(M)$. Matching to the depolarizing Bloch matrix $p I_3$ yields $3p = \operatorname{Tr}(M)$, so by the RB average-infidelity formula $r = \frac{1-p}{2}$ from the previous lecture,

$$
r(\mathcal{N}) = \frac{1}{2}\left(1 - \frac{\operatorname{Tr}(M)}{3}\right) = \frac{3 - \operatorname{Tr}(M)}{6}.
$$

For $\mathcal{U}_\epsilon$: $R_x(\epsilon)X R_x(\epsilon)^\dagger = X$, while $R_x(\epsilon)Y R_x(\epsilon)^\dagger = \cos\epsilon\,Y + \sin\epsilon\,Z$ and $R_x(\epsilon)Z R_x(\epsilon)^\dagger = \cos\epsilon\,Z - \sin\epsilon\,Y$ (using $e^{-i\epsilon X/2}Y e^{i\epsilon X/2} = e^{-i\epsilon X}Y = (\cos\epsilon\,I - i\sin\epsilon\,X)Y$ and $XY = iZ, XZ = -iY$). Hence $\operatorname{Tr}(M_{\mathcal{U}_\epsilon}) = 1 + 2\cos\epsilon = 3 - 4\sin^2(\epsilon/2) = 3 - 4q$, giving $r(\mathcal{U}_\epsilon) = 4q/6 = 2q/3$.

For $\mathcal{E}_q$: $X(X)X = X$, $X(Y)X = -Y$, $X(Z)X = -Z$, so $M_{\mathcal{E}_q} = \operatorname{diag}(1, 1-2q, 1-2q)$ and $\operatorname{Tr}(M_{\mathcal{E}_q}) = 3 - 4q$, giving $r(\mathcal{E}_q) = 2q/3$.

For the diamond norms, first evaluate $\|\mathcal{E}_q - \mathcal{I}\|_\diamond$. On any bipartite operator $\sigma$ with $\|\sigma\|_1 \le 1$, unitary invariance of $\|\cdot\|_1$ and the triangle inequality give

$$
\|((\mathcal{E}_q - \mathcal{I})\otimes\mathcal{I})(\sigma)\|_1 = q\|(X\otimes I)\sigma(X\otimes I) - \sigma\|_1 \le q\big(\|(X\otimes I)\sigma(X\otimes I)\|_1 + \|\sigma\|_1\big) \le 2q.
$$

Choosing $\sigma = |0\rangle\langle 0|\otimes |0\rangle\langle 0|$ achieves $(|1\rangle\langle 1| - |0\rangle\langle 0|)\otimes|0\rangle\langle 0|$, whose nonzero eigenvalues are $+1$ and $-1$, giving trace norm $2q$. Thus $\|\mathcal{E}_q - \mathcal{I}\|_\diamond = 2q = 3r$.

Next evaluate $\|\mathcal{U}_\epsilon - \mathcal{I}\|_\diamond$. Let $U = R_x(\epsilon)\otimes I = \cos(\epsilon/2)I - i\sin(\epsilon/2)(X\otimes I)$. For any bipartite operator $\sigma$ with $\|\sigma\|_1 \le 1$, observe that $U\sigma U^\dagger - \sigma = (U\sigma - \sigma U)U^\dagger$, and since $\cos(\epsilon/2)I$ commutes with $\sigma$,

$$
U\sigma - \sigma U = -i\sin(\epsilon/2)\big((X\otimes I)\sigma - \sigma(X\otimes I)\big).
$$

By unitary invariance of the trace norm ($\|AU^\dagger\|_1 = \|A\|_1$ and $\|(X\otimes I)\sigma\|_1 = \|\sigma(X\otimes I)\|_1 = \|\sigma\|_1$) and the triangle inequality,

$$
\|((\mathcal{U}_\epsilon - \mathcal{I})\otimes\mathcal{I})(\sigma)\|_1 = |\sin(\epsilon/2)|\,\|(X\otimes I)\sigma - \sigma(X\otimes I)\|_1 \le 2|\sin(\epsilon/2)|\|\sigma\|_1 \le 2|\sin(\epsilon/2)|.
$$

Conversely, taking the pure input $\sigma = |0\rangle\langle 0|\otimes|0\rangle\langle 0|$ with $|\phi\rangle = R_x(\epsilon)|0\rangle = \cos(\epsilon/2)|0\rangle - i\sin(\epsilon/2)|1\rangle$ gives $(|\phi\rangle\langle\phi| - |0\rangle\langle 0|)\otimes|0\rangle\langle 0|$, where in the $\{|0\rangle, |1\rangle\}$ basis

$$
|\phi\rangle\langle\phi| - |0\rangle\langle 0| = \begin{pmatrix} -\sin^2(\epsilon/2) & i\sin(\epsilon/2)\cos(\epsilon/2) \\ -i\sin(\epsilon/2)\cos(\epsilon/2) & \sin^2(\epsilon/2) \end{pmatrix}.
$$

This Hermitian matrix has trace $0$ and determinant $-\sin^4(\epsilon/2) - \sin^2(\epsilon/2)\cos^2(\epsilon/2) = -\sin^2(\epsilon/2)$, so its eigenvalues are $\pm|\sin(\epsilon/2)|$ and its trace norm is $2|\sin(\epsilon/2)|$. Hence $\|\mathcal{U}_\epsilon - \mathcal{I}\|_\diamond = 2|\sin(\epsilon/2)| = 2\sqrt{q} = \sqrt{6r}$. $\square$

:::

:::

### Repeat from the same input

Repeating the same error channel $m$ times starting in $|0\rangle$ exposes the sharp divergence between coherent interference and incoherent random walks.

:::theorem Coherent vs. Stochastic Repeated-Use Error Scaling

Starting from $\rho(0) = |0\rangle\langle 0|$, apply either $\mathcal{U}_\epsilon$ or $\mathcal{E}_q$ (with $q = \sin^2(\epsilon/2)$) independently $m \ge 1$ times:

1. Under $m$ coherent overrotations, $P_1^{\mathrm{coh}}(m) = \langle 1|\mathcal{U}_\epsilon^m(|0\rangle\langle 0|)|1\rangle = \sin^2\!\left(\frac{m\epsilon}{2}\right)$, and $r(\mathcal{U}_\epsilon^m) = \frac{2}{3}\sin^2\!\left(\frac{m\epsilon}{2}\right)$.
2. Under $m$ stochastic bit flips, $P_1^{\mathrm{stoch}}(m) = \langle 1|\mathcal{E}_q^m(|0\rangle\langle 0|)|1\rangle = \frac{1 - (1 - 2q)^m}{2}$, and $r(\mathcal{E}_q^m) = \frac{1 - (1 - 2q)^m}{3}$.
3. In the small-error regime $m|\epsilon| \ll 1$, coherent errors grow quadratically in $m$, whereas stochastic errors grow linearly in $m$:

$$
P_1^{\mathrm{coh}}(m) = \frac{m^2\epsilon^2}{4} + O(m^4\epsilon^4) = m^2 q + O(m^4 q^2), \qquad P_1^{\mathrm{stoch}}(m) = mq + O(m^2 q^2),
$$

with $r(\mathcal{U}_\epsilon^m) \approx m^2 r$ versus $r(\mathcal{E}_q^m) \approx m r$.

:::proof

For (1), since $R_x(\epsilon)^m = e^{-im\epsilon X/2} = \cos(m\epsilon/2)I - i\sin(m\epsilon/2)X$, acting on $|0\rangle$ gives $\cos(m\epsilon/2)|0\rangle - i\sin(m\epsilon/2)|1\rangle$, so $P_1^{\mathrm{coh}}(m) = \sin^2(m\epsilon/2)$. Replacing $\epsilon$ by $m\epsilon$ in the single-use infidelity formula yields $r(\mathcal{U}_\epsilon^m) = \frac{2}{3}\sin^2(m\epsilon/2)$.

For (2), track the probability $p_{\mathrm{even}}(m)$ of applying an even number of $X$ flips (net action $I$) and $p_{\mathrm{odd}}(m)$ of applying an odd number of $X$ flips (net action $X$) after $m$ independent uses of $\mathcal{E}_q$. At $m=0$, $p_{\mathrm{even}}(0) - p_{\mathrm{odd}}(0) = 1$. On step $m$, an even total arises from even-then-$I$ or odd-then-$X$, and an odd total from odd-then-$I$ or even-then-$X$:

$$
p_{\mathrm{even}}(m) - p_{\mathrm{odd}}(m) = \big[(1-q)p_{\mathrm{even}}(m-1) + q p_{\mathrm{odd}}(m-1)\big] - \big[(1-q)p_{\mathrm{odd}}(m-1) + q p_{\mathrm{even}}(m-1)\big] = (1-2q)\big(p_{\mathrm{even}}(m-1) - p_{\mathrm{odd}}(m-1)\big).
$$

By induction, $p_{\mathrm{even}}(m) - p_{\mathrm{odd}}(m) = (1-2q)^m$. Since $p_{\mathrm{even}}(m) + p_{\mathrm{odd}}(m) = 1$, solving for $p_{\mathrm{odd}}(m)$ gives $q_m := p_{\mathrm{odd}}(m) = \frac{1 - (1 - 2q)^m}{2}$, so $\mathcal{E}_q^m = \mathcal{E}_{q_m}$, $P_1^{\mathrm{stoch}}(m) = q_m$, and $r(\mathcal{E}_q^m) = \frac{2}{3}q_m = \frac{1 - (1-2q)^m}{3}$.

For (3), using $\sin x = x - \frac{x^3}{6} + O(x^5)$ gives $q = \sin^2(\epsilon/2) = \frac{\epsilon^2}{4} + O(\epsilon^4)$ and $P_1^{\mathrm{coh}}(m) = \sin^2(m\epsilon/2) = \frac{m^2\epsilon^2}{4} + O(m^4\epsilon^4) = m^2 q + O(m^4 q^2)$. Meanwhile, expanding $(1-2q)^m = 1 - 2mq + O(m^2 q^2)$ gives $P_1^{\mathrm{stoch}}(m) = mq + O(m^2 q^2)$. Dividing by $3/2$ gives the corresponding infidelity scalings $r(\mathcal{U}_\epsilon^m) = m^2 r + O(m^4 r^2)$ and $r(\mathcal{E}_q^m) = m r + O(m^2 r^2)$. $\square$

:::

:::

Quadratic coherent growth holds only for small accumulated angles $m|\epsilon| \ll 1$; near $m\epsilon = 2\pi$, the exact coherent flip probability returns to zero, and alternating the overrotation sign $R_x(+\epsilon)R_x(-\epsilon) = I$ cancels coherent accumulation altogether.

### Measure a different summary

Because average gate infidelity cannot tell $\mathcal{U}_\epsilon$ apart from $\mathcal{E}_q$, a second scalar invariant—**unitarity**—is used to quantify how close a channel is to preserving state purity on average.

:::definition Bloch Matrix and Unitarity of a Unital Qubit Channel

Write any single-qubit density operator as $\rho = \frac{1}{2}(I + v\cdot\vec{\sigma})$ with Bloch vector $v \in \mathbb{R}^3$ ($\|v\|_2 \le 1$). A unital CPTP channel $\mathcal{E}$ ($\mathcal{E}(I) = I$) acts linearly on Bloch vectors as $v \mapsto M v$, where $M \in \mathbb{R}^{3\times 3}$ has entries $M_{jk} = \frac{1}{2}\operatorname{Tr}(\sigma_j\mathcal{E}(\sigma_k))$. Its **unitarity** is defined as

$$
u(\mathcal{E}) = \frac{1}{3}\operatorname{Tr}(M^{\mathsf{T}} M).
$$

:::

:::theorem Unitarity Bounds and Separation of Coherent vs. Stochastic Noise

For any single-qubit unital CPTP channel $\mathcal{E}$ with Bloch matrix $M$:

1. $0 \le u(\mathcal{E}) \le 1$, with $u(\mathcal{E}) = 1$ if and only if $M$ is an orthogonal matrix ($M^{\mathsf{T}} M = I_3$).
2. The coherent rotation $\mathcal{U}_\epsilon$ has maximal unitarity $u(\mathcal{U}_\epsilon) = 1$, whereas the matched bit-flip channel $\mathcal{E}_q$ has strictly smaller unitarity

$$
u(\mathcal{E}_q) = \frac{1 + 2(1 - 2q)^2}{3} < 1 \qquad (0 < q < 1).
$$

:::proof

For (1), every unit vector $v \in \mathbb{R}^3$ defines a valid pure qubit state $\rho_v = \frac{1}{2}(I + v\cdot\vec{\sigma})$. Because $\mathcal{E}$ maps density matrices to density matrices, $\mathcal{E}(\rho_v) = \frac{1}{2}(I + (Mv)\cdot\vec{\sigma}) \succeq 0$ has $\operatorname{Tr}(\mathcal{E}(\rho_v)^2) = \frac{1}{2}(1 + \|Mv\|_2^2) \le 1$, so $\|Mv\|_2 \le 1$ for every unit vector $v$. Hence the operator norm $\|M\|_2 = \max_{\|v\|_2=1}\|Mv\|_2 \le 1$, which implies all singular values $s_1, s_2, s_3$ of $M$ satisfy $0 \le s_i \le 1$. Since $\operatorname{Tr}(M^{\mathsf{T}} M) = s_1^2 + s_2^2 + s_3^2$, it follows that

$$
0 \le u(\mathcal{E}) = \frac{s_1^2 + s_2^2 + s_3^2}{3} \le 1,
$$

with $u(\mathcal{E}) = 1$ iff $s_1 = s_2 = s_3 = 1$, i.e., $M^{\mathsf{T}} M = I_3$.

For (2), as computed above, the Bloch matrix of $\mathcal{U}_\epsilon$ is the rotation matrix

$$
M_{\mathcal{U}_\epsilon} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\epsilon & -\sin\epsilon \\ 0 & \sin\epsilon & \cos\epsilon \end{pmatrix},
$$

which satisfies $M_{\mathcal{U}_\epsilon}^{\mathsf{T}} M_{\mathcal{U}_\epsilon} = I_3$, giving $u(\mathcal{U}_\epsilon) = \frac{1}{3}\operatorname{Tr}(I_3) = 1$. Meanwhile, $\mathcal{E}_q$ has diagonal Bloch matrix $M_{\mathcal{E}_q} = \operatorname{diag}(1, 1-2q, 1-2q)$, giving

$$
u(\mathcal{E}_q) = \frac{1}{3}\Big(1^2 + (1-2q)^2 + (1-2q)^2\Big) = \frac{1 + 2(1-2q)^2}{3}.
$$

Whenever $0 < q < 1$, $(1-2q)^2 < 1$, so $u(\mathcal{E}_q) < 1$. $\square$

:::

:::

Unitarity separates the coherent and stochastic examples at equal average infidelity, though two scalars still do not uniquely identify an arbitrary multi-parameter quantum channel.`
  },

  'L84-noise-spectroscopy-filter-functions': {
    theory: String.raw`### Track the sign of phase accumulation

Pure dephasing fluctuates the qubit transition frequency without inducing energy relaxation. Treating those frequency fluctuations as a stationary Gaussian classical noise process and inserting ideal refocusing $\pi$ pulses creates a time-domain sign-switching function whose Fourier transform filters the noise power spectrum.

:::definition Classical Gaussian Pure Dephasing, Switching Function, and Power Spectrum

Let $\delta(t)$ ($\mathrm{rad/s}$) be a zero-mean ($\mathbb{E}[\delta(t)] = 0$), stationary classical Gaussian process driving a pure-dephasing Hamiltonian $H_{\mathrm{noise}}(t) = -\frac{\hbar}{2}\delta(t)Z$ over $[0, T]$, with autocovariance $C(\tau) = \mathbb{E}[\delta(t + \tau)\delta(t)]$ and two-sided power spectral density $S(\omega)$ related by the Fourier pair

$$
C(\tau) = \int_{-\infty}^{\infty} S(\omega)e^{-i\omega\tau}\,\frac{d\omega}{2\pi}, \qquad S(\omega) = \int_{-\infty}^{\infty} C(\tau)e^{i\omega\tau}\,d\tau.
$$

If instantaneous ideal $\pi$ pulses $R_x(\pi) = -iX$ are applied at times $0 < t_1 < t_2 < \cdots < t_m < T$, define the toggling-frame **switching function** $y : [0, T] \to \{+1, -1\}$ by $y(t) = (-1)^k$ on $(t_k, t_{k+1})$ (with $t_0 = 0$, $t_{m+1} = T$), the accumulated random phase $\varphi = \int_0^T y(t)\delta(t)\,dt$, and the sequence's **filter function** $|Y(\omega)|^2$ via

$$
Y(\omega) = \int_0^T y(t)e^{i\omega t}\,dt.
$$

:::

:::theorem Filter-Function Phase-Variance Integral and Gaussian Coherence Decay

For an initial equatorial state $\frac{1}{\sqrt{2}}(|0\rangle + |1\rangle)$ subjected to the pulse sequence $y(t)$ and pure-dephasing noise $\delta(t)$ (assuming $S(\omega)$ is integrable), the unitary evolution up to the final frame pulse $(-iX)^m$ applies a phase rotation $\exp\!\left(i\frac{\varphi}{2}Z\right)$ with $\varphi = \int_0^T y(t)\delta(t)\,dt$, and the ensemble-averaged coherence magnitude $|\langle e^{i\varphi}\rangle|$ obeys

$$
\langle e^{i\varphi}\rangle = e^{-\operatorname{Var}(\varphi)/2}, \qquad \operatorname{Var}(\varphi) = \int_{-\infty}^{\infty} S(\omega)|Y(\omega)|^2\,\frac{d\omega}{2\pi}.
$$

:::proof

Between consecutive pulses at $t_k$ and $t_{k+1}$, the diagonal Hamiltonian $-\frac{\hbar}{2}\delta(t)Z$ commutes at different times and generates the unitary $U_k = \exp\!\left(i\frac{Z}{2}\int_{t_k}^{t_{k+1}}\delta(t)\,dt\right)$. Because $(-iX)Z(iX) = -Z$ and $(-iX)^k Z (iX)^k = (-1)^k Z$, moving all $m$ pulses to the end via $X^k U_k X^{-k} = \exp\!\left(i(-1)^k\frac{Z}{2}\int_{t_k}^{t_{k+1}}\delta(t)\,dt\right)$ yields the total unitary

$$
U_{\mathrm{total}} = (-iX)^m \exp\!\left(i\frac{Z}{2}\sum_{k=0}^m (-1)^k \int_{t_k}^{t_{k+1}}\delta(t)\,dt\right) = (-iX)^m \exp\!\left(i\frac{\varphi}{2}Z\right).
$$

Up to the deterministic $\pi$-flip parity $(-iX)^m$ (which only swaps or preserves $|0\rangle \leftrightarrow |1\rangle$ and can be conjugated out), the relative phase between $|0\rangle$ and $|1\rangle$ in each noise realization is $\varphi = \int_0^T y(t)\delta(t)\,dt$, so the averaged off-diagonal coherence amplitude is governed by $\langle e^{i\varphi}\rangle = \mathbb{E}[e^{i\varphi}]$.

Because $\delta(t)$ is a zero-mean Gaussian process and $\varphi$ is a linear functional of $\delta(t)$, $\varphi$ is a zero-mean Gaussian random variable with variance $\sigma_\varphi^2 = \operatorname{Var}(\varphi) = \mathbb{E}[\varphi^2]$. If $\sigma_\varphi = 0$, then $\varphi = 0$ almost surely and $\mathbb{E}[e^{i\varphi}] = 1 = e^0$. For $\sigma_\varphi > 0$, completing the square in the Gaussian expectation integral gives

$$
\mathbb{E}[e^{i\varphi}] = \frac{1}{\sqrt{2\pi}\sigma_\varphi}\int_{-\infty}^{\infty} \exp\!\left(ix - \frac{x^2}{2\sigma_\varphi^2}\right)dx = e^{-\sigma_\varphi^2/2}\frac{1}{\sqrt{2\pi}\sigma_\varphi}\int_{-\infty}^{\infty} \exp\!\left(-\frac{(x - i\sigma_\varphi^2)^2}{2\sigma_\varphi^2}\right)dx = e^{-\operatorname{Var}(\varphi)/2}.
$$

Finally, evaluate $\operatorname{Var}(\varphi) = \mathbb{E}[\varphi^2]$ by substituting the spectral representation of $C(t_1 - t_2) = \mathbb{E}[\delta(t_1)\delta(t_2)]$. Since $|y(t)| = 1$ on finite $[0, T]$ and $S(\omega)$ is integrable, Fubini's theorem permits exchanging the time and frequency integrals:

$$
\begin{aligned}
\operatorname{Var}(\varphi) &= \int_0^T \int_0^T y(t_1)y(t_2)\,\mathbb{E}[\delta(t_1)\delta(t_2)]\,dt_1\,dt_2 \\
&= \int_0^T \int_0^T y(t_1)y(t_2)\left(\int_{-\infty}^{\infty} S(\omega)e^{-i\omega(t_1 - t_2)}\,\frac{d\omega}{2\pi}\right)dt_1\,dt_2 \\
&= \int_{-\infty}^{\infty} S(\omega)\left(\int_0^T y(t_1)e^{-i\omega t_1}\,dt_1\right)\left(\int_0^T y(t_2)e^{i\omega t_2}\,dt_2\right)\frac{d\omega}{2\pi} \\
&= \int_{-\infty}^{\infty} S(\omega)\,\overline{Y(\omega)}\,Y(\omega)\,\frac{d\omega}{2\pi} = \int_{-\infty}^{\infty} S(\omega)|Y(\omega)|^2\,\frac{d\omega}{2\pi}. \quad \square
\end{aligned}
$$

:::

:::

### Change the pulse timings to probe another band

Changing the number and spacing of refocusing pulses shifts where $|Y(\omega)|^2$ concentrates weight in frequency space, turning pulse-sequence decay measurements into spectral probes of $S(\omega)$.

:::definition Canonical Dynamical Decoupling Filter Functions

Over total sequence duration $T > 0$:
- **Ramsey** has $m = 0$ pulses and $y(t) = +1$ on $[0, T]$.
- **Hahn echo** has $m = 1$ pulse at $t_1 \in (0, T)$ (symmetric when $t_1 = T/2$).
- **Periodic dynamical decoupling (PDD)** with an even number $m$ of equal intervals of length $\tau = T/m$ places pulses at $t_j = j\tau$ ($j = 1, \dots, m-1$, plus a final balancing pulse or restricting to $m$ alternating intervals $y(t) = (-1)^j$ on $[j\tau, (j+1)\tau)$ for $j = 0, \dots, m-1$).
- **Symmetric CPMG** with even pulse count $m$ and $T = m\tau$ places $\pi$ pulses at $t_j = (j - \tfrac{1}{2})\tau$ ($j = 1, \dots, m$), leaving half-intervals $\tau/2$ at the start and end.

:::

:::theorem Spectral Bandpass and DC-Rejection Properties of Canonical Sequences

For the canonical sequences above (with $m$ even and $T = m\tau$ for PDD and CPMG):

1. *(Ramsey)* $Y_{\mathrm{Ramsey}}(0) = T$ and $|Y_{\mathrm{Ramsey}}(\omega)|^2 = \frac{4\sin^2(\omega T/2)}{\omega^2}$.
2. *(Hahn echo)* A pulse at $t_1$ gives $Y(0) = 2t_1 - T$. When $t_1 = T/2$, $Y_{\mathrm{Echo}}(0) = 0$ and $|Y_{\mathrm{Echo}}(\omega)|^2 = \frac{16\sin^4(\omega T/4)}{\omega^2}$; when $t_1 = 3T/4$, $Y(0) = T/2$ gives static-noise variance one quarter of Ramsey's.
3. *(PDD and CPMG bandpass peak)*

$$
|Y_{\mathrm{PDD}}(\omega)|^2 = \frac{4\tan^2(\omega\tau/2)\sin^2(m\omega\tau/2)}{\omega^2}, \qquad |Y_{\mathrm{CPMG}}(\omega)|^2 = \frac{16\sin^4(\omega\tau/4)\sin^2(m\omega\tau/2)}{\omega^2\cos^2(\omega\tau/2)}.
$$

Both cancel at $\omega = 0$ (PDD vanishes linearly as $O(\omega)$, while symmetric CPMG vanishes quadratically as $O(\omega^2)$) and center their dominant filter peak at $\omega = \pi/\tau$ with identical peak amplitude $\lim_{\omega \to \pi/\tau}|Y(\omega)| = \frac{2m\tau}{\pi} = \frac{2T}{\pi}$ and spectral width scaling inversely with $T$.

:::proof

For (1), direct integration for $\omega \neq 0$ gives $Y_{\mathrm{Ramsey}}(\omega) = \int_0^T e^{i\omega t}\,dt = \frac{e^{i\omega T} - 1}{i\omega}$, with $|e^{i\omega T} - 1| = 2|\sin(\omega T/2)|$ and $Y_{\mathrm{Ramsey}}(0) = T$.

For (2), with a single pulse at $t_1$, $Y(\omega) = \int_0^{t_1} e^{i\omega t}\,dt - \int_{t_1}^T e^{i\omega t}\,dt$. At $\omega = 0$, $Y(0) = t_1 - (T - t_1) = 2t_1 - T$, which equals $0$ at $t_1 = T/2$ and $T/2$ at $t_1 = 3T/4$ (so for static noise $S(\omega) = 2\pi\sigma^2\delta(\omega)$, $\operatorname{Var}(\varphi) = \sigma^2|Y(0)|^2$ drops to $\sigma^2 T^2/4$). At $t_1 = T/2$ and $\omega \neq 0$,

$$
Y_{\mathrm{Echo}}(\omega) = \frac{(e^{i\omega T/2} - 1) - (e^{i\omega T} - e^{i\omega T/2})}{i\omega} = -\frac{(e^{i\omega T/2} - 1)^2}{i\omega},
$$

whose squared modulus is $\frac{16\sin^4(\omega T/4)}{\omega^2}$.

For (3), summing the PDD integrals over intervals $[j\tau, (j+1)\tau)$ ($0 \le j \le m-1$) gives

$$
Y_{\mathrm{PDD}}(\omega) = \sum_{j=0}^{m-1}(-1)^j \int_{j\tau}^{(j+1)\tau} e^{i\omega t}\,dt = \frac{e^{i\omega\tau}-1}{i\omega}\sum_{j=0}^{m-1}\big(-e^{i\omega\tau}\big)^j = \frac{e^{i\omega\tau}-1}{i\omega}\cdot\frac{1 - e^{im\omega\tau}}{1 + e^{i\omega\tau}},
$$

where $(-e^{i\omega\tau})^m = e^{im\omega\tau}$ since $m$ is even. Taking squared modulus via $|e^{i\omega\tau}-1|/|1+e^{i\omega\tau}| = |\tan(\omega\tau/2)|$ and $|1-e^{im\omega\tau}| = 2|\sin(m\omega\tau/2)|$ yields $|Y_{\mathrm{PDD}}(\omega)|^2 = \frac{4\tan^2(\omega\tau/2)\sin^2(m\omega\tau/2)}{\omega^2}$. As $\omega \to 0$, $Y_{\mathrm{PDD}}(0) = 0$ and $\tan(\omega\tau/2)\sin(m\omega\tau/2)/\omega = O(\omega)$.

For symmetric CPMG with $m$ pulses at $t_j = (j - \frac{1}{2})\tau$ ($j = 1, \dots, m$) and $m$ even, $y_{\mathrm{CPMG}}(0^+) = y_{\mathrm{CPMG}}(T^-) = +1$ and $y_{\mathrm{CPMG}}$ jumps by $2(-1)^j$ at $t_j$. Integrating $\int_0^T y_{\mathrm{CPMG}}(t)\,i\omega e^{i\omega t}\,dt$ by parts across the $m$ intervals gives

$$
i\omega Y_{\mathrm{CPMG}}(\omega) = e^{i\omega T} - 1 + 2e^{i\omega\tau/2}\sum_{j=0}^{m-1}\big(-e^{i\omega\tau}\big)^j = (e^{i\omega T} - 1) + 2e^{i\omega\tau/2}\frac{1 - e^{i\omega T}}{1 + e^{i\omega\tau}} = (1 - e^{i\omega T})\left(\frac{1}{\cos(\omega\tau/2)} - 1\right),
$$

using $\frac{2e^{i\omega\tau/2}}{1+e^{i\omega\tau}} = \frac{1}{\cos(\omega\tau/2)}$. Since $\frac{1 - \cos(\omega\tau/2)}{\cos(\omega\tau/2)} = \frac{2\sin^2(\omega\tau/4)}{\cos(\omega\tau/2)}$, taking the squared modulus gives $|Y_{\mathrm{CPMG}}(\omega)|^2 = \frac{16\sin^4(\omega\tau/4)\sin^2(m\omega\tau/2)}{\omega^2\cos^2(\omega\tau/2)}$, which vanishes as $O(\omega^2)$ near $\omega = 0$ (because both total signed area $\int_0^T y\,dt$ and first moment $\int_0^T t\,y\,dt$ vanish for symmetric even-$m$ CPMG).

Finally, examine the limit $\omega \to \pi/\tau$ by writing $\omega\tau/2 = \frac{\pi}{2} + \delta$ ($\delta \to 0$). Since $m$ is even, $\cos(\omega\tau/2) = -\sin\delta$ and $\sin(m\omega\tau/2) = \sin(m\pi/2 + m\delta) = (-1)^{m/2}\sin(m\delta)$, so $\lim_{\delta\to 0}\left|\frac{\sin(m\omega\tau/2)}{\cos(\omega\tau/2)}\right| = m$. At $\omega = \pi/\tau$, $\sin(\omega\tau/2) = 1$ and $2\sin^2(\omega\tau/4) = 2\sin^2(\pi/4) = 1$, giving for both PDD and CPMG

$$
\lim_{\omega \to \pi/\tau}|Y(\omega)| = \frac{2}{\pi/\tau}\cdot m = \frac{2m\tau}{\pi} = \frac{2T}{\pi},
$$

while the first zeros of $\sin(m\omega\tau/2)$ surrounding $\omega = \pi/\tau$ lie at $\pi/\tau \pm 2\pi/(m\tau) = \pi/\tau \pm 2\pi/T$, confirming bandwidth scaling as $O(1/T)$. $\square$

:::

:::

Each measured decay constrains a weighted integral of $S(\omega)$, so reconstructing a spectrum requires sweeping pulse timings $\tau$ and accounting for finite pulse widths, control errors, and $T_1$ relaxation alongside this pure-dephasing integral.`
  }
};
