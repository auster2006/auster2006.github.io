---
title: ''
summary: '戴栈的个人主页。我在复旦读数学，做过一些量化研究、数学建模和算法项目。'
type: landing
intro:
  summary: "我在复旦读数学。平时写代码、做模型，有空就弹吉他。"
  about: "我在复旦大学数学科学学院读本科，专业是数学与应用数学。2026 年秋季，我在加州大学洛杉矶分校（UCLA）交换，学的是应用数学。除了弹吉他，我也喜欢唱歌和短跑。"
sections:
  - block: resume-biography-3
    content:
      text: |
        在复旦，我修过数学分析、高等代数、常微分方程、点集拓扑、实分析和复分析，也学过程序设计和深度学习。绩点 **3.88/4.00**，排在专业前 **15%**。在 UCLA 交换时，我选了最优化，以及概率论和数理方程两门研究生课程。

        最近在做量化因子挖掘、电网计算提速，也在用流匹配研究细胞状态和数量的变化。平时用 Python、SQL 和 MATLAB，也熟悉 Git、Linux 和 LaTeX。

  - block: markdown
    id: projects
    content:
      title: 我做过的一些项目
      text: |
        <div class="academic-timeline">
          <div class="timeline-item">
            <div class="timeline-date">2026 年 10 月起</div>
            <div class="timeline-content">
              <h3>用 AlphaSAGE 挖掘量化因子</h3>
              <p>市场的趋势和波动变了，模型找到的因子会跟着变吗？我用 AlphaSAGE 独立做了这项研究，也在样本外检验了生成因子的预测表现。</p>
              <details><summary>展开方法与实验</summary>
                <ul>
                  <li>先复现 ICLR 2026 论文里的 RGCN–GFlowNet 框架，修正表达式的 Token 编码和训练流程。跑完 10,000 轮训练后，得到 50 条候选因子。</li>
                  <li>用市场动量、波动率和两者的交互项描述市场状态，再把这些信息作为条件，引入 GFlowNet 的动作策略和配分函数。</li>
                  <li>用新因子相对固定参考库带来的预测误差改善（ΔMSE）作为奖励，采用 Trajectory Balance 优化。换用多个随机种子做实验，并在样本外进行消融测试，比较按市场状态生成与全局生成的表现。</li>
                </ul>
              </details>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">2026 年 9 月起</div>
            <div class="timeline-content">
              <h3>城市电网能接入多少分布式能源？</h3>
              <p>评估电网的接入能力，需要看不同时刻的电压和潮流。我在课题组里研究怎样加快这部分计算。</p>
              <details><summary>展开方法与实验</summary>
                <ul>
                  <li>先算出一个基准响应，再用 Galerkin–B 样条近似余下的非线性部分。根据计算结果离满足方程还有多远，决定把算力用在哪里。使用相同数量的基函数时，最大电压误差降低约 95%。</li>
                  <li>线性算子与时间投影可以交换运算顺序。我利用这一点重排矩阵运算，并复用已有的稀疏分解。在标准算例中，相同配置下的构建速度最高达到原来的 30.34 倍。提前算好电压曲线后，批量查询的速度最高约为逐时求解潮流的 14 倍。</li>
                </ul>
                <p>这项研究也在准备发明专利申请材料。</p>
              </details>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">2026 年 4 月起</div>
            <div class="timeline-content">
              <h3>用时空转录组数据研究细胞变化</h3>
              <p>我负责这个课题，想从时空转录组数据里推断细胞状态是怎么变的，也把细胞数量的变化纳入模型。项目用带图正则项的非平衡流匹配建模，我主要做数学推导和算法优化。</p>
              <details><summary>展开建模思路</summary>
                <ul>
                  <li>借助马尔可夫生成元和 Generator Matching，让模型同时描述粒子状态的转变与粒子数的变化。</li>
                  <li>用非平衡最优传输构造条件概率路径，再结合速度匹配回归和 KL 散度，一起学习连续流和离散跳过程。也在研究能否省去训练里的轨迹模拟，以及这样做对计算效率有什么影响。</li>
                </ul>
              </details>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">2026 年 3–5 月</div>
            <div class="timeline-content">
              <h3>工业机器人普及后，制造业就业怎么变？</h3>
              <p>我比较了 12 类制造行业。先用动态时间规整和 Ward 聚类，把机器人普及过程相近的行业归到一起，再用双向固定效应模型估计机器人应用与就业之间的非线性关系。最后用 ARIMA 和灰色预测分析后续趋势。</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">2026 年 1–2 月</div>
            <div class="timeline-content">
              <h3>估算手机各部件的耗电量（MCM）</h3>
              <p>我用等效电路和微分方程描述各部件的耗电量，并把温度和功耗之间的相互影响也算进去。估计出模型参数后，我做了数值模拟，用蒙特卡洛方法检验结果。</p>
              <a class="auster-report" href="/uploads/battery.pdf">看建模报告（PDF）</a>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-date">2025 年 1–2 月</div>
            <div class="timeline-content">
              <h3>2028 年奥运会奖牌预测（MCM）</h3>
              <p>我先用线性回归估算参赛规模，再用随机森林分析数据中的非线性关系，也用 PyTorch 搭了一个深度神经网络来做预测。</p>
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

        - **机器学习多因子策略**。把 11 个量价因子的截面排名按三个月加权平滑，用过去 36 个月剔除市场影响后的收益相关性找到相近的股票，并限制每月主动换股不超过 20%。回测覆盖 109 个月，按单边 10 bps 计入成本。与基准相比，净复合年化收益由 12.83% 升至 15.98%，月均双边换手率由 150.1% 降至 46.7%。
        - **量价 Alpha 因子**。用 K 线的上下影线之差（PLUS）衡量日内买卖力量，分析它和换手率之间的关系，再检验复合因子 PPV 是否能为预测补充信息。
        - **STR 日频择时**。用对数换手率重做因子，清洗交易数据并合并两种信号，再用消融实验逐项检查改动的效果。改进后的策略扣除成本，信息比率为 2.12。
        - **港股指数增强**。把剔除市场影响的资金流、不同时间窗口的信号和条件拥挤惩罚合在一起，用线性规划控制行业、市值和 Beta 暴露。按 15 bp 计入成本后，年化相对收益为 2.19%，主动信息比率为 0.596，最大回撤为 6.12%。
  - block: markdown
    id: campus
    content:
      title: 在复旦做过的事
      text: |
        - **数学科学学院学生会主席团成员**（2026 年 5 月起）。参与协调学生会活动，和各部门一起推进筹备工作。
        - **第十三期思源计划**（2025 年 9 月起）。作为核心成员参加培训和跨校调研。
        - **数学科学学院学生会外联部部长**（2025 年 5 月–2026 年 5 月）。联系校外企业，为十余场院系活动协调赞助。
        - **数学科学学院 2024 级 2 班班长**（2024 年 9 月起）。转达学业通知，协助处理奖学金等班级事务。
        - **数学科学学院学生会文艺部**（2024 年 9 月–2025 年 6 月）。参与筹办校园文化活动。
  - block: markdown
    id: awards
    content:
      title: 奖学金和获奖记录
      text: |
        - 美国大学生数学建模竞赛（MCM）Honorable Mention。
        - 上海市统计建模竞赛二等奖。
        - 全国高中数学联赛浙江省二等奖，预赛一等奖。
        - 复旦大学校级一等奖学金、数学科学学院一等冠名奖学金。
        - 复旦大学优秀共青团员、优秀学生干部。
---
