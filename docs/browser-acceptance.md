# 瀏覽器驗收與實機清單

更新：2026-12-07。網站基準：v24.13。實機狀態：尚未執行；使用者選擇稍後測試。

## 自動化範圍

| 專案 | 引擎／環境 | 覆蓋 |
| --- | --- | --- |
| desktop-chromium | Linux Chromium，1440px | 共用流程；逐項切換至 375px／1440px 的版面與操作驗收。 |
| mobile-chromium | Linux Chromium，390px、觸控模擬 | 共用流程、M／H 手機排列、語言與到期更新。 |
| instagram-ios | Chromium 加 Instagram iPhone User-Agent | 內嵌瀏覽器相容路徑；不是 Instagram App 或 iOS。 |
| desktop-webkit | Linux Playwright WebKit，1440px | 與桌機 Chromium 相同的逐項 375px／1440px 驗收及共用流程。 |
| mobile-webkit | Linux Playwright WebKit，390px、iPhone 描述參數 | 共用流程、觸控模擬、M／H 手機排列與翻譯保護。 |

固定寬度案例由專案的 `metadata.exactWidthAudit` 指定，每個引擎各執行一次；手機專案仍保留自己的共用功能案例。既有斷言不因引擎不同而移除。

CI 保留原 `test`、`browser-smoke` 檢查，另增加 `webkit-smoke`。兩個瀏覽器工作獨立執行，報告分別保存為 `playwright-report`、`playwright-report-webkit`，保留 14 天。每次執行的通過、失敗與重試結果，以該提交的 GitHub Checks 為準。

### 執行方式

```sh
npm ci
npm ci --prefix functions --ignore-scripts
npx playwright install --with-deps chromium webkit
npm test
npm run test:browser
```

只跑 WebKit：

```sh
npm run test:browser -- --project=desktop-webkit --project=mobile-webkit
```

## 自動化不能代替的項目

- Playwright 使用自己的 WebKit 建置，並非已安裝的 Apple Safari。Linux 與 macOS／iOS 的影音、權限及系統功能也可能不同。
- 裝置參數模擬的是 viewport、User-Agent 與觸控等設定，不包含真實鍵盤、Safari 工具列或 App 的 WebView 容器。
- 測試隔離正式 Firestore／Functions；不代表正式投稿、App Check 或真實網路切換已通過。
- 感測器權限以測試替身驗證拒絕與接受流程，沒有證明真實傾斜或吹氣可用。
- 頁面恢復的既有案例包含合成 pageshow／visibility 事件；不能據此宣稱真實 BFCache 或作業系統背景回收已驗收。
- Service Worker 在瀏覽器測試中停用；實際安裝、離線快取與版本更新仍屬實機範圍。
- 翻譯保護的專項測試模擬已觀察到的延遲 FONT 寫入。真實 Google 引擎、網路與不同版本仍需觀察。

參考：[Playwright WebKit 說明](https://playwright.dev/docs/browsers#webkit)、[裝置模擬範圍](https://playwright.dev/docs/emulation)。

## 稍後可做的短版實機檢查

先以 Safari 開啟 [正式網站](https://empath305.github.io/EMPATH-305/)，再於 Instagram 或 LINE 內開啟同一網址。保留現有網站資料；以下文字測試可用「排版測試」，不必投稿。

1. **M／H 排版**：進入 M、H，確認字與星星、旅程紀錄沒有重疊，頁面不會橫向滑出；M 的星星可點開內容。
2. **鍵盤與草稿**：在 E 或 A 輸入測試文字，叫出及收起鍵盤，確認輸入框、送出按鈕和選單可操作。
3. **語言**：依序切換英文、法文、繁體中文，每次等畫面穩定。標題與主要按鈕不應稍後跳回上一種語言；草稿及原有留言不應被改寫。
4. **回到頁面**：保留未送出的草稿，切到其他 App 約 10 秒後回來，確認文字仍在。這一步不重新載入頁面，也不宣稱草稿跨重新載入保存。
5. **關閉與返回焦點**：開啟創作者公告或隱私說明，再關閉；頁面可繼續點擊、捲動，不被透明遮罩卡住。
6. **H 安靜陪伴**：開始後切到其他 App 約 30 秒再回來，倒數應反映經過的時間；關閉後不應自行重新出現。
7. **A 感測器（可另測）**：未點選前不應要求權限。先測拒絕權限後仍能正常書寫；願意授權時，再分別確認傾斜與吹氣效果，以及停止後的狀態。

如果只有部分項目完成，就只記錄那些項目；正式投稿、離線更新等未測項目維持「未測」。

## 實機結果紀錄

| 裝置／OS／瀏覽器版本 | 日期 | 項目 | 結果 | 重現步驟或備註 |
| --- | --- | --- | --- | --- |
| 待提供 | 待測 | Safari 1–6 | 未測 | 使用者選擇稍後進行。 |
| 待提供 | 待測 | Instagram／LINE 1–6 | 未測 | 不以 Chromium User-Agent 測試代替。 |
| 待提供 | 待測 | 真實傾斜／麥克風權限與效果 | 未測 | 需實際裝置確認。 |
| 待提供 | 待測 | 正式投稿／App Check／離線更新 | 未測 | 自動化未操作正式資料。 |

紀錄錯誤時，提供「裝置與瀏覽器、所在房間、做了什麼、預期與實際結果」即可；不要把其他訪客的留言或私人信件當作問題紀錄。
