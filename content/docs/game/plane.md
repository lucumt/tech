---
title: "苍穹铸翼 · SKYFORGE"
weight: 4
---

# 苍穹铸翼 · SKYFORGE

<p class="game-lead">3D 舰载空战与战机设计：在机库里选择机体与涂装，从海上航母弹射起飞，穿过云层，在 3D 云上战场迎击敌机编队。</p>

<div class="game-play">
  <div class="game-play-info">
    <span class="game-play-label">在线访问地址</span>
    <a class="game-play-url" href="https://plane.lucumt.info" target="_blank" rel="noopener">https://plane.lucumt.info</a>
    <span class="game-play-desc">纯 HTML + Canvas 2D 实时渲染，无需安装或联网，电脑与手机浏览器均可游玩。</span>
  </div>
  <a class="game-btn game-btn-primary" href="https://plane.lucumt.info" target="_blank" rel="noopener">开始游戏 ↗</a>
</div>

<div class="game-shots">
  <figure>
    <img src="/img/game/plane.jpg" alt="苍穹铸翼 · SKYFORGE 白天模式空战画面">
    <figcaption>白天模式</figcaption>
  </figure>
  <figure>
    <img src="/img/game/plane-night.jpg" alt="苍穹铸翼 · SKYFORGE 黑夜模式空战画面">
    <figcaption>黑夜模式</figcaption>
  </figure>
</div>

## 操作说明

| 按键 / 操作 | 作用 |
| --- | --- |
| 移动鼠标（或触屏拖动） | 移动准星并操纵机头转向瞄准，光标偏离屏幕中心越多、转向越快；准星靠近敌机时自动锁定并显示射击提前量 |
| <kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd> 或 <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> | 键盘瞄准转向（<kbd>W</kbd> / <kbd>↑</kbd> 抬头，<kbd>S</kbd> / <kbd>↓</kbd> 低头） |
| 鼠标左键（按住） / <kbd>空格</kbd>（按住） | 从机头炮口连续发射机炮，子弹沿准星方向汇聚 |
| <kbd>F</kbd> 或 HUD「一键寻敌」按钮 | 自动寻找最近（或当前已锁定）敌机并转动炮口与准星持续锁定；不会自动开火，再按 <kbd>F</kbd> 或按转向方向键切回手动 |
| <kbd>C</kbd> 或 HUD「眼镜蛇机动」按钮 | 机头急剧上仰、速度骤降，中断全部敌方锁定并清除在途炮弹，约 1.45 秒后自动改出，冷却 5 秒 |
| <kbd>P</kbd> / <kbd>Esc</kbd> | 暂停 / 继续，暂停弹层会列出完整操作说明 |
| <kbd>N</kbd> 或右上角「白昼 / 黑夜」 | 切换白天 / 黑夜模式，天空、海面、云层、航母灯光与配乐同步过渡 |
| <kbd>M</kbd> 或右上角「音效」按钮 | 全部声音静音 / 恢复 |
| <kbd>L</kbd> 或右上角「战绩」按钮 | 打开航迹档案（本地统计、排行榜、历史列表与分享），战斗中会先暂停 |
| <kbd>H</kbd> 或右上角「说明」按钮 | 打开操作说明弹窗（机库、空战、全局按键与规则速查） |
| 主菜单 <kbd>←</kbd> <kbd>→</kbd> 或 <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> | 切换难度：简单 / 中等 / 复杂 |
| 主菜单 <kbd>Q</kbd> / <kbd>E</kbd>、<kbd>C</kbd> | 切换机体（隼式 / 箭式 / 雷式）与涂装 |
| <kbd>Enter</kbd> | 主菜单开始出航；暂停界面继续；结算界面触发当前聚焦的按钮 |
| 结算 / 暂停弹层方向键 | 在底部按钮间循环切换焦点，<kbd>Enter</kbd> 或空格确认；结算按 <kbd>R</kbd> 再战一局，<kbd>Esc</kbd> 返回机库 |
| 触屏 | 拖动画面移动准星，右下角「眼镜蛇」与「开火」两个圆形按钮 |

## 玩法要点

- **机体分数**：每局固定 100 分，只有本机被敌弹命中才扣分。命中飞行员、座舱或燃油系统要害会立即结束本局（战机失能）；命中机翼、引擎、尾翼、机身则 `-50`，分数归零后结束。
- **命中与击落**：每发命中记为 1 次「命中」，击落敌机再记 1 次「击落」，两项数据独立统计，不与分数绑定。
- **起飞流程**：机库选择机体、涂装与难度 → 航母甲板弹射滑跑 → 离舰爬升 → 穿入云层 → 穿出云层后遭遇敌机编队并进入格斗空域。
- **探测与寻敌**：HUD 底部中央的探测雷达显示敌机距离、方位与转向引导；按 `F` 或点击「一键寻敌」可自动寻找并锁定最近敌机（不会自动开火），按任意方向键即可切回手动。
- **眼镜蛇机动**：被敌方锁定时按 `C` 或点击 HUD「眼镜蛇机动」，可中断全部敌方锁定并清除在途炮弹，约 1.45 秒后自动改出，冷却 5 秒。
- **三档难度**：简单 / 中等 / 复杂分别有 4 / 8 / 12 架敌机，同屏上限 2 / 3 / 4 架，敌机机动性、射速与散布同步提升。
- **机库与昼夜**：三款机型（隼式 FALCON 均衡、箭式 ARROW 轻型截击、雷式 TITAN 重型炮艇）与四套涂装；支持白昼 / 黑夜模式。
- **战绩与分享**：全部敌机被击落后取得「空域肃清」；每局自动写入本地历史，可在「航迹档案」查看统计与排行榜，并分享本局战报或生涯档案海报。

## 相关链接

<div class="game-links">
  <a class="game-btn" href="/docs/game/">← 返回游戏列表</a>
  <a class="game-btn" href="https://plane.lucumt.info" target="_blank" rel="noopener">在线试玩 ↗</a>
  <a class="game-btn" href="https://github.com/flyfox-game/plane" target="_blank" rel="noopener">查看源码 ↗</a>
</div>
