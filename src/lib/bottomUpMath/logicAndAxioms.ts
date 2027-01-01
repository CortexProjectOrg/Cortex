import type { PaperReference } from '../curriculum';
import { studyPack } from '../curriculumLesson';

const BOOK_OF_PROOF: PaperReference = {
  title: 'Book of Proof',
  authors: 'Richard Hammack',
  citation: 'Virginia Commonwealth University (3rd ed., 2018)',
  sourceUrl: 'https://www.people.vcu.edu/~rhammack/BookOfProof/',
  relevantSections: 'Chapters 1–4: Sets, Logic, Direct Proof, and Relations'
};

const MIT_MATH_CS: PaperReference = {
  title: 'Mathematics for Computer Science',
  authors: 'Eric Lehman, F. Thomson Leighton, and Albert R. Meyer',
  citation: 'MIT OpenCourseWare, 2015',
  sourceUrl:
    'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf',
  relevantSections: 'Chapters 1–4: Proofs, Propositions, Well-Ordering, and Relations'
};

export const LOGIC_AND_AXIOMS_PACK = studyPack(
  {
    id: 'logic-and-axioms',
    title: 'Logic, numbers, and relations',
    subtitle: 'Propositional Calculus, Ordered Field Axioms, Elementary Functions, and Equivalence Relations',
    description:
      'Deductive inference, number systems and algebraic manipulation, elementary functions, and equivalence/order relations.',
    color: 'sage',
    symbol: '⊢',
    prerequisites: []
  },
  113,
  [
    {
      id: 'L113-propositional-logic-inference',
      title: 'Propositional Logic, Truth Tables, and Deductive Inference',
      question: 'What turns an informal claim into a valid line-by-line logical deduction?',
      prerequisites: [],
      durationMinutes: 45,
      reference: BOOK_OF_PROOF,
      formula: {
        name: 'De Morgan and contrapositive laws',
        expression: String.raw`\neg(P\land Q)\equiv (\neg P)\lor(\neg Q),\qquad (P\Rightarrow Q)\equiv (\neg Q\Rightarrow \neg P)`,
        context: 'Exact semantic equivalences in classical two-valued propositional logic'
      },
      extraFormulas: [
        {
          formulaName: 'Modus ponens and modus tollens',
          expression: String.raw`\frac{P,\; P\Rightarrow Q}{Q},\qquad \frac{\neg Q,\; P\Rightarrow Q}{\neg P}`,
          source: BOOK_OF_PROOF.title,
          theoremOrEquation: 'Chapter 2: Sound rules of deductive inference'
        }
      ],
      softLinks: [
        {
          targetId: 'L69-quantifiers-counterexamples',
          relationship:
            'Predicate lift: extends propositional connectives with universal and existential quantifiers.'
        },
        {
          targetId: 'L98-np-completeness-reductions',
          relationship:
            'Computational satisfiability: Boolean clauses generalize propositional tautologies into 3-SAT.'
        }
      ],
      overview:
        'Before proving theorems about numbers, sets, or spaces, we need exact rules governing statements, truth values, implications, and valid steps of reasoning. Propositional logic defines connectives by truth tables and separates valid deduction from fallacy.',
      theory: String.raw`### Propositions and truth tables

Mathematics begins with declarative statements that admit one definite truth value: true ($\top$) or false ($\bot$). Compound statements are built recursively from atomic propositions using Boolean connectives whose meanings depend solely on the truth values of their parts.

:::definition Propositions, Connectives, and Tautologies

A **proposition** is a declarative sentence that is either true ($\top$) or false ($\bot$), never both. Given propositions $P$ and $Q$, define the five primary connectives by their truth tables:

1. **Negation ($\neg P$):** true iff $P$ is false.
2. **Conjunction ($P \land Q$):** true iff both $P$ and $Q$ are true.
3. **Disjunction ($P \lor Q$):** true iff at least one of $P, Q$ is true (inclusive or).
4. **Implication ($P \Rightarrow Q$):** false only when $P$ is true and $Q$ is false; equivalently, $(\neg P) \lor Q$.
5. **Biconditional ($P \iff Q$):** true iff $P$ and $Q$ share the same truth value; equivalently, $(P \Rightarrow Q) \land (Q \Rightarrow P)$.

A compound formula $\Phi$ is a **tautology** if it evaluates to $\top$ under every assignment of truth values to its variables, a **contradiction** if it always evaluates to $\bot$, and two formulas $\Phi, \Psi$ are **logically equivalent** ($\Phi \equiv \Psi$) if $\Phi \iff \Psi$ is a tautology.

:::

Observe the asymmetric behavior of $P \Rightarrow Q$: when the hypothesis $P$ is false, the implication $P \Rightarrow Q$ holds *vacuously* regardless of $Q$. Confusing an implication $P \Rightarrow Q$ with its **converse** $Q \Rightarrow P$ or its **inverse** $\neg P \Rightarrow \neg Q$ is the single most common error in early proof writing.

### Logical equivalences and negation

Algebraic manipulation of logical claims relies on rewriting negated compound formulas into equivalent forms where negations apply directly to atomic propositions.

:::lemma Distributivity and De Morgan Equivalences

For all propositions $P, Q, R$:

1. **Double negation:** $\neg(\neg P) \equiv P$.
2. **De Morgan laws:** $\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$ and $\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$.
3. **Negation of implication:** $\neg(P \Rightarrow Q) \equiv P \land \neg Q$.
4. **Contraposition:** $(P \Rightarrow Q) \equiv (\neg Q \Rightarrow \neg P)$.

:::proof

We verify each equivalence by exhausting all truth-value assignments $(v(P), v(Q)) \in \{\top, \bot\}^2$:

1. If $v(P) = \top$, then $v(\neg P) = \bot$ and $v(\neg\neg P) = \top$; if $v(P) = \bot$, then $v(\neg P) = \top$ and $v(\neg\neg P) = \bot$.
2. $v(\neg(P \land Q)) = \top$ iff $v(P \land Q) = \bot$ iff at least one of $v(P), v(Q)$ is $\bot$ iff at least one of $v(\neg P), v(\neg Q)$ is $\top$ iff $v((\neg P) \lor (\neg Q)) = \top$. The second De Morgan law follows dually by replacing $(P, Q)$ with $(\neg P, \neg Q)$ and applying double negation.
3. Since $(P \Rightarrow Q) \equiv (\neg P) \lor Q$, applying De Morgan and double negation gives $\neg(P \Rightarrow Q) \equiv \neg((\neg P) \lor Q) \equiv \neg(\neg P) \land \neg Q \equiv P \land \neg Q$.
4. Rewriting both sides via the disjunction form of implication gives $(\neg Q \Rightarrow \neg P) \equiv \neg(\neg Q) \lor (\neg P) \equiv Q \lor (\neg P) \equiv (\neg P) \lor Q \equiv (P \Rightarrow Q)$. $\square$

:::

:::

### Rules of deductive inference

A **formal deductive proof** is a finite sequence of lines $S_1, S_2, \dots, S_m$ in which every line is either a premise, a logical tautology, or follows from earlier lines by a **sound inference rule**—a pattern whose conclusion cannot be false when all its premises are true.

:::theorem Soundness of Classical Inference Rules

Let $P, Q, R$ be propositions. Each of the following inference schemata is sound (meaning the conjunction of premises logically implies the conclusion, i.e., $(H_1 \land \cdots \land H_k) \Rightarrow C$ is a tautology):

1. **Modus Ponens:** From $P$ and $P \Rightarrow Q$, infer $Q$.
2. **Modus Tollens:** From $\neg Q$ and $P \Rightarrow Q$, infer $\neg P$.
3. **Hypothetical Syllogism (Chain Rule):** From $P \Rightarrow Q$ and $Q \Rightarrow R$, infer $P \Rightarrow R$.
4. **Disjunctive Syllogism:** From $P \lor Q$ and $\neg P$, infer $Q$.
5. **Proof by Cases:** From $P \lor Q$, $P \Rightarrow R$, and $Q \Rightarrow R$, infer $R$.

:::proof

To prove soundness of a rule with premises $H_1, \dots, H_k$ and conclusion $C$, suppose for contradiction that some truth assignment makes every $H_j$ true while $C$ is false.

1. *Modus Ponens:* Assume $P = \top$ and $(P \Rightarrow Q) = \top$, while $Q = \bot$. By definition of implication, $P = \top$ and $Q = \bot$ forces $(P \Rightarrow Q) = \bot$, contradiction.
2. *Modus Tollens:* Assume $\neg Q = \top$ (so $Q = \bot$) and $(P \Rightarrow Q) = \top$, while $\neg P = \bot$ (so $P = \top$). Again $P = \top, Q = \bot$ makes $P \Rightarrow Q$ false, contradiction.
3. *Hypothetical Syllogism:* Assume $(P \Rightarrow Q) = \top$ and $(Q \Rightarrow R) = \top$, while $(P \Rightarrow R) = \bot$. The falsity of $P \Rightarrow R$ forces $P = \top$ and $R = \bot$. Since $P = \top$ and $(P \Rightarrow Q) = \top$, Modus Ponens forces $Q = \top$; then $Q = \top$ and $R = \bot$ forces $(Q \Rightarrow R) = \bot$, contradiction.
4. *Disjunctive Syllogism:* Assume $(P \lor Q) = \top$ and $\neg P = \top$ (so $P = \bot$), while $Q = \bot$. Then $P \lor Q$ has both disjuncts false, giving $\bot$, contradiction.
5. *Proof by Cases:* Assume $(P \lor Q) = \top$, $(P \Rightarrow R) = \top$, and $(Q \Rightarrow R) = \top$, while $R = \bot$. Since $P \lor Q = \top$, either $P = \top$ (which with $R = \bot$ contradicts $P \Rightarrow R = \top$) or $Q = \top$ (which with $R = \bot$ contradicts $Q \Rightarrow R = \top$). $\square$

:::

:::`,
      example: String.raw`### Constructing a formal step-by-step deduction

Suppose we are given three premises:
1. $P \Rightarrow (Q \land R)$
2. $\neg Q \lor S$
3. $\neg S$

**Goal:** Prove $\neg P$ formally.

| Step | Statement | Justification |
| --- | --- | --- |
| 1 | $\neg Q \lor S$ | Premise 2 |
| 2 | $\neg S$ | Premise 3 |
| 3 | $\neg Q$ | Disjunctive Syllogism (1, 2) |
| 4 | $\neg Q \lor \neg R$ | Disjunction Introduction (3) |
| 5 | $\neg(Q \land R)$ | De Morgan's Law (4) |
| 6 | $P \Rightarrow (Q \land R)$ | Premise 1 |
| 7 | $\neg P$ | Modus Tollens (5, 6) |

Every step cites either an explicit premise or a verified tautology/inference rule; zero hidden leaps occur.`,
      exercise: String.raw`**Exercise 1 — Tautology and Contrapositive Proof (Direct Truth-Value Analysis).**
Prove formally that $((P \Rightarrow Q) \land (P \Rightarrow R)) \iff (P \Rightarrow (Q \land R))$ is a tautology.

:::hint
Show both directions of the biconditional by checking the two exhaustive cases $P = \bot$ and $P = \top$, or by rewriting $P \Rightarrow X$ as $(\neg P) \lor X$ and applying distributivity.
:::

:::solution
**Formal Proof.**
Let $\Phi \equiv ((P \Rightarrow Q) \land (P \Rightarrow R))$ and $\Psi \equiv (P \Rightarrow (Q \land R))$. Using the equivalence $(A \Rightarrow B) \equiv (\neg A \lor B)$:
1. $\Phi \equiv (\neg P \lor Q) \land (\neg P \lor R)$.
2. By distributivity of $\lor$ over $\land$ (verified directly across the $8$ truth assignments of $(P, Q, R)$: when $P = \bot$ both evaluate to $\top$; when $P = \top$ both reduce to $Q \land R$), we obtain
$$
(\neg P \lor Q) \land (\neg P \lor R) \equiv \neg P \lor (Q \land R).
$$
3. By definition of implication, $\neg P \lor (Q \land R) \equiv (P \Rightarrow (Q \land R)) = \Psi$.
Since $\Phi$ and $\Psi$ take identical truth values on all $8$ assignments, $\Phi \iff \Psi$ evaluates to $\top$ identically and is therefore a tautology. $\square$
:::

**Exercise 2 — Line-by-Line Natural Deduction.**
From the premises (1) $A \Rightarrow (B \lor C)$, (2) $B \Rightarrow \neg D$, (3) $C \Rightarrow E$, and (4) $A \land D$, write a complete justified sequence of deductive steps proving $E$.

:::hint
First split $A \land D$ into $A$ and $D$, derive $B \lor C$, rule out $B$ using Modus Tollens on $B \Rightarrow \neg D$, and apply Disjunctive Syllogism.
:::

:::solution
**Formal Proof.**
1. $A \land D$ (Premise 4).
2. $A$ (Conjunction Elimination on 1).
3. $D$ (Conjunction Elimination on 1).
4. $\neg(\neg D)$ (Double Negation on 3).
5. $B \Rightarrow \neg D$ (Premise 2).
6. $\neg B$ (Modus Tollens on 4 and 5).
7. $A \Rightarrow (B \lor C)$ (Premise 1).
8. $B \lor C$ (Modus Ponens on 2 and 7).
9. $C$ (Disjunctive Syllogism on 8 and 6).
10. $C \Rightarrow E$ (Premise 3).
11. $E$ (Modus Ponens on 9 and 10). $\square$
:::

**Exercise 3 — Refuting the Converse Fallacy.**
Suppose $(P \Rightarrow Q) \land (\neg P \Rightarrow Q)$ holds. Prove formally that $Q$ must be true, and construct an explicit truth assignment showing why $(P \Rightarrow Q) \land Q$ does *not* entail $P$ (refuting the fallacy of affirming the consequent).

:::hint
Use the excluded middle tautology $P \lor \neg P$ with Proof by Cases for the first part, then assign $P = \bot, Q = \top$ for the counterexample.
:::

:::solution
**Formal Proof.**
**Part 1 (Proof of $Q$).** By definition of truth tables, $P \lor \neg P$ is a tautology (for any assignment, either $P = \top$ or $P = \bot$, so $\neg P = \top$). Combining $P \lor \neg P$ with the premises $P \Rightarrow Q$ and $\neg P \Rightarrow Q$ via Proof by Cases yields $Q$.

**Part 2 (Counterexample to affirming the consequent).** Consider the truth assignment $v(P) = \bot$ and $v(Q) = \top$. Under $v$, $P \Rightarrow Q$ evaluates to $\top$ (vacuously, since $P = \bot$) and $Q$ evaluates to $\top$, so $(P \Rightarrow Q) \land Q$ evaluates to $\top$. Yet the conclusion $P$ evaluates to $\bot$. Hence $((P \Rightarrow Q) \land Q) \Rightarrow P$ evaluates to $\bot$ under $v$, proving it is not a tautology. $\square$
:::`,
      reflectionPrompts: [
        'Why does knowing $P \\Rightarrow Q$ is true tell you nothing about $Q \\Rightarrow P$, yet automatically guarantees $\\neg Q \\Rightarrow \\neg P$?',
        'In a line-by-line deduction, why must every rule of inference be checked against all truth-value assignments?'
      ]
    },
    {
      id: 'L114-number-systems-arithmetic-axioms',
      title: 'Number Systems, Ordered Field Axioms, and Algebraic Manipulation',
      question: 'Which algebraic and order axioms govern arithmetic in N, Z, Q, and R?',
      prerequisites: ['L113-propositional-logic-inference'],
      durationMinutes: 50,
      reference: MIT_MATH_CS,
      formula: {
        name: 'Triangle inequality on an ordered field',
        expression: String.raw`|a + b| \le |a| + |b|, \qquad ||a| - |b|| \le |a - b|`,
        context: 'Follows directly from the ordered field axioms for all a, b in Q or R'
      },
      extraFormulas: [
        {
          formulaName: 'Finite geometric sum',
          expression: String.raw`\sum_{k=0}^{n} r^k = \frac{1 - r^{n+1}}{1 - r} \qquad (r \ne 1)`,
          source: MIT_MATH_CS.title,
          theoremOrEquation: 'Chapter 13: Sums and Asymptotics'
        }
      ],
      overview:
        'Every algebraic manipulation—expanding squares, cancelling nonzero factors, splitting sums, and bounding inequalities—rests on the axioms of an ordered field. Naming these axioms prevents silent division by zero, sign errors when multiplying inequalities, and invalid index shifts.',
      theory: String.raw`### From counting numbers to ordered fields

We distinguish four nested standard number systems: the natural numbers $\mathbb{N} = \{0, 1, 2, \dots\}$, the integers $\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$, the rational numbers $\mathbb{Q} = \{a/b : a, b \in \mathbb{Z}, b \ne 0\}$, and the real numbers $\mathbb{R}$. Whereas $\mathbb{N}$ lacks additive inverses and $\mathbb{Z}$ lacks multiplicative inverses for elements other than $\pm 1$, both $\mathbb{Q}$ and $\mathbb{R}$ satisfy all axioms of an ordered field.

:::definition Ordered Field Axioms and Absolute Value

A **field** $(\mathbb{F}, +, \cdot, 0, 1)$ is a set $\mathbb{F}$ with distinct elements $0 \ne 1$ and binary operations $+, \cdot$ satisfying:
- **Addition laws:** associativity, commutativity, identity $a + 0 = a$, and additive inverses $a + (-a) = 0$.
- **Multiplication laws:** associativity, commutativity, identity $a \cdot 1 = a$, and multiplicative inverses $a \cdot a^{-1} = 1$ for every $a \ne 0$.
- **Distributivity:** $a(b + c) = ab + ac$ for all $a, b, c \in \mathbb{F}$.

An **ordered field** additionally carries a total order $\le$ compatible with arithmetic:
1. For all $a, b, c$, if $a \le b$ then $a + c \le b + c$.
2. For all $a, b$ and $c \ge 0$, if $a \le b$ then $ac \le bc$.

The **absolute value** is $|a| = a$ if $a \ge 0$ and $|a| = -a$ if $a < 0$.

:::

Notice how strict algebraic identities (such as cancellation, $a \cdot 0 = 0$, and sign flips under negation) are *theorems* derived from these axioms rather than arbitrary memorized tricks.

:::lemma Arithmetic Sign Laws and Cancellation

In any field $\mathbb{F}$ (and any ordered field for inequality parts):

1. **Zero absorption:** $a \cdot 0 = 0$ for every $a \in \mathbb{F}$.
2. **Negation sign rules:** $(-1) \cdot a = -a$, $(-a)b = -(ab)$, and $(-a)(-b) = ab$.
3. **Zero-product property:** $ab = 0 \implies (a = 0 \lor b = 0)$.
4. **Order reversal under negatives:** In an ordered field, $a \le b \iff -b \le -a$, and $a^2 \ge 0$ for all $a$, with $1 > 0$.

:::proof

1. By the additive identity and distributivity, $a \cdot 0 = a(0 + 0) = a \cdot 0 + a \cdot 0$. Adding $-(a \cdot 0)$ to both sides gives $0 = a \cdot 0$.
2. Using $1 + (-1) = 0$ and part 1, $a + (-1)a = 1\cdot a + (-1)a = (1 + (-1))a = 0 \cdot a = 0$. By uniqueness of the additive inverse of $a$ (adding $-a$ to both sides), $(-1)a = -a$. Then $(-a)b = ((-1)a)b = (-1)(ab) = -(ab)$, and $(-a)(-b) = -(a(-b)) = -(-(ab)) = ab$.
3. Suppose $ab = 0$. By L113 (Proof by Cases on $a = 0 \lor a \ne 0$): if $a = 0$, the disjunction holds; if $a \ne 0$, then $a^{-1}$ exists, so $b = 1 \cdot b = (a^{-1} a)b = a^{-1}(ab) = a^{-1} \cdot 0 = 0$.
4. Adding $-a - b$ to $a \le b$ gives $-b \le -a$, and adding $a + b$ reverses the step. For squares: if $a \ge 0$, then $a \cdot a \ge 0 \cdot a = 0$; if $a < 0$, then $-a > 0$, so $a^2 = (-a)(-a) \ge 0$. Since $1 \ne 0$ and $1 = 1^2 \ge 0$, we must have $1 > 0$. $\square$

:::

:::

### Inequalities, absolute values, and summation algebra

Real analysis, complexity bounds, and error estimates depend constantly on the triangle inequality and exact manipulation of finite sums $\sum_{k=m}^n a_k$ and products $\prod_{k=m}^n a_k$.

:::theorem Triangle Inequality and Finite Geometric Sum

1. **Triangle and reverse triangle inequalities:** In any ordered field, for all $a, b$,
$$
|a + b| \le |a| + |b| \qquad \text{and} \qquad \bigl||a| - |b|\bigr| \le |a - b|.
$$
2. **Telescoping and geometric sum:** For any $a_0, \dots, a_{n+1} \in \mathbb{F}$, $\sum_{k=0}^n (a_{k+1} - a_k) = a_{n+1} - a_0$. In particular, for any $r \in \mathbb{F} \setminus \{1\}$ and integer $n \ge 0$,
$$
\sum_{k=0}^n r^k = \frac{1 - r^{n+1}}{1 - r}.
$$

:::proof

**1. Triangle inequalities.** For every $x$, $x \le |x|$ and $-x \le |x|$ (check both cases $x \ge 0$ and $x < 0$). Equivalently, $|x| \le M \iff -M \le x \le M$ for $M \ge 0$. Applying this to $a$ and $b$ gives $-|a| \le a \le |a|$ and $-|b| \le b \le |b|$. Adding both inequalities yields $-(|a| + |b|) \le a + b \le |a| + |b|$, which is equivalent to $|a + b| \le |a| + |b|$.

For the reverse inequality, apply the triangle inequality to $a = (a - b) + b$ to obtain $|a| \le |a - b| + |b|$, hence $|a| - |b| \le |a - b|$. Swapping $a$ and $b$ gives $|b| - |a| \le |b - a| = |a - b|$, so $-(|a| - |b|) \le |a - b|$. Combining both bounds gives $||a| - |b|| \le |a - b|$.

**2. Telescoping and geometric sum.** Writing out $\sum_{k=0}^n (a_{k+1} - a_k)$ pairs every intermediate $+a_j$ ($1 \le j \le n$) with $-a_j$, leaving $-a_0 + a_{n+1}$. Multiply $S_n = \sum_{k=0}^n r^k$ by $(1 - r)$ using distributivity:
$$
(1 - r)\sum_{k=0}^n r^k = \sum_{k=0}^n (r^k - r^{k+1}) = -(r^{n+1} - r^0) = 1 - r^{n+1}.
$$
Since $r \ne 1$, $(1 - r) \ne 0$ has a multiplicative inverse, and dividing yields $S_n = (1 - r^{n+1})/(1 - r)$. $\square$

:::

:::`,
      example: String.raw`### Bounding an algebraic error and summing a power series

Suppose two real approximations satisfy $|x - 2| \le \varepsilon$ and $|y - 3| \le \varepsilon$ with $0 \le \varepsilon \le 1$. To bound $|xy - 6|$, insert and subtract $2y$:
$$
|xy - 6| = |(x - 2)y + 2(y - 3)| \le |x - 2|\,|y| + 2|y - 3|.
$$
By the triangle inequality, $|y| = |(y - 3) + 3| \le |y - 3| + 3 \le \varepsilon + 3 \le 4$. Thus
$$
|xy - 6| \le 4\varepsilon + 2\varepsilon = 6\varepsilon,
$$
showing rigorously how input error propagates through multiplication without guessing. Similarly, for $r = 1/3$ and $n = 4$,
$$
\sum_{k=0}^4 \left(\frac{1}{3}\right)^k = \frac{1 - (1/3)^5}{1 - 1/3} = \frac{242/243}{2/3} = \frac{121}{81}.
$$`,
      exercise: String.raw`**Exercise 1 — Proving Quadratic Factoring and AM–GM from Ordered Field Axioms.**
Prove from the ordered field axioms that for all $x, y \in \mathbb{R}$,
$$
x y \le \frac{x^2 + y^2}{2} \qquad \text{and} \qquad x^2 - y^2 = (x - y)(x + y).
$$
Determine exactly when equality holds in the inequality.

:::hint
Expand $(x - y)^2$ using distributivity and apply the lemma $a^2 \ge 0$ for all $a \in \mathbb{R}$.
:::

:::solution
**Formal Proof.**
1. By distributivity and commutativity in a field,
$$
(x - y)(x + y) = x(x + y) + (-y)(x + y) = x^2 + xy - yx - y^2 = x^2 - y^2.
$$
2. Expanding $(x - y)^2 = (x - y)(x - y)$ yields $x^2 - 2xy + y^2$. By the lemma proved in theory, $a^2 \ge 0$ for every $a \in \mathbb{R}$; setting $a = x - y$ gives
$$
x^2 - 2xy + y^2 = (x - y)^2 \ge 0.
$$
3. Adding $2xy$ to both sides gives $x^2 + y^2 \ge 2xy$. Since $1 > 0$, $2 = 1 + 1 > 0$, so $2^{-1} > 0$; multiplying both sides by $1/2$ preserves the inequality and yields $xy \le (x^2 + y^2)/2$.
4. Equality holds iff $(x - y)^2 = 0$. By the zero-product property, $(x - y)(x - y) = 0 \iff x - y = 0 \iff x = y$. $\square$
:::

**Exercise 2 — Sum Reindexing and Arithmetic Sum.**
Using only commutativity, associativity, and reindexing $j = n + 1 - k$, prove the exact closed form $\sum_{k=1}^n k = \frac{n(n+1)}{2}$ for every integer $n \ge 1$.

:::hint
Add $S = \sum_{k=1}^n k$ to itself with the second copy reversed ($j = n + 1 - k$), and combine corresponding terms.
:::

:::solution
**Formal Proof.**
Let $S = \sum_{k=1}^n k$. Reindexing by $j = n + 1 - k$ maps $\{1, 2, \dots, n\}$ bijectively onto itself, so
$$
S = \sum_{j=1}^n (n + 1 - j) = \sum_{k=1}^n (n + 1 - k).
$$
Adding the two expressions term by term using associativity and commutativity of addition gives
$$
2S = \sum_{k=1}^n k + \sum_{k=1}^n (n + 1 - k) = \sum_{k=1}^n \bigl(k + (n + 1 - k)\bigr) = \sum_{k=1}^n (n + 1) = n(n + 1).
$$
Multiplying by $2^{-1}$ gives $S = \frac{n(n+1)}{2}$. $\square$
:::

**Exercise 3 — Strictly Positive Product Bound via Triangle Inequality.**
Suppose $a, b \in \mathbb{R}$ satisfy $|a - a_0| < \delta$ and $a_0 \ne 0$. Choose $\delta = |a_0|/2$ and prove formally that $|a| > |a_0|/2 > 0$ (hence $a \ne 0$ and $|a|^{-1} < 2/|a_0|$).

:::hint
Apply the reverse triangle inequality $||a_0| - |a|| \le |a_0 - a|$.
:::

:::solution
**Formal Proof.**
By the reverse triangle inequality, $|a_0| - |a| \le ||a_0| - |a|| \le |a_0 - a| = |a - a_0|$. Using the hypothesis $|a - a_0| < |a_0|/2$, we obtain
$$
|a_0| - |a| < \frac{|a_0|}{2}.
$$
Adding $|a| - |a_0|/2$ to both sides yields $|a_0|/2 < |a|$. Because $a_0 \ne 0$, $|a_0| > 0$, so $|a| > |a_0|/2 > 0$, which forces $a \ne 0$. Multiplying $|a| > |a_0|/2$ by the positive number $(|a| \cdot |a_0|/2)^{-1}$ preserves the strict inequality and gives $|a|^{-1} < 2/|a_0|$. $\square$
:::`,
      reflectionPrompts: [
        'Where does a division step like cancelling x from ax = bx silently assume x != 0?',
        'Why does multiplying an inequality by c require knowing the sign of c?'
      ]
    },
    {
      id: 'L115-elementary-functions-algebra',
      title: 'Elementary Functions: Polynomials, Exponentials, Logarithms, and Trigonometry',
      question:
        'Why do exponent rules, logarithm identities, and trigonometric angle formulas all follow from structural laws?',
      prerequisites: ['L114-number-systems-arithmetic-axioms'],
      durationMinutes: 55,
      reference: MIT_MATH_CS,
      formula: {
        name: 'Exponential, logarithmic, and Pythagorean laws',
        expression: String.raw`a^{x+y} = a^x a^y,\qquad \log_b(xy) = \log_b x + \log_b y,\qquad \cos^2\theta + \sin^2\theta = 1`,
        context: 'Core identities for bases a, b > 0 (b != 1), x, y > 0, and real angle theta'
      },
      extraFormulas: [
        {
          formulaName: 'Trigonometric angle-addition formulas',
          expression: String.raw`\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta,\qquad \sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta`,
          source: 'Euclidean Rotation Composition',
          theoremOrEquation: 'Composition of 2D planar rotations by angles alpha and beta'
        }
      ],
      overview:
        'Polynomials, exponentials, logarithms, and trigonometric functions form the working vocabulary of calculus, complexity asymptotics, probability bounds, and harmonic oscillations. Deriving their identities from structural rules turns dozens of formulas into a few transparent mechanisms.',
      theory: String.raw`### Polynomials, exponents, and logarithms

A polynomial $p(x) = \sum_{k=0}^d c_k x^k$ with $c_d \ne 0$ has degree $d$. For $a > 0$ and integers $m, n$ ($n \ge 1$), powers satisfy $a^0 = 1$, $a^{-m} = (a^m)^{-1}$, and $a^{m/n} = (a^m)^{1/n}$, extending continuously to all $x \in \mathbb{R}$.

:::definition Exponential and Logarithmic Functions

Fix a base $b > 0$ with $b \ne 1$. The **exponential function** $x \mapsto b^x$ maps $\mathbb{R} \to (0, \infty)$ strictly monotonically (increasing when $b > 1$, decreasing when $0 < b < 1$) and satisfies the functional law $b^{x+y} = b^x b^y$ and $b^0 = 1$.

Its **logarithm** $\log_b : (0, \infty) \to \mathbb{R}$ is the unique inverse function satisfying

$$
\log_b(b^x) = x \quad (\forall x \in \mathbb{R}) \qquad \text{and} \qquad b^{\log_b u} = u \quad (\forall u > 0).
$$

We write $\ln u = \log_e u$ for the natural base $e \approx 2.71828$ and $\log_2 u$ for base $2$.

:::

Every algebraic rule for logarithms follows immediately from $b^{x+y} = b^x b^y$ and injectivity of $x \mapsto b^x$.

:::lemma Laws of Logarithms and Change of Base

Let $b, c > 0$ with $b \ne 1, c \ne 1$, and let $u, v > 0$ and $p \in \mathbb{R}$. Then:
1. **Product rule:** $\log_b(uv) = \log_b u + \log_b v$.
2. **Power rule:** $\log_b(u^p) = p \log_b u$.
3. **Change of base:** $\log_b u = \frac{\log_c u}{\log_c b}$.

:::proof

Let $x = \log_b u$ and $y = \log_b v$, so $b^x = u$ and $b^y = v$.
1. Multiplying gives $uv = b^x b^y = b^{x+y}$. Applying $\log_b$ to both sides yields $\log_b(uv) = \log_b(b^{x+y}) = x + y = \log_b u + \log_b v$.
2. Raising $u = b^x$ to the $p$-th power gives $u^p = (b^x)^p = b^{px}$. Applying $\log_b$ yields $\log_b(u^p) = px = p \log_b u$.
3. Let $t = \log_b u$, so $b^t = u$. Taking $\log_c$ of both sides and applying part 2 gives $\log_c u = \log_c(b^t) = t \log_c b$. Since $b \ne 1$, $\log_c b \ne 0$, so dividing yields $t = \log_c u / \log_c b$. $\square$

:::

:::

### Unit-circle trigonometry and rotation matrices

On the Cartesian plane $\mathbb{R}^2$, an angle $\theta \in \mathbb{R}$ measured counterclockwise from $(1, 0)$ along the unit circle $x^2 + y^2 = 1$ defines $(\cos\theta, \sin\theta)$. Rotating any point $(x, y)$ by $\theta$ is a linear transformation represented by the $2 \times 2$ rotation matrix

$$
R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}.
$$

:::theorem Unit-Circle Identities and Angle Addition

For all real angles $\theta, \alpha, \beta \in \mathbb{R}$:

1. **Pythagorean identity:** $\cos^2\theta + \sin^2\theta = 1$, and $|\cos\theta| \le 1$, $|\sin\theta| \le 1$.
2. **Parity and period:** $\cos(-\theta) = \cos\theta$, $\sin(-\theta) = -\sin\theta$, and both are $2\pi$-periodic.
3. **Angle-addition formulas:**
$$
\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta, \qquad \sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta.
$$

:::proof

1. By definition, $(\cos\theta, \sin\theta)$ lies on the unit circle $x^2 + y^2 = 1$, giving $\cos^2\theta + \sin^2\theta = 1$. Since squares are nonnegative, $\cos^2\theta = 1 - \sin^2\theta \le 1$, forcing $|\cos\theta| \le 1$, and likewise $|\sin\theta| \le 1$.
2. Reflecting across the horizontal axis reverses signed arc angle $\theta \mapsto -\theta$ and sends $(x, y) \mapsto (x, -y)$, giving $\cos(-\theta) = \cos\theta$ and $\sin(-\theta) = -\sin\theta$. Adding $2\pi$ traverses one full circumference, returning to the same point on the circle.
3. Rotating $(1, 0)$ first by $\beta$ sends it to $(\cos\beta, \sin\beta)$; subsequently rotating by $\alpha$ must yield $(\cos(\alpha + \beta), \sin(\alpha + \beta))$. Geometrically, the rotated orthogonal basis vectors $(1, 0)$ and $(0, 1)$ under $R(\alpha)$ are $(\cos\alpha, \sin\alpha)$ and $(-\sin\alpha, \cos\alpha)$. By linearity of planar rotation,
$$
\begin{pmatrix} \cos(\alpha+\beta) \\ \sin(\alpha+\beta) \end{pmatrix} = \cos\beta \begin{pmatrix} \cos\alpha \\ \sin\alpha \end{pmatrix} + \sin\beta \begin{pmatrix} -\sin\alpha \\ \cos\alpha \end{pmatrix} = \begin{pmatrix} \cos\alpha\cos\beta - \sin\alpha\sin\beta \\ \sin\alpha\cos\beta + \cos\alpha\sin\beta \end{pmatrix}.
$$
Equating coordinates yields both formulas. $\square$

:::

:::`,
      example: String.raw`### Double-angle formulas and logarithmic scaling

Setting $\alpha = \beta = \theta$ in the angle-addition theorem yields
$$
\cos(2\theta) = \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1, \qquad \sin(2\theta) = 2\sin\theta\cos\theta.
$$
For instance, at $\theta = \pi/8$, $2\cos^2(\pi/8) - 1 = \cos(\pi/4) = \sqrt{2}/2$, giving $\cos(\pi/8) = \sqrt{\frac{1 + \sqrt{2}/2}{2}}$. For logarithms, evaluating $\log_8(32)$ via base $2$ change-of-base avoids guessing:
$$
\log_8(32) = \frac{\log_2(32)}{\log_2(8)} = \frac{5}{3}.
$$`,
      exercise: String.raw`**Exercise 1 — Proving Log Quotient, Reciprocal, and Base-Exchange Laws.**
For bases $a, b > 0$ ($a, b \ne 1$) and positive reals $u, v > 0$, prove formally from the exponential/logarithmic inverse axioms that:
1. $\log_b(u/v) = \log_b u - \log_b v$.
2. $(\log_a b)(\log_b a) = 1$.

:::hint
Write $u/v = u \cdot v^{-1}$ and apply the product and power rules; for part 2, set $c = a$ in the change-of-base formula.
:::

:::solution
**Formal Proof.**
1. Since $v > 0$, $v^{-1} > 0$, so by the product and power rules (with $p = -1$),
$$
\log_b\left(\frac{u}{v}\right) = \log_b(u \cdot v^{-1}) = \log_b u + \log_b(v^{-1}) = \log_b u - \log_b v.
$$
2. Apply change of base with $c = a$ to $\log_b a$:
$$
\log_b a = \frac{\log_a a}{\log_a b} = \frac{1}{\log_a b},
$$
since $a^1 = a \implies \log_a a = 1$. Because $b \ne 1$, $\log_a b \ne 0$, and multiplying both sides by $\log_a b$ gives $(\log_a b)(\log_b a) = 1$. $\square$
:::

**Exercise 2 — Deriving Half-Angle and Tangent Identities.**
Using the angle-addition theorem and Pythagorean identity, prove formally that for all $\theta \in \mathbb{R}$:
1. $\sin^2\theta = \frac{1 - \cos(2\theta)}{2}$.
2. Whenever $\cos\alpha \ne 0$, $\cos\beta \ne 0$, and $\cos(\alpha+\beta) \ne 0$,
$$
\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}, \qquad \text{where } \tan\theta = \frac{\sin\theta}{\cos\theta}.
$$

:::hint
Set $\alpha = \beta = \theta$ in $\cos(\alpha+\beta)$ and eliminate $\cos^2\theta$ using $\cos^2\theta = 1 - \sin^2\theta$. For part 2, divide numerator and denominator of $\sin(\alpha+\beta)/\cos(\alpha+\beta)$ by $\cos\alpha\cos\beta$.
:::

:::solution
**Formal Proof.**
1. From $\cos(2\theta) = \cos(\theta + \theta) = \cos^2\theta - \sin^2\theta$ and $\cos^2\theta = 1 - \sin^2\theta$, substitution gives
$$
\cos(2\theta) = (1 - \sin^2\theta) - \sin^2\theta = 1 - 2\sin^2\theta.
$$
Rearranging and dividing by $2$ yields $\sin^2\theta = \frac{1 - \cos(2\theta)}{2}$.
2. Since $\cos\alpha\cos\beta \ne 0$, divide both numerator and denominator of $\tan(\alpha + \beta) = \frac{\sin(\alpha+\beta)}{\cos(\alpha+\beta)}$ by $\cos\alpha\cos\beta$:
$$
\tan(\alpha+\beta) = \frac{\sin\alpha\cos\beta + \cos\alpha\sin\beta}{\cos\alpha\cos\beta - \sin\alpha\sin\beta} = \frac{\frac{\sin\alpha}{\cos\alpha} + \frac{\sin\beta}{\cos\beta}}{1 - \frac{\sin\alpha}{\cos\alpha}\frac{\sin\beta}{\cos\beta}} = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}. \quad \square
$$
:::

**Exercise 3 — Factor Theorem for Polynomials over a Field.**
Let $p(x) = \sum_{k=0}^d c_k x^k$ be a polynomial with real coefficients. Using the algebraic identity $x^k - r^k = (x - r)\sum_{j=0}^{k-1} x^j r^{k-1-j}$ (for $k \ge 1$), prove that $p(r) = 0$ if and only if $p(x) = (x - r)q(x)$ for some polynomial $q(x)$ of degree at most $d - 1$.

:::hint
Compute $p(x) - p(r) = \sum_{k=1}^d c_k (x^k - r^k)$ and factor out $(x - r)$ from every summand.
:::

:::solution
**Formal Proof.**
($\Leftarrow$) If $p(x) = (x - r)q(x)$, substituting $x = r$ gives $p(r) = (r - r)q(r) = 0$.

($\Rightarrow$) Conversely, assume $p(r) = 0$. First verify for each integer $k \ge 1$ that
$$
(x - r)\sum_{j=0}^{k-1} x^j r^{k-1-j} = \sum_{j=0}^{k-1} x^{j+1} r^{k-1-j} - \sum_{j=0}^{k-1} x^j r^{k-j} = x^k - r^k
$$
by telescoping. Therefore,
$$
p(x) = p(x) - p(r) = \sum_{k=1}^d c_k (x^k - r^k) = (x - r) \underbrace{\sum_{k=1}^d c_k \sum_{j=0}^{k-1} x^j r^{k-1-j}}_{q(x)},
$$
where the constant term $c_0 - c_0 = 0$ cancelled and each inner sum in $q(x)$ has degree $k - 1 \le d - 1$. $\square$
:::`,
      reflectionPrompts: [
        'How does a single rotation-composition matrix equation encode both cos(a+b) and sin(a+b) simultaneously?',
        'Why can logarithms only invert exponentials when the base b satisfies b > 0 and b != 1?'
      ]
    },
    {
      id: 'L116-relations-equivalence-orders',
      title: 'Binary Relations, Equivalence Classes, and Partial Orders',
      question:
        'When does a relation partition a set into quotient classes versus organize it into a hierarchy?',
      prerequisites: ['L114-number-systems-arithmetic-axioms'],
      durationMinutes: 50,
      reference: BOOK_OF_PROOF,
      formula: {
        name: 'Equivalence relation and partition bijection',
        expression: String.raw`a \sim b \iff [a]_\sim = [b]_\sim, \qquad A = \bigsqcup_{[a]\in A/\sim} [a]_\sim`,
        context: 'Every equivalence relation induces a unique disjoint partition into equivalence classes'
      },
      extraFormulas: [
        {
          formulaName: 'Partial order axioms',
          expression: String.raw`(a \preceq a) \;\land\; ((a \preceq b \land b \preceq a) \Rightarrow a = b) \;\land\; ((a \preceq b \land b \preceq c) \Rightarrow a \preceq c)`,
          source: MIT_MATH_CS.title,
          theoremOrEquation: 'Chapter 9: Directed Graphs and Partial Orders'
        }
      ],
      softLinks: [
        {
          targetId: 'L02-groups-modular-arithmetic',
          relationship: 'Modular congruence: residue classes modulo n form the quotient set Z/nZ.'
        },
        {
          targetId: 'L110-isomorphisms-quotient-groups',
          relationship:
            'Algebraic quotient: cosets of a normal subgroup partition a group into an induced group.'
        }
      ],
      overview:
        'Modular arithmetic, quotient groups, graph components, and big-O comparisons all rely on binary relations. Splitting relations into equivalence relations (symmetric, grouping identical items) and partial orders (antisymmetric, ordering dependencies) exposes the exact axioms behind partitions and hierarchies.',
      theory: String.raw`### Binary relations and their fundamental properties

A binary relation generalizes functions by allowing an input to relate to zero, one, or many outputs.

:::definition Binary Relation, Equivalence Relation, and Partial Order

A **binary relation** $R$ on a set $A$ is a subset $R \subseteq A \times A$; we write $a \, R \, b$ for $(a, b) \in R$. We classify $R$ by four structural properties across all $a, b, c \in A$:

1. **Reflexive:** $a \, R \, a$.
2. **Symmetric:** $a \, R \, b \implies b \, R \, a$.
3. **Antisymmetric:** $(a \, R \, b \land b \, R \, a) \implies a = b$.
4. **Transitive:** $(a \, R \, b \land b \, R \, c) \implies a \, R \, c$.

A relation $\sim$ that is reflexive, symmetric, and transitive is an **equivalence relation**. For $a \in A$, its **equivalence class** is $[a]_\sim = \{x \in A : x \sim a\}$, and the **quotient set** is $A/{\sim} = \{[a]_\sim : a \in A\}$.

A relation $\preceq$ that is reflexive, antisymmetric, and transitive is a **partial order** (making $(A, \preceq)$ a **poset**); it is a **total order** if in addition $a \preceq b$ or $b \preceq a$ for all $a, b \in A$.

:::

Notice that symmetry and antisymmetry are not logical opposites: the equality relation $=$ is both symmetric and antisymmetric, whereas a general relation can fail both.

### Equivalence classes and partitions

A **partition** of $A$ is a family $\mathcal{P}$ of nonempty subsets of $A$ that are pairwise disjoint ($X \ne Y \implies X \cap Y = \varnothing$) and whose union is all of $A$.

:::lemma Equivalence Class Dichotomy

Let $\sim$ be an equivalence relation on $A$. For any $a, b \in A$:
1. $a \in [a]_\sim$, so every equivalence class is nonempty.
2. The following three statements are equivalent: (i) $a \sim b$, (ii) $[a]_\sim = [b]_\sim$, and (iii) $[a]_\sim \cap [b]_\sim \ne \varnothing$.

:::proof

1. By reflexivity, $a \sim a$, so $a \in [a]_\sim$.
2. We prove the cyclic implications (i) $\Rightarrow$ (ii) $\Rightarrow$ (iii) $\Rightarrow$ (i):
   - *(i) $\Rightarrow$ (ii):* Assume $a \sim b$. Take any $x \in [a]_\sim$, so $x \sim a$. By transitivity, $x \sim b$, hence $x \in [b]_\sim$. Symmetrically, by symmetry $b \sim a$, so any $y \in [b]_\sim$ satisfies $y \sim b$ and hence $y \sim a$, giving $y \in [a]_\sim$. Thus $[a]_\sim = [b]_\sim$.
   - *(ii) $\Rightarrow$ (iii):* If $[a]_\sim = [b]_\sim$, then by part 1, $a \in [a]_\sim = [a]_\sim \cap [b]_\sim$, so the intersection is nonempty.
   - *(iii) $\Rightarrow$ (i):* Suppose $c \in [a]_\sim \cap [b]_\sim$. Then $c \sim a$ and $c \sim b$. By symmetry on $c \sim a$, $a \sim c$; by transitivity on $a \sim c$ and $c \sim b$, we conclude $a \sim b$. $\square$

:::

:::

The equivalence class dichotomy immediately gives the foundational bridge between equivalence relations and partitions.

:::theorem Fundamental Theorem of Equivalence Relations

For any set $A$, the map sending an equivalence relation $\sim$ to its quotient set $A/{\sim}$ is a bijection between equivalence relations on $A$ and partitions of $A$. Moreover, the canonical projection $\pi : A \to A/{\sim}$ given by $\pi(a) = [a]_\sim$ is surjective, and a function $f : A \to B$ descends to a well-defined map $\bar{f}([a]_\sim) = f(a)$ on $A/{\sim}$ if and only if $a \sim a' \implies f(a) = f(a')$.

:::proof

By the Equivalence Class Dichotomy, every $a \in A$ lies in $[a]_\sim \in A/{\sim}$ (so $\bigcup A/{\sim} = A$ and every class is nonempty), and any two distinct classes $[a]_\sim \ne [b]_\sim$ must satisfy $[a]_\sim \cap [b]_\sim = \varnothing$. Thus $A/{\sim}$ is a partition of $A$.

Conversely, given a partition $\mathcal{P}$, define $a \sim_{\mathcal{P}} b$ iff $a$ and $b$ lie in the same block of $\mathcal{P}$. Reflexivity holds because $\bigcup \mathcal{P} = A$; symmetry holds because "same block" is symmetric; transitivity holds because blocks are pairwise disjoint (if $a, b \in B_1$ and $b, c \in B_2$, then $b \in B_1 \cap B_2 \ne \varnothing$, forcing $B_1 = B_2$). Clearly the classes of $\sim_{\mathcal{P}}$ are the blocks of $\mathcal{P}$, and the partition induced by $\sim$ reconstructs $\sim$ via $a \sim b \iff [a]_\sim = [b]_\sim$, establishing a two-sided inverse between $\mathcal{E}(A)$ and $\mathcal{P}(A)$.

Finally, $\pi(a) = [a]_\sim$ hits every class in $A/{\sim}$, so it is surjective; and $\bar{f}([a]_\sim) = f(a)$ assigns a unique value in $B$ to each class $[a]_\sim$ precisely when every representative $a' \in [a]_\sim$ (i.e., $a' \sim a$) produces the same output $f(a') = f(a)$. $\square$

:::

:::`,
      example: String.raw`### Equivalence via fibers and posets via divisibility

1. **Kernel equivalence of any map $f : A \to B$:** Define $a \sim_f a'$ iff $f(a) = f(a')$. Reflexivity ($f(a)=f(a)$), symmetry, and transitivity hold by properties of equality in $B$. For $f(x) = x^2$ on $\mathbb{Z}$, the equivalence classes are $\{0\}$ and $\{-n, n\}$ for each $n \ge 1$.
2. **Divisibility poset on positive integers:** On $A = \{1, 2, 3, 4, 6, 12\}$, the relation $a \mid b$ is reflexive ($a = 1 \cdot a$), antisymmetric ($a \mid b$ and $b \mid a$ on positive integers forces $a \le b$ and $b \le a$, hence $a = b$), and transitive. It is a **partial** order (not total) because neither $4 \mid 6$ nor $6 \mid 4$ holds.`,
      exercise: String.raw`**Exercise 1 — Proving Equivalence and Finding Quotient Classes.**
On $\mathbb{Z} \times (\mathbb{Z} \setminus \{0\})$, define $(a, b) \sim (c, d)$ if and only if $ad = bc$.
Prove formally that $\sim$ is an equivalence relation, and verify that addition $[(a, b)] + [(c, d)] = [(ad + bc, bd)]$ is well-defined on the quotient set (constructing the rational numbers $\mathbb{Q}$).

:::hint
Check reflexivity, symmetry, and transitivity carefully—remember in transitivity $(a,b)\sim(c,d)$ and $(c,d)\sim(e,f)$ that $c$ could be zero, so handle $c = 0$ and $c \ne 0$ cleanly (or multiply by $d \ne 0$!).
:::

:::solution
**Formal Proof.**
**Part 1 (Equivalence relation).**
- *Reflexive:* For any $(a, b)$, $ab = ba$ by commutativity of integer multiplication, so $(a, b) \sim (a, b)$.
- *Symmetric:* If $(a, b) \sim (c, d)$, then $ad = bc$, hence $cb = da$, so $(c, d) \sim (a, b)$.
- *Transitive:* Suppose $(a, b) \sim (c, d)$ and $(c, d) \sim (e, f)$, with $b, d, f \ne 0$. Thus $ad = bc$ and $cf = de$. Multiply $ad = bc$ by $f$ and substitute $cf = de$:
$$
adf = bcf = bde.
$$
Since $d \ne 0$ in the integer domain $\mathbb{Z}$, cancellation yields $af = be$, hence $(a, b) \sim (e, f)$.

**Part 2 (Well-definedness of addition).** Suppose $(a, b) \sim (a', b')$ (so $ab' = a'b$) and $(c, d) \sim (c', d')$ (so $cd' = c'd$). First note $bd \ne 0$ and $b'd' \ne 0$ by the zero-product property. Now verify $(ad + bc)(b'd') = (a'd' + b'c')(bd)$:
$$
(ad + bc)(b'd') = (ab')dd' + bb'(cd') = (a'b)dd' + bb'(c'd) = (a'd' + b'c')(bd).
$$
Hence $(ad + bc, bd) \sim (a'd' + b'c', b'd')$, proving addition is independent of class representatives. $\square$
:::

**Exercise 2 — Spot the Broken Transitivity Proof.**
Consider the famous "proof" that *any* symmetric and transitive relation $R$ on $A$ must be reflexive: "Take any $a \in A$. Pick $b$ with $a \, R \, b$. By symmetry, $b \, R \, a$. By transitivity on $a \, R \, b$ and $b \, R \, a$, we get $a \, R \, a$."
Identify the exact false step and construct an explicit counterexample on $A = \{1, 2\}$.

:::hint
What premise is missing when the argument says "Pick $b$ with $a \, R \, b$"?
:::

:::solution
**Formal Proof and Counterexample.**
The hidden existential jump is assuming that for every $a \in A$ there *exists* at least one $b \in A$ with $a \, R \, b$. When $a$ is related to nothing at all, that step fails vacuously.

**Counterexample:** Let $A = \{1, 2\}$ and $R = \{(1, 1)\}$.
- *Symmetric:* The only pair in $R$ is $(1, 1)$, and its reversal $(1, 1)$ is in $R$.
- *Transitive:* The only composable pair is $(1, 1)$ and $(1, 1)$, yielding $(1, 1) \in R$.
- *Not reflexive:* $(2, 2) \notin R$. Thus symmetry and transitivity do not imply reflexivity. $\square$
:::

**Exercise 3 — Antisymmetry and Maximal Elements in Posets.**
Let $(A, \preceq)$ be a finite nonempty poset. Prove formally that $A$ possesses at least one maximal element (an element $m \in A$ such that no $x \in A \setminus \{m\}$ satisfies $m \preceq x$). Show by example on $A = \mathbb{N}$ why finiteness is required.

:::hint
Start at any $a_0 \in A$; if $a_0$ is not maximal, choose $a_1 \succ a_0$ (meaning $a_0 \preceq a_1$ and $a_0 \ne a_1$). Show via antisymmetry and transitivity that all elements in such a chain must be distinct!
:::

:::solution
**Formal Proof.**
Suppose for contradiction that a finite nonempty poset $(A, \preceq)$ has no maximal element. Pick any $a_0 \in A$ (exists since $A \ne \varnothing$). Because $a_k$ is not maximal, for every $k \ge 0$ there exists $a_{k+1} \in A$ such that $a_k \preceq a_{k+1}$ and $a_k \ne a_{k+1}$.

We claim all terms in the sequence $a_0, a_1, a_2, \dots$ are pairwise distinct: indeed, if $i < j$, repeated transitivity gives $a_i \preceq a_{i+1} \preceq a_j$. If we had $a_i = a_j$, then $a_{i+1} \preceq a_j = a_i$ together with $a_i \preceq a_{i+1}$ would force $a_i = a_{i+1}$ by antisymmetry, contradicting $a_i \ne a_{i+1}$. Thus $\{a_0, a_1, \dots, a_{|A|}\}$ is a subset of $A$ with $|A| + 1$ distinct elements, impossible. Therefore $A$ has a maximal element.

**Necessity of finiteness:** On $(\mathbb{N}, \le)$, for every $n \in \mathbb{N}$ we have $n < n + 1$, so $\mathbb{N}$ has no maximal element. $\square$
:::`,
      reflectionPrompts: [
        'Why does defining an operation on equivalence classes always require proving well-definedness (independence of representatives)?',
        'What breaks if we omit antisymmetry from a partial order (making it a preorder instead)?'
      ]
    }
  ]
);
