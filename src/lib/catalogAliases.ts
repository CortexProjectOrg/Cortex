export const CATALOG_ALIASES: ReadonlyMap<string, readonly string[]> = new Map([
  ['L01-sets-maps-proofs', ['map', 'maps', 'function', 'functions', 'set', 'sets']],
  ['L02-groups-modular-arithmetic', ['group', 'groups', 'group theory']],
  ['L03-finite-fields-gf2-gfp', ['finite field', 'finite fields']],
  ['L04-vector-spaces-finite-fields', ['vector space', 'vector spaces']],
  ['L05-linear-maps-matrices', ['linear map', 'linear maps']],
  ['L09-complex-inner-products-hilbert', ['inner product', 'inner products']],
  ['L16-n-qubit-pauli-strings', ['pauli group', 'pauli groups']],
  ['L88-dft-fast-fourier-transform', ['fft']],
  ['L92-markov-chains-mixing-mcmc', ['mcmc']],
  ['L98-np-completeness-reductions', ['np complete']],
  ['L99-randomized-complexity-amplification', ['bpp']],
  ['L102-grover-search-query-bounds', ['grover']],
  ['L103-quantum-phase-estimation', ['quantum phase estimation']],
  ['L104-quantum-order-finding', ['shor s algorithm']],
  ['L105-bqp-circuit-complexity', ['bqp']],
  ['L106-qma-local-hamiltonian', ['qma']],
  [
    'L113-propositional-logic-inference',
    ['propositional logic', 'truth table', 'modus ponens', 'tautology', 'de morgan']
  ],
  [
    'L114-number-systems-arithmetic-axioms',
    ['field axioms', 'ordered field', 'real numbers', 'triangle inequality']
  ],
  ['L115-elementary-functions-algebra', ['trigonometry', 'logarithm', 'exponential', 'polynomial identity']],
  [
    'L116-relations-equivalence-orders',
    ['equivalence relation', 'partial order', 'poset', 'equivalence class']
  ],
  [
    'L117-divisibility-primes-euclidean',
    ['bezout', 'euclidean algorithm', 'prime factorization', 'fundamental theorem of arithmetic']
  ],
  [
    'L118-congruences-crt-totient',
    ['chinese remainder theorem', 'crt', 'euler totient', 'fermat little theorem']
  ],
  [
    'L119-multiplicative-order-primitive-roots',
    ['multiplicative order', 'primitive root', 'discrete logarithm']
  ],
  [
    'L120-continued-fractions-diophantine',
    ['continued fraction', 'pell equation', 'diophantine approximation']
  ],
  [
    'L121-counting-bijections-pigeonhole',
    ['pigeonhole principle', 'bijection', 'combinations', 'stars and bars']
  ],
  [
    'L122-binomial-theorem-multinomial',
    ['binomial theorem', 'multinomial', 'pascal identity', 'vandermonde']
  ],
  [
    'L123-inclusion-exclusion-generating-functions',
    ['inclusion exclusion', 'derangements', 'generating function', 'catalan numbers']
  ],
  [
    'L124-recurrences-asymptotic-bounds',
    ['master theorem', 'recurrence relation', 'linear recurrence', 'fibonacci']
  ],
  [
    'L125-rings-ideals-quotients',
    ['ring theory', 'ideal', 'quotient ring', 'integral domain', 'principal ideal']
  ],
  [
    'L126-polynomial-rings-euclidean-division',
    ['polynomial ring', 'polynomial gcd', 'lagrange interpolation']
  ],
  [
    'L127-irreducible-polynomials-galois-fields',
    ['galois field', 'irreducible polynomial', 'splitting field', 'field extension']
  ],
  [
    'L128-symmetric-groups-actions',
    ['symmetric group', 'permutation parity', 'alternating group', 'burnside lemma']
  ],
  ['L129-gaussian-elimination-rref', ['gaussian elimination', 'rref', 'rank nullity', 'lu decomposition']],
  [
    'L130-determinants-multilinear-forms',
    ['determinant', 'multilinear form', 'cramer rule', 'leibniz formula']
  ],
  [
    'L131-spectral-theorem-hermitian',
    ['spectral theorem', 'hermitian matrix', 'rayleigh quotient', 'orthogonal diagonalization']
  ],
  [
    'L132-svd-polar-tensor-products',
    ['svd', 'singular value decomposition', 'polar decomposition', 'kronecker product']
  ],
  [
    'L133-sequences-completeness-limits',
    ['epsilon n', 'supremum', 'completeness axiom', 'cauchy sequence', 'monotone convergence']
  ],
  [
    'L134-continuity-ivt-uniform',
    ['intermediate value theorem', 'ivt', 'extreme value theorem', 'heine cantor', 'uniform continuity']
  ],
  [
    'L135-derivatives-mean-value-theorem',
    ['derivative', 'mean value theorem', 'mvt', 'rolle theorem', 'chain rule']
  ],
  [
    'L136-riemann-integration-ftc',
    ['riemann integral', 'fundamental theorem of calculus', 'ftc', 'darboux sum']
  ],
  [
    'L137-infinite-series-taylor-theorem',
    ['taylor theorem', 'power series', 'radius of convergence', 'weierstrass m test']
  ],
  [
    'L138-multivariable-gradients-jacobians',
    ['jacobian', 'gradient', 'frechet derivative', 'multivariable chain rule']
  ],
  [
    'L139-multiple-gaussian-integrals',
    ['fubini theorem', 'change of variables', 'gaussian integral', 'polar jacobian']
  ],
  [
    'L140-odes-matrix-exponentials',
    ['ode', 'differential equation', 'matrix exponential', 'gronwall inequality']
  ],
  ['L141-complex-numbers-euler-roots', ['euler formula', 'de moivre', 'roots of unity', 'complex conjugate']],
  [
    'L142-complex-polynomials-fta',
    ['fundamental theorem of algebra', 'schur triangularization', 'vieta formulas']
  ],
  [
    'L143-metric-spaces-hilbert-completeness',
    ['metric space', 'banach fixed point', 'contraction mapping', 'hilbert projection', 'bessel inequality']
  ],
  [
    'L144-fourier-series-transforms',
    ['fourier series', 'fourier transform', 'parseval identity', 'plancherel', 'riemann lebesgue']
  ],
  [
    'L145-probability-spaces-random-variables',
    ['kolmogorov axioms', 'random variable', 'expectation', 'variance', 'covariance']
  ],
  [
    'L146-classical-distributions',
    ['binomial distribution', 'poisson', 'exponential distribution', 'normal distribution', 'mgf']
  ],
  [
    'L147-inequalities-lln-clt',
    ['chebyshev inequality', 'chernoff bound', 'hoeffding', 'law of large numbers', 'central limit theorem']
  ],
  [
    'L148-entropy-mutual-information',
    ['shannon entropy', 'kl divergence', 'mutual information', 'fano inequality', 'pinsker']
  ],
  [
    'L149-graphs-trees-connectivity',
    ['graph theory', 'handshaking lemma', 'spanning tree', 'bipartite graph']
  ],
  [
    'L150-digraphs-dags-topological-sort',
    ['dag', 'topological sort', 'kahn algorithm', 'strongly connected components']
  ],
  [
    'L151-graph-coloring-cliques',
    [
      'chromatic number',
      'graph coloring',
      'turan theorem',
      'mantel theorem',
      'hall marriage',
      'konig theorem'
    ]
  ],
  [
    'L152-algebraic-graph-theory-laplacians',
    ['graph laplacian', 'adjacency matrix', 'fiedler value', 'algebraic connectivity']
  ]
]);

export function normalizeCatalogName(value: string) {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}
