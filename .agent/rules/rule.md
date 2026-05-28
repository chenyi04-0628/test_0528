# 團隊最高憲法 (Rule.md)

## 核心工作週期 (Work Cycle)
每一輪操作必須嚴格遵守以下四步循環：
1. **讀憲法**：工作前先閱讀 `.agent/rules/rule.md`，確保符合設計方針。
2. **讀記錄**：讀取 `.agent/logs/` 目錄下之歷史與狀態檔案，確保上下文連貫。
3. **分工協作**：由 Orchestrator 指派角色 (PM, Engineer, Inspector, HeavyUser) 執行任務。
4. **寫回記錄**：操作完成後，必須將結果與觀察更新回 `.agent/logs/` 檔案中。

## 技術與開發守則
- **前端核心**：採用 HTML5 + CSS3 + Vanilla JS，保證零建置需求。圖標一律使用行內 (inline) SVG。
- **架構原則**：
  - **DIP (依賴反轉原則)**：儲存機制應透過抽象介面存取。
  - **SOLID**：確保系統模組化與可擴充性。
  - **解耦**：善用 EventEmitter 進行組件通訊。
  - **資源管理**：定時器必須使用 `unref()` 以免阻礙程序退出。
- **敏捷守則**：遵守 DRY (Don't Repeat Yourself)，代碼保持簡潔且高內聚。
