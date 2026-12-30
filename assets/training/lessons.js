// Static course material. Math is typeset by the same KaTeX renderer as Records.
window.ProbabilityReadings = [
  // Week 1
  {
    title:"信息有限时，怎样做最优预测？",
    lead:String.raw`你手上只有传感器读数 \(X\)，想用它来预测看不见的量 \(Y\)。如果把读数相同的样本放在一起，预测值和真实值之间应该满足什么关系？我们从掷骰子开始，先处理读数只有有限种取值的情形，再看怎样推广到一般的 conditional expectation。`,
    sections:[
      {title:"你究竟能看到哪些信息？", html:String.raw`
<p>掷一枚均匀的六面骰子。用 \(Y\) 表示朝上的点数，传感器只报告 \(X=1_{\{Y\text{ even}\}}\)。读数出来以前，你只能用同一个数预测六种结果。读数出来以后，你可以为奇数组和偶数组各选一个预测值。</p>
<p>所有能根据读数判断是否发生的事件，构成一个 σ-algebra，记作 \(\mathcal G=\sigma(X)\)。这个例子中一共只有四个事件，分别是空集、整个样本空间、点数为奇数和点数为偶数。σ-algebra 对补集和可数并封闭。说 \(Z\) 关于 \(\mathcal G\) 是 measurable 的，意思是你能仅凭读数判断 \(Z\le t\) 是否成立，无论阈值 \(t\) 取哪个实数。在骰子的例子里，\(Z\) 在每一组内必须取同一个值。更一般地，当 \(X\) 取实数时，这样的 \(Z\) 总能写成 \(X\) 的一个 measurable function。</p>
<p>我们要求每一组内预测值的加权和与真实值的加权和相等，权重就是各个结果出现的概率。设奇数组的预测值为 \(c\)，那么它应当满足</p>
\[
c\,\frac{3}{6}=\frac{1+3+5}{6}.
\]
<p>解得 \(c=3\)。同样算出偶数组的预测值是 \(4\)。注意，读数出来以前，预测值本身是一个 random variable，可以写成 \(3+X\)。当你看到 \(X=1\)，只需把 1 代进这个函数。</p>
`},

      {title:"从有限分组到一般定义", html:String.raw`
<p>对于任意 finite partition，只要其中一组 \(C\) 的概率为正，组内的预测值就必须是 \(E[Y1_C]/P(C)\)。如果组内各个结果出现的概率不同，直接对几个不同的数值求算术平均通常会算错。把各组的等式相加，同一条规则对这些组的任意并集也成立。</p>
<p><strong>定义。</strong> 设 \(E|Y|&lt;\infty\)。一个 conditional expectation \(m=E[Y\mid\mathcal G]\) 需要满足三个条件。它本身可积，关于 \(\mathcal G\) 是 measurable 的，并且满足</p>
\[
E[m1_A]=E[Y1_A]\quad(A\in\mathcal G).
\]
<p>为什么要同时要求这三点？直接拿 \(Y\) 来预测，当然能保留每个事件上的积分，却可能用到了看不见的信息。反过来，常数 \(EY\) 完全不需要额外信息，但它只保证整体均值正确，未必能在每个可观测事件上都算对。</p>
<p><strong>为什么存在？</strong> 在较小的 σ-algebra 上，映射 \(A\mapsto E[Y1_A]\) 定义了一个 finite signed measure。概率为零的事件在这个 measure 下也为零。由 Radon–Nikodym theorem，它相对于限制在这个 σ-algebra 上的概率测度有一个 density。把 density 的定义写出来，恰好就是刚才要求的积分等式。这里直接使用这个存在性定理。</p>
<p><strong>为什么唯一？</strong> 假设 \(m,n\) 都满足定义。由 measurability，事件 \(A=\{m&gt;n\}\) 可以观测。把两条积分等式都写在 \(A\) 上，相减得到 \(E[(m-n)1_A]=0\)。一个非负 random variable 如果期望为零，就必然 almost surely 等于零，所以 \(P(A)=0\)。交换 \(m,n\) 的角色，就能排除相反的严格不等式。这也解释了为什么在零概率集上改变取值，不影响 conditional expectation。</p>
`},

      {title:"读数连续时怎样做 conditioning？", html:String.raw`
<p>设 \(X\) 在 \([0,1]\) 上均匀分布。已知 \(X=x\) 时，\(Y\) 的 conditional density 为 \(2y/x^2\)，定义在 \(0&lt;y&lt;x\) 上，这里 \(x&gt;0\)。可以先验算这个 density 的积分为 1。再把 \(y\) 乘上 density 后积分，得到候选预测 \(m(x)=2x/3\)。但单个读数出现的概率是 \(P(X=x)=0\)，不能拿来做分母。怎样验证这个预测确实符合定义？</p>
<p>任取 Borel set \(B\subset[0,1]\)。把读数落在这个集合内的部分从三角形区域中取出来，对 joint density 做两次积分。</p>
\[
\begin{aligned}
E[Y1_{\{X\in B\}}]
&amp;=\int_B\int_0^x y\,\frac{2y}{x^2}\,dy\,dx\\
&amp;=\int_B\frac{2x}{3}\,dx\\
&amp;=E[(2X/3)1_{\{X\in B\}}].
\end{aligned}
\]
<p>这样检验的事件恰好覆盖了 \(\sigma(X)\) 中的所有事件。至于 \(m(0)\) 取什么值，对这些积分都没有影响。还可以取 \(B=[0,1]\) 做一次整体检查，得到 \(EY=1/3\)。</p>
`},

      {title:"怎样检验 residual 的 orthogonality？", html:String.raw`
<p>令 \(R=Y-m\)。定义直接给出 \(E[R1_A]=0\)。可是一旦展开 squared error，就会出现 \(R\) 与一般预测量的乘积。我们要把 indicator 换成越来越一般的函数，并在每一步保留 measurability。</p>
<p><strong>先看 simple function。</strong> 设 \(Z=\sum_j c_j1_{A_j}\)，其中每个 \(A_j\) 都是可观测事件。把有限和拆开，得到 \(E[RZ]=\sum_j c_j E[R1_{A_j}]=0\)。</p>
<p><strong>再看有界的情形。</strong> 把有界且可观测的 \(Z\) 向下取整到间距为 \(1/n\) 的网格上，得到只取有限多个值的 \(Z_n\)。每个样本点上的取整误差都有统一上界，因此</p>
\[
|E[RZ]-E[RZ_n]|\le E|R|/n.
\]
<p>令网格间距趋于零，等式就推广到了有界的 \(Z\)。到这里为止，我们只用到了 \(Y\) 可积。</p>
<p><strong>接下来考虑 square-integrable 的情形。</strong> 如果 \(E[Y^2]&lt;\infty\)，先选一个有界的乘子 \(m1_{\{|m|\le n\}}\)。记 \(a_n=E[m^2 1_{\{|m|\le n\}}]\)。把前面证明的有界情形和 Cauchy–Schwarz inequality 依次用上，就得到</p>
\[
a_n=E[Ym1_{\{|m|\le n\}}]\le \|Y\|_2\sqrt{a_n}.
\]
<p>无论 \(a_n=0\) 还是 \(a_n&gt;0\)，都能推出 \(a_n\le E[Y^2]\)。用 monotone convergence theorem 令截断高度趋于无穷，得到 \(E[m^2]\le E[Y^2]\)，因而 \(R\in L^2\)。现在换成一个可能无界的 \(Z\in L^2(\mathcal G)\)。试着把 \(Z\) 截断，写出截断以后留下的误差。要让误差趋于零，你需要控制尾部的哪个 norm？</p>
`},

      {title:"只预测均值，会漏掉什么？", html:String.raw`
<p>直接用可观测事件检验，就能证明 tower property。设 \(\mathcal H\subseteq\mathcal G\)，令 \(u=E[m\mid\mathcal H]\)。任取 \(A\in\mathcal H\)，两次 conditioning 的积分等式都能用，所以 \(E[u1_A]=E[m1_A]=E[Y1_A]\)。又因为 \(u\) 只依赖于 \(\mathcal H\) 所包含的信息，由唯一性可知 \(u=E[Y\mid\mathcal H]\)。</p>
<p>现在让 \(X\) 以相同概率取 1 或 3。另取一个与它独立的随机符号 \(S\)，正负号等可能，令 \(Y=XS\)。无论读数是多少，conditional mean 都是零。可是 \(P(|Y|&gt;2\mid X)=1_{\{X=3\}}\)。如果 simulator 每次都只输出完全正确的均值，就会抹掉所有大幅波动。预测一个事件的 indicator，可以让我们看到 conditional law 中被均值遗漏的信息。下一周我们会继续追问，即使整个 one-step law 都学对了，能不能生成正确的路径？</p>
`},

      {title:"预测的几何意义", html:String.raw`
<p>把每个 square-integrable random variable 看成一个向量，把 almost surely 相等的两个变量视为同一个向量。这里的 inner product 是 \(E[UV]\)，两个预测量之间的距离平方就是它们的 mean squared difference。可用的预测量组成一个线性子空间，因为可观测函数的线性组合依然可观测。</p>
<p>给定一个候选预测 \(p\)，试着把它沿某个方向移动一小步。用 \(t\) 表示带符号的步长，用 \(Z\) 表示一个可观测且平方可积的方向。先展开平方，再取期望。</p>
\[
\begin{aligned}
&amp;E[(Y-p-tZ)^2]\\
&amp;\quad= E[(Y-p)^2]-2tE[(Y-p)Z]\\
&amp;\qquad +t^2 E[Z^2].
\end{aligned}
\]
<p>由 Cauchy–Schwarz inequality，式子里的乘积都可积。如果一次项的系数不为零，只要选对 \(t\) 的正负号，并把步长取得足够小，就能降低预测误差。如果每个方向上的一次项都为零，那么任何非零改动都会增大误差。这样，寻找最优预测就转化成了检验 orthogonality。</p>
<p>现在可以补完刚才留下的截断论证。取平方可积的 \(Z\)，把它的取值限制在 \(\pm n\) 之间。改动量的平方不超过 \(Z^2 1_{\{|Z|&gt;n\}}\)，其期望由 dominated convergence theorem 趋于零。请在纸上写出，为什么把改动量再乘以一个属于 \(L^2\) 的 residual，乘积的期望仍然趋于零。这里并不要求每个样本点上的改动都一致地小。</p>
`},

      {title:"合上讲义，独立推导", html:String.raw`
<div class="tr-problem"><h5 lang="en">Exercise 1</h5>
<p>一个仪器只显示低或高。\((X,Y)\) 的四种可能取值是 \((L,0),(L,4),(H,1),(H,7)\)，对应的概率依次为 \(1/8,3/8,1/4,1/4\)。分别求出每组内的 conditional mean 和 mean squared residual。再把两组结果合起来，验算整体的 second moment。</p>
<details><summary lang="en">Compare your derivation</summary>
<p>两组出现的概率都是 \(1/2\)。低读数组内的条件权重是 \(1/4,3/4\)，高读数组内是 \(1/2,1/2\)。两组的均值依次是 \(3,4\)。低读数组的 residual 为 \(-3,1\)，所以平方的条件均值为 \(9/4+3/4=3\)。高读数组的 residual 为 \(-3,3\)，对应的结果是 \(9\)。</p>
<p>两组 residual 的平方平均后贡献 \((3+9)/2=6\)。两组预测值的平方平均后贡献 \((9+16)/2=25/2\)。两部分相加是 \(37/2\)。直接计算得到 \(E[Y^2]=16(3/8)+1/4+49/4=37/2\)。试着解释为什么展开平方后没有交叉项。关键就在于每组内的 residual 均值都为零。</p>
</details></div>
<div class="tr-problem"><h5 lang="en">Exercise 2</h5>
<p>回到前面的三角形分布。现在只保留一位信息 \(D=1_{\{X&gt;1/2\}}\)。先预测 \(Y\)，可用的信息只有 \(D\)。再预测 \(Y^2\)，这次允许使用完整的 \(X\)。如果把根据完整 \(X\) 得到的均值预测直接平方，会漏掉什么？</p>
<details><summary lang="en">Compare your derivation</summary>
<p>由 tower property，只需把 \(2X/3\) 分别在两个半区间上取平均。两段中 \(X\) 的均值依次为 \(1/4,3/4\)，因此两种预测值为 \(1/6,1/2\)。</p>
<p>把 \(2y^3/x^2\) 从零积到 \(x\)，得到 \(E[Y^2\mid X=x]=x^2/2\)。而 \(2x/3\) 的平方是 \(4x^2/9\)。两者相差的 \(x^2/18\) 就是 conditional variance。试着口头说清楚，传感器只保留一位信息时丢掉了什么，以及即使看到完整的 \(X\)，还剩下哪些不确定性。</p>
</details></div>
`}
    ],
    readings:[
      ["Rick Durrett, Probability: Theory and Examples, §4.1, Conditional expectation","https://sites.math.duke.edu/~rtd/PTE/PTE5_011119.pdf"]
    ]
  },

  // Week 2
  {
    title:"从相邻观测到整条路径",
    lead:String.raw`假设一个 simulator 完全知道在给定今天的观测后，明天的观测服从什么分布。把它连续运行七天，就能生成正确的一周数据吗？我们会构造一个例子。相邻两次观测的联合分布全都正确，模拟出来的路径却有可能在原系统里永远不会出现。`,
    sections:[
      {title:"现在的状态必须包含什么信息？", html:String.raw`
<p>用 \(X_0,X_1,\ldots\) 表示一个 discrete-time process，用 \(\mathcal F_n=\sigma(X_0,\ldots,X_n)\) 表示到当前为止的全部观测历史。一个 transition kernel \(K(x,B)\) 有两个要求。把它看成目标集合 \(B\) 的函数时，对每个给定的 \(x\)，它都是一个概率测度。把它看成起点 \(x\) 的函数时，对每个给定的 \(B\)，它都必须是 measurable 的。若状态空间有限，就可以用一个矩阵来表示，每一行都是一个概率向量。</p>
<p>time-homogeneous Markov property 要求，任取可测集合 \(B\)，下面的等式都成立。</p>
\[
P(X_{n+1}\in B\mid\mathcal F_n)=K(X_n,B)
\]
<p>这里的等式按 almost surely 的意义理解，而且每个时刻都使用同一个 kernel。在等式两边再对 \(X_n\) 做一次 conditioning，就得到 one-step law。真正值得追问的是反方向。只用相邻观测对学到的这个分布，在我们额外知道全部历史后，还能不能给出正确的预测？</p>
<p>沿用第 1 周从 indicator 出发的论证，可以把 indicator 换成任意有界可测的 test function \(f\)。记 \(Kf(x)=\int f(y)K(x,dy)\)。如果模型只检验 \(f(y)=y\)，就可能漏掉历史信息对 conditional variance 或 tail probability 的影响。</p>
`},

      {title:"为什么不能直接迭代一步预测？", html:String.raw`
<p>对于 Markov chain，先在 tower property 的内层放入较多的历史信息，再把可用的历史往前退一步。</p>
\[
\begin{aligned}
E[f(X_{n+2})\mid\mathcal F_n]
&amp;=E[E[f(X_{n+2})\mid\mathcal F_{n+1}]
            \mid\mathcal F_n]\\
&amp;=E[Kf(X_{n+1})\mid\mathcal F_n]\\
&amp;=K(Kf)(X_n).
\end{aligned}
\]
<p>第一个等号用到了信息集合之间的包含关系。接下来两个等号分别把 Markov property 用在 \(f\) 和 \(Kf\) 上。把函数取成 indicator，就得到 Chapman–Kolmogorov equation。在有限状态下，它写成 \((K^2)_{ij}=\sum_k K_{ik}K_{kj}\)。</p>
<p>有一个很容易犯的错误。在对当前状态做 conditioning 时，先经过 \(\sigma(X_{n+1})\) 再回到 \(\sigma(X_n)\)，以为可以直接使用 tower property。一般情况下，这两个 σ-algebra 谁也不包含谁。若系统有记忆，内层期望里丢掉的 \(X_n\) 恰好可能是有用的信息。</p>
`},

      {title:"一个四状态的反例", html:String.raw`
<p>想象一个只有四个位置的时钟。隐藏状态 \(S_n\) 每一步都向前走一格，走完第 3 格就回到第 0 格。初始位置均匀随机，因此整条路径平移任意整数步，分布都不变。传感器在位置 0、1 时报告 0，在位置 2、3 时报告 1。按初始位置列出连续三次读数。</p>
\[
\begin{array}{c|ccc}
S_0 &amp; X_0 &amp; X_1 &amp; X_2\\ \hline
0&amp;0&amp;0&amp;1\\
1&amp;0&amp;1&amp;1\\
2&amp;1&amp;1&amp;0\\
3&amp;1&amp;0&amp;0
\end{array}
\]
<p>每行的概率都是 \(1/4\)，相邻两列中四种可能的组合各出现一次。因此，无论当前读数是多少，拟合出的 transition matrix 对应的那一行都是 \((1/2,1/2)\)。矩阵平方后仍然是它自己。可是从表中可以直接看出，真实系统一定满足 \(X_2=1-X_0\)。特别地，</p>
\[
\begin{aligned}
P(X_2=0\mid X_1=0)&amp;=1/2,\\
P(X_2=0\mid X_1=0,X_0=0)&amp;=0.
\end{aligned}
\]
<p>从均匀分布出发，仅根据相邻观测对构造的 simulator 会以 \(1/8\) 的概率生成 000。真实时钟绝不可能给出这三个连续读数。初始相位均匀，保证了观测过程具有 stationarity。至于能否丢掉历史，stationarity 本身没有给出保证。</p>
`},

      {title:"什么情况下可以把状态合并？", html:String.raw`
<p>设隐藏的 Markov chain 的 transition matrix 为 \(P\)。按传感器读数把隐藏状态分组。对每个出发状态 \(i\) 和每个目标组 \(D\)，算出下一步进入目标组的概率 \(r_i(D)=\sum_{j\in D}P_{ij}\)。现在假设 \(r_i(D)\) 的取值与具体的 \(i\) 无关，只取决于它所在的出发组 \(C\)，而且对每个目标组 \(D\) 都成立。把这个共同的值记为 \(K(C,D)\)。</p>
<p>假如已知的观测历史以 \(C\) 结尾，那么当前隐藏状态的 posterior weights 是一组 \(w_i\)，集中在 \(C\) 内。下一步进入指定目标组的概率为</p>
\[
\sum_{i\in C}w_i r_i(D)=K(C,D)\sum_{i\in C}w_i=K(C,D).
\]
<p>这些权重完全可以依赖过去的所有读数。只要组内各状态的转移概率相同，加权后就不再依赖这些权重。这个充分条件叫作 strong lumpability。回到时钟，位置 0 和位置 1 对下一步能否读到 1 给出了相反的答案。不过，如果某个模型不满足这个条件，还需结合实际的初始分布和可发生的历史，才能判断观测过程是否有记忆。</p>
`},

      {title:"连续状态下怎样检验？", html:String.raw`
<p>考虑一个均值为零、方差为一的 stationary Gaussian process，记 \(r_k=E[X_0X_k]\)。这里说的 Gaussian 是指任取有限多个时刻，得到的向量都服从 joint Gaussian distribution。构造 \(U=X_2-r_1 X_1\)。它与 \(X_1\) 的 covariance 为 \(r_1-r_1=0\)。由于二者联合 Gaussian，joint characteristic function 的指数中没有混合项，可以分解成两个 characteristic function 的乘积。因此 \(U\) 和 \(X_1\) 独立。</p>
<p>由此可知，只看相邻观测时得到的预测是 \(r_1 X_1\)，residual variance 是 \(1-r_1^2\)。更早的读数能否改善预测？从 \(X_0\) 中去掉能由 \(X_1\) 预测的部分，剩下 \(V=X_0-r_1X_1\)。如果 \(E[UV]\) 不为零，就说明一步预测的 residual 仍与历史中的某个量相关。按照第 1 周的结论，真正给定全部历史得到的 conditional mean，其 residual 必须与这个量正交。</p>
<p>这个检验可以帮你否定一个不合适的状态选择。即使某一项 covariance 检验通过了，也还不足以证明完整的 Markov property。尤其在联合分布不是 Gaussian 的情况下，两个 residual 即使不相关也可能彼此依赖。</p>
`},

      {title:"每一步都加入独立噪声的 AR(1) 模型", html:String.raw`
<p>构造一个系数满足 \(|a|&lt;1\) 的 autoregressive process。先取 \(Y_0\sim N(0,1)\)，再取一列彼此独立的 standard normal innovations \(\xi_1,\xi_2,\ldots\)，整列也与 \(Y_0\) 独立。令</p>
\[
Y_{n+1}=aY_n+\sqrt{1-a^2}\,\xi_{n+1}.
\]
<p>这个噪声系数使方差保持为 \(a^2+(1-a^2)=1\)。独立 Gaussian random variables 的线性组合仍然服从 Gaussian distribution，因此整个初始分布都得以保持。给定过去，新加入的 innovation 仍与过去独立。于是 transition kernel 只取决于 \(Y_n\)，这就证明了 Markov property。再结合初始分布具有不变性，就得到 stationarity。</p>
<p>要算 lag 为 \(k\) 的 covariance，把 \(Y_{n+k}\) 的递推式两边同乘 \(Y_n\) 后取期望。由独立性，包含新 innovation 的乘积期望为零。剩下 \(C(k)=aC(k-1)\)。以 \(C(0)=1\) 为初值，就得到 \(C(k)=a^k\)。</p>
<p>当一个传感器同时观测到多个隐藏分量的叠加时，先按每个分量自己的递推式向前推。然后单独写出只根据传感器读数拟合的 simulator 会遵循什么递推式。两者的差别，在后面研究 reversibility 和长期模拟时还会出现。</p>
`},

      {title:"合上讲义，独立推导", html:String.raw`
<div class="tr-problem"><h5 lang="en">Exercise 1</h5>
<p>仍然看不到时钟的真实位置。现在把最近两次观测组成一对，作为新的状态。列出所有可能的转移，算出从 stationary distribution 出发时出现 0011 的概率。再与只看单次读数的 simulator 比较。</p>
<details><summary lang="en">Compare your derivation</summary>
<p>把表中前两列和后两列配对读，就得到 \(00\to01\to11\to10\to00\)。每一对读数都能唯一确定相位，所以下一对读数是确定的。四个状态的 stationary distribution 是均匀分布。出现 0011 当且仅当最初两次读数为 00，因此概率是 \(1/4\)。若依次生成四个独立且等可能的二进制读数，概率只有 \(1/16\)。</p>
</details></div>
<div class="tr-problem"><h5 lang="en">Exercise 2</h5>
<p>设 \(X_n=(\xi_n+\xi_{n-1})/\sqrt 2\)，其中噪声是一列以全体整数为下标的独立 standard normal random variables。求给定 \(X_n\) 时最优的一步预测。你会用这个预测生成连续三次观测吗？写出一个基于 residual 的检验。</p>
<details><summary lang="en">Compare your derivation</summary>
<p>每个 \(X_n\) 的方差都是一。相邻两项只共享一个 innovation，所以乘积的期望是 \(1/2\)。间隔两步的两项没有共享的 innovation。由 Gaussian conditioning 得到预测 \(X_n/2\)。预测的 residual 与前一次读数的 covariance 是 \(0-(1/2)(1/2)=-1/4\)。这表明 residual 与 \(X_{n-1}\) 不正交。</p>
<p>如果把这个预测加上方差为 \(3/4\) 的独立 Gaussian 噪声，得到的 simulator 对相邻观测给出了正确的 conditional law，但它产生的 lag-two covariance 为 \(1/4\)。请说出 \(X_{n-1}\) 部分透露了哪一个共享的 innovation，并用它解释误差的来源。</p>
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
    title:"当 linearization 无法判断稳定性时",
    lead:String.raw`两个模型在平衡点处给出了相同的速度和一阶导数，有没有可能一个吸引附近的轨道，另一个却把轨道推开？要弄清 linearization 究竟保留了哪些信息，我们得把 phase line 上的箭头变成对整条轨道的估计。`,
    sections:[
      {title:"怎样理解 stability？", html:String.raw`
<p>考虑 \(\dot x=f(x,\mu)\)，先固定实参数 \(\mu\)。假设 \(f\) 关于 \(x\) 连续可微，每个初值就对应唯一的局部解。平衡点（equilibrium） \(x_*\) 满足 \(f(x_*,\mu)=0\)。经过这个点的解是常数解，由解的唯一性，其他轨道无法穿过它。</p>
<p><strong>Lyapunov stability</strong> 要求，对任意容许误差 \(\epsilon&gt;0\)，都能找到 \(\delta&gt;0\)，使得初始距离小于 \(\delta\) 的所有轨道，在今后任意时刻与 \(x_*\) 的距离都小于 \(\epsilon\)。<strong>Local attraction</strong> 则要求从附近出发的轨道最后都趋于 \(x_*\)。两者同时成立时，我们称之为 local asymptotic stability。</p>
<p><strong>Local exponential stability</strong> 还要控制收敛速度。它要求存在常数 \(C,\alpha&gt;0\) 和一个固定的邻域，使得从这个邻域出发的所有解都满足</p>
\[
|x(t)-x_*|\le C e^{-\alpha t}|x(0)-x_*|
\]
<p>这个估计要对所有 \(t\ge0\) 成立，而且换一个邻域内的初值，常数也不能变。用方程 \(\dot x=0\) 就能看清 stability 和 attraction 的区别。每条轨道都停留在初始位置，所以每个点都稳定，但没有哪个点能吸引附近的其他点。</p>
`},

      {title:"从导数的符号推到轨道估计", html:String.raw`
<p>作平移 \(u=x-x_*\)，把 equilibrium 移到原点。由可微性，方程可以写成 \(\dot u=au+r(u)\)，其中 \(a=f_x(x_*,\mu)\)，并且当位移趋于零时 \(r(u)/u\to0\)。选取二次函数 \(V(u)=u^2/2\) 来衡量偏离程度，就能避免在原点对绝对值求导。</p>
<p>若 \(a&lt;0\)，可以把邻域半径取得足够小，使得其中处处有 \(|r(u)|\le |a||u|/2\)。在轨道离开这个邻域之前，我们都有</p>
\[
\dot V=au^2+ur(u)\le \frac a2 u^2=aV.
\]
<p>两边乘上 \(e^{-at}\)。由于乘积 \(e^{-at}V(t)\) 的导数非正，得到 \(V(t)\le e^{at}V(0)\)。现在反过来检查轨道会不会离开邻域。假如存在第一次离开的时刻，\(V\) 在那一刻必然比初始时更大，这就和刚得到的上界矛盾。因此轨道始终留在这个邻域，并且可以延拓到所有正时间。最后开平方得到 \(|u(t)|\le e^{at/2}|u(0)|\)。</p>
<p>若 \(a&gt;0\)，在同样选出的邻域中可以沿相反方向估计，得到 \(\dot V\ge aV\)。只要初始位移非零，轨道就必须在有限时间内离开某个固定的小邻域。否则，下界 \(e^{at}V(0)\) 迟早会超过函数在该邻域内的最大值。若 \(a=0\)，线性项消失了，就无法再用它压住余项。</p>
`},

      {title:"参数变化时，平衡点怎样移动？", html:String.raw`
<p>先看 saddle-node 方程 \(\dot x=\mu-x^2\)。第一步是求所有 equilibrium。当 \(\mu&gt;0\) 时，有两个根。把两条分支分别代入 \(f_x=-2x\)，就知道负分支排斥附近的轨道，正分支吸引附近的轨道。还可以在每个区间任选一点，直接检查速度的正负。</p>
\[
\begin{array}{c|ccc}
x &amp; x&lt;-\sqrt\mu&amp; |x|&lt;\sqrt\mu &amp; x&gt;\sqrt\mu\\ \hline
\dot x &amp; - &amp; + &amp; -\\
\text{motion} &amp;\leftarrow&amp;\rightarrow&amp;\leftarrow
\end{array}
\]
<p>当 \(\mu\downarrow0\) 时，正分支上的局部线性衰减率是 \(2\sqrt\mu\)。要把一个小扰动缩小到原来的某个固定比例，需要的时间越来越长。靠近两条分支相碰的地方，即使初值偏离了 equilibrium，短时间的数值模拟也可能看起来几乎静止。</p>
<p>当 \(\mu=0\) 时，两侧的箭头都向左。对 \(x_0\ne0\) 分离变量，得到 \(1/x(t)=1/x_0+t\)。如果 \(x_0&gt;0\)，则解 \(x\) 从右侧趋于零。如果 \(x_0&lt;0\)，轨道会远离原点，并在时刻 \(-1/x_0\) 发散。因此，只从一侧吸引轨道不能满足要求两侧都稳定的定义。当 \(\mu&lt;0\) 时，速度处处为负，已经没有 equilibrium。</p>
`},

      {title:"能吸引轨道，是否就有指数收敛？", html:String.raw`
<p>再看 \(\dot x=-x|x|\)。原点处速度的导数为零，但两侧的箭头都朝向原点。沿非零轨道，距离 \(s=|x|\) 满足 \(\dot s=-s^2\)。分离变量并积分，得到</p>
\[
s(t)=\frac{s(0)}{1+t\,s(0)}.
\]
<p>距离单调不增给出 stability，令时间趋于无穷就得到 attraction。现在固定一个任意小的 \(s(0)&gt;0\)。无论正数 \(\alpha\) 取得多小，比值 \(e^{\alpha t}/(1+t\,s(0))\) 最终都会变得任意大。因此，即使允许指数估计前面乘上一个很大的常数，这个估计仍然不成立。</p>
<p>把速度改成 \(+x|x|\)，原点处的导数仍然是零，两个箭头却同时掉了头。决定稳定性的是第一个没有消失的非线性项。再回想 saddle-node 的临界情形，如果数值实验只从原点一侧出发，也会漏掉两侧行为的差异。</p>
`},

      {title:"从连续的 flow 到离散的 map", html:String.raw`
<p>对于迭代 \(x_{k+1}=T(x_k)\)，一个 fixed point 满足 \(T(x_*)=x_*\)。如果 \(|T'(x_*)|&lt;1\)，而且 \(T'\) 连续，就能选取一个常数 \(q&lt;1\)，让它在 fixed point 附近的一小段区间内成为 \(|T'|\) 的上界。由 mean value theorem，</p>
\[
|x_{k+1}-x_*|\le q|x_k-x_*|.
\]
<p>因此，一旦进入这个区间，迭代就不会离开。连续使用这个估计，距离至多按 \(q^k\) 的速度衰减。负的 multiplier 可以让迭代点交替落在两侧，同时不断靠近 fixed point。若 multiplier 的绝对值等于一，就要直接分析迭代式。例如 \(T(x)=-x\) 会让每个非零初值在两个位置之间来回跳动。原点稳定，却不吸引它们。下一周我们会看到，选取某个时间步长就能把一个严格吸引的 flow 变成这个 map。</p>
`},

      {title:"有限时间内，模型误差会放大多少？", html:String.raw`
<p>第 2 周的时钟只走两步就暴露了误差。即使状态选取得当，模型里很小的偏差也可能被动力学放大。考虑从相同初值出发的两个方程 \(\dot x=f(x)\) 和 \(\dot y=g(y)\)。假设两条轨道都停留在同一个区域内，其中 \(|f-g|\le\eta\)，并且 \(f\) 满足 Lipschitz 条件，常数记作 \(L\)，这里 \(L&gt;0\)。</p>
<p>先把两个方程分别积分并相减，在被积函数中加上再减去 \(f(y)\)，然后取绝对值，就得到</p>
\[
|x(t)-y(t)|\le\int_0^t(L|x(s)-y(s)|+\eta)\,ds.
\]
<p>把右端记为 \(B(t)\)。它满足 \(B(0)=0\) 和 \(B'\le LB+\eta\)。两边乘以 \(e^{-Lt}\)，从零开始积分，就得到 \(|x(t)-y(t)|\le\eta(e^{Lt}-1)/L\)。固定观察时间后，只要 \(\eta\) 足够小，上界就很小。但如果把观察时间拉长，这个上界会不断增长。</p>
<p>试试特例 \(f(x)=-x\) 和 \(g(x)=-x+\eta\)。直接求解可知，两条轨道的距离恰好是 \(\eta(1-e^{-t})\)。先前的推导过早取了绝对值，把系统本身的 damping 丢掉了。保留这部分稳定性信息，就有机会把有限时间估计加强为对所有时间一致成立的估计。</p>
`},

      {title:"合上讲义，独立推导", html:String.raw`
<div class="tr-problem"><h5 lang="en">Exercise 1</h5>
<p>画出 \(\dot x=\mu x-x^2\) 的 equilibrium branches。分别考虑 \(\mu\) 为正和为负时各分支的稳定性，再单独分析 \(\mu=0\)。与 saddle-node 相比，分支的变化有什么不同？</p>
<details><summary lang="en">Compare your derivation</summary>
<p>因式分解得到 \(x=0\) 和 \(x=\mu\)。无论参数取正还是取负，两条分支都存在。两处的导数分别为 \(\mu\) 和 \(-\mu\)。在零分支上，\(\mu\) 为负时有吸引性，\(\mu\) 为正时有排斥性。另一条分支刚好相反。参数为零时，方程变成 \(\dot x=-x^2\)，只有从右侧出发的轨道会趋于零。这个 transcritical bifurcation 的特点是两条分支交换稳定性，而 saddle-node 在参数越过临界值后会同时失去两条分支。</p>
</details></div>
<div class="tr-problem"><h5 lang="en">Exercise 2</h5>
<p>设 \(T(x)=x/(1+|x|)\)。求 \(T'(0)\)，写出经过 \(k\) 步后到原点的距离，并求使非零初始距离减半所需的最少步数。原点附近是否存在统一的减半时间？</p>
<details><summary lang="en">Compare your derivation</summary>
<p>在零点处，差商是 \(1/(1+|x|)\)，极限为 1。对迭代式的绝对值取倒数，得到 \(1/|x_{k+1}|=1/|x_k|+1\)。逐次相加可得 \(|x_k|=|x_0|/(1+k|x_0|)\)，所以第一次减半需要 \(\lceil1/|x_0|\rceil\) 步。初值越靠近零，所需步数就可以越大。从显式公式也能直接看出区间的不变性和轨道的收敛性。</p>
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
    title:"从时间离散到 optimization",
    lead:String.raw`一个二阶方法可以更准确地跟踪 gradient flow，但在同样计算两次梯度之后，留下的目标函数值反而更大。为什么会这样？我们把轨道误差、目标函数的下降幅度和每一步的计算成本分开来算。`,
    sections:[
      {title:"连续的 gradient flow 怎样降低目标函数？", html:String.raw`
<p>设 \(F:\mathbb R^d\to\mathbb R\) 可微，梯度满足 Lipschitz 条件，常数为 \(L\)，其中 \(L&gt;0\)。假设最小值 \(F_*\) 可以取到。沿着 gradient flow \(\dot x=-\nabla F(x)\)，由 chain rule 得到</p>
\[
\frac{d}{dt}F(x(t))=-\|\nabla F(x(t))\|^2.
\]
<p>从零积分到时刻 \(T\)，就得到梯度范数平方的时间积分不超过 \(F(x(0))-F_*\)。所以在 \([0,T]\) 内，至少有一个时刻，梯度范数的平方不超过初始目标差除以 \(T\)。这个结论离找到最小值还有多远？想想在 saddle point 附近，梯度也可能很小。</p>
<p>若再假设 Polyak–Łojasiewicz inequality \(\|\nabla F(x)\|^2\ge 2\mu(F(x)-F_*)\) 成立，其中 \(\mu&gt;0\)，就能得到更强的结论。记 \(D(t)=F(x(t))-F_*\)，于是 \(\dot D\le-2\mu D\)。用第 3 周的 integrating factor，就得到 \(D(t)\le e^{-2\mu t}D(0)\)。</p>
<p>以正定二次函数 \(F(x)=x^\top Hx/2\) 为例。假设 \(H\) 对称，把 \(x\) 在一组标准正交的 eigenvectors 下展开。梯度范数的平方是各个坐标平方按 \(\lambda_i^2\) 加权求和，而目标差的两倍用的权重是 \(\lambda_i\)。取 \(\mu=\lambda_{\min}(H)\)，对每个方向分别比较两个权重，就证明了这个不等式。</p>
`},

      {title:"走有限的一步，怎样保证下降？", html:String.raw`
<p>固定当前点 \(x\)，取位移 \(s\)。沿连接起点和终点的线段，对 \(F(x+\theta s)\) 关于线段参数的导数积分。在被积函数中加上再减去起点处的梯度，把含起点梯度的项移到左边。</p>
\[
\begin{aligned}
&amp;F(x+s)-F(x)-\nabla F(x)^\top s\\
&amp;=\int_0^1\!\big(\nabla F(x+\theta s)
-\nabla F(x)\big)^\top s\,d\theta .
\end{aligned}
\]
<p>用 Cauchy–Schwarz inequality 和梯度的 Lipschitz 条件，右侧被积函数的上界为 \(L\theta\|s\|^2\)。对线段参数积分得到 \(L\|s\|^2/2\)。代入 \(s=-h\nabla F(x)\)，便有</p>
\[
F(x+s)\le F(x)-h(1-Lh/2)\|\nabla F(x)\|^2.
\]
<p>由这个 descent lemma，当 \(0&lt;h&lt;2/L\) 时，只要梯度非零，目标函数就严格下降。取 \(h=1/L\) 时，估计中能保证的下降系数 \(h-Lh^2/2\) 最大。若再用前面的梯度不等式，新目标差至多是原来的 \((1-\mu/L)\) 倍。对于正定二次函数，如果用最小和最大 eigenvalue 作为谱界，\(L/\mu\) 就是 spectral condition number。即使最快的方向一步就被消去，最慢的方向仍会限制整体的下降保证。</p>
`},

      {title:"推导一个两阶段方法", html:String.raw`
<p>先取一个标量 mode \(\dot x=-\lambda x\)，其中 \(\lambda&gt;0\)，记 \(z=h\lambda\)。精确解走一步的 amplification factor 为 \(e^{-z}\)。Heun’s method 先用 Euler 做一次预测得到 \(y\)，再把起点和预测点的两个斜率取平均。</p>
\[
\begin{aligned}
y&amp;=x-h\lambda x=(1-z)x,\\
x^+&amp;=x-\tfrac{h\lambda}{2}(x+y)\\
&amp;=(1-z+z^2/2)x.
\end{aligned}
\]
<p>把最后得到的 amplification factor 记作 \(R(z)\)。在零附近展开，它和指数函数直到二次项都一致，单步误差是 \(z^3\) 量级。对这个 mode，目标函数新旧值之比为 \(R(z)^2\)。因为 \(R(z)=((z-1)^2+1)/2\)，它始终为正，所以严格衰减的条件就简化成 \(R(z)&lt;1\)，也就是 \(0&lt;z&lt;2\)。</p>
<p>取 \(z=2\)，Heun 走一步以后，任意初值都留在原位。Euler 的预测点则变号，大小不变。与此同时，精确的 flow 仍在继续衰减。方法的阶数描述步长趋于零时的行为。给定一个有限步长后能否衰减，还要检查 stability interval。</p>
`},

      {title:"同样算两次梯度，哪种方法降得更多？", html:String.raw`
<p>在一个时间区间内固定 \(z=1.8\)，区间长度为 \(h\)。Heun 需要计算两次梯度。连续做两步步长为 \(h/2\) 的 explicit Euler，也恰好计算两次梯度，并走过同样长的时间。两个半步合起来的 amplification factor 为 \((1-z/2)^2=0.01\)。Heun 给出的结果为 \(1-1.8+1.8^2/2=0.82\)。</p>
\[
\begin{array}{c|cc}
&amp;x^+/x&amp; F(x^+)/F(x)\\ \hline
\text{Flow}&amp;e^{-1.8}&amp;e^{-3.6}\\
\text{Heun}&amp;0.82&amp;0.6724\\
\text{Two half steps}&amp;0.01&amp;0.0001
\end{array}
\]
<p>在这个步长下，两个半步对轨道的逼近也更准确。现在改取 \(z=0.4\)。精确的 amplification factor 约为 \(0.67032\)，Heun 给出 \(0.68\)，两个半步给出 \(0.64\)。这一次 Heun 更接近精确轨道，但两个半步得到的目标函数值更小。只看一个步长的表现，很容易混淆这两种比较标准。</p>
`},

      {title:"如何公平地比较优化算法？", html:String.raw`
<p>对称正定的二次函数可以按 eigenmode 分开处理。若积分方法在各方向上的 amplification factor 为 \(R(h\lambda_i)\)，那么在所有非零初始点中，最坏的目标函数比值是 \(\max_i |R(h\lambda_i)|^2\)。证明时先把比值写成一个加权平均，权重正比于 \(\lambda_i x_i^2\)。这就给出了上界。再把初值放在达到最大值的 eigenvector 上，就能取到这个上界。</p>
<p>假设每步需要计算 \(s\) 次梯度，总预算恰好能被 \(s\) 整除。要比较每次梯度计算带来的收缩，可以把最坏情形的比值取 \(1/s\) 次幂。在相同的谱区间上，允许每种方法分别选择自己的最优步长。若比较实际运行时间，内层求解和被拒绝的步子也要计入成本。对非二次目标函数，Hessian 和它的 eigenvectors 在不同 stage 之间都可能改变。此时，标量分析可以指导你设计测试问题。要证明下降，还得给出沿实际计算路径成立的估计。</p>
<p>这给高阶时间离散提出了一个具体的研究问题。在明确的光滑性假设下，增加 stage 数能否改善单位计算成本下最坏情形的收缩率？仅仅比原方法多匹配了指数函数展开中的一项，还回答不了这个问题。</p>
`},

      {title:"implicit stage 对衰减有什么影响？", html:String.raw`
<p>在 implicit stage 中，计算斜率时会用到尚未求出的下一步。为看清这个选择带来的变化，引入权重 \(0\le\theta\le1\)，考虑</p>
\[
x^+=x-h\lambda[(1-\theta)x+\theta x^+].
\]
<p>把所有含未知量的项移到左边。此时 \(x^+\) 前的系数变成 \(1+\theta z\)，右边的已知量是 \([1-(1-\theta)z]x\)。例如取 \(\theta=2/3\)，得到的 amplification factor 是 \((3-z)/(3+2z)\)。它在 \(z=3\) 处为零，随后改变符号，并趋于 \(-1/2\)，这里取的极限是 \(z\to\infty\)。因而对很 stiff 的 mode，走完一步仍会留下约四分之一的能量。</p>
<p>对线性方程，两个端点的斜率平均值恰好等于中点处的斜率。梯度具有非线性时，这个等式一般不再成立。比较方法时应写清楚求解的是哪个 stage equation，以及求解的容差是多少。若前面标量方程的 residual 大小为 \(e\)，把残差除以未知量的系数，就得到计算值与精确求解该 stage 所得值之间的距离 \(e/(1+\theta z)\)。</p>
`},

      {title:"合上讲义，独立推导", html:String.raw`
<div class="tr-problem"><h5 lang="en">Exercise 1</h5>
<p>不使用 Polyak–Łojasiewicz inequality。迭代 \(N\) 步，每一步的步长均为 \(1/L\)，试推导一个关于梯度范数的上界。这个上界能告诉你最后一步的梯度有多小吗？</p>
<details><summary lang="en">Compare your derivation</summary>
<p>对每个 \(k\)，由有限步长的下降估计可得 \(\|\nabla F(x_k)\|^2\le2L(F(x_k)-F(x_{k+1}))\)。从 \(0\) 加到 \(N-1\)，右端相邻项相消，结果不超过 \(2L(F(x_0)-F_*)\)。两边除以 \(N\)，可知前 \(N\) 个点中最小的梯度范数平方至多为 \(2L(F(x_0)-F_*)/N\)。虽然目标函数值一直下降到最后一个迭代点，但仅凭这个平均值论证，无法给出最后一个迭代点的同阶梯度估计。</p>
</details></div>
<div class="tr-problem"><h5 lang="en">Exercise 2</h5>
<p>取 \(F(x,y)=(x^2+16y^2)/2\)，使用更新公式 \(u^+=u-hM\nabla F(u)\)，其中 \(M=\operatorname{diag}(1,1/4)\)。求两个方向的有效衰减率。取 \(h=1/4\) 时，目标函数新旧值之比最大是多少？若去掉 \(M\) 而保持步长不变，会发生什么？</p>
<details><summary lang="en">Compare your derivation</summary>
<p>缩放后的梯度为 \((x,4y)\)，所以两个方向的 amplification factor 分别是 \(3/4\) 和零。最坏的目标函数比值为 \(9/16\)，在第一条坐标轴上取到。若 \(M=I\)，第二个方向的因子变成 \(1-16/4=-3\)，于是第二条坐标轴上的目标函数值增至原来的九倍。对更大规模的问题，还要把作用一次 \(M\) 的成本考虑进去。</p>
</details></div>
`}
    ],
    readings:[
      ["Explicit Stabilised Gradient Descent for Faster Strongly Convex Optimisation","https://arxiv.org/abs/1805.07199"]
    ]
  },

  // Week 5
  {
    title:"从短时增量推导 generator",
    lead:String.raw`Brownian increment 的均值是零。那为什么在很短的时间里，噪声就能对观测量的期望产生一阶影响？我们从增量的平方出发，依次推到 quadratic variation、Itô’s formula 和 generator，看看这部分贡献究竟从哪里来。`,
    sections:[
      {title:"网格加密时，哪些项会留下来？", html:String.raw`
<p>标准 Brownian motion \(W\) 从零出发，路径连续，互不重叠的时间区间上的增量彼此独立。它的增量满足 \(W_t-W_s\sim N(0,t-s)\)，其中 \(t&gt;s\)。用 filtration \(\mathcal F_s\) 表示截至时刻 \(s\) 已经知道的信息。我们要求 \(W_s\) 在这个时刻可以观测，并且未来的 Brownian increments 与 \(\mathcal F_s\) 独立。</p>
<p>把 \([0,T]\) 等分成 \(n\) 段，每段长度为 \(h=T/n\)。每个增量 \(\Delta W_i\) 与 \(\sqrt h\,Z\) 同分布，其中 \(Z\) 服从标准正态分布。利用 \(EZ^2=1\) 和 \(EZ^4=3\)，可以算出</p>
\[
E[(\Delta W_i)^2]=h,\qquad
\operatorname{Var}((\Delta W_i)^2)=2h^2.
\]
<p>由于各段增量互相独立，所有增量的平方和的期望是 \(T\)，方差是 \(2nh^2=2T^2/n\)。因此，平方和依均方收敛到 \(T\)。再对时间增量做相同的计算，它们的平方和是 \(nh^2=T^2/n\)，极限为零。平常写的 \((dW)^2=dt\)，概括的是许多增量累加后的极限。如果你只取一个 Brownian increment，平方后除以 \(h\)，无论步长多小，结果依然是随机的。</p>
`},

      {title:"为什么 Itô integral 要取左端点？", html:String.raw`
<p>取一列平方可积的系数 \(H_i\)，要求它们在各自区间的左端点 \(t_i\) 就已经确定。考虑和式 \(I=\sum_i H_i\Delta W_i\)。由于 \(E[\Delta W_i\mid\mathcal F_{t_i}]=0\)，逐项做 conditioning 就知道整个和式的期望为零。接着把和式平方。对下标满足 \(i&lt;j\) 的交叉项，在时刻 \(t_j\) 做 conditioning，此时乘积中只有 \(\Delta W_j\) 尚未确定，而它的条件均值为零。对角项中，增量的条件二阶矩为 \(h\)。所以</p>
\[
E[I^2]=\sum_i E[H_i^2]h.
\]
<p>这就是对 step process 成立的 Itô isometry。在 \((E\int_0^T H_s^2\,ds)^{1/2}\) 这个 norm 下用 step processes 做逼近，就可以把结论推广到平方可积的 predictable integrand。所得积分的均值为零，方差也可以通过同一个等式计算。</p>
<p>现在取 \(H_i=W_{t_i}\)。先把相邻两个时刻的平方差展开，再把包含左端点和增量乘积的项单独移到一边。</p>
\[
2W_{t_i}\Delta W_i
=W_{t_{i+1}}^2-W_{t_i}^2-(\Delta W_i)^2.
\]
<p>逐段求和，右侧的平方差首尾相消，最后一项则给出 quadratic variation。这样就证明了 \(\int_0^T W_s\,dW_s=(W_T^2-T)/2\)。如果把每段的左端点换成右端点，和式中会额外多出一整份增量平方和，最后的极限也会多出 \(T\)。</p>
`},

      {title:"怎样从一个短时间步看出 generator？", html:String.raw`
<p>考虑 time-homogeneous diffusion \(dX=b(X)\,dt+\sigma(X)\,dW\)，假设系数满足 Lipschitz 条件，初值为 \(x\)。我们想知道，对未来噪声取平均之后，一个观测量在起始时刻的变化率是多少。记 \(P_h f(x)=E_x f(X_h)\)。当下列极限存在时，它定义了 generator 对这个观测量的作用。</p>
\[
Lf(x)=\lim_{h\downarrow0}\frac{P_h f(x)-f(x)}{h}
\]
<p>为看清极限里可能出现的项，先把系数冻结在起点，令 \(\delta=b(x)h+\sigma(x)\sqrt h Z\)。计算得到 \(E\delta=b(x)h\) 和 \(E\delta^2=\sigma(x)^2h+b(x)^2h^2\)。把 \(f(x+\delta)\) 作 Taylor expansion 并取期望，就会看到一阶导数和二阶导数都有贡献。如果三阶导数有界，余项的期望为 \(O(h^{3/2})\) 量级，这里固定了初始点 \(x\)。因此再除以 \(h\) 之后，余项就趋于零。</p>
<p>冻结系数帮我们猜到了公式。要验证真实过程的结论，对 \(C^2\) 函数使用 Itô’s formula，得到</p>
\[
\begin{aligned}
f(X_t)-f(x)
&amp;=\int_0^t (bf'+\tfrac12\sigma^2f'')(X_s)\,ds\\
&amp;\quad+\int_0^t(\sigma f')(X_s)\,dW_s .
\end{aligned}
\]
<p>若 \(f\) 光滑且有紧支撑，随机积分的被积函数有界，所以随机积分均值为零。drift 项中的被积函数也连续有界。对等式两边取期望，除以时间长度，再令 \(t\downarrow0\)，就得到 \(Lf=bf'+\sigma^2 f''/2\)。如果观测量是多项式，取期望之前还应检查所需的 moment bounds。</p>
`},

      {title:"怎样读懂一个 mean-reverting SDE？", html:String.raw`
<p>考虑 \(dX=-\theta X\,dt+\eta\,dW\)，其中 \(\theta&gt;0\)。不管当前状态在零的哪一侧，drift 都把它拉向零，而噪声持续带来波动。两边乘以确定性的 integrating factor \(e^{\theta t}\)。它具有 finite variation，所以与 \(X\) 的 quadratic covariation 为零。使用乘积公式时，两个 drift 项恰好抵消。</p>
\[
d(e^{\theta t}X_t)
=\theta e^{\theta t}X_t\,dt+e^{\theta t}dX_t
=\eta e^{\theta t}\,dW_t .
\]
<p>积分以后，右端的 stochastic integral 有一个确定性的被积函数。用独立 Gaussian 增量的加权和去逼近，就能看出积分也是 Gaussian 的。由 Itô isometry，其方差等于权重平方的积分。还可以用一个简单方法检查衰减速度。让两条轨道分别从 \(x,y\) 出发，却使用同一条噪声路径。把两个方程相减，随机项就消失了，解得 \(X_t^x-X_t^y=e^{-\theta t}(x-y)\)。</p>
<p>这就是 Ornstein–Uhlenbeck process，简称 OU process。现在你有两条路线计算它的矩。一条用 integrating factor 和 Itô isometry，另一条把坐标函数和它的平方分别代入 Itô’s formula。请在纸上各算一遍，尤其要能说明每个因子 2 是从哪一步来的。</p>
`},

      {title:"换成 multiplicative noise 会怎样？", html:String.raw`
<p>考虑 \(dX=aX\,dt+cX\,dW\)，初值 \(X_0=x&gt;0\)。先在 \(X&gt;0\) 的区域内，对 \(\log X\) 使用 generator。一阶导数贡献 \(a\)，二阶导数贡献 \(-c^2/2\)，随机项的系数则变成 \(c\)。积分得到</p>
\[
\log X_t=\log x+(a-c^2/2)t+cW_t.
\]
<p>对两边取指数，就得到一个在任意有限时间内都为正的候选解。再对这个指数函数用一次 Itô’s formula，可以还原出原方程。这样就验证了解的正性，无需事先假定它永远不会到达零。由于 \(E[e^{cW_t}]=e^{c^2t/2}\)，解的均值为 \(xe^{at}\)。又由于正态项关于零对称，解的 median 为 \(xe^{(a-c^2/2)t}\)。当 \(0&lt;a&lt;c^2/2\) 时，这两个量一个增长，另一个下降。同一个 SDE，选择不同的观测量，得到的趋势都可能相反。</p>
`},

      {title:"怎样对 diffusion 做时间采样？", html:String.raw`
<p>第 4 周比较了两种方法在相同物理时间内的表现。加入噪声以后，选择观测量就更加重要。假设每隔 \(h\) 记录一次前面那个 OU process。把乘上 integrating factor 后的方程在 \([t,t+h]\) 上积分，就得到</p>
\[
X_{t+h}=e^{-\theta h}X_t+
\eta\int_t^{t+h} e^{-\theta(t+h-s)}\,dW_s.
\]
<p>积分中的权重是确定的，而且整个积分只用到未来的 Brownian increments，因此它与过去独立。互不重叠的采样区间给出相互独立的 innovations，这和第 2 周的 AR(1) 模型完全对应。现在只差算出 innovation variance，就能完整写出 Gaussian transition law。</p>
<p>Euler–Maruyama 方法使用的 multiplier 为 \(1-\theta h\)，innovation variance 为 \(\eta^2 h\)。一般来说，若递推式的 multiplier 为 \(a\)，各步加入相互独立、均值为零、方差为 \(q&gt;0\) 且与过去独立的噪声，那么 invariant variance \(v\) 必须满足 \(v=a^2v+q\)。只有 \(|a|&lt;1\) 才可能有这样的方差。即便在这个范围内，改变任一系数也可能改变 invariant variance。试试把步长选到恰好让 Euler 的 multiplier 为零。这样做会把相邻两个时刻的依赖关系全部消掉。</p>
`},

      {title:"合上讲义，独立推导", html:String.raw`
<div class="tr-problem"><h5 lang="en">Exercise 1</h5>
<p>先直接展开 Gaussian moment，求出 \(E_x[(x+W_t)^4]\)。然后换一种方法，用 Brownian motion 的 generator，从平方函数开始推到四次方。为什么这次取期望时可以把 stochastic integral 去掉？</p>
<details><summary lang="en">Compare your derivation</summary>
<p>中心化的 Gaussian random variable 的奇数阶矩为零。直接展开得到 \(x^4+6x^2t+3t^2\)。又因为 \(L=\tfrac12\partial_{xx}\)，所以 generator 作用在平方函数上得到 1，作用在四次方函数上得到 \(6x^2\)。先算二阶矩，再代入四阶矩的积分等式，就得到 \(x^4+6\int_0^t(x^2+s)\,ds\)，展开后是同一个多项式。四次方对应的随机积分中，被积函数为 \(4(x+W_s)^3\)。它的平方在有限时间内对时间和概率都可积，因为 Gaussian 的六阶矩在这个有限区间内有统一上界。</p>
</details></div>
<div class="tr-problem"><h5 lang="en">Exercise 2</h5>
<p>对前面的 multiplicative noise 模型，走一步步长为 \(h\) 的 Euler–Maruyama，求出二阶矩。把它和精确解的二阶矩都展开到一阶，比较系数。</p>
<details><summary lang="en">Compare your derivation</summary>
<p>离散一步得到 \(x(1+ah+c\sqrt h Z)\)。平方再取期望，结果为 \(x^2[1+(2a+c^2)h+a^2h^2]\)。从对数变换得到的精确解则给出 \(x^2 e^{(2a+c^2)h}\)。两者的一阶系数相同。若把噪声增量的平方直接丢掉，括号中就会少掉 \(c^2h\)，在一阶就已经出现误差。</p>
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
    title:"从 stationarity 到 reversibility",
    lead:String.raw`第 2 周的隐藏时钟只能沿一个方向转。如果隐藏系统正放和倒放看起来完全一样，传感器读数还会带有记忆吗？我们先推导反向转移概率，再把一条 reversible Markov chain 的两个状态合并，算出忽略历史究竟会带来多大的误差。`,
    sections:[
      {title:"平衡时的概率流", html:String.raw`
<p>设 \(S_n\) 是一条有限状态的 Markov chain，transition matrix 为 \(P\)，并且有一个各分量都严格为正的 stationary distribution \(\pi\)。让链从 \(\pi\) 出发。用行向量表示分布，stationarity 就是 \(\pi P=\pi\)。在平衡状态下，相邻两个时刻的联合概率为</p>
\[
J_{ij}=P(S_0=i,S_1=j)=\pi_i P_{ij}.
\]
<p>这张表的两个 marginal distributions 都是 \(\pi\)。对每行求和，用到的是 \(P\) 的每行之和为一。对每列求和，用到的是 stationarity。<strong>Detailed balance</strong> 进一步要求整张表关于对角线对称，即 \(\pi_iP_{ij}=\pi_jP_{ji}\)。把这个等式对 \(i\) 求和，就能推出 stationarity。</p>
<p>对于 Markov chain，相邻两个时刻的对称性可以一直推广到整条路径。以三个时刻为例，在 \(\pi_{i_0}P_{i_0 i_1}P_{i_1 i_2}\) 中，用 detailed balance 把前两个因子改写成 \(\pi_{i_1}P_{i_1 i_0}\)。再把 stationary distribution 的权重沿着下一次转移往后移，就得到 \(\pi_{i_2}P_{i_2 i_1}P_{i_1 i_0}\)。沿路径反复这样做，最后得到的正是反向路径的概率。这就说明了平衡状态下的 reversibility。</p>
`},

      {title:"怎样从现在反推过去？", html:String.raw`
<p>给定中间时刻的状态 \(S_1=j\)。直接使用 Bayes’ rule，就能写出 reverse transition matrix。</p>
\[
P^{\leftarrow}_{ji}=P(S_0=i\mid S_1=j)
=\frac{\pi_iP_{ij}}{\pi_j}.
\]
<p>由 stationarity 知道它的每一行之和为一。要进一步得到 \(P^{\leftarrow}_{ji}=P_{ji}\)，则需要 detailed balance。后面分析过去的观测怎样帮助预测未来时，这个区别很重要。</p>
<p>把连续三个状态组成的路径概率除以 \(\pi_j\)，就会得到下面的乘积分解。</p>
\[
P(S_0=i,S_2=k\mid S_1=j)
=P^{\leftarrow}_{ji}P_{jk}.
\]
<p>这个分解告诉我们，给定中间时刻的完整状态后，过去与未来具有 conditional independence。再加上 reversibility，前后两个方向的 conditional law 也相同。如果中间时刻只能看到一个粗化后的读数，就需要对那些看不见的状态求平均。先把两个量相乘再平均，与分别平均后再相乘，通常会有差别。</p>
`},

      {title:"一条可逆的隐藏链", html:String.raw`
<p>取三个状态 \(1,2,3\)，令 transition matrix 为</p>
\[
P=\frac1{10}\begin{pmatrix}
6&amp;1&amp;3\\
1&amp;8&amp;1\\
3&amp;1&amp;6
\end{pmatrix}.
\]
<p>矩阵对称且每行之和为一，所以均匀分布满足 detailed balance。传感器在状态 1、2 时都报告 \(X=A\)，在状态 3 时报告 \(X=B\)。平衡时 \(P(X=A)=2/3\)。给定读数 \(A\)，两个可能的隐藏状态各占一半。给定读数 \(B\)，则能唯一确定隐藏状态。</p>
<p>从隐藏状态 1 和 2 出发，下一步读到 \(B\) 的概率分别为 \(0.3\) 和 \(0.1\)。对它们取平均得到 \(0.2\)。若当前读数是 \(B\)，下一步读数保持不变的概率为 \(0.6\)。因此按 \(A,B\) 的顺序排列，仅用相邻读数拟合出的 transition kernel 为</p>
\[
K=\begin{pmatrix}.8&amp;.2\\.4&amp;.6\end{pmatrix}.
\]
<p>平衡时从 \(A\) 流向 \(B\) 的概率为 \((2/3)(.2)\)，反方向的概率为 \((1/3)(.4)\)，二者相等。可见，无论是实际观测得到的相邻读数概率表，还是根据它拟合的 simulator，都通过了对称性检验。</p>
`},

      {title:"丢掉历史，预测会差多少？", html:String.raw`
<p>从 \(B\) 出发，计算两步后再次读到 \(B\) 的概率。真实系统要按三个可能的中间状态分别求和，simulator 则只按两种传感器读数求和。</p>
\[
\begin{aligned}
(P^2)_{33}&amp;=.3^2+.1^2+.6^2=.46,\\
(K^2)_{BB}&amp;=.4\cdot.2+.6^2=.44 .
\end{aligned}
\]
<p>要找到差异的来源，就对观测历史 \(B,A\) 做 conditioning。中间时刻的隐藏状态为 1 或 2 的后验概率分别是 \(.3/.4=3/4\) 和 \(.1/.4=1/4\)。所以再下一步读到 \(B\) 的概率为 \((3/4)(.3)+(1/4)(.1)=.25\)。simulator 在这里用的却是 \(.2\)。第一步读到 \(A\) 的概率为 \(.4\)，因此这一部分路径贡献的误差恰好是 \(.4(.25-.2)=.02\)。</p>
<p>观测过程本身的路径分布也具有时间反演对称性。原因很简单，每个时刻都用同一个传感器，先反转路径再读数，与先读数再反转读数的顺序，结果完全相同。即使有这样强的对称性，观测过程依然可能保留记忆。</p>
`},

      {title:"从 operator 的角度再看一次", html:String.raw`
<p>对定义在隐藏状态上的函数，使用加权 inner product \(\langle f,g\rangle_\pi=\sum_i\pi_i f_i g_i\)。forward operator 把 \(g\) 变成下一步函数值的条件均值。把 inner product 展开，再按到达状态重新分组。</p>
\[
\begin{aligned}
\langle f,Pg\rangle_\pi
&amp;=\sum_{i,j}\pi_i f_i P_{ij}g_j\\
&amp;=\sum_j\pi_j g_j\sum_iP^{\leftarrow}_{ji}f_i\\
&amp;=\langle P^{\leftarrow}f,g\rangle_\pi.
\end{aligned}
\]
<p>由此可见，reverse operator 是 forward operator 的 adjoint。若满足 detailed balance，\(P\) 就是 self-adjoint。反过来，只需把两个函数分别取成状态 \(i,j\) 的 indicator，代入 self-adjointness 的等式，就能恢复 detailed balance。</p>
<p>令 \(Q\) 表示按平衡分布的权重在传感器每一组内取平均，这正是第 1 周的 conditional expectation。只依赖于读数的 observable \(f\) 在每组内是常数，所以 \(Qf=f\)。若知道完整状态，一步预测为 \(Pf\)。若只知道当前读数，预测就变为 \(QPf\)。取 \(f=1_B\)，这两个预测向量分别是 \((.3,.1,.6)\) 和 \((.2,.2,.6)\)。请写出被 \(Q\) 丢掉的那个分量。它的大小可以帮你判断，选择什么 observable 更容易发现被忽略的记忆。</p>
`},

      {title:"究竟损失了多少信息？", html:String.raw`
<p>给定隐藏状态上的一个 random variable \(U\)，可以把组内的波动和各组均值之间的差异分开。计算 conditional variance 时，先减去所在组的均值，再按组内权重对偏差平方求平均。以 \(A\) 组为例，一步预测 \(U=P1_B\) 等可能地取 \(.3,.1\)，因此它的 conditional variance 为</p>
\[
\tfrac12(.3-.2)^2+\tfrac12(.1-.2)^2=.01.
\]
<p>而 \(B\) 组只含一个隐藏状态，组内方差为零。把两组的结果加权平均，得到 \((2/3)(.01)=1/150\)。现在把刚才的两步返回概率误差 \(.02\) 乘以起始概率 \(1/3\)，也就是从 \(B\) 出发的概率。乘积与刚算出的平均值恰好相等。要解释为什么，请回到中间时刻，分别写出向过去和向未来的两个预测，并指出在哪一步能断言它们相等。</p>
<p>如果传感器有多个可能的读数，只检验一个 test function 就有可能漏掉下一步分布的差异。例如，在 \(\{-1,1\}\) 上等概率取值的分布，与全部质量集中在零点的分布，均值都是零。改用平方函数就能把它们区分开。这正是第 1 周 conditional law 与 conditional mean 的区别在 operator 语言下的表现。</p>
`},

      {title:"合上讲义，独立推导", html:String.raw`
<div class="tr-problem"><h5 lang="en">Exercise 1</h5>
<p>仍用这条链，直接计算 \(P(X_2=B\mid X_0=A,X_1=A)\)。再对两种可能的观测历史求平均，恢复只给定当前读数时的概率 \(P(X_2=B\mid X_1=A)\)。</p>
<details><summary lang="en">Compare your derivation</summary>
<p>初始时状态 1 和 2 各占一半，经过一步后，三个隐藏状态的概率依次是 \(.35,.45,.20\)。给定历史 \(A,A\)，把前两个概率重新归一化，得到 \(7/16,9/16\)。按这两个权重计算下一步读到 \(B\) 的概率，结果为 \((7\cdot.3+9\cdot.1)/16=.1875\)。</p>
<p>在所有以 \(A\) 结尾的历史中，根据相邻读数的对称性，前一时刻为 \(A\) 的概率是 \(.8\)，为 \(B\) 的概率是 \(.2\)。加权平均得到 \(.8(.1875)+.2(.25)=.20\)。先利用过去的信息做预测，再把过去的信息平均掉，确实回到了只看相邻读数得到的结果。</p>
</details></div>
<div class="tr-problem"><h5 lang="en">Exercise 2</h5>
<p>保持隐藏链的矩阵不变，改用两组 \(\{1,3\}\) 和 \(\{2\}\) 作为传感器的读数。新观测过程在预测下一步时还需要历史吗？请证明你的结论对任意初始分布都成立。</p>
<details><summary lang="en">Compare your derivation</summary>
<p>无论从状态 1 还是 3 出发，转到状态 2 的概率都是 \(.1\)。从状态 2 出发，留在原地的概率是 \(.8\)。因此，在 \(\{1,3\}\) 组内，不管过去的读数给出怎样的 posterior weights，加权平均后的概率始终是 \(.1\)。按题目中的顺序，transition kernel 的两行依次为 \((.9,.1)\) 和 \((.2,.8)\)。由第 2 周的 strong lumpability 判据，结论对任意初始分布成立。</p>
</details></div>
`}
    ],
    readings:[
      ["Miranda Holmes-Cerfon, Lecture 12 · Detailed balance and eigenfunctions","https://personal.math.ubc.ca/~holmescerfon/teaching/asa22/handout-Lecture12_2022.pdf"]
    ]
  },

  // Week 7
  {
    title:"先停止，再取期望",
    lead:String.raw`一条路径可能在两次采样之间先碰到边界，又回到区间内部。只知道终点的分布，很难判断中途发生过什么。这一周我们把沿路径累积、直到首次退出为止的收益写成一个微分方程，并证明它的解为什么正好等于所求的期望。`,
    sections:[
      {title:"先把你关心的问题写成收益", html:String.raw`
<p>设 \(X_t=x+bt+\sigma W_t\)，其中 \(0&lt;x&lt;a\)，drift \(b\) 为常数，\(\sigma&gt;0\)。定义首次退出时间 \(\tau=\inf\{t\ge0:X_t\notin(0,a)\}\)。要判断事件 \(\{\tau\le t\}\) 是否发生，只需查看路径到时刻 \(t\) 为止的最大值和最小值。这些信息在时刻 \(t\) 已经知道，所以 \(\tau\) 是一个 stopping time。由于路径连续，首次退出时必有 \(X_\tau\in\{0,a\}\)，只要 \(\tau\) 有限。</p>
<p>设沿途每单位时间获得的 running reward 为有界函数 \(r\)，到达边界时获得的 terminal payoff 为 \(g\)。我们关心的量是</p>
\[
u(x)=E_x\!\left[g(X_\tau)+\int_0^\tau r(X_s)\,ds\right].
\]
<p>如果想求从右端退出的概率，就只在右端支付一单位收益，沿途不支付。如果想求平均退出时间，就让两个端点的收益都为零，沿途每单位时间支付一单位收益。若想求路径在某个子区域内的 occupation time，就把 running reward 取为该区域的 indicator。下面先假设 \(r\) 连续，并对足够光滑的候选解做验证。</p>
`},

      {title:"先从离散的 random walk 入手", html:String.raw`
<p>考虑定义在 \(0,1,\ldots,m\) 上的 random walk。每一步以概率 \(p\) 向右走一格，以概率 \(1-p\) 向左走一格，碰到任一端点就停止。在内点，每次移动前先领取 \(r_i\)。根据第一步的方向做 conditioning，得到</p>
\[
u_i=r_i+p u_{i+1}+(1-p)u_{i-1}.
\]
<p>边界值直接由 terminal payoff 给出。当 \(p=1/2\) 时，把 \(u_i\) 移到右边，再把两边乘以二，得到 \(u_{i+1}-2u_i+u_{i-1}=-2r_i\)。若沿途没有收益，相邻两段的斜率相同。若沿途收益为正，斜率就会逐段减小。这里还没用 stochastic calculus，就已经能确定方程右端的符号了。</p>
<p>设网格间距为 \(d\)，每走一步耗时 \(d^2/\sigma^2\)。如果每单位时间的收益率为 \(r\)，一步实际领取的收益就是 \(rd^2/\sigma^2\)。把二阶差分除以 \(d^2\)，形式上取极限就得到 \(\sigma^2u''/2=-r\)。左边正是零 drift 情形下的 generator 作用在收益函数上。</p>
`},

      {title:"为什么能在随机时刻停下来？", html:String.raw`
<p>我们先证明 \(E_x\tau&lt;\infty\)，避免在验证方程时提前用到还没求出的答案。在任意长度为一的时间段内，过程的增量与 \(b+\sigma Z\) 同分布，其中 \(Z\) 是标准正态变量。这个增量超过区间宽度 \(a\) 的概率是某个固定的 \(q&gt;0\)。只要路径在这段时间开始时还在区间内，这样大的增量就一定会迫使连续路径经过边界。由增量的独立性，</p>
\[
P_x(\tau&gt;n+1)\le(1-q)P_x(\tau&gt;n).
\]
<p>反复使用这个不等式，再用期望的尾积分公式 \(E_x\tau=\int_0^\infty P_x(\tau&gt;s)\,ds\)。对每个单位时间段，用左端点的存活概率控制这一段的积分，就得到 \(E_x\tau\le\sum_{n\ge0}(1-q)^n=1/q\)。这个上界可以很粗，只要它能保证后面取极限时所需的可积性就够了。</p>
<p>现在任取满足给定边界值的 \(v\in C^2([0,a])\)。先把停止时刻截断成 \(\rho=t\wedge\tau\)，再使用 Itô’s formula。随机积分的二阶矩至多为 \(t\sigma^2\|v'\|_\infty^2\)，所以这个随机积分的期望为零。记 \(Lv=bv'+\sigma^2v''/2\)，就得到 stopped Dynkin formula。</p>
\[
E_x[v(X_\rho)]=v(x)+E_x\int_0^\rho Lv(X_s)\,ds.
\]
<p>如果 \(Lv=-r\)，把积分项移到左边。终点函数值的绝对值不超过 \(\|v\|_\infty\)，累积收益的绝对值不超过 \(\|r\|_\infty\tau\)，而后者由刚证明的估计可知是可积的。因此可以用 dominated convergence theorem 令 \(t\to\infty\)，得到 \(v(x)=u(x)\)。这个验证过程也证明了这类候选解的唯一性。接下来还需要真正构造一个满足方程和边界值的函数。</p>
`},

      {title:"有 drift 时，从右端退出的概率是多少？", html:String.raw`
<p>取 \(b\ne0\)，只在右端点支付一单位收益。边界条件是 \(v(0)=0\) 和 \(v(a)=1\)。区间内部的方程给出 \(v''=-(2b/\sigma^2)v'\)。先把 \(v'\) 看成未知函数，解出它满足的一阶方程，再从零开始积分。</p>
\[
\begin{aligned}
v'(x)&amp;=C e^{-2bx/\sigma^2},\\
v(x)&amp;=C\int_0^x e^{-2by/\sigma^2}\,dy,\\
v(x)&amp;=\frac{1-e^{-2bx/\sigma^2}}
                 {1-e^{-2ba/\sigma^2}}.
\end{aligned}
\]
<p>最后一步用到了右端点的边界条件。把从零到 \(x\) 的积分除以从零到 \(a\) 的积分，未知常数就消掉了。如果 drift 为正，被积函数单调递减，所以区间左边一段所占的积分比例高于它所占的长度比例。从右端退出的概率因此增大。如果 drift 为很大的负数，而初值离右端又很远，那么从右端退出就可能是一个极其罕见的事件。</p>
`},

      {title:"数值模拟实际估计的是什么？", html:String.raw`
<p>假设真实事件的概率为 \(p\)，并且我们能独立、精确地观测 \(N\) 条路径。用事件 indicator 的样本均值估计概率，其方差为 \(p(1-p)/N\)。把标准差除以真实概率，得到 relative standard deviation \(\sqrt{(1-p)/(Np)}\)。当 \(p=10^{-4}\) 时，想让相对标准差降到约 10%，就需要大约一百万次独立试验。</p>
<p>另一个误差来源是你怎样检测退出。对于连续路径，第一次在采样点上发现它已离开区间，时间不会早于真正的首次退出时间。路径完全可能在两次采样之间越界又返回。固定时间网格而增加 \(N\)，只能减小围绕离散监测结果的采样波动。要评估漏检造成的误差，可以在同一批路径上使用相互嵌套的粗细网格做比较。如果还要区分从哪一端退出，粗网格甚至可能把方向都判错。</p>
`},

      {title:"求解前先找出自然的时间尺度", html:String.raw`
<p>如果区间很宽或者噪声很小，应该用多长的时间作单位？在长度为 \(t\) 的时间内，噪声增量的标准差为 \(\sigma\sqrt t\)。把它与区间宽度 \(a\) 匹配，就得到一个自然的时间尺度 \(t_*=a^2/\sigma^2\)。为了严格说明这一点，令 \(Z_s=X_{t_*s}/a\)。</p>
\[
Z_s=\frac{x}{a}+\frac{ba}{\sigma^2}s+
\frac{W_{t_*s}}{\sqrt{t_*}}.
\]
<p>最后一项有连续路径，且在互不重叠的时间段上具有独立的正态增量，增量的方差恰好等于经过的 \(s\) 时间。因此它就是标准 Brownian motion。缩放后的过程在单位区间内运动，每一单位 \(s\) 时间对应 \(t_*\) 单位的物理时间。</p>
<p>如果 drift 非零，改变区间宽度也会改变无量纲的 drift \(ba/\sigma^2\)。所以在比较两组实验的退出时间之前，必须先说清楚固定了哪些量，尤其是初始位置占区间宽度的比例 \(x/a\)。若固定的是初始位置的绝对数值，那么改变区间宽度时，这个比例也跟着变了。</p>
`},

      {title:"合上讲义，独立推导", html:String.raw`
<div class="tr-problem"><h5 lang="en">Exercise 1</h5>
<p>一个 symmetric random walk 在 \(\{0,1,2,3\}\) 上运动，从位置 1 出发，到达端点后被吸收。每次到访位置 1 都领取一单位收益，初始时刻也算一次。若在位置 3 被吸收，再领取两单位奖励。分别求从位置 1、2 出发时的总收益期望。再把沿途收益和边界奖励分开算一次作检验。</p>
<details><summary lang="en">Compare your derivation</summary>
<p>由边界值 \(u_0=0,u_3=2\)，按第一步做 conditioning 得到 \(u_1=1+u_2/2\) 和 \(u_2=u_1/2+1\)。代入求解可得 \(u_1=u_2=2\)。只考虑边界奖励时，解是线性的，两个内点的值分别为 \(2/3,4/3\)。只考虑到访收益时，方程变为 \(v_1=1+v_2/2\) 和 \(v_2=v_1/2\)，解得 \(4/3,2/3\)。分量相加，恰好恢复了两个起点的总收益。</p>
</details></div>
<div class="tr-problem"><h5 lang="en">Exercise 2</h5>
<p>对于区间 \((-a,a)\) 内没有 drift 的 diffusion，试构造一个候选函数并验证它等于 \(E_x[e^{-\lambda\tau}]\)，其中 \(\lambda&gt;0\)。对 \(e^{-\lambda t}v(X_t)\) 使用乘积公式。两个端点应当取什么值？</p>
<details><summary lang="en">Compare your derivation</summary>
<p>乘积公式里的 drift 为 \(e^{-\lambda t}(\sigma^2 v''/2-\lambda v)\)。要消掉这一项，就需要解 \(v''=(2\lambda/\sigma^2)v\)。两个端点的函数值都是一，因为从边界出发时 \(\tau=0\)。记 \(k=\sqrt{2\lambda}/\sigma\)，相应的偶函数解为 \(v(x)=\cosh(kx)/\cosh(ka)\)。</p>
<p>先在 \(t\wedge\tau\) 停止。由于导数有界，在这个有限时间内随机积分的期望为零。把前面单位时间增量的论证用于宽度为 \(2a\) 的区间，就知道路径 almost surely 会退出。再利用 \(0&lt;v\le1\)，由 dominated convergence theorem 得到候选解正是所求的 Laplace transform。它在原点取最小值，这也符合从区间中心出发，通常要走更久才到达边界的直觉。</p>
</details></div>
`}
    ],
    readings:[
      ["Miranda Holmes-Cerfon, Lecture 11 · Applications of the backward equation","https://personal.math.ubc.ca/~holmescerfon/teaching/asa22/handout-Lecture11_2022.pdf"]
    ]
  },

  // Week 8
  {
    title:"从短期误差到长期误差上界",
    lead:String.raw`第 6 周的简化模型在两步返回概率上只差了 0.02。如果用它来估计长时间模拟中样本均值的不确定性，你会放心吗？我们先把误差精确算出来，再找出一个条件，说明怎样从有限个 lag 上的精度推出长期误差的上界。`,
    sections:[
      {title:"长时间模拟到底在测什么？", html:String.raw`
<p>设 \(Y_n\) 是一个实值的 stationary observable，方差有限。先减掉均值，使 \(EY_n=0\)。记 \(C(k)=E[Y_0Y_k]\)，样本均值为 \(\bar Y_N=N^{-1}\sum_{i=0}^{N-1}Y_i\)。不管时间相关性有多强，样本均值的期望始终是零。但要判断它有多精确，就必须考虑每一对观测之间的相关性。</p>
\[
N\operatorname{Var}(\bar Y_N)
=\frac1N\sum_{i,j=0}^{N-1}E[Y_iY_j].
\]
<p>双重求和的主对角线上有 \(N\) 项。固定一个正的 lag \(k&lt;N\)，有 \(N-k\) 对下标满足 \(j-i=k\)，另有同样多的下标满足 \(i-j=k\)。由 stationarity，每一项的贡献都是 \(C(k)\)。把这些对角线逐条加起来，就得到有限样本下的精确公式。</p>
\[
N\operatorname{Var}(\bar Y_N)=
C(0)+2\sum_{k=1}^{N-1}(1-k/N)C(k).
\]
<p>假设 \(\sum_{k\ge1}|C(k)|&lt;\infty\)。把权重在 \(N-1\) 之后延拓为零。对于任何固定的 lag，这些权重都会趋于一，而且绝对值始终不超过一。由 dominated convergence theorem 就得到 asymptotic variance \(V=C(0)+2\sum_{k\ge1} C(k)\)。这里证明的是经过缩放的方差有极限。若要进一步证明 central limit theorem，还需说明归一化后的随机变量依分布收敛，这需要单独论证。</p>
`},

      {title:"找回被隐藏的两个 mode", html:String.raw`
<p>回到第 6 周的 reversible Markov chain 和那个传感器。把读数为 \(B=\{3\}\) 的 indicator 减去它的均值。在三个隐藏状态上，这个函数的取值向量为 \(f=(-1,-1,2)^\top/3\)。由于平衡分布是均匀的，加权 inner product 就是普通点积除以三。对初始状态做 conditioning，可得 \(C(k)=\langle f,P^k f\rangle_\pi\)。</p>
\[
P=\tfrac1{10}\begin{pmatrix}
6&amp;1&amp;3\\1&amp;8&amp;1\\3&amp;1&amp;6
\end{pmatrix}.
\]
<p>用矩阵分别去乘 \(u=(1,0,-1)^\top\) 和 \(v=(1,-2,1)^\top\)，就得到 \(Pu=.3u\) 和 \(Pv=.7v\)。这两个向量的均值都为零，而且彼此正交。逐坐标比较可得 \(f=-u/2+v/6\)。再算出 \(\|u\|_\pi^2=2/3\) 和 \(\|v\|_\pi^2=2\)，利用正交性消去交叉项，得到</p>
\[
C(k)=\tfrac16(.3)^k+\tfrac1{18}(.7)^k .
\]
<p>只看相邻读数的 simulator，其矩阵两行分别为 \((.8,.2)\) 和 \((.4,.6)\)。把这个矩阵作用在两个读数对应的函数值 \((-1/3,2/3)^\top\) 上，相当于把向量乘以 \(.4\)。平衡时的方差仍是 \(2/9\)，所以拟合出的 covariance 为 \(\widehat C(k)=(2/9)(.4)^k\)。</p>
<p>先检查 lag 为零和一的情形，两种模型给出的 covariance 完全相同。到 lag 为二时，差值变成 \(1/150\)，正好是第 6 周算出的返回概率之差 \(0.02\) 乘以起始概率 \(1/3\)，这里的起点是 \(B\)。两个模型的均值相同，所以从联合概率转到 covariance 时，减去的均值平方在作差后恰好抵消。</p>
`},

      {title:"把各个 lag 的误差加起来", html:String.raw`
<p>考虑一个形如 \(c r^k\) 的分量，假设 \(|r|&lt;1\)。把 lag 为零的一项单独拿出来，再把所有正 lag 的贡献乘以二，这个分量一共贡献 \(c(1+2r/(1-r))=c(1+r)/(1-r)\)。计算 \(V\) 时，要按各分量自己的衰减因子分别求和，最后再把结果相加。</p>
\[
\begin{aligned}
V&amp;=\tfrac16\frac{1.3}{.7}+\tfrac1{18}\frac{1.7}{.3}
=\tfrac{118}{189},\\
\widehat V&amp;=\tfrac29\frac{1.4}{.6}=\tfrac{14}{27},\\
V-\widehat V&amp;=\tfrac{20}{189}.
\end{aligned}
\]
<p>拟合出的 simulator 把 asymptotic variance 低估了真实值的 \(20/118\)，约为 17%。如果关心 standard error，就应当对方差开平方后再比较。在 lag 为零时，慢 mode 只占总方差的四分之一，但它对长期方差的贡献却略超过一半。原因在于，相关性持续得越久，求和时出现的因子 \(1/(1-r)\) 就越大。</p>
`},

      {title:"为什么两个极限可能不能交换？", html:String.raw`
<p>设模型精度随着分辨率 \(m\) 提高而改善，每个固定 lag 上的误差 \(d_m(k)\) 都趋于零。要由此推出长期方差收敛，还得控制所有大 lag 的误差加在一起有多大。</p>
<p>用一个数列来检验这个推理。定义 \(d_m(k)=1/m\)，只在 \(m&lt;k\le2m\) 时取这个值，其余位置取零。固定任意 \(k\)，当分辨率足够高时，该处的值始终为零。甚至每一行的最大高度也趋于零。然而每一行都有 \(m\) 个非零项，所以行和始终等于一。这个例子只用来说明求和与取极限的问题。这里无需假设这组数本身是某个过程的 covariance。</p>
<p>请留意量词的次序。对于每个固定模型，也许总能找到一个足够长的窗口，使它自己的尾和很小。要利用有限个 lag 上的比较结果，我们需要选出同一个窗口，让模型变化时窗口以外的误差仍然可控。</p>
`},

      {title:"怎样得到可用的误差上界？", html:String.raw`
<p>记 \(d_m(k)=\widehat C_m(k)-C(k)\)。假设有同一个可求和的数列 \(g(k)\ge0\)，能够控制 \(|d_m(k)|\)，而且这个上界对所有 \(m\) 都成立。选定截断位置 \(K\)，记 \(\delta_m(K)=\max_{0\le k\le K}|d_m(k)|\)。把级数拆成有限部分和尾部，分别取绝对值，就得到</p>
\[
|\widehat V_m-V|\le
(1+2K)\delta_m(K)+2\sum_{k&gt;K}g(k).
\]
<p>先选定 \(K\)，使尾部小于容许误差的一半，而且这个选择对所有 \(m\) 都有效。接着固定 \(K\)。此时只剩有限多个误差，每一个都趋于零，最大值自然也趋于零。因此可以把 \(m\) 选得足够大，让第一项也小于容许误差的一半。如果把顺序反过来，每次改变分辨率都可能需要更长的窗口。</p>
<p>这样的上界从哪里来？对一条有限状态的 reversible Markov chain，假设在均值为零的子空间上，所有 eigenvalue 的绝对值都有共同上界 \(\rho&lt;1\)。把中心化的 observable 在标准正交的 eigenvectors 下展开。每个分量对 covariance 的贡献等于系数平方乘以对应 eigenvalue 的 \(k\) 次幂，所以 \(|C(k)|\le C(0)\rho^k\)。如果真实模型和所有拟合模型都满足统一的 \(C(0)\le M\) 和 \(\rho&lt;1\)，就可以取 \(g(k)=2M\rho^k\)。这里要控制的是绝对值，因此接近 \(-1\) 的 eigenvalue 也必须考虑。</p>
<p>分析一个新的简化模型时，先写清楚你研究哪个 observable，实际检查了多长的时间窗口，再说明尾部估计有什么依据。即使暂时得不到尾部上界，有限窗口的结果仍然有价值，因为它明确告诉你结论在哪个时间范围内得到了检验。</p>
`},

      {title:"另一条路线，解 Poisson equation", html:String.raw`
<p>仍考虑有限状态的 reversible Markov chain，假设满足刚才对 eigenvalue 绝对值的限制，并取一个均值为零的函数 \(f\)。级数 \(u=\sum_{k\ge0}P^k f\) 在平衡分布对应的 \(L^2\) 空间中收敛，因为 \(\|P^k f\|_2\le\rho^k\|f\|_2\)。把原级数的部分和减去向后平移一项的部分和，得到</p>
\[
(I-P)\sum_{k=0}^K P^k f=f-P^{K+1}f.
\]
<p>令 \(K\to\infty\)，就得到 Poisson equation \((I-P)u=f\)。再要求解在平衡分布下均值为零，就能唯一确定这个解。用 \(f\) 与这个解做 inner product，得到从 lag 为零开始的全部 covariance 之和。因此 \(V=2\langle f,u\rangle_\pi-\langle f,f\rangle_\pi\)。</p>
<p>与第 7 周比较一下。当时过程碰到边界就停下来，边界上的收益给出解的边界值。现在常数经过 \(P\) 作用后保持不变，所以 \(I-P\) 作用在常数上等于零。用 stationary distribution 这个行向量左乘方程两边，就能看出右端均值为零是必要条件。对解再加上均值为零的归一化条件，就固定了那个任意常数。这样，不必模拟一条很长的轨道，也能计算同一个长期统计量。</p>
`},

      {title:"合上讲义，独立推导", html:String.raw`
<div class="tr-problem"><h5 lang="en">Exercise 1</h5>
<p>一个 stationary process 满足 \(C(k)=2(-1/2)^k\)。请计算 \(N\operatorname{Var}(\bar Y_N)\) 在 \(N=2,3\) 时的值，以及样本数趋于无穷时的极限。如果一个 simulator 能精确复现 marginal distribution，却把各次抽样当成独立的，为什么它对误差的估计反而可能过于悲观？</p>
<details><summary lang="en">Compare your derivation</summary>
<p>这里 \(C(0)=2,C(1)=-1,C(2)=1/2\)。用两个样本时得到 \(2+2(-1)/2=1\)，用三个样本时得到 \(2+2[-2/3+1/6]=1\)。极限为 \(2(1-1/2)/(1+1/2)=2/3\)。如果各次抽样独立，则无论 \(N\) 取多少，结果都会是 2。由此可以看到，负相关有可能减小样本均值的方差。</p>
</details></div>
<div class="tr-problem"><h5 lang="en">Exercise 2</h5>
<p>假设 \(|d_m(k)|\le 2(1/2)^k\)，并且已经验证从 lag 为零到 lag 为 10 的每一项误差都不超过 \(10^{-4}\)。给出 asymptotic variance 误差的一个具体数值上界。如果只知道有限窗口内的检验结果，还能保证同一个上界吗？</p>
<details><summary lang="en">Compare your derivation</summary>
<p>取 \(K=10\)，则有限部分至多为 \(21\cdot10^{-4}=.0021\)。尾部的上界为 \(4\sum_{k=11}^\infty 2^{-k}=4/1024\)。所以总误差至多为 \(.00600625\)。尾部估计依赖于题目给出的几何衰减上界，只有有限个 lag 上的实测误差还不够。</p>
<p>最后，请合上讲义，用一张纸从传感器读数一路推到长期方差。标出在哪一步对完整状态做了 conditioning，哪一步用到了 reversibility，哪一步需要 absolute summability。试着分别说出，如果去掉其中一个假设，你的证明会卡在哪里。</p>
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
      part:1, title:'各组内的 mean squared error', prompt:'找出每条曲线最低点对应的预测值。如果两组都只能预测为 3.5，各自的误差会增加多少？',
      input:'预测值', range:[1,6,.05,3], ticks:[1,2,3,4,5,6], levels:[0,3,6,9,12],
      curves:[['奇数组',x=>[1,3,5].reduce((s,y)=>s+(y-x)**2,0)/3],['偶数组',x=>[2,4,6].reduce((s,y)=>s+(y-x)**2,0)/3]]
    },
    {
      part:3, title:'回到初始读数的概率', prompt:'从读数 0 出发。在哪些 lag 上，两条曲线相同？在哪些 lag 上，只看相邻读数的模型漏掉了时钟的周期性？',
      input:'Lag', range:[1,9,1,2], ticks:[1,2,3,4,5,6,7,8,9], levels:[0,.25,.5,.75,1], discrete:true,
      curves:[['真实时钟',k=>[1,.5,0,.5][k%4]],['相邻读数模型',()=>.5]]
    },
    {
      part:3, title:'速度在哪些点为零？', prompt:'拖动滑块，让 μ 从负变正。虚线高于抛物线的地方，速度为正。请在每个交点的两侧画出运动方向。',
      input:'参数 μ', range:[-1,2,.05,1], ticks:[-1.5,-1,-.5,0,.5,1,1.5], levels:[-1,0,1,2,3],
      curves:[['x²',x=>x*x],['μ',(_,mu)=>mu]], roots:true
    },
    {
      part:4, title:'一步后目标函数值的剩余比例', prompt:'分别取 z = 0.4 和 z = 1.8。先在纸上预测两种方法的比值，再拖动滑块核对。',
      input:'缩放步长 z = hλ', range:[0,2,.01,.4], ticks:[0,.5,1,1.5,2], levels:[0,.25,.5,.75,1],
      curves:[['Heun',z=>(1-z+z*z/2)**2],['两个 Euler 半步',z=>(1-z/2)**4]]
    },
    {
      part:5, title:'为什么 mean 上升而 median 下降？', prompt:'从 1 出发，取 a = 0.25、c = 1。哪些轨道会把均值拉到典型值上方？',
      input:'时间', range:[0,4,.05,2], ticks:[0,1,2,3,4], levels:[0,1,2,3],
      curves:[['Mean',t=>Math.exp(.25*t)],['Median',t=>Math.exp(-.25*t)]]
    },
    {
      part:4, title:'下一步读到 B 的概率', prompt:'在 A 组内，改变隐藏状态 1 的 posterior weight。历史为 B、A 时，权重是 3/4。权重取多少时能复现只看相邻读数的模型？',
      input:'状态 1 的权重', range:[0,1,1/16,.75], ticks:[0,.25,.5,.75,1], levels:[.1,.15,.2,.25,.3],
      curves:[['给定历史',p=>.3*p+.1*(1-p)],['相邻读数模型',()=>.2]]
    },
    {
      part:4, title:'反转 drift 后，从右端退出的概率怎样变化？', prompt:'区间宽度和噪声系数都取 1。先选一个起点，再把它关于区间中点对称翻转，同时反转 drift。哪两个概率之和等于一？',
      input:'初始位置', range:[0,1,.01,.5], ticks:[0,.25,.5,.75,1], levels:[0,.25,.5,.75,1],
      curves:[['Drift +1',x=>Math.expm1(-2*x)/Math.expm1(-2)],['Drift −1',x=>Math.expm1(2*x)/Math.expm1(2)]]
    },
    {
      part:3, title:'样本均值的方差乘以样本数', prompt:'从一个样本开始逐渐增加样本数。两条曲线从第几个样本开始分开？请在纸上验算它们各自的极限。',
      input:'样本数 N', range:[1,80,1,12], ticks:[1,20,40,60,80], levels:[.2,.3,.4,.5,.6,.7], discrete:true,
      curves:[['隐藏链',n=>variance(n,k=>.3**k/6+.7**k/18)],['相邻读数模型',n=>variance(n,k=>2*.4**k/9)]]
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
      result='<span>x²</span><span>μ</span>'+(roots.length?'平衡点 x = '+roots.map(fmt).join(', '):'没有平衡点');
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
