---
title: "苍岭天路 · 山道摩托骑行"
weight: 2
---

# 苍岭天路 · 山道摩托骑行

<p class="game-lead">伪 3D 山道摩托骑行：从松林驿道出发，穿过悬崖栈道、云脊悬索桥、鹰嘴陡坡、回音崖壁与下坡林道，避让车辆、撞击能量球，在积分耗尽或滞留超时之前跑得更远。</p>

<div class="game-play">
  <div class="game-play-info">
    <span class="game-play-label">在线访问地址</span>
    <a class="game-play-url" href="https://motorcycle.lucumt.info" target="_blank" rel="noopener">https://motorcycle.lucumt.info</a>
    <span class="game-play-desc">单文件 HTML 实现，画面、配乐与引擎音效均为实时生成，无需安装或联网。</span>
  </div>
  <a class="game-btn game-btn-primary" href="https://motorcycle.lucumt.info" target="_blank" rel="noopener">开始游戏 ↗</a>
</div>

<div class="game-shots">
  <figure>
    <img src="/img/game/motorcycle-day.jpg" alt="苍岭天路 · 山道摩托骑行白天模式游戏画面">
    <figcaption>白天模式</figcaption>
  </figure>
  <figure>
    <img src="/img/game/motorcycle-night.jpg" alt="苍岭天路 · 山道摩托骑行黑夜模式游戏画面">
    <figcaption>黑夜模式</figcaption>
  </figure>
</div>

## 操作说明

| 按键 / 操作 | 作用 |
| --- | --- |
| <kbd>←</kbd> / <kbd>→</kbd> | 左右转向（压弯），转向时对应一侧尾灯以琥珀色闪烁 |
| <kbd>↑</kbd> | 加速（最高到当前难度极速），尾部喷出加速尾焰 |
| <kbd>↓</kbd> | 减速 / 刹车，尾灯点亮 |
| <kbd>空格</kbd> | 氮气加速（消耗氮气条，松开后回充；耗尽后需松开再按） |
| <kbd>Enter</kbd> | 主菜单 / 结算界面开始或重开；倒计时后开始骑行；暂停时继续 |
| <kbd>Esc</kbd> / <kbd>P</kbd> | 骑行中暂停 / 继续；结算界面返回主菜单；关闭各类弹层 |
| <kbd>M</kbd> | 打开 / 关闭「路线规划地图」（骑行中会先暂停） |
| <kbd>Q</kbd> | 退出游戏（主菜单 / 暂停 / 结算界面可用） |
| 主菜单 | 切换白昼 / 星夜与难度（简单 / 中等 / 困难），独立开关背景音乐与模拟音效 |
| 主菜单 / 结算「本地排行 ›」 | 按难度分页查看本地排行榜与全部记录 |
| 结算界面「分享成绩」 | 生成 720×1000 战绩海报，可保存 PNG、复制文案、复制链接或调用系统分享 |
| 右上角图标 | 路线图、昼夜切换、声音开关、暂停与 GitHub 仓库入口 |
| 触屏 | 底部「左转 / 右转」「加速 / 减速」与「氮气」按钮 |

## 玩法要点

- **初始分数**：每局 100 分，积分扣到 0 立即结束；本局达到过的最高积分写入本地排行榜（按难度分页）。
- **扣分与超时**：撞到路缘 `-10`；驶入对向车道 `-20`（连续滞留 5 秒强制收车）；剐蹭 / 追尾本侧同向慢车 `-20`；与对向来车相撞 `-30`。
- **冲出道路**：森林路段离开道路 `-20`，连续 10 秒未返回强制收车；在悬崖栈道、云脊大桥、鹰嘴陡坡、回音崖壁冲出道路会直接坠出山道收车。
- **能量球**：只出现在本侧车道。车速 ≥ 60 km/h 撞击得分 `100 + (撞击车速 - 60)`，速度越高得分越高；低于 60 km/h 碰到时能量球直接消散，不加分。
- **速度与氮气**：松开按键自动回落到巡航速度；按住空格消耗氮气冲刺，氮气耗尽后需要松开再按，松开后自动回充。
- **山道与车流**：六段山道组成 3.95 km 环线，包含陡坡、发卡弯、悬索桥与悬崖路段；对向有轿车 / 面包车 / 货车驶来，本侧也有同向慢车。
- **路线与昼夜**：按 `M` 打开路线规划地图（俯视环线、路段提示与海拔剖面），HUD 右上角小导航图实时显示所在路段与位置；主菜单 / 暂停可随时切换白昼与星夜。
- **三档难度**：简单 / 中等 / 困难在极速、氮气极速、加速、转向、离心力、对向来车与本侧慢车数量上全面递增。

## 相关链接

<div class="game-links">
  <a class="game-btn" href="/docs/game/">← 返回游戏列表</a>
  <a class="game-btn" href="https://motorcycle.lucumt.info" target="_blank" rel="noopener">在线试玩 ↗</a>
  <a class="game-btn" href="https://github.com/flyfox-game/motorcycle" target="_blank" rel="noopener">查看源码 ↗</a>
</div>
