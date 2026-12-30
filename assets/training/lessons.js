// Static course material. Math is typeset by the same KaTeX renderer as Records.
window.ProbabilityReadings = [
  // Week 1
  {
    lead:String.raw`You see a sensor reading \(X\) and want to predict a hidden quantity \(Y\). What exactly must a prediction get right on every group of observations? Start with a die, then remove the finite partition one assumption at a time.`,
    sections:[
      {title:"The information you have", html:String.raw`
<p>Roll a fair die. Write \(Y\) for the number on its upper face and \(X=1_{\{Y\text{ even}\}}\) for the sensor. Before seeing the sensor, a constant prediction has to work across six outcomes. After seeing it you may use two different numbers, one on each of the two cells.</p>
<p>The events you can recognize from the reading form the σ-algebra \(\mathcal G=\sigma(X)\). It contains the empty set, the whole sample space, the odd cell and the even cell. A σ-algebra is closed under complements and countable unions. Saying that \(Z\) is \(\mathcal G\)-measurable means that you can decide whether \(Z\le t\) for each real threshold \(t\) from that information. Here this forces \(Z\) to be constant on each cell. For real \(X\) in general, such a \(Z\) can be written as a measurable function of \(X\).</p>
<p>Try a conservation rule. On every cell the total predicted mass must equal the total actual mass. On the odd cell, with prediction \(c\), this says</p>
\[
c\,\frac{3}{6}=\frac{1+3+5}{6}.
\]
<p>Thus \(c=3\). On the even cell the same calculation gives \(4\). Before the sensor is read, the prediction is itself a random variable, \(3+X\). After seeing \(X=1\), you evaluate that function at 1.</p>
`},

      {title:"From cells to a definition", html:String.raw`
<p>For any finite partition and any cell \(C\) of positive probability, conservation gives the value \(E[Y1_C]/P(C)\). If the outcomes in a cell have unequal weights, averaging the distinct numerical values equally will generally fail this test. Summing the cell identities gives conservation on every union of cells.</p>
<p><strong>Definition.</strong> For \(E|Y|&lt;\infty\), a conditional expectation \(m=E[Y\mid\mathcal G]\) is integrable, is \(\mathcal G\)-measurable, and satisfies</p>
\[
E[m1_A]=E[Y1_A]\quad(A\in\mathcal G).
\]
<p>Each requirement has a job. The candidate \(Y\) itself preserves every integral but may use hidden information. The constant \(EY\) uses no hidden information but generally preserves just the overall mean and a few other integrals.</p>
<p><strong>Why it exists.</strong> On the smaller σ-algebra define a finite signed measure by \(A\mapsto E[Y1_A]\). It vanishes on events of probability zero. The Radon–Nikodym theorem gives its density with respect to the restricted probability measure. The defining property of that density is exactly the displayed identity. This is the one existence theorem we take as given.</p>
<p><strong>Why it is unique.</strong> Suppose two candidates \(m,n\) work. Their measurability makes \(A=\{m&gt;n\}\) observable. Subtract the two identities on \(A\) to get \(E[(m-n)1_A]=0\). A nonnegative random variable of mean zero vanishes almost surely, so \(P(A)=0\). Interchanging \(m,n\) rules out the other strict inequality. This explains why one can change a version on a null set.</p>
`},

      {title:"Conditioning on a continuum", html:String.raw`
<p>Let \(X\) be uniform on \([0,1]\). Suppose that given \(X=x\), \(Y\) has density \(2y/x^2\) on \(0&lt;y&lt;x\) for \(x&gt;0\). It integrates to one. Integrating \(y\) against it suggests \(m(x)=2x/3\). How could we verify the answer without dividing by \(P(X=x)=0\)?</p>
<p>For any Borel set \(B\subset[0,1]\), integrate over the triangular support of the joint density.</p>
\[
\begin{aligned}
E[Y1_{\{X\in B\}}]
&amp;=\int_B\int_0^x y\,\frac{2y}{x^2}\,dy\,dx\\
&amp;=\int_B\frac{2x}{3}\,dx\\
&amp;=E[(2X/3)1_{\{X\in B\}}].
\end{aligned}
\]
<p>The events tested here are precisely the events in \(\sigma(X)\). The formula for \(m(0)\) has no effect on any integral. As a numerical check, taking \(B=[0,1]\) gives \(EY=1/3\).</p>
`},

      {title:"How to test a residual", html:String.raw`
<p>Set \(R=Y-m\). The definition says \(E[R1_A]=0\). A squared-error calculation will produce products of \(R\) with predictions, which need not be indicators. The bridge is to approximate the multiplier while keeping its measurability.</p>
<p><strong>Finite sums.</strong> For \(Z=\sum_j c_j1_{A_j}\) with observable \(A_j\), expand \(E[RZ]=\sum_j c_j E[R1_{A_j}]=0\).</p>
<p><strong>Bounded multipliers.</strong> Round a bounded observable \(Z\) down to a grid of width \(1/n\), giving a finite-valued \(Z_n\). Then</p>
\[
|E[RZ]-E[RZ_n]|\le E|R|/n.
\]
<p>So the identity holds for bounded \(Z\). Integrability of \(Y\) has sufficed up to here.</p>
<p><strong>Square-integrable targets.</strong> If \(E[Y^2]&lt;\infty\), take the bounded multiplier \(m1_{\{|m|\le n\}}\). Write \(a_n=E[m^2 1_{\{|m|\le n\}}]\). The bounded case and Cauchy–Schwarz give</p>
\[
a_n=E[Ym1_{\{|m|\le n\}}]\le \|Y\|_2\sqrt{a_n}.
\]
<p>Whether \(a_n=0\) or \(a_n&gt;0\), this gives \(a_n\le E[Y^2]\). Monotone convergence yields \(E[m^2]\le E[Y^2]\). In particular \(R\in L^2\). For an unbounded multiplier \(Z\in L^2(\mathcal G)\), identify the tail error when you truncate \(Z\). Which norm of that tail must tend to zero?</p>
`},

      {title:"What a mean leaves out", html:String.raw`
<p>The tower property follows directly from testing events. If \(\mathcal H\subseteq\mathcal G\), set \(u=E[m\mid\mathcal H]\). For \(A\in\mathcal H\), both conditioning identities apply, giving \(E[u1_A]=E[m1_A]=E[Y1_A]\). Since \(u\) is observable from \(\mathcal H\), uniqueness identifies \(u=E[Y\mid\mathcal H]\).</p>
<p>Now let \(X\) be equally likely to be 1 or 3 and let \(S\) be an independent fair sign. Take \(Y=XS\). At either sensor value the conditional mean is zero. Yet \(P(|Y|&gt;2\mid X)=1_{\{X=3\}}\). A simulator that always returns its exact mean would erase every large excursion. Predicting an indicator is one way to probe the conditional law. Next week we will ask whether even the entire one-step law is enough.</p>
`},

      {title:"Geometry of prediction", html:String.raw`
<p>View a square-integrable random variable as a vector, identifying variables that agree almost surely. The inner product is \(E[UV]\) and the squared distance between two predictions is their mean squared difference. The set of available predictions is a linear subspace because combinations of observable functions are observable.</p>
<p>For a proposed prediction \(p\), try moving it a distance \(t\) in some observable direction \(Z\). Expand before taking expectations.</p>
\[
\begin{aligned}
&amp;E[(Y-p-tZ)^2]\\
&amp;\quad= E[(Y-p)^2]-2tE[(Y-p)Z]\\
&amp;\qquad +t^2 E[Z^2].
\end{aligned}
\]
<p>All products are integrable by Cauchy–Schwarz. If the middle coefficient is nonzero, one choice of sign of a sufficiently small \(t\) must improve the prediction. If it vanishes in every direction, every nontrivial move increases the loss. This turns optimization into a family of orthogonality tests.</p>
<p>Here is a way to complete the approximation argument on paper. Clip a square-integrable \(Z\) at levels \(\pm n\). The squared change is bounded by \(Z^2 1_{\{|Z|&gt;n\}}\), which tends to zero in expectation by domination. Check that multiplying the change by an \(L^2\) residual still makes its expectation vanish. The multiplier need not be uniformly small at every outcome.</p>
`},

      {title:"Blank-page practice", html:String.raw`
<div class="tr-problem"><h5>Exercise 1</h5>
<p>A device reports low or high. The four pairs \((X,Y)\) are \((L,0),(L,4),(H,1),(H,7)\) with probabilities \(1/8,3/8,1/4,1/4\). Find the conditional mean and the mean squared residual in each cell. Verify the overall second moment by recombining the pieces.</p>
<details><summary>Compare your derivation</summary>
<p>Both cells have probability \(1/2\). The conditional weights are \(1/4,3/4\) on low and \(1/2,1/2\) on high. The means are \(3,4\). The low residuals are \(-3,1\), giving \(9/4+3/4=3\). The high residuals are \(-3,3\), giving \(9\).</p>
<p>The residual contribution is \((3+9)/2=6\). The squared fitted values contribute \((9+16)/2=25/2\). Their sum is \(37/2\). Directly, \(E[Y^2]=16(3/8)+1/4+49/4=37/2\). Each within-cell residual has zero mean, which accounts for the missing cross term.</p>
</details></div>
<div class="tr-problem"><h5>Exercise 2</h5>
<p>Return to the triangular density. Keep only the bit \(D=1_{\{X&gt;1/2\}}\). Predict \(Y\) from \(D\). Then predict \(Y^2\) from the full \(X\). What do you miss if you simply square the prediction based on the full \(X\)?</p>
<details><summary>Compare your derivation</summary>
<p>Average \(2X/3\) on the two half intervals using the tower property. The respective means of \(X\) are \(1/4,3/4\), giving predictions \(1/6,1/2\).</p>
<p>Integrating \(2y^3/x^2\) from zero to \(x\) gives \(E[Y^2\mid X=x]=x^2/2\). The square of \(2x/3\) is \(4x^2/9\). The difference \(x^2/18\) is the conditional variance. Explain aloud which information the bit discards and which variation remains even after observing the full \(X\).</p>
</details></div>
`}
    ],
    readings:[
      ["Rick Durrett, Probability: Theory and Examples, §4.1, Conditional expectation","https://sites.math.duke.edu/~rtd/PTE/PTE5_011119.pdf"]
    ]
  },

  // Week 2
  {
    lead:String.raw`Suppose a simulator knows the exact distribution of tomorrow’s observation given today’s. Can it generate a week of observations? We will build a simulator that gets every adjacent pair right and assigns positive probability to impossible paths.`,
    sections:[
      {title:"What the present must contain", html:String.raw`
<p>Write \(X_0,X_1,\ldots\) for a discrete-time process and \(\mathcal F_n=\sigma(X_0,\ldots,X_n)\) for its observed history. A transition kernel \(K(x,B)\) is a probability measure in the destination set \(B\) for each \(x\), and a measurable function of the starting point \(x\) for each \(B\). On a finite space, it is a matrix whose rows are probability vectors.</p>
<p>The time-homogeneous Markov property says that for each measurable \(B\),</p>
\[
P(X_{n+1}\in B\mid\mathcal F_n)=K(X_n,B)
\]
<p>almost surely, with the same kernel at every time. Conditioning both sides again on \(X_n\) recovers the one-step law. The informative direction is the reverse question. Does a law estimated from pairs still work if we supply the whole past?</p>
<p>Week 1 lets us replace indicators by any bounded measurable test function \(f\). Write \(Kf(x)=\int f(y)K(x,dy)\). A model checking only \(f(y)=y\) can miss how the past changes a conditional variance or a tail probability.</p>
`},

      {title:"Why iteration needs a hypothesis", html:String.raw`
<p>For a Markov chain, start inside the tower with the larger history. Then shrink the history one step.</p>
\[
\begin{aligned}
E[f(X_{n+2})\mid\mathcal F_n]
&amp;=E[E[f(X_{n+2})\mid\mathcal F_{n+1}]
            \mid\mathcal F_n]\\
&amp;=E[Kf(X_{n+1})\mid\mathcal F_n]\\
&amp;=K(Kf)(X_n).
\end{aligned}
\]
<p>The first equality uses nested information. The next two use the Markov property, first for \(f\), then for \(Kf\). For indicator functions this is the Chapman–Kolmogorov rule. In finite states, \((K^2)_{ij}=\sum_k K_{ik}K_{kj}\).</p>
<p>A tempting shortcut is to apply the tower property directly through \(\sigma(X_{n+1})\) while conditioning on \(\sigma(X_n)\). Neither σ-algebra generally contains the other. In a model with memory the missing \(X_n\) inside the inner expectation can matter.</p>
`},

      {title:"A four-state counterexample", html:String.raw`
<p>Imagine a clock with four positions. Its hidden state \(S_n\) advances deterministically by one modulo 4. Start uniformly, so every shift of the path has the same distribution. The sensor reports 0 at positions 0 and 1, and 1 at positions 2 and 3. List the possible observed triples by starting position.</p>
\[
\begin{array}{c|ccc}
S_0 &amp; X_0 &amp; X_1 &amp; X_2\\ \hline
0&amp;0&amp;0&amp;1\\
1&amp;0&amp;1&amp;1\\
2&amp;1&amp;1&amp;0\\
3&amp;1&amp;0&amp;0
\end{array}
\]
<p>Each row has probability \(1/4\). Each of the four adjacent pairs occurs once. Consequently the fitted row at either observation is \((1/2,1/2)\). Squaring that matrix leaves it unchanged. But the table gives \(X_2=1-X_0\) with certainty. In particular,</p>
\[
\begin{aligned}
P(X_2=0\mid X_1=0)&amp;=1/2,\\
P(X_2=0\mid X_1=0,X_0=0)&amp;=0.
\end{aligned}
\]
<p>The pair simulator starts uniformly and assigns probability \(1/8\) to 000. The clock can never produce 000. Its observed law is stationary because the starting phase was uniform. Stationarity alone gave us no permission to discard history.</p>
`},

      {title:"When a reduced state works", html:String.raw`
<p>Let a hidden Markov chain have transition matrix \(P\), and group its states into sensor cells. For a source state \(i\) and a destination cell \(D\), calculate \(r_i(D)=\sum_{j\in D}P_{ij}\). Suppose \(r_i(D)\) is the same at all \(i\) inside any given source cell \(C\), for every \(D\). Define this common value to be \(K(C,D)\).</p>
<p>Given an observed history ending at \(C\), the hidden state has some posterior weights \(w_i\) on \(C\). The next-cell probability is</p>
\[
\sum_{i\in C}w_i r_i(D)=K(C,D)\sum_{i\in C}w_i=K(C,D).
\]
<p>The weights can depend on the entire past. They disappear from the answer. This sufficient condition is called strong lumpability. On the clock, positions 0 and 1 disagree completely about the chance of reaching the cell labelled 1. If this test fails, investigate the actual initial distribution and histories before concluding that a particular observed process has memory.</p>
`},

      {title:"A continuous-state diagnostic", html:String.raw`
<p>For a centered stationary Gaussian process normalized to variance one, let \(r_k=E[X_0X_k]\). Gaussian means every finite vector is jointly Gaussian. Form \(U=X_2-r_1 X_1\). Its covariance with \(X_1\) is \(r_1-r_1=0\). The joint Gaussian characteristic function has no mixed covariance term, so it factors into the product of two characteristic functions. Thus \(U\) and \(X_1\) are independent.</p>
<p>It follows that the pair predictor is \(r_1 X_1\), with residual variance \(1-r_1^2\). Could an older observation help? Remove the component of \(X_0\) predictable from \(X_1\), leaving \(V=X_0-r_1X_1\). A nonzero \(E[UV]\) means the one-step residual is correlated with information in the history. By Week 1 a genuine conditional-mean residual would have to be orthogonal to it.</p>
<p>This is a way to reject a proposed state. Passing one covariance check cannot establish the full Markov property. In particular, outside a jointly Gaussian model, uncorrelated residuals can still be dependent.</p>
`},

      {title:"A baseline with fresh noise", html:String.raw`
<p>Build an autoregressive process with \(|a|&lt;1\). Start \(Y_0\sim N(0,1)\), take independent standard normal innovations \(\xi_1,\xi_2,\ldots\) independent of \(Y_0\), and set</p>
\[
Y_{n+1}=aY_n+\sqrt{1-a^2}\,\xi_{n+1}.
\]
<p>The noise scale keeps the variance at \(a^2+(1-a^2)=1\). A linear combination of independent normal variables is normal, so the entire starting law is preserved. Conditional on the past, the new innovation remains independent. The kernel depends only on \(Y_n\), proving the Markov property and, with the invariant start, stationarity.</p>
<p>To get the lag-\(k\) covariance, multiply the recursion for \(Y_{n+k}\) by \(Y_n\) and take expectations. Independence makes the innovation product have zero expectation. This leaves \(C(k)=aC(k-1)\), with \(C(0)=1\), so \(C(k)=a^k\).</p>
<p>When more than one hidden component contributes to a sensor, first propagate each component using its own recursion. Separately, ask what recursion a simulator fitted to the sensor would obey. This distinction will resurface when we study reversibility and long simulations.</p>
`},

      {title:"Blank-page practice", html:String.raw`
<div class="tr-problem"><h5>Exercise 1</h5>
<p>Repair the clock without observing its hidden phase. Record the last two observations as the new state. List all its transitions, and compute the probability of 0011 from a stationary start. Compare with the pair simulator on single observations.</p>
<details><summary>Compare your derivation</summary>
<p>Read consecutive columns of the table to obtain \(00\to01\to11\to10\to00\). Each pair identifies exactly one phase, so the next pair is deterministic. The stationary pair is uniform on those four states. The word 0011 occurs precisely when the initial pair is 00, giving \(1/4\). Four independent fair bits give \(1/16\).</p>
</details></div>
<div class="tr-problem"><h5>Exercise 2</h5>
<p>Let \(X_n=(\xi_n+\xi_{n-1})/\sqrt 2\) for independent standard normal variables indexed by all integers. Find the best one-step predictor given \(X_n\). Would you trust it to generate triples? Exhibit a residual test.</p>
<details><summary>Compare your derivation</summary>
<p>Every \(X_n\) has variance one. The adjacent product has just one shared innovation, so its expectation is \(1/2\). Observations two steps apart share none. Gaussian conditioning gives the predictor \(X_n/2\). Its residual has covariance \(0-(1/2)(1/2)=-1/4\) with \(X_{n-1}\), which violates orthogonality to the past.</p>
<p>The simulator based on this prediction and independent Gaussian noise of variance \(3/4\) has the correct conditional law for a pair. It generates lag-two covariance \(1/4\). Explain the difference by naming the shared innovation that is partially revealed by \(X_{n-1}\).</p>
</details></div>
`}
    ],
    readings:[
      ["Miranda Holmes-Cerfon, Lecture 2 · Markov chains","https://personal.math.ubc.ca/~holmescerfon/teaching/asa22/handout-Lecture2_2022.pdf"],
      ["Dynamical properties of coarse-grained linear SDEs","https://arxiv.org/abs/2302.06535"]
    ]
  },

  // Week 3
  {
    lead:String.raw`Two models agree on the velocity and its derivative at equilibrium. Can one attract and the other repel? To decide what a local approximation preserves, we need to turn a sign on a phase line into an estimate on an entire trajectory.`,
    sections:[
      {title:"What stability promises", html:String.raw`
<p>Consider \(\dot x=f(x,\mu)\) for a fixed real parameter \(\mu\). Assume \(f\) is continuously differentiable in \(x\), so through each initial point there is a unique local solution. An equilibrium \(x_*\) satisfies \(f(x_*,\mu)=0\). By uniqueness a trajectory cannot cross it.</p>
<p><strong>Lyapunov stability</strong> means that for every tolerance \(\epsilon&gt;0\) there is a \(\delta&gt;0\) such that every trajectory starting within \(\delta\) of \(x_*\) stays within \(\epsilon\) for all future time. <strong>Local attraction</strong> means nearby trajectories tend to \(x_*\). Together they give local asymptotic stability.</p>
<p><strong>Local exponential stability</strong> asks for constants \(C,\alpha&gt;0\) and one neighborhood on which</p>
\[
|x(t)-x_*|\le C e^{-\alpha t}|x(0)-x_*|
\]
<p>for every \(t\ge0\). The same constants must work for every starting point in that neighborhood. The equation \(\dot x=0\) separates the first two notions. Every trajectory stays exactly where it began, hence every point is stable and none attracts its neighbors.</p>
`},

      {title:"Proving the derivative test", html:String.raw`
<p>Move the equilibrium to zero by setting \(u=x-x_*\). Differentiability gives \(\dot u=au+r(u)\) with \(a=f_x(x_*,\mu)\) and \(r(u)/u\to0\). The quadratic function \(V(u)=u^2/2\) measures distance while avoiding a derivative of absolute value at zero.</p>
<p>If \(a&lt;0\), take a radius so small that \(|r(u)|\le |a||u|/2\) inside it. Until a trajectory leaves that radius,</p>
\[
\dot V=au^2+ur(u)\le \frac a2 u^2=aV.
\]
<p>Multiply by \(e^{-at}\). The product \(e^{-at}V(t)\) has nonpositive derivative. Therefore \(V(t)\le e^{at}V(0)\). A first exit from the radius would require an increase in \(V\), contradicting this bound. The trajectory stays in the neighborhood and exists for all positive time. Taking square roots gives the rate \(|u(t)|\le e^{at/2}|u(0)|\).</p>
<p>If \(a&gt;0\), use the same radius with the opposite estimate, \(\dot V\ge aV\). A nonzero initial displacement must leave a fixed small neighborhood in finite time, since otherwise the lower bound \(e^{at}V(0)\) would eventually exceed its maximum there. At \(a=0\) the argument has no nonzero linear term to dominate the remainder.</p>
`},

      {title:"Following a parameter", html:String.raw`
<p>For the saddle-node equation \(\dot x=\mu-x^2\), solve the equilibrium equation first. When \(\mu&gt;0\) there are two roots. Evaluate \(f_x=-2x\) on the branches. The negative branch repels and the positive branch attracts. Check this by choosing a test point in each interval.</p>
\[
\begin{array}{c|ccc}
x &amp; x&lt;-\sqrt\mu&amp; |x|&lt;\sqrt\mu &amp; x&gt;\sqrt\mu\\ \hline
\dot x &amp; - &amp; + &amp; -\\
\text{motion} &amp;\leftarrow&amp;\rightarrow&amp;\leftarrow
\end{array}
\]
<p>As \(\mu\downarrow0\), the local linear decay rate on the positive branch is \(2\sqrt\mu\). The time needed for a fixed fractional reduction in a small perturbation grows. A short simulation close to the collision can look nearly stationary even when the initial point is away from equilibrium.</p>
<p>At \(\mu=0\) both arrows point left. Separating variables for \(x_0\ne0\) gives \(1/x(t)=1/x_0+t\). For \(x_0&gt;0\) this tends toward zero in \(x\). For \(x_0&lt;0\) the trajectory moves away and blows up at \(-1/x_0\). Attraction from one side fails the two-sided stability definition. For \(\mu&lt;0\) the velocity is negative everywhere and there are no equilibria.</p>
`},

      {title:"Attraction without an exponential rate", html:String.raw`
<p>Now take \(\dot x=-x|x|\). The velocity derivative vanishes at zero, and the arrows point inward on both sides. Along nonzero trajectories the radius \(s=|x|\) solves \(\dot s=-s^2\). Integrating gives</p>
\[
s(t)=\frac{s(0)}{1+t\,s(0)}.
\]
<p>This proves stability by monotonicity and attraction by taking the limit. For any fixed small \(s(0)&gt;0\) and any positive \(\alpha\), the ratio \(e^{\alpha t}/(1+t\,s(0))\) grows without bound. The exponential estimate fails even if its prefactor is very large.</p>
<p>Changing the velocity to \(+x|x|\) keeps the same derivative at zero and reverses both arrows. The first surviving nonlinear term carries the information the derivative discarded. A plot on one side of zero would also have missed the asymmetry of the saddle-node.</p>
`},

      {title:"From a flow to a map", html:String.raw`
<p>For an iteration \(x_{k+1}=T(x_k)\), a fixed point satisfies \(T(x_*)=x_*\). If \(|T'(x_*)|&lt;1\) and \(T'\) is continuous, choose \(q&lt;1\) bounding \(|T'|\) on a small interval. The mean value theorem gives</p>
\[
|x_{k+1}-x_*|\le q|x_k-x_*|.
\]
<p>The interval is invariant, and iteration gives \(q^k\) decay. A negative multiplier can alternate sides while shrinking. A multiplier of magnitude one calls for a direct nonlinear analysis. For example \(T(x)=-x\) gives a stable period-two motion away from the fixed point. Next week a time step will turn a strictly attracting flow into exactly this map.</p>
`},

      {title:"Sensitivity over a finite horizon", html:String.raw`
<p>The clock in Week 2 showed a discrepancy after two steps. To see how a small modeling error can grow even with a valid state, compare solutions of \(\dot x=f(x)\) and \(\dot y=g(y)\) with the same starting value. Assume both remain in a region where \(|f-g|\le\eta\) and \(f\) is \(L\)-Lipschitz, \(L&gt;0\).</p>
<p>Integrating the two equations, inserting \(f(y)\) and taking absolute values gives</p>
\[
|x(t)-y(t)|\le\int_0^t(L|x(s)-y(s)|+\eta)\,ds.
\]
<p>Call the right side \(B(t)\). Then \(B(0)=0\) and \(B'\le LB+\eta\). Multiply by \(e^{-Lt}\), integrate from zero, and obtain \(|x(t)-y(t)|\le\eta(e^{Lt}-1)/L\). This bound is small for a fixed horizon when \(\eta\) is small. It grows with the horizon.</p>
<p>Try the special case \(f(x)=-x\), \(g(x)=-x+\eta\). The exact difference in magnitude is \(\eta(1-e^{-t})\). Taking absolute values too early erased the damping. Stability information can change a finite-time estimate into a uniform one.</p>
`},

      {title:"Blank-page practice", html:String.raw`
<div class="tr-problem"><h5>Exercise 1</h5>
<p>Draw the equilibrium branches of \(\dot x=\mu x-x^2\). Classify each branch for both signs of \(\mu\), then handle \(\mu=0\) separately. Explain what changes relative to the saddle-node.</p>
<details><summary>Compare your derivation</summary>
<p>Factoring gives \(x=0\) and \(x=\mu\), both present for either sign. The derivatives at those points are \(\mu\) and \(-\mu\). The zero branch attracts for negative \(\mu\) and repels for positive \(\mu\). The other branch does the reverse. At zero the equation is \(\dot x=-x^2\), attracting only from the right. Two branches exchange stability at this transcritical bifurcation. The saddle-node loses both branches on one side.</p>
</details></div>
<div class="tr-problem"><h5>Exercise 2</h5>
<p>Let \(T(x)=x/(1+|x|)\). Find \(T'(0)\), a closed formula for the magnitude after \(k\) steps and the number of iterations needed to halve a nonzero initial distance. Is there a uniform halving time near zero?</p>
<details><summary>Compare your derivation</summary>
<p>The difference quotient at zero is \(1/(1+|x|)\), tending to 1. Taking reciprocals yields \(1/|x_{k+1}|=1/|x_k|+1\). Thus \(|x_k|=|x_0|/(1+k|x_0|)\), and the first halving occurs at \(\lceil1/|x_0|\rceil\). It takes arbitrarily many steps near zero. The invariant interval and convergence are immediate from the formula.</p>
</details></div>
`}
    ],
    readings:[
      ["MIT OpenCourseWare, Nonlinear Dynamics · Lectures 2–5","https://ocw.mit.edu/courses/12-006j-nonlinear-dynamics-chaos-fall-2022/pages/lecture-notes/"],
      ["Russ Tedrake, Lyapunov analysis","https://underactuated.mit.edu/lyapunov.html"]
    ]
  },

  // Week 4
  {
    lead:String.raw`A second-order method can follow a gradient flow more accurately and still leave a larger objective after two gradient evaluations. To see how this happens we will compare three quantities separately, the trajectory error, the energy decrease and the work required.`,
    sections:[
      {title:"Continuous descent", html:String.raw`
<p>Let \(F:\mathbb R^d\to\mathbb R\) be differentiable with an \(L\)-Lipschitz gradient, \(L&gt;0\). Assume the minimum \(F_*\) is attained. Gradient flow follows \(\dot x=-\nabla F(x)\). The chain rule gives</p>
\[
\frac{d}{dt}F(x(t))=-\|\nabla F(x(t))\|^2.
\]
<p>Integration up to time \(T\) bounds the accumulated squared gradient by \(F(x(0))-F_*\). Thus some time in \([0,T]\) has squared gradient no larger than this initial gap divided by \(T\). Small gradient alone may also describe a saddle.</p>
<p>A stronger conclusion follows under the Polyak–Łojasiewicz inequality \(\|\nabla F(x)\|^2\ge 2\mu(F(x)-F_*)\), with \(\mu&gt;0\). Writing \(D(t)=F(x(t))-F_*\), we get \(\dot D\le-2\mu D\). The integrating factor from Week 3 gives \(D(t)\le e^{-2\mu t}D(0)\).</p>
<p>For a positive definite quadratic \(F(x)=x^\top Hx/2\) with symmetric \(H\), expand \(x\) in orthonormal eigenvectors. The squared gradient weights each squared coordinate by \(\lambda_i^2\), and twice the gap weights it by \(\lambda_i\). Taking \(\mu=\lambda_{\min}(H)\) proves the inequality mode by mode.</p>
`},

      {title:"A finite step needs a new estimate", html:String.raw`
<p>Freeze \(x\), take a displacement \(s\), and integrate the derivative of \(F(x+\theta s)\) along the segment. Add and subtract the starting gradient inside the integral.</p>
\[
\begin{aligned}
&amp;F(x+s)-F(x)-\nabla F(x)^\top s\\
&amp;=\int_0^1\!\big(\nabla F(x+\theta s)
-\nabla F(x)\big)^\top s\,d\theta .
\end{aligned}
\]
<p>Cauchy–Schwarz and Lipschitz continuity bound the integrand by \(L\theta\|s\|^2\). Its integral is at most \(L\|s\|^2/2\). With \(s=-h\nabla F(x)\) we obtain</p>
\[
F(x+s)\le F(x)-h(1-Lh/2)\|\nabla F(x)\|^2.
\]
<p>This descent lemma gives a strict decrease away from critical points when \(0&lt;h&lt;2/L\). At \(h=1/L\) the guaranteed coefficient \(h-Lh^2/2\) is maximal. Under the earlier gradient inequality the new gap is then at most \((1-\mu/L)\) times the old one. For quadratics, \(L/\mu\) is the spectral condition number. Slow directions control this guarantee even when the fast ones decay immediately.</p>
`},

      {title:"A two-stage integrator", html:String.raw`
<p>Use the scalar mode \(\dot x=-\lambda x\), \(\lambda&gt;0\), and write \(z=h\lambda\). Its exact one-step multiplier is \(e^{-z}\). Heun’s method takes an Euler prediction \(y\) and then averages the two slopes.</p>
\[
\begin{aligned}
y&amp;=x-h\lambda x=(1-z)x,\\
x^+&amp;=x-\tfrac{h\lambda}{2}(x+y)\\
&amp;=(1-z+z^2/2)x.
\end{aligned}
\]
<p>Call the last multiplier \(R(z)\). Its expansion matches the exponential through the quadratic term, with a one-step error of order \(z^3\) near zero. For this mode the objective ratio is \(R(z)^2\). Since \(R(z)=((z-1)^2+1)/2\), it is always positive. The strict damping condition therefore reduces to \(R(z)&lt;1\), or \(0&lt;z&lt;2\).</p>
<p>At \(z=2\), Heun’s step leaves every point fixed, while the Euler prediction alternates sign with unchanged magnitude. The flow continues to decay. Local order describes a small-step limit. The stability interval answers a separate finite-step question.</p>
`},

      {title:"Spending two gradients", html:String.raw`
<p>Fix \(z=1.8\) over one interval of length \(h\). Heun uses two gradient evaluations. Two explicit Euler steps of length \(h/2\) also use two and cover the same time. Their combined multiplier is \((1-z/2)^2=0.01\). Heun gives \(1-1.8+1.8^2/2=0.82\).</p>
\[
\begin{array}{c|cc}
&amp;x^+/x&amp; F(x^+)/F(x)\\ \hline
\text{Flow}&amp;e^{-1.8}&amp;e^{-3.6}\\
\text{Heun}&amp;0.82&amp;0.6724\\
\text{Two half steps}&amp;0.01&amp;0.0001
\end{array}
\]
<p>At this step size the half steps also give smaller trajectory error. Now try \(z=0.4\). The exact multiplier is about \(0.67032\), Heun gives \(0.68\), and two half steps give \(0.64\). Heun is closer to the trajectory. The half steps yield the smaller objective. A comparison at one step size can obscure which criterion is winning.</p>
`},

      {title:"Designing an algorithm comparison", html:String.raw`
<p>For a symmetric quadratic each eigenmode evolves independently. If an integrator has multiplier \(R(h\lambda_i)\), the worst energy ratio over starting points is \(\max_i |R(h\lambda_i)|^2\). To see this, write the ratio as a weighted average with weights proportional to \(\lambda_i x_i^2\), then start on an eigenvector attaining the maximum.</p>
<p>For \(s\) gradient calls per step and a fixed budget divisible by \(s\), compare the worst ratio raised to the power \(1/s\) per call. Tune the step for each method on the same spectral interval. Include inner solves and rejected steps in a wall-clock comparison. If the objective is nonquadratic, the Hessian and its eigenvectors can change along a stage. The scalar calculation then suggests a test case, while a descent proof needs a bound valid along the actual path.</p>
<p>A useful research question for a higher-order discretization is whether additional stages improve this worst-case contraction per unit work under stated smoothness assumptions. Matching an extra coefficient of the exponential alone leaves that question open.</p>
`},

      {title:"When a stage is implicit", html:String.raw`
<p>An implicit stage uses the unknown next point in a slope evaluation. To see what this buys, introduce a weight \(0\le\theta\le1\) and set</p>
\[
x^+=x-h\lambda[(1-\theta)x+\theta x^+].
\]
<p>Move the unknown terms to the left. The coefficient of \(x^+\) becomes \(1+\theta z\), and the known right side is \([1-(1-\theta)z]x\). For the example \(\theta=2/3\) the multiplier is \((3-z)/(3+2z)\). It vanishes at \(z=3\), changes sign and approaches \(-1/2\) as \(z\to\infty\). Very stiff modes therefore retain a quarter of their energy in this limit.</p>
<p>On a linear equation the average of the endpoint slopes equals the slope at the midpoint. This identity fails for a nonlinear gradient in general. For a nonlinear problem record which stage equation you solve and the tolerance of the solve. If a residual of size \(e\) is left in the scalar stage equation, the produced value differs from the exact stage by \(e/(1+\theta z)\) in magnitude.</p>
`},

      {title:"Blank-page practice", html:String.raw`
<div class="tr-problem"><h5>Exercise 1</h5>
<p>Derive a gradient bound after \(N\) iterations of size \(1/L\) without using the Polyak–Łojasiewicz inequality. What can you certify about the final iterate?</p>
<details><summary>Compare your derivation</summary>
<p>For each \(k\), the finite-step estimate yields \(\|\nabla F(x_k)\|^2\le2L(F(x_k)-F(x_{k+1}))\). Sum from \(0\) to \(N-1\). The right side telescopes and is bounded by \(2L(F(x_0)-F_*)\). Divide by \(N\) to bound the smallest squared gradient among the first \(N\) points by \(2L(F(x_0)-F_*)/N\). Objective values decrease through the final iterate. This averaging argument alone gives no corresponding last-iterate gradient rate.</p>
</details></div>
<div class="tr-problem"><h5>Exercise 2</h5>
<p>Take \(F(x,y)=(x^2+16y^2)/2\) and the update \(u^+=u-hM\nabla F(u)\) with \(M=\operatorname{diag}(1,1/4)\). Identify the effective decay rates. At \(h=1/4\), what is the worst objective ratio? What happens at that same step without \(M\)?</p>
<details><summary>Compare your derivation</summary>
<p>The scaled gradient is \((x,4y)\), so the coordinate multipliers are \(3/4\) and zero. The worst objective ratio is \(9/16\), attained on the first axis. With \(M=I\), the second multiplier is \(1-16/4=-3\), increasing the objective on that axis by a factor of nine. In a larger problem the cost of applying \(M\) belongs in the comparison.</p>
</details></div>
`}
    ],
    readings:[
      ["Explicit Stabilised Gradient Descent for Faster Strongly Convex Optimisation","https://arxiv.org/abs/1805.07199"]
    ]
  },

  // Week 5
  {
    lead:String.raw`A Brownian increment has mean zero. How can noise then change the expected value of an observable at first order in time? Follow a squared increment through three constructions, quadratic variation, Itô’s formula and the generator.`,
    sections:[
      {title:"What survives refinement", html:String.raw`
<p>Standard Brownian motion \(W\) starts at zero, has continuous paths, and has independent increments with \(W_t-W_s\sim N(0,t-s)\) for \(t&gt;s\). Use a filtration \(\mathcal F_s\) describing information up to \(s\), with \(W_s\) observable and future Brownian increments independent of \(\mathcal F_s\).</p>
<p>Split \([0,T]\) into \(n\) equal intervals of length \(h=T/n\). An increment \(\Delta W_i\) has the law \(\sqrt h\,Z\), where \(Z\) is standard normal. From \(EZ^2=1\) and \(EZ^4=3\),</p>
\[
E[(\Delta W_i)^2]=h,\qquad
\operatorname{Var}((\Delta W_i)^2)=2h^2.
\]
<p>By independence the sum of the squares has mean \(T\) and variance \(2nh^2=2T^2/n\). It converges to \(T\) in mean square. In contrast, the sum of the squared time increments is \(nh^2=T^2/n\). The mnemonic \((dW)^2=dt\) records the limit of accumulated increments. A single squared increment divided by \(h\) remains random at every scale.</p>
`},

      {title:"Why the left endpoint matters", html:String.raw`
<p>Take square-integrable coefficients \(H_i\) known at the left endpoint \(t_i\). The sum \(I=\sum_i H_i\Delta W_i\) has mean zero because \(E[\Delta W_i\mid\mathcal F_{t_i}]=0\). For \(i&lt;j\), conditioning the cross product at \(t_j\) leaves only \(\Delta W_j\) with unknown value and mean zero. For a diagonal term, the conditional second moment of the increment is \(h\). Hence</p>
\[
E[I^2]=\sum_i E[H_i^2]h.
\]
<p>This is the Itô isometry for step processes. Approximation in the norm \((E\int_0^T H_s^2\,ds)^{1/2}\) extends it to square-integrable predictable integrands. The integral has mean zero, and this same isometry measures its variance.</p>
<p>Take \(H_i=W_{t_i}\). Expanding a difference of squares gives</p>
\[
2W_{t_i}\Delta W_i
=W_{t_{i+1}}^2-W_{t_i}^2-(\Delta W_i)^2.
\]
<p>Sum, telescope and use quadratic variation. This proves \(\int_0^T W_s\,dW_s=(W_T^2-T)/2\). Using the right endpoint in each summand would add the full sum of squared increments and change the limit by \(T\).</p>
`},

      {title:"The generator from a short step", html:String.raw`
<p>Consider a time-homogeneous diffusion \(dX=b(X)\,dt+\sigma(X)\,dW\) with Lipschitz coefficients. Start at \(x\). The generator describes change in a test function after averaging over future noise. With \(P_h f(x)=E_x f(X_h)\), define</p>
\[
Lf(x)=\lim_{h\downarrow0}\frac{P_h f(x)-f(x)}{h}
\]
<p>where the limit exists. To anticipate the answer freeze the coefficients and put \(\delta=b(x)h+\sigma(x)\sqrt h Z\). Then \(E\delta=b(x)h\) and \(E\delta^2=\sigma(x)^2h+b(x)^2h^2\). Taylor expansion of \(f(x+\delta)\) gives a contribution from both derivatives. With bounded third derivative the expected remainder is \(O(h^{3/2})\) for fixed \(x\), so dividing by \(h\) removes it.</p>
<p>Freezing gives the intuition. For the actual process, Itô’s formula for \(C^2\) functions gives</p>
\[
\begin{aligned}
f(X_t)-f(x)
&amp;=\int_0^t (bf'+\tfrac12\sigma^2f'')(X_s)\,ds\\
&amp;\quad+\int_0^t(\sigma f')(X_s)\,dW_s .
\end{aligned}
\]
<p>For smooth compactly supported \(f\), the stochastic integrand is bounded. Its mean is zero. The drift integrand is continuous and bounded, so averaging in time and taking \(t\downarrow0\) identifies \(Lf=bf'+\sigma^2 f''/2\). For polynomials check moment bounds before taking expectations.</p>
`},

      {title:"Reading a mean-reverting equation", html:String.raw`
<p>For \(dX=-\theta X\,dt+\eta\,dW\), \(\theta&gt;0\), the drift pulls positive and negative states toward zero. Noise keeps injecting fluctuations. Multiply by the deterministic integrating factor \(e^{\theta t}\). Its finite variation gives zero quadratic covariation with \(X\), so the two drift terms cancel.</p>
\[
d(e^{\theta t}X_t)
=\theta e^{\theta t}X_t\,dt+e^{\theta t}dX_t
=\eta e^{\theta t}\,dW_t .
\]
<p>The resulting stochastic integral has a deterministic integrand. Approximate it by weighted sums of independent Gaussians to see that it is Gaussian. Its variance comes from integrating the square of the weight. For a check on the decay scale, start two trajectories at \(x,y\) with the same noise. Subtraction removes the stochastic term, leaving \(X_t^x-X_t^y=e^{-\theta t}(x-y)\).</p>
<p>This is the Ornstein–Uhlenbeck process. Two independent derivations are available for its moments. Use the integrating factor and isometry, or insert the coordinate and its square into Itô’s formula. Compare them on paper and account for each factor of two.</p>
`},

      {title:"A different noise model", html:String.raw`
<p>Consider \(dX=aX\,dt+cX\,dW\), \(X_0=x&gt;0\). While \(X&gt;0\), apply the generator to \(\log X\). The first derivative contributes \(a\) and the second contributes \(-c^2/2\). The stochastic coefficient becomes \(c\).</p>
\[
\log X_t=\log x+(a-c^2/2)t+cW_t.
\]
<p>Exponentiating suggests a positive solution for every finite time. Applying Itô’s formula to this exponential recovers the original equation, verifying the solution without assuming positivity in advance. Since \(E[e^{cW_t}]=e^{c^2t/2}\), its mean is \(xe^{at}\). Its median is \(xe^{(a-c^2/2)t}\) because the normal term is symmetric. For \(0&lt;a&lt;c^2/2\) these move in opposite directions. Specifying the observable matters even when the SDE is fixed.</p>
`},

      {title:"Sampling a diffusion in time", html:String.raw`
<p>Week 4 compared two integrators over the same physical time. Noise makes the choice of observable even more consequential. Suppose you record the mean-reverting process at intervals of length \(h\). Integrating the factor equation over \([t,t+h]\) gives</p>
\[
X_{t+h}=e^{-\theta h}X_t+
\eta\int_t^{t+h} e^{-\theta(t+h-s)}\,dW_s.
\]
<p>The weight is deterministic, and the interval uses only future increments. This makes the integral independent of the past. Disjoint observation intervals give independent innovations, just as in the autoregressive example from Week 2. The Gaussian transition is specified once its innovation variance is known.</p>
<p>An Euler–Maruyama simulator instead uses the multiplier \(1-\theta h\) and innovation variance \(\eta^2 h\). For a recursion with multiplier \(a\) and independent centered innovations of variance \(q&gt;0\), an invariant variance \(v\) must satisfy \(v=a^2v+q\). This is possible only for \(|a|&lt;1\). Even inside that interval, changing either coefficient can change the invariant variance. Test the step that makes the Euler multiplier zero. It erases all lag-one dependence in a single update.</p>
`},

      {title:"Blank-page practice", html:String.raw`
<div class="tr-problem"><h5>Exercise 1</h5>
<p>Compute \(E_x[(x+W_t)^4]\) by expanding a Gaussian moment. Recover it a second way using the generator of Brownian motion, beginning with the square. Why is it safe to drop the stochastic integral?</p>
<details><summary>Compare your derivation</summary>
<p>Odd centered Gaussian moments vanish. The expansion gives \(x^4+6x^2t+3t^2\). With \(L=\tfrac12\partial_{xx}\), the square has generator 1 and the fourth power has generator \(6x^2\). The integral identity therefore gives \(x^4+6\int_0^t(x^2+s)\,ds\), the same polynomial. The stochastic integrand for the fourth power is \(4(x+W_s)^3\). Its integrated second moment is finite because Gaussian sixth moments are finite and bounded over a finite time interval.</p>
</details></div>
<div class="tr-problem"><h5>Exercise 2</h5>
<p>For the multiplicative model compute the second moment after one Euler–Maruyama step of size \(h\). Compare its expansion with the exact second moment through first order.</p>
<details><summary>Compare your derivation</summary>
<p>The step is \(x(1+ah+c\sqrt h Z)\). Squaring and averaging gives \(x^2[1+(2a+c^2)h+a^2h^2]\). The exact expression from the log solution is \(x^2 e^{(2a+c^2)h}\). They share the first-order coefficient. Dropping the squared noise would remove \(c^2h\), creating an error at the very first order.</p>
</details></div>
`}
    ],
    readings:[
      ["Miranda Holmes-Cerfon, Lecture 7 · Stochastic integration","https://personal.math.ubc.ca/~holmescerfon/teaching/asa22/handout-Lecture7_2022.pdf"],
      ["Lecture 8 · Stochastic differential equations","https://personal.math.ubc.ca/~holmescerfon/teaching/asa22/handout-Lecture8_2022.pdf"],
      ["Lecture 10 · Forward and backward equations","https://personal.math.ubc.ca/~holmescerfon/teaching/asa22/handout-Lecture10_2022.pdf"]
    ]
  },

  // Week 6
  {
    lead:String.raw`Week 2’s hidden clock has a preferred direction of motion. Could the sensor lose memory of the past if the hidden dynamics looked identical in reverse? We will derive the reverse transition, then hide one distinction in a reversible chain and measure the resulting error.`,
    sections:[
      {title:"Equilibrium flow", html:String.raw`
<p>Let \(S_n\) be a finite Markov chain with transition matrix \(P\) and strictly positive stationary distribution \(\pi\). Start it in \(\pi\). Stationarity is the row-vector identity \(\pi P=\pi\). The probability of an adjacent pair in equilibrium is</p>
\[
J_{ij}=P(S_0=i,S_1=j)=\pi_i P_{ij}.
\]
<p>Both marginals of this table equal \(\pi\). Its row sums use the fact that the rows of \(P\) sum to one. Its column sums use stationarity. <strong>Detailed balance</strong> requires the entire table to be symmetric, \(\pi_iP_{ij}=\pi_jP_{ji}\). Summing this equation over \(i\) proves stationarity.</p>
<p>For a Markov chain this pair symmetry extends to paths. In \(\pi_{i_0}P_{i_0 i_1}P_{i_1 i_2}\), replace the first two factors by \(\pi_{i_1}P_{i_1 i_0}\). Move the stationary weight through the next transition to get \(\pi_{i_2}P_{i_2 i_1}P_{i_1 i_0}\). Repetition gives the probability of the reversed path. This is reversibility in equilibrium.</p>
`},

      {title:"Looking backward", html:String.raw`
<p>Condition on the middle state \(S_1=j\). Bayes’ rule gives the reverse transition matrix</p>
\[
P^{\leftarrow}_{ji}=P(S_0=i\mid S_1=j)
=\frac{\pi_iP_{ij}}{\pi_j}.
\]
<p>Stationarity makes the row sum one. Detailed balance makes \(P^{\leftarrow}_{ji}=P_{ji}\). This distinction matters when an observation from the past helps predict an observation in the future.</p>
<p>Divide the three-state path probability by \(\pi_j\). The result factors as</p>
\[
P(S_0=i,S_2=k\mid S_1=j)
=P^{\leftarrow}_{ji}P_{jk}.
\]
<p>The factorization proves that past and future are conditionally independent given the full middle state. Reversibility further makes their two conditional laws equal. Conditioning on a coarser observation will average a product over the missing state. A product of separate averages can change the answer.</p>
`},

      {title:"A reversible hidden chain", html:String.raw`
<p>Use states \(1,2,3\) and the matrix</p>
\[
P=\frac1{10}\begin{pmatrix}
6&amp;1&amp;3\\
1&amp;8&amp;1\\
3&amp;1&amp;6
\end{pmatrix}.
\]
<p>Symmetry and unit row sums give detailed balance for the uniform law. Observe \(X=A\) at states 1 and 2, and \(X=B\) at state 3. In equilibrium \(P(X=A)=2/3\). Given \(A\), the two possible states have equal weight. Starting at \(B\) we know the hidden state exactly.</p>
<p>The next-\(B\) probabilities at states 1 and 2 are \(0.3\) and \(0.1\). Their average is \(0.2\). The probability of staying at \(B\) is \(0.6\), so in order \(A,B\) the fitted pair kernel is</p>
\[
K=\begin{pmatrix}.8&amp;.2\\.4&amp;.6\end{pmatrix}.
\]
<p>Its equilibrium flow from \(A\) to \(B\) is \((2/3)(.2)\), equal to \((1/3)(.4)\) in the reverse direction. Both the observed pair table and the fitted simulator pass the symmetry check.</p>
`},

      {title:"Measuring the missing memory", html:String.raw`
<p>Start at \(B\). The exact probability of being at \(B\) again after two transitions can be split over three intermediate states. The simulator instead splits over two sensor values.</p>
\[
\begin{aligned}
(P^2)_{33}&amp;=.3^2+.1^2+.6^2=.46,\\
(K^2)_{BB}&amp;=.4\cdot.2+.6^2=.44 .
\end{aligned}
\]
<p>Locate the discrepancy by conditioning on the history \(B,A\). The posterior chances of hidden states 1 and 2 at the middle time are \(.3/.4=3/4\) and \(.1/.4=1/4\). The next-\(B\) probability is therefore \((3/4)(.3)+(1/4)(.1)=.25\). The simulator uses \(.2\). The history reaches \(A\) with probability \(.4\), so its contribution to the discrepancy is exactly \(.4(.25-.2)=.02\).</p>
<p>The observation process itself has reversal-symmetric paths. Applying the same sensor at every time commutes with reversing a path. Even this stronger symmetry leaves the observed process with memory.</p>
`},

      {title:"The operator viewpoint", html:String.raw`
<p>For functions on hidden states use the weighted inner product \(\langle f,g\rangle_\pi=\sum_i\pi_i f_i g_i\). The forward operator sends \(g\) to the conditional mean of its next value. Expand the inner product and group terms by the destination.</p>
\[
\begin{aligned}
\langle f,Pg\rangle_\pi
&amp;=\sum_{i,j}\pi_i f_i P_{ij}g_j\\
&amp;=\sum_j\pi_j g_j\sum_iP^{\leftarrow}_{ji}f_i\\
&amp;=\langle P^{\leftarrow}f,g\rangle_\pi.
\end{aligned}
\]
<p>Thus the reverse operator is the adjoint. Under detailed balance \(P\) is self-adjoint. Conversely test self-adjointness on the two indicator functions of states \(i,j\) to recover detailed balance.</p>
<p>Let \(Q\) average within each sensor cell using equilibrium weights, exactly the operation from Week 1. A sensor observable \(f\) is constant on cells, so \(Qf=f\). Its full one-step prediction is \(Pf\). Its prediction using only the current sensor is \(QPf\). For \(f=1_B\) in our chain, these are \((.3,.1,.6)\) and \((.2,.2,.6)\). Write down the component discarded by \(Q\). Its size is a clue about which observable will reveal the lost memory.</p>
`},

      {title:"How much information was lost?", html:String.raw`
<p>For a random variable \(U\) on the hidden states, split its fluctuation inside each cell from the movement of the cell means. Conditional variance is the mean squared deviation from the cell mean, computed using the weights within that cell. On cell \(A\) the prediction \(U=P1_B\) takes values \(.3,.1\) with equal weights. Its conditional variance is</p>
\[
\tfrac12(.3-.2)^2+\tfrac12(.1-.2)^2=.01.
\]
<p>Cell \(B\) has only one hidden state, so its conditional variance is zero. Averaging gives \((2/3)(.01)=1/150\). Compare this with the two-step error \(.02\) multiplied by the chance \(1/3\) of starting in \(B\). To explain the agreement, return to the two predictions made on either side of the middle state. Identify exactly when the backward prediction equals the forward prediction.</p>
<p>If a sensor has many values, a single test function can hide differences between next-cell distributions. For instance, a symmetric law on \(\{-1,1\}\) and a point mass at zero have the same mean. A test using the square distinguishes them. This is the conditional-law issue from Week 1 in operator form.</p>
`},

      {title:"Blank-page practice", html:String.raw`
<div class="tr-problem"><h5>Exercise 1</h5>
<p>For the same chain, find \(P(X_2=B\mid X_0=A,X_1=A)\) directly. Recover the one-step probability \(P(X_2=B\mid X_1=A)\) by averaging the two possible histories.</p>
<details><summary>Compare your derivation</summary>
<p>Starting from the uniform mixture on 1 and 2, the next hidden probabilities are \(.35,.45,.20\). Given \(A,A\), normalize the first two to \(7/16,9/16\). Their next-\(B\) average is \((7\cdot.3+9\cdot.1)/16=.1875\).</p>
<p>Among histories ending at \(A\), the previous value was \(A\) with probability \(.8\) and \(B\) with probability \(.2\) by pair symmetry. Mixing gives \(.8(.1875)+.2(.25)=.20\). Conditioning and then forgetting the past recovers the pair law.</p>
</details></div>
<div class="tr-problem"><h5>Exercise 2</h5>
<p>Keep the hidden matrix but report the cells \(\{1,3\}\) and \(\{2\}\). Does the new observation process require a history? Establish the answer for every initial distribution.</p>
<details><summary>Compare your derivation</summary>
<p>From either 1 or 3 the chance of going to 2 is \(.1\). From 2 the chance of staying there is \(.8\). For any posterior on \(\{1,3\}\), mixing identical probabilities leaves \(.1\). In the stated order the kernel has rows \((.9,.1)\) and \((.2,.8)\). The strong lumpability test from Week 2 applies for every start.</p>
</details></div>
`}
    ],
    readings:[
      ["Miranda Holmes-Cerfon, Lecture 12 · Detailed balance and eigenfunctions","https://personal.math.ubc.ca/~holmescerfon/teaching/asa22/handout-Lecture12_2022.pdf"]
    ]
  },

  // Week 7
  {
    lead:String.raw`A process can hit a boundary and come back before the next observation. Knowing its endpoint distribution does little to settle that question. We will turn a payoff collected along a stopped path into a differential equation and prove why the equation computes the payoff.`,
    sections:[
      {title:"A payoff specifies the question", html:String.raw`
<p>Consider \(X_t=x+bt+\sigma W_t\) with \(0&lt;x&lt;a\), constant drift \(b\) and \(\sigma&gt;0\). Define \(\tau=\inf\{t\ge0:X_t\notin(0,a)\}\). The event \(\{\tau\le t\}\) is determined by the minimum and maximum up to \(t\), hence by the information available at \(t\). This makes \(\tau\) a stopping time. Continuity gives \(X_\tau\in\{0,a\}\) whenever \(\tau\) is finite.</p>
<p>Fix a bounded running reward \(r\) and a boundary payoff \(g\). The quantity of interest is</p>
\[
u(x)=E_x\!\left[g(X_\tau)+\int_0^\tau r(X_s)\,ds\right].
\]
<p>For a right-exit probability, pay one only on the right boundary and collect nothing along the way. For a mean duration, pay nothing at the boundary and collect one per unit time. Occupation time in a subregion uses its indicator as the running reward. We will verify the differential equation for continuous \(r\) and smooth candidate solutions.</p>
`},

      {title:"First build the discrete version", html:String.raw`
<p>Take a random walk on \(0,1,\ldots,m\), moving one site right with probability \(p\) and left with probability \(1-p\). Stop at the endpoints. At an interior point collect \(r_i\) before the next move. Conditioning on that move gives</p>
\[
u_i=r_i+p u_{i+1}+(1-p)u_{i-1}.
\]
<p>The boundary values are the terminal payoffs. For \(p=1/2\), move \(u_i\) to the right and multiply by two to get \(u_{i+1}-2u_i+u_{i-1}=-2r_i\). With zero running reward, consecutive slopes agree. With a positive running reward, slopes decrease. This fixes the sign before any stochastic calculus.</p>
<p>On a lattice with spacing \(d\), let one step take \(d^2/\sigma^2\) units of time. A reward rate \(r\) per unit time now pays \(rd^2/\sigma^2\) per step. Divide the second difference by \(d^2\). The formal limit is \(\sigma^2u''/2=-r\), suggesting the role of the generator.</p>
`},

      {title:"Why stopping is legitimate", html:String.raw`
<p>First establish \(E_x\tau&lt;\infty\) without using an unknown solution. Over any unit interval the increment \(b+\sigma Z\), with \(Z\) standard normal, exceeds \(a\) with a fixed probability \(q&gt;0\). From any surviving interior point that increment forces an exit by continuity. Independence of increments gives</p>
\[
P_x(\tau&gt;n+1)\le(1-q)P_x(\tau&gt;n).
\]
<p>Iterate and use \(E_x\tau=\int_0^\infty P_x(\tau&gt;s)\,ds\). Bounding the integral on each unit interval by its left endpoint yields \(E_x\tau\le\sum_{n\ge0}(1-q)^n=1/q\). The estimate can be crude. Its purpose is to justify a limit.</p>
<p>Now take \(v\in C^2([0,a])\) with the given boundary values. Apply Itô’s formula up to \(\rho=t\wedge\tau\). The stochastic integral has expected square at most \(t\sigma^2\|v'\|_\infty^2\), so it has zero mean. With \(Lv=bv'+\sigma^2v''/2\), we obtain the stopped Dynkin formula</p>
\[
E_x[v(X_\rho)]=v(x)+E_x\int_0^\rho Lv(X_s)\,ds.
\]
<p>If \(Lv=-r\), move the integral to the left. The terminal value is bounded by \(\|v\|_\infty\), and the accumulated reward by \(\|r\|_\infty\tau\), which is integrable. Dominated convergence as \(t\to\infty\) now yields \(v(x)=u(x)\). This also proves uniqueness among such candidates. Verifying a candidate and constructing one are separate steps.</p>
`},

      {title:"A drifted exit calculation", html:String.raw`
<p>Set \(b\ne0\) and take a unit reward at the right endpoint only. The boundary conditions are \(v(0)=0\), \(v(a)=1\). The interior equation gives \(v''=-(2b/\sigma^2)v'\). Solve this first-order equation for \(v'\), then integrate from zero.</p>
\[
\begin{aligned}
v'(x)&amp;=C e^{-2bx/\sigma^2},\\
v(x)&amp;=C\int_0^x e^{-2by/\sigma^2}\,dy,\\
v(x)&amp;=\frac{1-e^{-2bx/\sigma^2}}
                 {1-e^{-2ba/\sigma^2}}.
\end{aligned}
\]
<p>The final equality divides the integral up to \(x\) by the integral up to \(a\). For positive drift the integrand decreases, so the initial fraction of the interval carries a larger fraction of its mass. Right exit becomes more likely. With large negative drift, a right exit from deep inside the interval can be exceedingly rare.</p>
`},

      {title:"What a simulation estimates", html:String.raw`
<p>Suppose the true event probability is \(p\) and we observe \(N\) independent exact paths. The mean of the event indicators has variance \(p(1-p)/N\). Its standard deviation relative to the target is \(\sqrt{(1-p)/(Np)}\). With \(p=10^{-4}\), a relative standard deviation near ten percent requires roughly one million independent trials.</p>
<p>There is also error from how the event is detected. On a continuous path, the first sampled time outside cannot precede its true exit. The path may cross and return between samples. Increasing \(N\) at fixed time mesh reduces sampling variability around the discretely monitored answer. Compare nested time meshes on shared paths to assess the monitoring error. For right-versus-left outcomes even the reported side may change.</p>
`},

      {title:"A time scale before solving", html:String.raw`
<p>If the interval is wide or the noise small, what is a sensible unit of time? A noise increment over duration \(t\) has standard deviation \(\sigma\sqrt t\). Matching this to the width \(a\) suggests \(t_*=a^2/\sigma^2\). Make the suggestion precise by writing \(Z_s=X_{t_*s}/a\).</p>
\[
Z_s=\frac{x}{a}+\frac{ba}{\sigma^2}s+
\frac{W_{t_*s}}{\sqrt{t_*}}.
\]
<p>The last process has continuous paths and independent normal increments with variance equal to the elapsed \(s\)-time. It is standard Brownian motion. The normalized process exits a unit interval, and every unit of \(s\)-time costs \(t_*\) units of physical time.</p>
<p>For nonzero drift, scaling the width changes the dimensionless drift \(ba/\sigma^2\) as well. Before comparing exit times across experiments, specify which quantities are fixed, including the starting fraction \(x/a\). A comparison with fixed absolute starting position changes that fraction.</p>
`},

      {title:"Blank-page practice", html:String.raw`
<div class="tr-problem"><h5>Exercise 1</h5>
<p>A symmetric walk starts at site 1 on \(\{0,1,2,3\}\). It collects one unit on each visit to site 1 before absorption and a bonus of 2 at site 3. Find its expected total reward from sites 1 and 2. Check by separating the two rewards.</p>
<details><summary>Compare your derivation</summary>
<p>With \(u_0=0,u_3=2\), conditioning gives \(u_1=1+u_2/2\) and \(u_2=u_1/2+1\). Substitution yields \(u_1=u_2=2\). For the bonus alone the solution is linear, with values \(2/3,4/3\). For visits alone the equations become \(v_1=1+v_2/2\), \(v_2=v_1/2\), giving \(4/3,2/3\). Adding recovers both totals.</p>
</details></div>
<div class="tr-problem"><h5>Exercise 2</h5>
<p>For driftless diffusion on \((-a,a)\), verify a candidate for \(E_x[e^{-\lambda\tau}]\) with \(\lambda&gt;0\). Apply the product rule to \(e^{-\lambda t}v(X_t)\). What values belong at the endpoints?</p>
<details><summary>Compare your derivation</summary>
<p>The drift is \(e^{-\lambda t}(\sigma^2 v''/2-\lambda v)\). To cancel it solve \(v''=(2\lambda/\sigma^2)v\). Both endpoint values are one since starting there gives \(\tau=0\). Writing \(k=\sqrt{2\lambda}/\sigma\), the even solution is \(v(x)=\cosh(kx)/\cosh(ka)\).</p>
<p>Stop at \(t\wedge\tau\). The bounded derivative gives a mean-zero stochastic integral on this finite horizon. The unit-increment argument with width \(2a\) gives almost sure exit. Since \(0&lt;v\le1\), dominated convergence identifies the candidate with the stated transform. Its minimum at zero agrees with the longer trip from the center.</p>
</details></div>
`}
    ],
    readings:[
      ["Miranda Holmes-Cerfon, Lecture 11 · Applications of the backward equation","https://personal.math.ubc.ca/~holmescerfon/teaching/asa22/handout-Lecture11_2022.pdf"]
    ]
  },

  // Week 8
  {
    lead:String.raw`In Week 6 the reduced model missed a two-step return probability by 0.02. Would you trust its uncertainty estimate for a long simulation? We will calculate that error exactly, then identify a condition that turns finite-lag accuracy into long-time control.`,
    sections:[
      {title:"The quantity a long run measures", html:String.raw`
<p>Suppose \(Y_n\) is a real stationary observable with finite variance. Subtract its mean so that \(EY_n=0\). Write \(C(k)=E[Y_0Y_k]\) and \(\bar Y_N=N^{-1}\sum_{i=0}^{N-1}Y_i\). The mean of the average is zero regardless of temporal correlation. Its precision depends on every pair.</p>
\[
N\operatorname{Var}(\bar Y_N)
=\frac1N\sum_{i,j=0}^{N-1}E[Y_iY_j].
\]
<p>There are \(N\) diagonal terms. For a positive lag \(k&lt;N\), there are \(N-k\) pairs with \(j-i=k\) and as many with \(i-j=k\). By stationarity each contributes \(C(k)\). Counting the diagonals gives the exact finite-sample formula</p>
\[
N\operatorname{Var}(\bar Y_N)=
C(0)+2\sum_{k=1}^{N-1}(1-k/N)C(k).
\]
<p>If \(\sum_{k\ge1}|C(k)|&lt;\infty\), extend the weights by zero beyond \(N-1\). They converge to one at every fixed lag and have magnitude at most one. Dominated convergence gives the asymptotic variance \(V=C(0)+2\sum_{k\ge1} C(k)\). This is a limit of scaled variances. A central limit theorem would additionally assert a limiting distribution and requires its own justification.</p>
`},

      {title:"Recovering the hidden modes", html:String.raw`
<p>Return to the reversible chain and sensor from Week 6. Center the indicator of cell \(B=\{3\}\). In hidden coordinates \(f=(-1,-1,2)^\top/3\). Under the uniform law the inner product is the usual dot product divided by three. Conditioning on the first state gives \(C(k)=\langle f,P^k f\rangle_\pi\).</p>
\[
P=\tfrac1{10}\begin{pmatrix}
6&amp;1&amp;3\\1&amp;8&amp;1\\3&amp;1&amp;6
\end{pmatrix}.
\]
<p>Multiply the matrix by \(u=(1,0,-1)^\top\) and \(v=(1,-2,1)^\top\). You get \(Pu=.3u\) and \(Pv=.7v\). These centered vectors are orthogonal. Matching coordinates yields \(f=-u/2+v/6\). Since \(\|u\|_\pi^2=2/3\) and \(\|v\|_\pi^2=2\), the cross terms disappear and</p>
\[
C(k)=\tfrac16(.3)^k+\tfrac1{18}(.7)^k .
\]
<p>The pair simulator has rows \((.8,.2)\) and \((.4,.6)\). Applying its matrix to the two sensor values \((-1/3,2/3)^\top\) multiplies them by \(.4\). The equilibrium variance is the same \(2/9\), so the fitted covariance is \(\widehat C(k)=(2/9)(.4)^k\).</p>
<p>Check lags zero and one. The covariances agree at both. At lag two the difference is \(1/150\), exactly the return-probability discrepancy \(0.02\) times the probability \(1/3\) of starting in \(B\). Centering cancels in the difference because the means agree.</p>
`},

      {title:"Summing the discrepancy", html:String.raw`
<p>A component \(c r^k\), \(|r|&lt;1\), contributes \(c(1+2r/(1-r))=c(1+r)/(1-r)\) to \(V\). Use each component’s own multiplier before adding the answers.</p>
\[
\begin{aligned}
V&amp;=\tfrac16\frac{1.3}{.7}+\tfrac1{18}\frac{1.7}{.3}
=\tfrac{118}{189},\\
\widehat V&amp;=\tfrac29\frac{1.4}{.6}=\tfrac{14}{27},\\
V-\widehat V&amp;=\tfrac{20}{189}.
\end{aligned}
\]
<p>The fitted simulator underestimates the asymptotic variance by \(20/118\), about 17 percent of the true value. For a standard error one would compare square roots. The slow mode begins with only a quarter of the variance at lag zero, yet contributes slightly more than half of the long-run variance. The factor \(1/(1-r)\) gives persistence its weight.</p>
`},

      {title:"Two limits that can disagree", html:String.raw`
<p>Suppose a family of fitted models improves with resolution \(m\), and each fixed-lag discrepancy \(d_m(k)\) tends to zero. To justify convergence of long-run variances we need control over the cumulative discrepancy at arbitrarily large lags.</p>
<p>Test the logic with the sequence \(d_m(k)=1/m\) for \(m&lt;k\le2m\) and zero elsewhere. At any fixed \(k\) this is eventually zero. Even the maximum height tends to zero. Yet each row contains \(m\) nonzero terms and its sum is one. This sequence illustrates the summation issue without claiming to be a covariance function.</p>
<p>The order of the quantifiers is the key. For each fixed model you might choose a horizon large enough to make its own tail small. To use the finite-lag comparison, you need a horizon that also works as the models change.</p>
`},

      {title:"A usable error bound", html:String.raw`
<p>Write \(d_m(k)=\widehat C_m(k)-C(k)\). Suppose a single summable sequence \(g(k)\ge0\) bounds \(|d_m(k)|\) for every \(m\). For a chosen cutoff \(K\), define \(\delta_m(K)=\max_{0\le k\le K}|d_m(k)|\). Splitting the series and taking absolute values yields</p>
\[
|\widehat V_m-V|\le
(1+2K)\delta_m(K)+2\sum_{k&gt;K}g(k).
\]
<p>First pick \(K\) to put the tail below half the tolerance, uniformly in \(m\). Freeze \(K\). Only finitely many errors remain, so their maximum tends to zero. Choose \(m\) large enough to put the first term below the remaining half. Reversing this order risks choosing a different growing window at every resolution.</p>
<p>Where might a bound come from? In a finite reversible model, assume every eigenvalue on the mean-zero subspace has magnitude at most \(\rho&lt;1\). Expand a centered observable in orthonormal eigenvectors. Each squared coefficient contributes its eigenvalue to the power \(k\), so \(|C(k)|\le C(0)\rho^k\). With common bounds \(C(0)\le M\) and \(\rho&lt;1\) across the true and fitted models, take \(g(k)=2M\rho^k\). An eigenvalue near \(-1\) also matters for this absolute bound.</p>
<p>For a new reduced model, report the observable, the finite window checked and a reason for believing the tail bound. If the bound is unavailable, the finite-window result still tells you precisely which horizon was tested.</p>
`},

      {title:"A second route to long times", html:String.raw`
<p>Suppose the state space is finite and a centered function \(f\) belongs to a reversible chain with the absolute eigenvalue bound just established. The series \(u=\sum_{k\ge0}P^k f\) converges in the equilibrium \(L^2\) norm because \(\|P^k f\|_2\le\rho^k\|f\|_2\). Subtract the shifted partial sum from the original one.</p>
\[
(I-P)\sum_{k=0}^K P^k f=f-P^{K+1}f.
\]
<p>Let \(K\to\infty\). The result is the Poisson equation \((I-P)u=f\), with equilibrium mean zero selecting a unique solution. Taking the inner product with \(f\) sums all the covariances, including the zero lag. Therefore \(V=2\langle f,u\rangle_\pi-\langle f,f\rangle_\pi\).</p>
<p>Compare Week 7. There the process stopped at a boundary and the boundary payoff fixed the solution. Here constants are unchanged by \(P\), so \(I-P\) kills constants. Centering the right side is necessary, as you can check by multiplying by the stationary row vector. The normalization fixes the additive constant. This is a second way to compute the same long-time statistic without simulating a long trajectory.</p>
`},

      {title:"Blank-page practice", html:String.raw`
<div class="tr-problem"><h5>Exercise 1</h5>
<p>A stationary process has \(C(k)=2(-1/2)^k\). Compute \(N\operatorname{Var}(\bar Y_N)\) at \(N=2,3\) and in the limit. Why could an independent simulator with the exact marginal law be too pessimistic?</p>
<details><summary>Compare your derivation</summary>
<p>Here \(C(0)=2,C(1)=-1,C(2)=1/2\). The two-sample answer is \(2+2(-1)/2=1\). The three-sample answer is \(2+2[-2/3+1/6]=1\). The limit is \(2(1-1/2)/(1+1/2)=2/3\). Independent draws would give 2 at every \(N\). Negative correlations can reduce the variance of an average.</p>
</details></div>
<div class="tr-problem"><h5>Exercise 2</h5>
<p>Suppose \(|d_m(k)|\le 2(1/2)^k\) and tests certify errors of at most \(10^{-4}\) up to lag 10 inclusive. Give a numerical bound on the asymptotic variance error. Would controlling only the first ten lags support it?</p>
<details><summary>Compare your derivation</summary>
<p>With \(K=10\) the finite part is at most \(21\cdot10^{-4}=.0021\). The tail is bounded by \(4\sum_{k=11}^\infty 2^{-k}=4/1024\). Thus the total is at most \(.00600625\). The geometric envelope supplies the tail estimate. A finite set of measured lags alone cannot supply that estimate.</p>
<p>To finish, reconstruct the argument from the sensor to the variance on one sheet. Mark where you conditioned on the full state, where you used reversibility, and where absolute summability entered. Those three steps have distinct hypotheses.</p>
</details></div>
`}
    ],
    readings:[
      ["Miranda Holmes-Cerfon, Lecture 12 · Detailed balance and eigenfunctions","https://personal.math.ubc.ca/~holmescerfon/teaching/asa22/handout-Lecture12_2022.pdf"],
      ["Dynamical properties of coarse-grained linear SDEs","https://arxiv.org/abs/2302.06535"]
    ]
  }
];

// These figures use only the worked examples. They never read or write assessment data.
window.drawProbabilityExample = function(week, parts) {
  const variance=(n,cov)=>{
    let value=cov(0);
    for(let k=1;k<n;k++)value+=2*(1-k/n)*cov(k);
    return value;
  };
  const examples=[
    {
      part:1, title:'Mean squared error within each cell', prompt:'Find the prediction that minimizes each curve. What happens if both groups must use 3.5?',
      input:'Prediction', range:[1,6,.05,3], ticks:[1,2,3,4,5,6], levels:[0,3,6,9,12],
      curves:[['Odd',x=>[1,3,5].reduce((s,y)=>s+(y-x)**2,0)/3],['Even',x=>[2,4,6].reduce((s,y)=>s+(y-x)**2,0)/3]]
    },
    {
      part:3, title:'Probability of returning to the starting label', prompt:'Start with label 0. At which lags does a pair-based check miss the clock’s periodicity?',
      input:'Lag', range:[1,9,1,2], ticks:[1,2,3,4,5,6,7,8,9], levels:[0,.25,.5,.75,1], discrete:true,
      curves:[['Clock',k=>[1,.5,0,.5][k%4]],['Simulator',()=>.5]]
    },
    {
      part:3, title:'Zeros of the velocity', prompt:'Slide μ through zero. Where the dashed line lies above the parabola, the velocity is positive. Draw arrows on both sides of each intersection.',
      input:'Parameter μ', range:[-1,2,.05,1], ticks:[-1.5,-1,-.5,0,.5,1,1.5], levels:[-1,0,1,2,3],
      curves:[['x²',x=>x*x],['μ',(_,mu)=>mu]], roots:true
    },
    {
      part:4, title:'Fraction of the initial objective remaining', prompt:'Compare z = 0.4 and z = 1.8. Try to predict both ratios before moving the slider.',
      input:'Scaled step z = hλ', range:[0,2,.01,.4], ticks:[0,.5,1,1.5,2], levels:[0,.25,.5,.75,1],
      curves:[['Heun',z=>(1-z+z*z/2)**2],['Two half steps',z=>(1-z/2)**4]]
    },
    {
      part:5, title:'A growing mean and a falling median', prompt:'Start at 1 with a = 0.25 and c = 1. Which trajectories must be pulling the average above the typical value?',
      input:'Time', range:[0,4,.05,2], ticks:[0,1,2,3,4], levels:[0,1,2,3],
      curves:[['Mean',t=>Math.exp(.25*t)],['Median',t=>Math.exp(-.25*t)]]
    },
    {
      part:4, title:'Chance of seeing B next', prompt:'Vary the posterior weight on state 1 within A. Use 3/4 for the history B, A. Which weight reproduces the pair law?',
      input:'Weight on state 1', range:[0,1,1/16,.75], ticks:[0,.25,.5,.75,1], levels:[.1,.15,.2,.25,.3],
      curves:[['Given history',p=>.3*p+.1*(1-p)],['Pair model',()=>.2]]
    },
    {
      part:4, title:'Right-exit probability under opposite drifts', prompt:'Take unit width and unit noise. Move the starting point, then reflect it around the midpoint and exchange the drifts. Which probabilities sum to one?',
      input:'Starting point', range:[0,1,.01,.5], ticks:[0,.25,.5,.75,1], levels:[0,.25,.5,.75,1],
      curves:[['Drift +1',x=>Math.expm1(-2*x)/Math.expm1(-2)],['Drift −1',x=>Math.expm1(2*x)/Math.expm1(2)]]
    },
    {
      part:3, title:'Scaled variance of the sample mean', prompt:'Start with one observation. At what sample size do the two predictions first separate? Check both limits on paper.',
      input:'Sample size N', range:[1,80,1,12], ticks:[1,20,40,60,80], levels:[.2,.3,.4,.5,.6,.7], discrete:true,
      curves:[['Hidden chain',n=>variance(n,k=>.3**k/6+.7**k/18)],['Pair model',n=>variance(n,k=>2*.4**k/9)]]
    }
  ];
  const ex=examples[week-1];
  const {title,prompt,input,range:[min,max,step,start],ticks,levels,curves}=ex;
  const fig=document.createElement('figure');
  fig.className='tr-explore';
  fig.innerHTML='<figcaption>'+title+'</figcaption><svg viewBox="0 0 460 202" aria-hidden="true"></svg>'+
    '<label>'+input+'<b></b><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+start+'"></label>'+
    '<output></output><div>'+prompt+'</div>';
  parts[ex.part-1].append(fig);
  const slider=fig.querySelector('input'), svg=fig.querySelector('svg');
  const fmt=n=>String(+n.toFixed(4)).replace('-','−');
  const X=x=>43+399*(x-ticks[0])/(ticks.at(-1)-ticks[0]);
  const Y=y=>170-153*(y-levels[0])/(levels.at(-1)-levels[0]);
  const colors=['#1f5ba3','#ae4924'];
  const line=(x1,y1,x2,y2,c='#d1ddea')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'"/>';
  const dot=(x,y,c)=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="4.8" fill="'+c+'" stroke="white" stroke-width="1.6"/>';
  const grid=levels.map(l=>line(43,Y(l),442,Y(l))+'<text x="34" y="'+(Y(l)+5)+'" text-anchor="end">'+fmt(l)+'</text>').join('')+
    ticks.map(t=>'<text x="'+X(t)+'" y="192" text-anchor="middle">'+fmt(t)+'</text>').join('');
  const points=ex.discrete?max-min:160;
  const xs=Array.from({length:points+1},(_,i)=>ticks[0]+i*(ticks.at(-1)-ticks[0])/points);
  const draw=()=>{
    const x=Number(slider.value);
    fig.querySelector('b').textContent=fmt(x);
    let chart=grid;
    if(!ex.roots)chart+=line(X(x),10,X(x),172,'#7086a3');
    curves.forEach(([,f],i)=>{
      const coords=xs.map(t=>X(t)+','+Y(f(t,x))).join(' ');
      chart+='<polyline fill="none" stroke="'+colors[i]+'" stroke-width="2.8" stroke-dasharray="'+(i?'7 4':'none')+'" points="'+coords+'"/>';
      if(ex.discrete && points<15)chart+=xs.map(t=>dot(t,f(t,x),colors[i])).join('');
    });
    let result;
    if(ex.roots){
      const roots=x<0?[]:x===0?[0]:[-Math.sqrt(x),Math.sqrt(x)];
      chart+=roots.map(t=>dot(t,x,'#103557')).join('');
      result='<span>x²</span><span>μ</span>'+(roots.length?'Equilibria at x = '+roots.map(fmt).join(', '):'No equilibria');
    }else{
      chart+=curves.map(([,f],i)=>dot(x,f(x,x),colors[i])).join('');
      result=curves.map(([name,f])=>'<span>'+name+' '+fmt(f(x,x))+'</span>').join('');
    }
    svg.innerHTML=chart;
    fig.querySelector('output').innerHTML=result;
  };
  slider.oninput=draw;
  draw();
};
