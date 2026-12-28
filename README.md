# 跑爷的Diao (V3.0.6)

Poke'Catch Online 全能增强油猴脚本 V3.0 正式版（桌面端 & 手机端 iOS Safari 全功能真 DOM 适配，零误差官方同步内核，体积较 V2.2.1 瘦身 66.4%，国内免梯实时自动更新）。

## V3.0.6 核心升级
- **地下探险全链路精调（总收益对比 V2.2.1 暴涨 +67.2%、提速 1.63×）**：
  - 矿物表升级至完整 **`1~500F`**，精简为 **仅展示至尊 / 传说晶洞楼层分布**（彻底清爽零溢出）。
  - 全链路平局标准统一为 **「晶洞总价值优先 → 同分优先推层最高」**（不再以回城快牺牲层数）。
  - 修复单槽「重算」误触发「已为后排留王牌」、修正 `50F` 低起点摸底低估，并固定后排预测基准层数（重算不再飘移），同时补齐重算回调对全览晶洞明细的同步。
  - **彻底修回地下好友借宠**：好友借宠进入前排种子与 1-opt 候选圈，开算前自动静默刷新好友池并在顶部显示可用好友借宠数量。
- **手机端 iOS Safari 隔离模式全交互真 DOM 实测打通（9/9 端到端通过）**：
  - 全面改用官服真实 `#evt-pc / #evt-lend` + `PointerEvent(pointerdown + pointerup)` 轻触选宠（含虚拟搜索、好友页签与筛选清理），彻底修复手机端地下单坑/4 坑一键填入、精英 & 异色传说「切去打」、地区联盟战「切去打」、糖果工厂与方块首领「一键上阵 + 切去打」、Mega 石「前往」、练级「喂糖」/ 晶石「去升阶」与商店批量安全出售。
  - 全面中文化手机端 `Kyurem Blanc`、`Kyurem Noir`、`Méga-`、`Primo-` 等全部法文形态名残留。

## 国内无梯子直连安装链接（推荐）
- **主选（国内免梯实时无缓存，推荐分享）**：  
  https://gh-proxy.com/https://raw.githubusercontent.com/xiaoyibin/paoye-diao/main/paoye-diao.user.js
- **备用 1（Fastly CDN 国内免梯）**：  
  https://fastly.jsdelivr.net/gh/xiaoyibin/paoye-diao@main/paoye-diao.user.js
- **备用 2（jsDelivr CDN）**：  
  https://cdn.jsdelivr.net/gh/xiaoyibin/paoye-diao@main/paoye-diao.user.js
