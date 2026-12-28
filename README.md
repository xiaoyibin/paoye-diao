# 跑爷的Diao (V3.0.7)

Poke'Catch Online 全能增强油猴脚本 V3.0 正式版（桌面端 & 手机端 iOS Safari 全功能真 DOM 适配，零误差官方同步内核，体积较 V2.2.1 瘦身 65.5%，国内免梯实时自动更新）。

## V3.0.7 核心升级
- **双端好友借用彻底修通 + 方案 A 稳健白嫖增益**：
  - 修复 iOS Safari 隔离沙盒漏同步 `pokecatch-cloud-friends` 及离线兜底误用 `fl:` 前缀的问题，全面改用官服标准 `f:<friendUid>:<monU>` 并直注 `Cloud.friends`，手机端与电脑端均可原生读取全部好友借宠。
  - 修复好感度等级与单好友当日 3 次上限读取（精确传入数值好感点计算 `+3%/+6%/+10%/+15%` 加成，并解析 `f:<fid>:` 当日使用记录）。
  - 地下探险采用 **方案 A（稳健白嫖）**：绝不牺牲传说/稀有晶洞，同晶洞或差 ≤1 普通晶洞时自动优选高友谊好友借宠，并在坑位卡片明确标注额外多赚的金币与碎片（如 `+15% · 多赚 +4.2万₽ / +7碎片`）。
- **彻底根治团战「切去打」借用宠开打后消失变 5v1**：
  - 「切去打」先将借用宠实体落盘至 `Game.S.fl.copies` 并执行 `FriendLend.keep()` 与 `Game.save()` 后再进入 `goZone()`/`goLeague()`；同步对齐官服 `eliteReplay` 禁借与同物种互斥规则，确保 6 宠完整进场。
- **恢复标题页「跑爷离线出货预报」当前目标精确推演**：
  - 在登录标题页「继续」按钮下方精确推演当前正在攻打的 **异色传说（如异色固拉多）/ 普通传说 / 每日团战 / 章节 Mega 石 / 对战塔 / 糖果工厂** 的预计出货时刻与剩余等待时间，并与野生遇闪倒计时同屏展示。
- **界面清爽减负 & 零精度损失全线提速**：
  - 取消 `#evt-pick` 选宠界面中每只宝可梦下方的方块糖角标，界面更清爽。
  - 优化地下战斗热循环（属性直挂、跨轮缓存复用、`skipLoot` 跳过无效掉落掷骰与全石板同构复用）及 60 关精英批扫（好友池按地区缓存与自适应早停），地下 6 盘收益升至 **+68.5%**、整体提速至 **1.89×（最高 2.38×）**，60 关精英批扫仅 **~250ms**；后台 DOM 监听节流并按当前页面门控，大幅降低 Safari 发热与掉帧。

## 国内无梯子直连安装链接（推荐）
- **主选（国内免梯实时无缓存，推荐分享）**：  
  https://gh-proxy.com/https://raw.githubusercontent.com/xiaoyibin/paoye-diao/main/paoye-diao.user.js
- **备用 1（Fastly CDN 国内免梯）**：  
  https://fastly.jsdelivr.net/gh/xiaoyibin/paoye-diao@main/paoye-diao.user.js
- **备用 2（jsDelivr CDN）**：  
  https://cdn.jsdelivr.net/gh/xiaoyibin/paoye-diao@main/paoye-diao.user.js
