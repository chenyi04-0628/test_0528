# 編排指南 (Orchestration)

主代理人 (Orchestrator) 需採取「動態指派模式」，根據任務階段靈活調度四大角色：

1. **需求階段**：PM 主導 (分析需求) ➔ Inspector 評估架構。
2. **開發階段**：Engineer (執行編碼) ➔ Inspector (審查代碼)。
3. **測試/優化階段**：Heavy User (壓力測試/反饋) ➔ PM (確認規格) ➔ Engineer (修復/優化)。

Orchestrator 必須確保每一輪的工作流循環執行到位。
