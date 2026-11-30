---
title: ''
summary: '戴栈的个人主页。我在复旦读数学，做过一些量化研究、数学建模和算法项目。'
type: landing
intro:
  summary: "我在复旦读数学。平时写代码、做模型，有空就弹吉他。"
  about: "我在复旦大学数学科学学院读本科，专业是数学与应用数学。2026 年秋季，我曾在加州大学洛杉矶分校（UCLA）交换，学习应用数学。除了弹吉他，我也喜欢唱歌和短跑。"
sections:
  - block: resume-biography-3
    content:
      text: |
        在复旦，我修过数学分析、高等代数、常微分方程、点集拓扑、实分析和复分析，也学过程序设计和深度学习。绩点 **3.88/4.00**，排在专业前 **15%**。在 UCLA 交换时，我选了最优化，以及概率论和数理方程两门研究生课程。

        最近做的项目包括量化因子挖掘、时序潮流计算提速和细胞变化建模。平时用 Python、SQL 和 MATLAB，也熟悉 Git、Linux 和 LaTeX。

  - block: markdown
    id: projects
    content:
      title: 项目经历
      text: |
        <div class="academic-timeline">
          <div class="timeline-item">
            <div class="timeline-date">2026 年 10 月起</div>
            <div class="timeline-content">
              <h3>用 AlphaSAGE 挖掘量化因子</h3>
              <p>这项研究由我独立开展。我用 AlphaSAGE 比较不同市场状态下生成的量化因子，并用样本外数据检验它们的预测表现。</p>
              <details><summary>展开方法与实验</summary>
                <ul>
                  <li>复现 AlphaSAGE 论文（ICLR 2026）中的 RGCN–GFlowNet 框架，修正表达式的 token 编码和训练流程。训练 10,000 轮后得到 50 个候选因子。</li>
                  <li>用市场动量、波动率和两者的交互项描述市场状态，再把这些信息作为条件，引入 GFlowNet 的动作策略和配分函数。</li>
                  <li>以加入新因子后相对固定参考库的均方误差下降量（ΔMSE）作为奖励，用 Trajectory Balance 训练。用多个随机种子重复实验，并在样本外做消融测试，比较按市场状态生成和全局生成的表现。</li>
                </ul>
              </details>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">2026 年 9 月起</div>
            <div class="timeline-content">
              <h3>城市电网的分布式能源接入能力</h3>
              <p>评估分布式能源接入能力，需要计算电网在不同时刻的电压和潮流。我在课题组主要研究如何加快这部分计算。</p>
              <details><summary>展开方法与实验</summary>
                <ul>
                  <li>先计算基准响应，再用 Galerkin–B 样条近似余下的非线性部分，并根据方程残差分配计算资源。使用相同数量的基函数时，最大电压误差降低约 95%。</li>
                  <li>利用线性算子与时间投影可交换的性质，调整矩阵运算顺序，复用稀疏分解。在标准算例中，相同配置下的构建速度最高达到原来的 30.34 倍。批量查询预先计算的电压曲线，速度最高约为逐时求解潮流的 14 倍。</li>
                </ul>
                <p>这项研究也在准备发明专利申请材料。</p>
              </details>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">2026 年 4 月起</div>
            <div class="timeline-content">
              <h3>用时空转录组数据研究细胞变化</h3>
              <p>这个课题用时空转录组数据研究细胞状态和数量的变化，采用带图正则项的非平衡流匹配建模。我负责这个课题，主要做数学推导和算法优化。</p>
              <details><summary>展开建模思路</summary>
                <ul>
                  <li>用马尔可夫生成元和 Generator Matching 同时描述粒子状态和粒子数的变化。</li>
                  <li>用非平衡最优传输构造条件概率路径，再用速度匹配回归和 KL 散度联合训练连续流和离散跳过程。我也在研究训练能否省去轨迹模拟，以及这对计算效率的影响。</li>
                </ul>
              </details>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">2026 年 3–5 月</div>
            <div class="timeline-content">
              <h3>工业机器人应用与制造业就业</h3>
              <p>我用动态时间规整和 Ward 聚类，按机器人应用的变化趋势给 12 类制造行业分组。再用双向固定效应模型估计机器人应用与就业的非线性关系，用 ARIMA 和灰色预测模型分析后续趋势。</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">2026 年 1–2 月</div>
            <div class="timeline-content">
              <h3>手机功耗建模（MCM）</h3>
              <p>我用等效电路模型和微分方程估算手机各部件的功耗，并考虑温度和功耗的相互影响。估计参数后，我做了数值模拟，用蒙特卡洛方法检验结果。</p>
              <a class="auster-report" href="/uploads/battery.pdf">看建模报告（PDF）</a>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">2025 年 1–2 月</div>
            <div class="timeline-content">
              <h3>2028 年奥运会奖牌预测（MCM）</h3>
              <p>我用线性回归估算参赛规模，用随机森林分析非线性关系，并用 PyTorch 建立深度神经网络来预测奖牌数。</p>
              <a class="auster-report" href="/uploads/olympic.pdf">看建模报告（PDF）</a>
            </div>
          </div>
        </div>
  - block: markdown
    id: internship
    content:
      title: 实习经历
      text: |
        **东吴证券 · 量化投资组**（2026 年 4–9 月）

        - **机器学习多因子策略**。将 11 个量价因子的截面排名做三个月加权平滑。用过去 36 个月的收益数据，先剔除市场影响，再根据收益相关性找出相近的股票。每月主动换股不超过 20%。在 109 个月的回测中，按单边 10 个基点计入交易成本。与原基准相比，扣除成本后的复合年化收益率从 12.83% 升到 15.98%，月均双边换手率从 150.1% 降到 46.7%。
        - **量价 Alpha 因子**。用 K 线上下影线之差（PLUS）衡量日内买卖力量，分析 PLUS 和换手率的关系，再检验加入复合因子 PPV 后预测是否更准。
        - **STR 日频择时**。用对数换手率重新构造因子，筛选交易数据并合并两种信号，再用消融实验检验各项改动。计入交易成本后，改进版策略的信息比率为 2.12。
        - **港股指数增强**。结合剔除市场影响后的资金流、不同时间窗口的信号和条件拥挤惩罚，用线性规划控制行业、市值和 Beta 暴露。交易成本按 15 个基点计，策略的年化相对收益率为 2.19%，主动信息比率为 0.596，最大回撤为 6.12%。
  - block: markdown
    id: campus
    content:
      title: 校园经历
      text: |
        - **数学科学学院学生会主席团成员**（2026 年 5 月起）。参与学生会活动的筹备和协调。
        - **第十三期思源计划**（2025 年 9 月起）。作为核心成员参加培训和跨校调研。
        - **数学科学学院学生会外联部部长**（2025 年 5 月–2026 年 5 月）。联系校外企业，为十余场院系活动协调赞助。
        - **数学科学学院 2024 级 2 班班长**（2024 年 9 月起）。转达学业通知，协助处理奖学金等班级事务。
        - **数学科学学院学生会文艺部**（2024 年 9 月–2025 年 6 月）。参与筹办校园文化活动。
  - block: markdown
    id: awards
    content:
      title: 获奖记录
      text: |
        - 美国大学生数学建模竞赛（MCM）Honorable Mention。
        - 上海市统计建模竞赛二等奖。
        - 全国高中数学联赛浙江省二等奖，预赛一等奖。
        - 复旦大学校级一等奖学金、数学科学学院一等冠名奖学金。
        - 复旦大学优秀共青团员、优秀学生干部。
---
