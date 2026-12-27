---
title: "逐浪 · TIDEBREAKER"
weight: 5
---

# 逐浪 · TIDEBREAKER

<p class="game-lead">3D 摩托艇竞速：十艘摩托艇在同一条起跑线上并排出发，在六条有左有右、非圆环的水上赛道中与九艘 AI 赛艇争夺冠军，长按加速冲上 200 km/h，率先冲线者胜。</p>

<div class="game-play">
  <div class="game-play-info">
    <span class="game-play-label">在线访问地址</span>
    <a class="game-play-url" href="https://boat.lucumt.info" target="_blank" rel="noopener">https://boat.lucumt.info</a>
    <span class="game-play-desc">纯 HTML + CSS + 原生 JavaScript 实现，3D 画面与配乐均由 Canvas 2D / Web Audio 实时生成，无需构建、无需联网，浏览器打开即玩。</span>
  </div>
  <a class="game-btn game-btn-primary" href="https://boat.lucumt.info" target="_blank" rel="noopener">开始游戏 ↗</a>
</div>

<div class="game-shots">
  <figure>
    <img src="/img/game/boat-day.jpg" alt="逐浪 · TIDEBREAKER 白天模式游戏画面">
    <figcaption>白天模式</figcaption>
  </figure>
  <figure>
    <img src="/img/game/boat-night.jpg" alt="逐浪 · TIDEBREAKER 黑夜模式游戏画面">
    <figcaption>黑夜模式</figcaption>
  </figure>
</div>

## 操作说明

| 按键 / 操作 | 作用 |
| --- | --- |
| <kbd>↑</kbd>（或 <kbd>W</kbd>，或按住屏幕「加速」键） | 加速。按住时间越长油门越深、速度越快，最高达到 200 km/h |
| <kbd>↓</kbd>（或 <kbd>S</kbd>，或按住「减速」键） | 减速 / 制动，制动力按当前速度动态计算；同时按下 <kbd>↑</kbd> 与 <kbd>↓</kbd> 时制动优先 |
| <kbd>←</kbd> <kbd>→</kbd>（或 <kbd>A</kbd> <kbd>D</kbd>，或按住「左转 / 右转」键） | 左右转向。每次新按下只转一小步（约 2.6°），按住则缓慢持续转向，松手回正舵；对应转向灯以琥珀色闪烁 |
| <kbd>N</kbd> 或右上角「白昼 / 黑夜」 | 切换白天与黑夜模式，3D 世界、界面配色与配乐同步过渡 |
| <kbd>P</kbd> / <kbd>Esc</kbd> 或顶栏「暂停」按钮 | 暂停 / 继续；暂停时计时、对手、碰撞与镜头冻结，背景音乐压低但不停止 |
| <kbd>M</kbd> 或右上角声音按钮 | 全部声音静音 / 恢复 |
| <kbd>H</kbd> 或顶栏「档案」按钮 | 打开本地历史档案与统计面板（比赛中按下会先暂停） |
| 主菜单 <kbd>Enter</kbd> | 开始比赛（焦点在其它按钮上时按下会激活该按钮） |
| 主菜单 <kbd>←</kbd> <kbd>→</kbd> 或 <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> | 选择简单 / 中等 / 困难；<kbd>[</kbd> <kbd>]</kbd> 在当前难度的两条赛道间切换 |
| 暂停界面 / 结算界面 <kbd>Enter</kbd> | 继续比赛 / 再战一局 |
| 分享面板 | 预览 1080×1440 海报，可保存 PNG、复制战绩文案；支持系统分享的设备还可调起系统分享 |
| 触屏 | 底部「加速 / 减速」「左转 / 右转」按键，同时也是操作灯光 |

## 玩法要点

- **十艇同线起跑**：玩家与 9 艘 AI 赛艇在同一条起跑线上并排待发，发令倒计时 3-2-1 期间全部锁定，鸣笛后同时起步。任意一方率先冲过终点，比赛立即结束：玩家先冲线即为冠军，否则按当前赛道进度排定名次。
- **动态加减速与 200 km/h 极速**：按住加速键越久油门越深、速度越快，约 5.8 秒可从静止加速到 200 km/h 上限；松开按键按当前速度水阻自然减速，速度越快制动力越强，弯道需要提前收油或制动。
- **转向方式**：轻点方向键只转一小步（约 2.6°），按住以约 25–32°/s 缓慢持续转向，松手后舵角平滑回零；高速时转向能力只略微提升。
- **碰撞惩罚与弹开**：撞上赛道边缘或水中障碍物（礁石、红白警戒桩、漂浮货箱）原地打圈等待 2 秒，撞到其他赛艇双方同时原地打圈等待 4 秒；碰撞瞬间沿赛道弹开 2 个车身（7.8 m），等待结束后艇首自动回正并获得短暂保护。AI 与 AI 之间不会互相撞艇打圈。
- **三档难度与六条赛道**：每档 2 条赛道，均为同时包含明显左弯与右弯的非圆环造型——简单左右缓弯（晨湾环线、珊瑚潟湖）、中等左右连弯（翡翠峡湾、红树林迷宫）、困难急弯回旋（熔岩回廊、风暴海峡）。难度越高，水道越窄、障碍越密、AI 越快。
- **比赛时限**：默认 5 分钟，可调 1–15 分钟（提供 2′ / 3′ / 5′ / 8′ 快捷预设）；时间耗尽仍无人冲线时，按当前进度决定冠军与名次。
- **导航与 3D 标签**：右上角导航小地图实时绘制整条赛道、障碍点、十艘赛艇的专属 logo 徽章（玩家带呼吸光环与朝向指针），并显示进度百分比、距终点米数与预计到达时间；3D 场景中的赛艇标签同样带有专属 logo。
- **昼夜模式与配乐**：白天 / 黑夜两套 3D 场景与界面配色，切换约 1.1 秒平滑过渡；背景音乐贯穿主菜单、比赛、暂停与结算界面，另有海浪环境声与随速度变化的引擎声。
- **历史档案与分享**：每局结束自动写入本地档案（最多 60 条），可查看总场次、冠军数、胜率、最快夺冠、名次分布柱状图与各难度战绩，并生成 1080×1440 战报海报或整份档案海报分享。

## 相关链接

<div class="game-links">
  <a class="game-btn" href="/docs/game/">← 返回游戏列表</a>
  <a class="game-btn" href="https://boat.lucumt.info" target="_blank" rel="noopener">在线试玩 ↗</a>
  <a class="game-btn" href="https://github.com/flyfox-game/boat" target="_blank" rel="noopener">查看源码 ↗</a>
</div>
