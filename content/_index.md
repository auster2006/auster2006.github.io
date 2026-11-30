---
title: ''
summary: 'Zhan Dai (戴栈), a Fudan mathematics undergraduate and former UCLA exchange student. Projects in mathematical modeling, quantitative research, and power systems.'
date: 2026-05-30
lastmod: 2026-11-26
type: landing
intro:
  summary: "I study math at Fudan. I write code, build models, and play guitar in my spare time."
  about: "I’m Zhan Dai, a mathematics undergraduate at Fudan University. In fall 2026, I studied applied math at UCLA as an exchange student. I also like playing guitar, singing, and sprinting."

sections:
  # ==========================================
  # Block 1. 个人简介 (Hardcore Biography)
  # ==========================================
  - block: resume-biography-3
    content:
      username: me
      text: |
        At Fudan’s School of Mathematical Sciences, I’ve taken courses in mathematical analysis, higher algebra, ordinary differential equations, point-set topology, real and complex analysis, programming, and deep learning.

        My GPA is **3.88/4.00**, and I rank in the **top 15% of my major**. I received a university-level First-Class Scholarship and a school-level First-Class Named Scholarship.

        During my exchange at UCLA (September–December 2026), I took optimization and two graduate courses in probability theory and equations of mathematical physics.

        My current projects include mining factors with AlphaSAGE, speeding up power-flow calculations for urban grids, and modeling changes in cell state and count with flow matching.

        I use Python (NumPy, pandas, Matplotlib, scikit-learn, LightGBM, and PyTorch), SQL, and MATLAB for scientific computing and modeling. I also use Git, Linux, and LaTeX.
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
                <li><strong>Machine-learning multifactor strategy.</strong> I smoothed the cross-sectional ranks of 11 price-volume factors over three months. I built a graph of similar stocks from 36 months of correlations in market-adjusted returns, subtracted weighted neighbor scores, and capped monthly active replacements at 20%. In a 109-month backtest with a one-way trading cost of 10 basis points, net compound annual return rose from 12.83% to 15.98% and average monthly two-way turnover fell from 150.1% to 46.7% compared with the original benchmark.</li>
                <li><strong>Price-volume alpha factors.</strong> I used the difference between the upper and lower candlestick wicks (PLUS) to measure intraday buying and selling pressure. I looked at how PLUS relates to turnover and tested whether adding the composite factor PPV improved predictions.</li>
                <li><strong>STR timing factor.</strong> I reproduced the daily STR strategy and redesigned its factor using the scale invariance of log turnover. I filtered trades, combined two signals, and ran ablation tests to see what each change contributed. The revised strategy had an information ratio of 2.12 after costs.</li>
                <li><strong>Hong Kong index enhancement.</strong> I combined market-adjusted money flows, signals across several time windows, and a conditional crowding penalty. I used linear programming to maximize factor exposure within limits on industry, market cap, and beta. With a trading-cost assumption of 15 basis points, the strategy had an annualized relative return of 2.19%, an active information ratio of 0.596, and a maximum drawdown of 6.12%. I tested the results across cost assumptions and subsamples.</li>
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
      title: 'Project Experience'
      text: |
        <div class="academic-timeline">
          <div class="timeline-item">
            <div class="timeline-date">Oct 2026 – Present</div>
            <div class="timeline-content">
              <h3>Alpha Factor Mining with AlphaSAGE</h3>
              <p>In this independent project, I use AlphaSAGE to compare the factors generated under different market conditions and evaluate their predictive performance on out-of-sample data.</p>
              <details>
                <summary>Research details</summary>
                <ul>
                  <li>I reproduced the RGCN–GFlowNet framework from the AlphaSAGE paper (ICLR 2026) and fixed issues with expression-token encoding and training. After 10,000 training rounds, I obtained 50 candidate factors.</li>
                  <li>I used market momentum, volatility, and their interaction to condition the GFlowNet action policy and partition function.</li>
                  <li>I rewarded new factors for how much they reduced prediction error (ΔMSE) relative to a fixed reference library. I trained with Trajectory Balance and compared factor generation with and without conditioning on market regimes, using multiple random seeds and out-of-sample ablation tests.</li>
                </ul>
              </details>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">Sep 2026 – Present</div>
            <div class="timeline-content">
              <h3>Distributed Energy Hosting Capacity in Urban Grids</h3>
              <p>Our research group studies how much distributed energy urban grids can accommodate. I work on speeding up the time-series power-flow calculations used in that assessment.</p>
              <details>
                <summary>Research details</summary>
                <ul>
                  <li>After computing a baseline response, I approximated the remaining nonlinear terms with Galerkin–B-splines. I used the equation residual to allocate computation. With the same number of basis functions, the maximum voltage error fell by about 95%.</li>
                  <li>Because the linear operators commute with time projection, I could reorder matrix operations and reuse sparse factorizations. In standard test cases, the build step ran up to 30.34 times as fast with the same settings. Querying precomputed voltage curves in batches was up to about 14 times as fast as solving power flow at each time step.</li>
                </ul>
                <p>I’m also preparing materials for an invention patent application.</p>
              </details>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-date">Apr 2026 – Present</div>
            <div class="timeline-content">
              <h3>Modeling Cell Dynamics with Spatiotemporal Transcriptomics</h3>
              <p>I lead a project on how cell states and counts change over time, using spatiotemporal transcriptomic data. I work on the mathematical derivation and algorithms for a graph-regularized unbalanced flow-matching model.</p>
              <details>
                <summary>Research details</summary>
                <ul>
                  <li>I use Markov generators and Generator Matching to model state transitions and changes in particle count together.</li>
                  <li>I study conditional probability paths from unbalanced optimal transport and use velocity-matching regression and KL divergence to train continuous flows and discrete jump processes together. I’m exploring whether training can skip trajectory simulation and how that affects generation and computing time when particle counts vary.</li>
                </ul>
              </details>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-date">Mar 2026 – May 2026</div>
            <div class="timeline-content">
              <h3>Industrial Robots and Manufacturing Employment</h3>
              <p>I combined time-series clustering and panel data to study how industrial robot adoption relates to employment across 12 manufacturing categories.</p>
              <details>
              <summary>Model details</summary>
              <ul>
                <li>I used dynamic time warping and Ward clustering to group 12 manufacturing industries by their patterns of robot adoption. I evaluated the groups with silhouette scores.</li>
                <li>Using a panel dataset I built from statistical yearbooks and IFR data, I estimated the nonlinear relationship with a two-way fixed-effects model with varying slopes and interaction terms. I also calculated the turning point of the model’s U-shaped curve.</li>
                <li>For the forecasts, I used ARIMA for robot density and a grey prediction model for capital intensity, where the sample was small. I checked both forecasts with MAE and MAPE.</li>
              </ul>
              </details>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-date">Jan 2026 – Feb 2026</div>
            <div class="timeline-content">
              <h3>Modeling Smartphone Power Use (MCM)</h3>
              <p>I used differential equations to model how phone components draw power and how temperature changes battery behavior.</p>
              <a class="auster-report" href="/uploads/battery.pdf">Read the smartphone power report (PDF)</a>
              <details>
              <summary>Model details</summary>
              <ul>
                <li>I used an equivalent circuit model and differential equations to describe power use across phone components. The Arrhenius equation and Newton’s law of cooling describe how power use and temperature affect each other.</li>
                <li>I fitted the processor power parameters by ordinary least squares and the screen’s nonlinear power law with the Levenberg–Marquardt algorithm. I also used trust-region reflective optimization and integrated the coupled equations in discrete time steps in Python.</li>
                <li>I ran Monte Carlo simulations and a global sensitivity analysis to see how hardware tolerances and ambient temperature affected the results. I checked how well the model tracked changes under variable loads using residuals and statistical measures.</li>
              </ul>
              </details>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-date">Jan 2025 – Feb 2025</div>
            <div class="timeline-content">
              <h3>2028 Olympic Medal Predictions (MCM)</h3>
              <p>I used linear regression to estimate future participation, random forests to model nonlinear relationships, and a deep neural network in PyTorch to predict medal counts.</p>
              <a class="auster-report" href="/uploads/olympic.pdf">Read the Olympic medal report (PDF)</a>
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
      title: 'Campus Activities'
      text: |
            <div class="academic-timeline">
              <div class="timeline-item">
                <div class="timeline-date">May 2026 – Present</div>
                <div class="timeline-content">
                  <h3>Student Union, School of Mathematical Sciences | Presidium Member</h3>
                  <p>I help plan and coordinate Student Union events.</p>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-date">Sep 2025 – Present</div>
                <div class="timeline-content">
                  <h3 style="margin-top: 0;">The 13th Siyuan Project, Fudan University | Core Member</h3>
                  <p>I was one of 30 students selected for the program. I took part in training and did fieldwork with students from other universities.</p>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-date">May 2025 – May 2026</div>
                <div class="timeline-content">
                  <h3>Student Union, School of Mathematical Sciences | Head of Liaison Dept.</h3>
                  <p>I contacted companies and negotiated sponsorships for more than 10 school events. I also coordinated events with other departments.</p>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-date">Sep 2024 – Present</div>
                <div class="timeline-content">
                  <h3>Class Monitor | Class 2, Grade 2024, SMS</h3>
                  <p>I passed on academic notices and helped with class matters such as merit scholarships.</p>
                </div>
              </div>
              <div class="timeline-item">
                <div class="timeline-date">Sep 2024 – Jun 2025</div>
                <div class="timeline-content">
                  <h3>Student Union, School of Mathematical Sciences | Art Dept. Member</h3>
                  <p>I helped organize large campus cultural events, including recruiting participants and coordinating logistics on the day.</p>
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
      title: 'Awards'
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
