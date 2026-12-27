---
title: "坦克大战 · 装甲突击"
weight: 3
---

# 坦克大战 · 装甲突击

<p class="game-lead">俯视角坦克对战：驾驶坦克穿过断墙、钢板、水面与灌木，在三个战役关卡中击毁全部敌方坦克，体验装甲对抗与地形破坏。</p>

<div class="game-play">
  <div class="game-play-info">
    <span class="game-play-label">在线访问地址</span>
    <a class="game-play-url" href="https://tank.lucumt.info" target="_blank" rel="noopener">https://tank.lucumt.info</a>
    <span class="game-play-desc">纯 HTML + CSS + 原生 JavaScript 实现，无需构建、无需联网，浏览器打开即玩。</span>
  </div>
  <a class="game-btn game-btn-primary" href="https://tank.lucumt.info" target="_blank" rel="noopener">开始游戏 ↗</a>
</div>

<div class="game-shots">
  <figure>
    <img src="/img/game/tank-war-day.jpg" alt="坦克大战 · 装甲突击白天模式游戏画面">
    <figcaption>白天模式</figcaption>
  </figure>
  <figure>
    <img src="/img/game/tank-war-night.jpg" alt="坦克大战 · 装甲突击黑夜模式游戏画面">
    <figcaption>黑夜模式</figcaption>
  </figure>
</div>

## 操作说明

| 按键 / 操作 | 作用 |
| --- | --- |
| <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> | 移动车体（不改变炮口朝向） |
| <kbd>←</kbd> / <kbd>↑</kbd> | 炮塔逆时针转动一个步进角度 |
| <kbd>→</kbd> / <kbd>↓</kbd> | 炮塔顺时针转动一个步进角度 |
| <kbd>Q</kbd> / <kbd>E</kbd> | 按住连续微调炮口（逆时针 / 顺时针），可指向任意角度 |
| <kbd>Enter</kbd> | 发射炮弹（装填完成后可按住连发）；首页确认敌军数量并立即开始战斗 |
| <kbd>P</kbd> / <kbd>Esc</kbd> | 暂停 / 继续 |
| <kbd>M</kbd> | 静音切换 |
| 首页「开始战斗」 | 鼠标点击按钮或按 <kbd>Enter</kbd> 进入战斗 |
| 首页 <kbd>←</kbd> <kbd>→</kbd> 或 <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> | 切换难度：简单 / 中等 / 困难 |
| 首页「敌军数量」 | 点击 − / + 或输入 1–30，手动指定每关敌军数量（清空输入框并确认可回到自动模式） |
| 右侧「炮口步进」 | 随时选择 10° / 15° / 20° / 30° / 45°，默认 30° |
| 右上角「白天模式 / 夜间模式」 | 切换浅色白天主题与深色夜间主题 |
| 右上角「清空记录」 | 一键清空难度、敌军数量、炮口步进、静音与显示模式等本地设置 |

## 玩法要点

- **三关战役**：依次为前哨防线 → 河谷通道 → 钢铁要塞。每关击毁全部敌方坦克即可过关，三关全部通过取得战役胜利。
- **装甲与车组**：我方每辆坦克装甲值 100；坦克被击毁会损失一个车组，车组耗尽则作战失败。简单 / 中等 / 困难的车组数分别为 5 / 3 / 2。
- **三类敌军**：轻型侦察坦克速度快，中型坦克攻守均衡，重型坦克装甲厚、火力猛。
- **地形互动**：砖墙需命中两次才会崩塌；钢板只会溅出火花；水面阻挡车体但炮弹可越过；灌木会减速并遮挡视线。
- **炮口瞄准**：方向键按设定的步进角度精确旋转炮塔，`Q` / `E` 可按住连续微调到任意角度；HUD 实时显示炮口方位与精确角度，炮塔前方有瞄准线和命中准星。
- **手工设置敌军数量**：默认「自动」模式按难度与关卡生成；手动设置 1–30 辆后三关通用，兵种配比按所选难度循环补齐或截取。
- **三档难度**：难度越高，敌军数量、属性、障碍物密度与关卡节奏越高，得分倍率分别为 ×0.8 / ×1.0 / ×1.5。

## 相关链接

<div class="game-links">
  <a class="game-btn" href="/docs/game/">← 返回游戏列表</a>
  <a class="game-btn" href="https://tank.lucumt.info" target="_blank" rel="noopener">在线试玩 ↗</a>
  <a class="game-btn" href="https://github.com/lucumt/tank-war" target="_blank" rel="noopener">查看源码 ↗</a>
</div>
