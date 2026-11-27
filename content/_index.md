---
title: ''
summary: 'Zhan Dai (戴栈), Fudan mathematics undergraduate and UCLA exchange student. Research in optimization, neural networks, quantitative modeling, and power systems.'
date: 2026-05-30
lastmod: 2026-11-26
type: landing
intro:
  summary: "I study mathematics, make things with models and code, and play guitar in my spare time."
  about: "I’m Zhan Dai, a mathematics undergraduate at Fudan University. My studies include a fall 2026 exchange in applied mathematics at UCLA. Away from math, I like guitar, singing, and sprinting."

sections:
  # ==========================================
  # Block 1. 个人简介 (Hardcore Biography)
  # ==========================================
  - block: resume-biography-3
    content:
      username: me
      text: |
        As an undergraduate student at the School of Mathematical Sciences, Fudan University, I’ve studied Mathematical Analysis, Higher Algebra, Ordinary Differential Equations, Point-Set Topology, Real and Complex Analysis, Programming, and Deep Learning.

        **Academic profile:** GPA **3.88/4.00**, **top 15%** at Fudan. I received a university-level First-Class Scholarship and a school-level First-Class Named Scholarship. I’m on an Applied Mathematics exchange at **UCLA (Sep–Dec 2026)**, with coursework in graduate Probability Theory, graduate Equations of Mathematical Physics, and Optimization.

        My primary research ambition lies in **Neural Networks and Optimization Algorithms**, heavily grounded in Probability Theory. I am passionate about bridging theoretical mathematics with advanced computational models to solve critical bottlenecks in high-dimensional and complex systems. 

        **🔬 Research**
        *   **Market-Regime-Conditioned Alpha Mining with AlphaSAGE** (Oct 2026–present): Independent research on automated factor generation conditioned on market states.
        *   **Urban Power Grid Hosting Capacity with Distributed Energy Resources (DER)** (Sep 2026–present): Using a Galerkin–B-spline approximation for the nonlinear residual and reordering matrix operations to speed up time-series power-flow computation. Preparing documentation for one planned invention patent.
        *   **Probabilistic Generative Models with Stochastic Processes and Flow Matching** (Apr 2026–present): Leading research on generation with variable numbers of particles, using continuous flows and discrete jumps.
        *   **Large-Scale Spatiotemporal Transcriptomic Dynamics Based on Graph-Regularized Unbalanced Flow Matching**: Research focus: algorithm optimization, mathematical derivation, and modeling continuous cellular dynamics.

        **💻 Technical Stack**
        *   **Python** (NumPy, Pandas, Matplotlib, scikit-learn, LightGBM, PyTorch), **SQL**, and **MATLAB** for scientific computing and modeling.
        *   Familiar with **Git**, **Linux**, and **LaTeX** for research workflows and technical writing.
      button:
        text: Download latest CV (中文 PDF)
        url: /uploads/zhan-dai-cv.pdf
    design:
      name:
        size: md
      avatar:
        size: medium
        shape: circle

  # ==========================================
  # Block 2. 实习经历 (带时间轴)
  # ==========================================
  - block: markdown
    id: internship
    content:
      title: 'Internships'
      text: |
        <div class="academic-timeline">
          <div class="timeline-item">
            <div class="timeline-date">Apr 2026 – Sep 2026</div>
            <div class="timeline-content">
              <h3>Soochow Securities | Quantitative Investment Intern</h3>
              <ul>
                <li><strong>Machine-learning multifactor strategy:</strong> Smoothed the cross-sectional ranks of 11 price-volume factors over three months. Built a stock-neighbor graph from 36 months of market-adjusted return correlations, subtracted the weighted neighbor scores, and capped monthly active replacements at 20%. In a 109-month backtest at a one-way cost of 10 bps, net annualized compound return rose from 12.83% to 15.98% and average monthly two-way turnover fell from 150.1% to 46.7%, relative to the original benchmark.</li>
                <li><strong>Price-volume alpha factors:</strong> Used the difference between upper and lower candlestick wicks (PLUS) to capture intraday buying and selling pressure. Studied its relationship with turnover and tested the incremental predictive power of a composite price-volume factor (PPV).</li>
                <li><strong>STR timing factor:</strong> Reproduced the daily STR strategy and redesigned its factor using the scale invariance of log turnover. After trade filtering, combining two signals, and running ablations, the revised strategy reached an after-cost information ratio of 2.12.</li>
                <li><strong>Hong Kong index enhancement:</strong> Combined market-adjusted money flows, signals across multiple lookbacks, and a conditional crowding penalty. Built a linear-programming optimizer to maximize factor exposure under industry, market-cap, and beta constraints. After a 15 bp cost assumption, the strategy recorded a 2.19% annualized relative return, an active information ratio of 0.596, and a maximum drawdown of 6.12%. Tested robustness across costs and subsamples.</li>
              </ul>
            </div>
          </div>
        </div>
    design:
      columns: '1'

  # ==========================================
  # Block 3. 项目经历 (带时间轴)
  # ==========================================
  - block: markdown
    id: projects
    content:
      title: 'Selected work'
      text: |
        <div class="academic-timeline">
          <div class="timeline-item">
            <div class="timeline-date">Oct 2026 – Present</div>
            <div class="timeline-content">
              <h3>Market-Regime-Conditioned Alpha Mining with AlphaSAGE</h3>
              <p>Independent research on how market regimes affect the distribution and predictive power of automatically generated alpha factors.</p>
              <details>
                <summary>Research details</summary>
                <ul>
                  <li>Reproduced the ICLR 2026 AlphaSAGE RGCN–GFlowNet framework, fixed expression-token encoding and training issues, completed 10,000 training rounds, and generated 50 candidate factors.</li>
                  <li>Conditioned the GFlowNet action policy and partition function on regimes represented by market momentum, volatility, and their interaction.</li>
                  <li>Designed a marginal-contribution reward using predictive loss improvement (ΔMSE) against a fixed reference library, optimized with Trajectory Balance, and compared conditional and global generation through multi-seed and out-of-sample ablations.</li>
                </ul>
              </details>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">Research</div>
            <div class="timeline-content">
              <h3>Modeling spatiotemporal transcriptomic dynamics</h3>
              <p>Exploring how to model continuous cellular dynamics with graph-regularized unbalanced flow matching. My work focuses on mathematical derivation and algorithm optimization.</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">Sep 2026 – Present</div>
            <div class="timeline-content">
              <h3>Urban Power Grid Hosting Capacity Assessment &amp; Optimization with DER</h3>
              <p>As a research group member, I’m working on faster time-series power-flow computations for assessing urban grids’ capacity to host distributed energy resources.</p>
              <details>
                <summary>Research details</summary>
                <ul>
                  <li>Constructed a baseline response, applied Galerkin–B-spline approximation to the remaining nonlinear terms, and allocated computation adaptively using the equation defect. At the same basis-function budget, maximum voltage error fell by about 95%.</li>
                  <li>Used the commutativity of linear operators and time projection to reorder matrix operations and reuse sparse factorizations. Standard test cases showed up to a 30.34× build speedup at the same configuration and about a 14× speedup for batch queries of precomputed voltage curves compared with solving power flow at every time step.</li>
                </ul>
                <p>I’m also drafting documentation for a planned invention patent.</p>
              </details>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-date">Apr 2026 – Present</div>
            <div class="timeline-content">
              <h3>Probabilistic Generative Models with Stochastic Processes and Flow Matching</h3>
              <p>I lead a research project on generative models that can change both particle states and the number of particles in a sample.</p>
              <details>
                <summary>Research details</summary>
                <ul>
                  <li>Use Markov generators and Generator Matching to model state transitions and changes in particle count within one probabilistic framework.</li>
                  <li>Explore conditional probability paths derived from unbalanced optimal transport. Combine velocity-matching regression and KL divergence to train continuous flows and discrete jump processes jointly without simulating trajectories, and study generation and computational efficiency in variable-size particle systems.</li>
                </ul>
              </details>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-date">Mar 2026 – May 2026</div>
            <div class="timeline-content">
              <h3>Research on the Employment Effects of Industrial Robots (Based on DTW-TWFE)</h3>
              <p>I combined time-series clustering and panel data to study how industrial robot adoption relates to employment across 12 manufacturing categories.</p>
              <details>
              <summary>Model details</summary>
              <ul>
                <li><strong>Dynamic Heterogeneous Clustering:</strong> Introduced the Dynamic Time Warping (DTW) algorithm to measure the non-linear distance of industry automation penetration timelines. Combined with Ward hierarchical clustering and silhouette coefficients to study 12 manufacturing categories.</li>
                <li><strong>Non-linear Mechanism Estimation:</strong> Built a panel dataset using macro yearbooks and the IFR micro-database. Designed a Two-Way Fixed Effects (TWFE) variable-slope model with interaction terms, calculating the U-shaped theoretical inflection point.</li>
                <li><strong>Composite Time-Series Forecasting:</strong> Designed a composite forecasting architecture utilizing ARIMA for core robot density and Grey prediction models for small-sample capital intensity, evaluating predictions with MAE and MAPE.</li>
              </ul>
              </details>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-date">Jan 2026 – Feb 2026</div>
            <div class="timeline-content">
              <h3>Smartphone Power Consumption Prediction Model (MCM)</h3>
              <p>I used differential equations to model how phone components draw power and how temperature changes battery behavior.</p>
              <a class="auster-report" href="/uploads/battery.pdf">Read the smartphone power report (PDF)</a>
              <details>
              <summary>Model details</summary>
              <ul>
                <li><strong>Mechanism Derivation & Modeling:</strong> Constructed an ECM-based continuous-time dynamic evolution framework. Established ODEs to quantify independent hardware power consumption and introduced an electro-thermal coupled feedback loop using the Arrhenius equation and Newton’s law of cooling.</li>
                <li><strong>Parameter Estimation & Simulation:</strong> Applied OLS for processor power features, the L-M algorithm for screen brightness non-linear power-law parameters, used trust-region reflective optimization, and built a discrete-time iteration framework in Python for coupled numerical integration.</li>
                <li><strong>Uncertainty Quantification:</strong> Used Monte Carlo simulation and global sensitivity analysis to assess hardware parameter tolerances and ambient temperature effects. Evaluated transient tracking under highly variable loads through residual analysis and statistical metrics.</li>
              </ul>
              </details>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-date">Jan 2025 – Feb 2025</div>
            <div class="timeline-content">
              <h3>2028 Olympic Medal Prediction Model (MCM)</h3>
              <a class="auster-report" href="/uploads/olympic.pdf">Read the Olympic medal report (PDF)</a>
              <ul>
                <li><strong>High-Dimensional Feature Extraction:</strong> Designed a dual-algorithm pipeline: utilized linear regression to predict future participation scales, Random Forests to capture non-linear relationships, and built a Deep Neural Network in PyTorch.</li>
              </ul>
            </div>
          </div>
        </div>
    design:
      columns: '1'

# ==========================================
  # Block 4. 校园经历 (带时间轴)
  # ==========================================
  - block: markdown
    id: campus
    content:
      title: 'Campus life'
      text: |
            <div class="academic-timeline">
              <div class="timeline-item">
                <div class="timeline-date">May 2026 – Present</div>
                <div class="timeline-content">
                  <h3>Student Union, School of Mathematical Sciences | Presidium Member</h3>
                  <p>Serving on the Student Union presidium at Fudan University.</p>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-date">Sep 2025 – Present</div>
                <div class="timeline-content">
                  <h3 style="margin-top: 0;">The 13th Siyuan Project, Fudan University | Core Member</h3>
                  <ul>
                    <li><strong>Custom Cultivation:</strong> Selected into this highly competitive 30-student university-level initiative; participated in tailored training to enhance management and strategic thinking.</li>
                    <li><strong>Social Horizon:</strong> Engaged in social practices, conducting collaborative field research with Siyuan members from peer universities.</li>
                  </ul>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-date">May 2025 – May 2026</div>
                <div class="timeline-content">
                  <h3>Student Union, School of Mathematical Sciences | Head of Liaison Dept.</h3>
                  <ul>
                    <li><strong>External Outreach:</strong> Connected with off-campus enterprises, leading negotiations to secure sponsorships that supported over 10 department-level events.</li>
                    <li><strong>Cross-Department Collaboration:</strong> Spearheaded inter-departmental collaborations, expanding event reach.</li>
                  </ul>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-date">Sep 2024 – Present</div>
                <div class="timeline-content">
                  <h3>Class Monitor | Class 2, Grade 2024, SMS</h3>
                  <ul>
                    <li>Managed academic notices and closely coordinated core administrative processes including merit scholarships.</li>
                  </ul>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-date">Sep 2024 – Jun 2025</div>
                <div class="timeline-content">
                  <h3>Student Union, School of Mathematical Sciences | Art Dept. Member</h3>
                  <ul>
                    <li>Co-organized large-scale school cultural events, overseeing early-stage program recruitment and on-site logistics.</li>
                  </ul>
                </div>
              </div>
            </div>
    design:
      columns: '1'

  # ==========================================
  # Block 5. 荣誉
  # ==========================================
  - block: markdown
    id: awards
    content:
      title: 'Honors & Awards'
      text: |
        - **Honorable Mention**, Mathematical Contest in Modeling (MCM).
        - **Second Prize, Shanghai**, Statistical Modeling Competition.
        - **Second Prize, Zhejiang Province**, National High School Mathematics League; **First Prize in the preliminary round**.
        - **University-level First-Class Scholarship**, Fudan University.
        - **First-class Named Scholarship**, School of Mathematical Sciences, Fudan University.
        - **Outstanding Communist Youth League Member** and **Outstanding Student Cadre**, Fudan University.
    design:
      columns: '1'
---
