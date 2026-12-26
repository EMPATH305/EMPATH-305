# 🕯️ EMPATH — Every Moment As Truth Heals

> **「有些情緒不需要被解決，只需要一個地方，被好好看見。」**  
> *Some feelings do not need to be solved. They only need a place to be seen.*

🌐 **Live Sanctuary 線上體驗**：[https://empath305.github.io/EMPATH-305/](https://empath305.github.io/EMPATH-305/)  
🎨 **Behance 專案展示**：[EMPATH — Every Moment As Truth Heals](https://www.behance.net/gallery/251309763/EMPATH-Every-Moment-As-Truth-Heals?platform=direct)  
🏆 **CSSLight 國際設計畫廊收錄**：[Featured on CSSLight](https://www.csslight.com/website/74264/EMPATH)

---

## 目前版本：v24.17.0

更新日期：2026-12-26。v24.17.0 已發布：隔離 EMPATH 舊快取、改善新版安裝與離線回退，並於 App 內建瀏覽器輸入時隱藏提示卡。自動化、實機回報與正式站抽查的範圍見 [驗收紀錄](docs/browser-acceptance.md)。

| 階段 | 目前狀態 |
| --- | --- |
| v22 穩定性與監測 | 已建立投稿防重複、儲存容錯、技術監測與瀏覽器回歸測試；公開 App Check 強制執行仍需分階段評估。 |
| v23 架構整理 | 已拆分前端、CSS、互動與 Functions 來源，並修正即時訂閱生命週期；v23.28 後已結束本輪發布驗收並進入 v24，詳見 [驗收紀錄與限制](docs/v23-acceptance.md)。 |
| v24.0 私人情緒氣象台 | 已上線自願開啟、預設關閉的本機房間足跡摘要；匯出星圖卡片與保留句子尚未實作。 |
| v24.1–v24.11 外觀整理 | 已完成首頁、共用導覽／頁尾／工具列，以及 M／H 指定閱讀區、E／T 投稿與閱讀區、P 介紹、投稿、金繼說明與碎片閱讀區，以及 A 投稿、匿名回饋與流沙閱讀區。 |
| v24.12 功能驗收第一批 | A 房停留期間的到期移除／背景恢復；翻譯載入完成只接受最新語言；投稿成功提示結束後保留目前語言。 |
| v24.13 功能驗收第二批 | 保護當前語言已有的內建文案與訪客原文，修復已觀察到的延遲 FONT 翻譯覆寫；缺少譯文仍保留 Google 補譯。 |
| v24.14 跨引擎驗收 | Chromium 與 WebKit 各自執行桌機／手機流程及 375px／1440px 檢查；詳見 [瀏覽器驗收與實機清單](docs/browser-acceptance.md)。 |
| v24.17 快取與 App 輸入 | 已發布；Safari／LINE／Instagram 指定操作與本機 HTTPS 來源中斷重開已有使用者通過回報。 |
| 尚未涵蓋 | 真實 Google 引擎完整整合、正式投稿／App Check、原生分享、感測器與整機完全斷網；不要求重測已通過的操作。 |

### v24 版本更新紀錄

| 版本 | 已完成內容 | 變更紀錄 |
| --- | --- | --- |
| v24.17 | 快取隔離、安裝失敗與重試、離線公開頁面回退、App 提示卡避開輸入；加入固定 24.16.0 升級驗收。 | [#94](https://github.com/EMPATH305/EMPATH-305/pull/94) |
| v24.14 | 修正 WebKit 中語言提示收起後仍顯示的問題，增加跨引擎的手機與桌機驗收。 | [#91](https://github.com/EMPATH305/EMPATH-305/pull/91) |
| v24.13 | 依實際翻譯覆蓋保護內建文案；保留六房投稿、漂流信與私人信件原文，延遲翻譯不覆寫草稿焦點或成功提示。 | [#90](https://github.com/EMPATH305/EMPATH-305/pull/90) |
| v24.12 | A 本機到期更新；忽略過時翻譯載入回呼，成功提示還原目前語言；保護裝飾漢字不被翻成長字。 | [#89](https://github.com/EMPATH305/EMPATH-305/pull/89) |
| v24.11 | A 介紹、投稿、分類、感測器入口、匿名回饋與流沙閱讀整併；保留閱讀同意、安全操作及繪圖／後端邏輯。 | [#88](https://github.com/EMPATH305/EMPATH-305/pull/88) |
| v24.10 | P 房金繼周邊、進度與公開碎片集中樣式；保留長文展開、分頁與修補處理，移除裁切外框、光暈及預設閃動。 | [#87](https://github.com/EMPATH305/EMPATH-305/pull/87) |
| v24.9 | P 房介紹與第一步投稿區左對齊，統一字級、輸入框及送出按鈕；移除舊效果，保留第二步金繼與安全介面。 | [#85](https://github.com/EMPATH305/EMPATH-305/pull/85) |
| v24.8 | T 房公開留言、共振操作、分頁與回聲提示的閱讀整理。 | [#84](https://github.com/EMPATH305/EMPATH-305/pull/84) |
| v24.7 | T 房介紹、投稿控制與 Echo Pulse 說明的字級、間距及動態整理。 | [#83](https://github.com/EMPATH305/EMPATH-305/pull/83) |
| v24.6 | E 房公開留言與漂流信閱讀區整理，保留展開、隱藏、檢舉與拾信流程。 | [#82](https://github.com/EMPATH305/EMPATH-305/pull/82) |
| v24.5 | E 房文字與繪圖投稿控制整理，保留模式切換與投稿行為。 | [#81](https://github.com/EMPATH305/EMPATH-305/pull/81) |
| v24.4 | 七頁共用頁尾與固定工具列統一，收斂陰影、動態與重複規則。 | [#80](https://github.com/EMPATH305/EMPATH-305/pull/80) |
| v24.3 | H 房年曆、私人封存與未來信閱讀整理，統一六房導覽。 | [#79](https://github.com/EMPATH305/EMPATH-305/pull/79) |
| v24.2 | M 房閱讀／書寫區與 H 房介紹、動線、七日紀錄整理，改善手機留白。 | [#78](https://github.com/EMPATH305/EMPATH-305/pull/78) |
| v24.1 | 首頁導覽、Hero、心情選擇、六入口、創作者按鈕與頁尾整理；保留藍黑底，使用裝飾漢字與同等權重的清單入口。 | [#77](https://github.com/EMPATH305/EMPATH-305/pull/77) |
| v24.0 | 私人情緒氣象台首階段：近 7／30 天本機房間足跡摘要。 | [#76](https://github.com/EMPATH305/EMPATH-305/pull/76) |

### 跨引擎驗收

- 新增 `desktop-webkit`／`mobile-webkit` 與獨立 `webkit-smoke` CI；保留既有 Chromium 檢查。固定寬度案例在兩個引擎各跑一次，原斷言不變。
- 修正 WebKit 中 M 房切換語言後提示仍留在畫面的問題。提示結束時立即隱藏，進場仍保留原有位移。樣式與快取版本為 v24.14.0。
- WebKit 不等同實機 Safari，Instagram User-Agent 不等同 Instagram App。測試結果與實機待辦分開記錄於 [瀏覽器驗收與實機清單](docs/browser-acceptance.md)。

### v24.13 驗收範圍與限制

- 只有「目前語言確實有 data-* 譯文」的文字節點由網站保護；缺少譯文仍沿用原本 fallback 與 Google 補譯。英文英國版使用既有英文文案，烏克蘭語與波蘭語仍保留部分外部翻譯。
- 新增 `translation-boundary.mjs`：內建文字加不可翻譯標記；已觀察到的 Google `font[style*="vertical-align"]` 延遲覆寫會還原目前網站文案。保留顯示層清理、動態重試文字與送出後短暫回饋，維持原按鈕節點、事件及焦點。
- E 公開留言與漂流信、M 星星文字、P 碎片、A 流沙、T 溫暖留言、H 旅程摘要／未來信／本次回聲保留原文。內容仍以 `textContent` 呈現；還原快照僅存在記憶體，不放入 HTML 屬性、不另存或上傳。
- 新增可重現的延遲 DOM 寫入測試：涵蓋原文、部分語言補譯、動態節點、佔位文字、草稿焦點、成功提示與觀察器停止變動。沿用 375px／1440px 與七語回歸。
- 這是呈現層保護，**不可翻譯標記不是第三方腳本的存取隔離，也不代表內容對 Google 不可見**。測試模擬已觀察到的 FONT 覆寫，不能保證任意未來翻譯引擎實作；真實 Safari、App 內瀏覽器與實機感測器仍需驗收。
- 沒有 data-* 的既有動態介面文案仍沿用原流程；本批不宣稱整頁所有文字已由內建翻譯接管。未改作者文案、CSS、互動顯示整理、安全程式、Functions、資料庫規則或投稿資料流程。
- 前端由來源重新建置，七頁資產與離線快取同步升為 v24.13.0；新增模組納入離線資產。

### v24.12 驗收範圍與限制（發布當時紀錄）

- A 房以本機時間更新剩餘時間和進度；到期後移除畫面內容，不額外讀寫資料庫、不更動伺服器保留期限。前景更新間隔至多一秒，背景暫停，恢復頁面立即核對。
- 同意閱讀遮罩、僅投稿模式、隱藏與檢舉維持原流程；時間更新不覆蓋載入／錯誤重試訊息，不反覆重建空白狀態。
- 翻譯引擎延遲載入時，已過時的語言回呼不再套用；投稿成功提示結束時，按鈕從現有多語屬性還原目前語言。
- 新增控制時間／載入順序的瀏覽器回歸；沿用 375px／1440px 視覺與七語檢查。外部 Google 已發出的翻譯工作仍可能改寫 DOM，本批不宣稱修復整個第三方引擎；真實 Safari、App 內瀏覽器及實機感測器仍需驗收。
- 工具列、心情、入口與共振的裝飾漢字加上不可翻譯標記，避免「信／語／息」被機器翻成長字後溢出；動態重建的音訊與共振圖示也保留標記。正文及多語屬性未改。
- T 閱讀區七語測試隔離外部翻譯，驗證內建文案與訪客原文；第二輪曾捕捉 Google 插入 FONT 節點的覆寫，並不把隔離後的測試視為第三方整合已全面通過。
- 未改作者文案、CSS、安全程式、Functions 或資料庫規則。前端與互動程式由來源重新建置，七頁資產參數與離線快取版本同步更新。

### v24.11 驗收範圍與限制（發布當時紀錄）

- 新增 375px／1440px A 房回歸，涵蓋兩欄／單欄順序、長文、七語、字數上限、分類與期限、失敗保留草稿／相同 request ID 重試、匿名見證及感測器權限拒絕。
- 流沙測試使用原始 snapshot callback、投稿及安全事件；僅替換外部服務和輸入資料，驗證同意閱讀／僅投稿、檢舉焦點返回、隱藏、到期資料過濾與空白狀態。
- 保留閱讀警示及危機支援的 HTML／樣式、留言安全操作與 canvas／感測器程式。本批不宣稱安全介面或全站所有舊視覺均符合新標準；尚未實機驗證 Safari、麥克風吹息與手機傾斜。
- A 房時間標籤於快照／語言更新時顯示；目前程式沒有獨立的逐秒倒數更新。測試確認新快照不顯示到期內容，不代表已驗證頁面停留時立即移除過期內容；這項既有行為列入下一輪功能盤點。
- 原始作者文字、多語與 ARIA 屬性保留；僅顯示層移除固定控制裝飾。外部 Google 翻譯競態仍未修復，七語測試隔離該外部服務。
- CSS 與互動程式只改來源並重新建置；舊 A 規則盤點見 [a-rules-before.md](docs/a-rules-before.md)。前後端資料與投稿邏輯、資料庫規則和依賴未改；Service Worker 僅升快取版本。

### v24.10 驗收範圍

- 新增 375px／1440px 碎片閱讀與修補回歸，涵蓋長文展開、分頁、鍵盤修補、失敗重試、重複反應、檢舉焦點、隱藏、七種內建語言及動態偏好；結果見 [PR #87 的檢查](https://github.com/EMPATH305/EMPATH-305/pull/87/checks)。
- 使用原始模型、渲染與修補處理函式，僅在測試中替換資料及外部服務邊界；載入／空白／錯誤案例驗證排版，不代表正式 Firestore 連線已驗收。
- 靜態作者文字、多語與 ARIA 屬性保留；僅在顯示層移除固定說明與修補標籤的裝飾符號，不清理訪客原文。金繼繪圖程式、計算模型、分頁流程及安全程式均未修改。

### v24.9 驗收紀錄與沿用限制（發布當時紀錄）

- [發布前 CI](https://github.com/EMPATH305/EMPATH-305/actions/runs/47503836771)：197 項程式測試（前端 89、後端 108）、106 項瀏覽器測試通過；另有 104 項刻意略過的重複專案案例，失敗與不穩定重試皆為 0。
- P 投稿區已以 375px／1440px 檢查版面，涵蓋字數上限、鍵盤焦點、七種內建語言、HSP／減少動態、失敗保留原文及沿用 request ID 重試。完整截圖採減少動態模式，讓下方既有進場區塊完整顯示。
- 自動化測試隔離 Functions、App Check 與 Firestore；不代表已驗證正式投稿、真實 iOS Safari 或 App 內瀏覽器。七頁 HTML 與 CSS、互動程式、Service Worker 的線上檔案已比對發布版本。
- **待處理：外部 Google 翻譯競態。** 快速切換語言時，外部翻譯可能覆寫 P／T 按鈕文字。E／P／T 投稿測試隔離外部翻譯，只驗證內建文案切換；正式網站的既有整合未改，此問題尚未修復。
- 本批保留作者文字、多語屬性、焦點與安全操作；未改後端、投稿資料流程及金繼畫布邏輯。全站 CSS 的 `!important` 由 916 降至 895，`box-shadow` 宣告由 58 降至 57；這是 v24.8 → v24.9 的差異，不代表全站已清除舊規則。

### 私人情緒氣象台的目前範圍

H 房可自願開啟本機房間足跡，查看近 7／30 天的造訪天數。預設關閉，同一天同一房只記一次；不保存投稿原文、不推斷情緒，也不加入雲端備份。可暫停或清除，與既有自選心情、未來信各自保存。星圖卡片匯出與保留句子尚未實作，詳見 [功能範圍](docs/v24-private-weather-scope.md)。

以下 v19–v23 條目保留各版本發布當時的紀錄；其中「尚未完成／下一批」描述歷史進度，目前狀態以上方摘要為準。

## ✦ 關於 EMPATH (About the Sanctuary)

**EMPATH** 是一個沒有演算法、沒有評斷、不需註冊公開帳號的數位情緒避難所。以文學敘事與感官微互動，接住數位時代無處安放的脆弱。

### 六個房間・三段旅程 (Six Rooms, Three Movements)

| 房間 | 名稱 | 核心體驗 | 專屬網址 |
| :--- | :--- | :--- | :--- |
| **Room E** | **情緒出口** (Emotional Exit) | 匿名文字與情緒塗鴉投遞，讓沒有名字的重量被黑暗安全接住 | [`room-e.html`](https://empath305.github.io/EMPATH-305/room-e.html) |
| **Room M** | **思念映射** (Memory Mapping) | 把無法寄達的想念化作夜空座標，點擊星芒傾聽與點亮他人心事 | [`room-m.html`](https://empath305.github.io/EMPATH-305/room-m.html) |
| **Room P** | **碎片修補** (Kintsugi Repair) | 以日本「金繼（Kintsugi）」美學，與陌生人共同以金粉修補遺憾 | [`room-p.html`](https://empath305.github.io/EMPATH-305/room-p.html) |
| **Room A** | **神聖避難所** (Sacred Asylum) | 1 分鐘、1 小時或 24 小時隨風消散的流沙秘密，支援手機傾斜與吹氣感測 | [`room-a.html`](https://empath305.github.io/EMPATH-305/room-a.html) |
| **Room T** | **能量共振** (Energy Resonance) | 拒絕焦慮按讚，以真實震動心跳（Echo Pulse）與陌生人交換溫暖 | [`room-t.html`](https://empath305.github.io/EMPATH-305/room-t.html) |
| **Room H** | **靈魂歸宿** (Soul's Home) | 五分鐘無聲陪伴、私人情緒年曆、全網靈魂氣象局、跨裝置靈魂鑰匙與「給未來自己的時空信箱」 | [`room-h.html`](https://empath305.github.io/EMPATH-305/room-h.html) |

---

## ✦ 特色與無障礙設計 (Key Features)

- **👁️ 高敏感靜心模式 (Calm Mode for HSP)**：一鍵降低視覺動態與環境光暈，呵護高感官敏感者。
- **🌀 432Hz 同步呼吸引導與生成式療癒聲景**：Web Audio API 即時合成環境音與空間化水晶音回饋。
- **🛡️ 危機關懷安全網**：偵測高風險字詞時自動溫柔攔截並提供安心專線（1925 / 國際專線）快速撥號。
- **🌐 10 語系無縫切換**：支援繁中、簡中、英、日、西、法、德、烏克蘭、波蘭語。

---

## ✦ v20.2 Still Here

1. **五分鐘無聲陪伴**：Room H 新增沒有輸入框與任務的安靜空間；只統計當下五分鐘內選擇進入的人數，不收集文字或個人資料。
2. **全年私人情緒年曆**：每日情緒足跡可在 Room H 形成一整年的色彩地圖，最多保留 400 筆，且只存在目前裝置。
3. **集體哀傷日曆**：部分具有共同情緒重量的日期會出現一行低調文字，不預設每個人都以相同方式感受那一天。
4. **Room A「你不是第一個」**：投遞後只顯示累積匿名總量；已消散的留言不會被抽取、重播或重新利用。
5. **安全邊界**：陌生人信件漂流暫不開放，待 App Check、檢舉與內容安全機制完成後再推出。

## ✦ v20.3 Safety Layer

1. **內容自主權**：Room E／M／P／A／T 的公開內容新增低干擾「隱藏」與「檢舉」控制；隱藏只作用於目前裝置。
2. **最小化匿名檢舉**：後端只接收內容集合、文件編號、固定原因與伺服器時間，不複製被檢舉原文，也不建立檢舉者身分。
3. **匿名操作節流**：投遞、檢舉與 Soul Key 查詢加入本機冷卻和每日上限，降低誤觸與簡單洗版。這是體驗護欄，不能取代後端防濫用。
4. **Soul Key 強化**：新鑰匙提升為 128-bit 隨機值；舊版雙區段鑰匙繼續相容。鑰匙本質仍是可存取備份的祕密，遺失後無法復原。
5. **App Check 接線**：前端已支援 reCAPTCHA Enterprise App Check；待建立並註冊正式網域金鑰後，先以監測模式蒐集驗證指標，再逐步強制執行。
6. **工程護欄**：安全層拆為獨立模組，新增節流、本機隱藏／檢舉狀態與安全規則的自動檢查。

## ✦ v20.4 Safety UX

1. **App Check 開始監測**：正式網域的 reCAPTCHA Enterprise 網站金鑰已接入前端；強制執行仍保持關閉，先確認正常流量能取得有效權杖。
2. **安全介面完整多語化**：隱藏、檢舉、原因選單與狀態提示支援繁中、簡中、英、日、西、法、德、烏克蘭及波蘭語。
3. **鍵盤與螢幕閱讀器補強**：檢舉視窗加入說明關聯、焦點循環、Esc 關閉及關閉後焦點還原。
4. **測試護欄**：新增安全介面語系與無障礙狀態的自動檢查。

## ✦ v20.5 Moderation Backend

1. **伺服器端匿名檢舉**：檢舉改由 `submitContentReport` Callable Function 接收，先驗證目標是否存在，再寫入後台。
2. **真正的速率限制**：同一來源每小時最多送出 8 次檢舉；來源位址只經 HMAC 雜湊後用於短期計數，不寫入檢舉資料。

3. **管理員審核室**：`admin.html` 使用 Google 登入與 Firebase custom claim，能保留或永久移除被檢舉內容。
4. **最小揭露與稽核**：審核頁只顯示必要摘要，不傳回完整圖片；每次處置另存不可由前端讀寫的稽核紀錄。
5. **私密設定**：唯一管理員與限流鹽值使用 Firebase Secret Manager，禁止硬寫在前端或 GitHub。

## ✦ v20.6 Moderation Readiness

1. **後台安全狀態**：審核室會直接顯示 Google 登入、管理員權限與 App Check 權杖是否通過，正式強制執行前不再只能靠猜測。
2. **待審核篩選**：可依房間、檢舉原因與 App Check 驗證狀態篩選，並以人類可讀的房間名稱取代資料庫集合名稱。
3. **穩定分頁**：後端只查詢尚未處理的檢舉，使用建立時間與文件編號作為穩定游標，每次最多讀取 30 筆，避免資料增長後漏件。
4. **手機登入備援**：Google 登入彈窗被瀏覽器封鎖時，會改用重新導向登入，提高 Safari 與 App 內建瀏覽器的相容性。
5. **安全補強**：授予管理權限時保留既有 custom claims；後台動態內容全部以 DOM API 與 `textContent` 建立，不使用 `innerHTML`。

## ✦ v20.7 Staged App Check Enforcement

1. **後台正式強制保護**：讀取待審核檢舉與執行處置現在必須攜帶有效 App Check 權杖；只有登入與管理員 claim 已不足以呼叫這兩個端點。
2. **公開功能分階段上線**：匿名檢舉仍保留 App Check 監測與每小時八次的伺服器限流，暫不強制拒絕未驗證流量，以避免 LINE、Instagram 等內建瀏覽器誤傷正常訪客。
3. **後台狀態可驗證**：管理頁會在端點實際通過強制驗證後顯示「App Check 已強制保護」，不只顯示前端初始化成功。

## ✦ v20.8 Mobile Reconnection Reliability

1. **背景返回後完整復原**：iPhone、Android 與 App 內建瀏覽器切到背景再回來時，房間即時內容、全站訪客數與 Room A 累積釋放數會一起重新訂閱。
2. **重試不再關掉計數器**：資料讀取失敗後按下重試，會重建完整即時資料生命週期，不再只恢復房間 feed。
3. **降低計數不同步**：統一 Firestore 訂閱入口，避免頁面看似恢復、但部分統計已經停止更新的半連線狀態。

## ✦ v20.9 Server-Guarded Posting

1. **新增安全投稿端點**：五個公開房間共用 `submitRoomContent` Callable Function；文字、圖像、保存時間與房間代碼都由伺服器重新驗證。
2. **雙層伺服器限流**：同一來源每 10 分鐘最多 6 次、每小時最多 12 次投稿；可完整走過五個房間一次，同時阻擋持續洗版。來源位址只以加鹽 HMAC 雜湊做短期計數，不與內容一起保存。
3. **伺服器掌控資料欄位**：星星座標、亮度與色彩、金繼狀態、流沙到期時間、溫暖回聲數都由後端產生，訪客不能自行指定。
4. **安全投稿已完整接管**：五個房間前端皆改走 Callable Function；Firestore 規則拒絕直接新增房間內容，Room A 的內容與匿名累積數字由同一個伺服器交易完成。

## ✦ v21.0 Room E Letter Drift

1. **匿名漂流與一次性領取**：文字信可選擇不出現在公開 feed，而是等待另一位訪客主動拾起；領取成功後立即標記為已送達，不會再交給第二個人。
2. **避免寄給自己**：瀏覽器只產生一組隨機裝置代號，伺服器加鹽雜湊後比對寄件者與領取者；原始代號不寫入資料庫。
3. **安全邊界**：漂流信不能由瀏覽器直接讀寫，支援既有匿名檢舉與後台移除；危機訊號不會隨機投遞給陌生人，文字會留在輸入框並引導使用者查看即時支持資源。
4. **自動消散**：等待超過 30 天或送達超過 7 天的信件，由 Firestore TTL 自動刪除。
5. **雙路投遞介面**：文字模式可選擇公開牆或只交給一位陌生人；繪圖維持公開釋放，避免大型圖像成為私人投遞與審核負擔。
6. **主動拾信**：Room E 訪客可主動看看今天是否有信漂來；信件以一次性的詩箋呈現，並保留隱藏與匿名檢舉操作。

## ✦ v21.1 Collective Grief Calendar

1. **讓空間知道今天的重量**：清明、父親節、母親節、情人節／七夕、中元與年末，會在所有房間悄悄出現一行對應當日的文字，不改動既有版面與使用動線。
2. **節制而不打擾**：提示每個日期、每次瀏覽工作階段只出現一次，16 秒後自行淡出，也可立即關閉。
3. **文化節律**：七夕與中元使用瀏覽器內建農曆換算辨識，不需要外部追蹤、第三方日曆或使用者提供私人日期。
4. **完整語言與動態偏好**：支援 EMPATH 現有九種語言，切換語言時即時更新；尊重系統的減少動態效果設定。
5. **隱私邊界**：所有日期判斷都在目前裝置完成，只保存本次工作階段是否看過提示，不上傳個人紀念日或情緒資料。

## ✦ v21.2 Room A — You Are Not the First

1. **自願替重量命名**：投稿者可選擇「關係、失去、自己、未來」或「先不命名」；分類是選填的寬泛形狀，不由系統分析文字。
2. **投稿後才出現見證**：釋放完成後顯示「你不是第一個」，呈現此前的匿名總數，以及選擇過相同形狀的人數。
3. **分類與原文切斷**：伺服器只在同一筆交易裡累加分類總數；分類不寫入留言文件，也不保存分類與原文之間的對應。
4. **不復活已消散內容**：見證卡只使用真實匿名計數，永遠不抽取、重播或模糊顯示已消散留言的任何片段。
5. **漸進式相容**：新前端遇到尚未部署的舊版 Function 時仍可正常投稿，先顯示既有總數；部署新版 Function 後自動啟用同類重量統計。

## ✦ v21.3 Server-Guarded Reactions

1. **互動改由伺服器把關**：新增 `reactToRoomContent` Callable Function，統一驗證 Room M 星光、Room P 金繼與 Room T 回響的目標及互動種類。
2. **防止重複灌票**：同一來源對同一內容的同類互動，48 小時內只會計算一次；判斷在 Firestore 交易中完成，並與數字更新保持原子性。
3. **每小時安全上限**：同一來源每小時最多 40 次互動，保留正常探索空間，同時阻擋自動化連點。
4. **最小化技術資料**：來源位址只經 Secret Manager 鹽值做 HMAC 雜湊，內容編號也另做不可逆摘要；原始位址不會寫入資料庫，短期憑證由 TTL 自動清除。
5. **完整接管三個房間**：Room M、P、T 前端已改走安全端點；Firestore 規則同步關閉瀏覽器直接更新星光、修補狀態與回響數字的權限。
6. **清楚的互動回饋**：重複點擊會溫柔告知互動已送達；網路或服務暫時失敗時會保留可重試狀態，不再靜默忽略錯誤。

## ✦ v21.4 Security Closure

1. **星座線與共鳴綁定**：星座連線只能由一次通過限流與重複驗證的星光共鳴建立，每次最多連向兩顆真實存在的星星。
2. **星座自動消散**：新星座線加入 24 小時 TTL，不再無限累積短暫視覺資料。
3. **無聲陪伴防灌水**：同一匿名裝置在同一個五分鐘時段只計一次，同一來源每個時段最多計入五位參與者；原始裝置代號與位址都不保存。
4. **訪客數伺服器計算**：同一加鹽雜湊來源每天最多計入一次，取代可被清除 `localStorage` 後反覆增加的瀏覽器直接寫入。
5. **共享寫入完全收口**：前端已切換至 callable Functions，Firestore Rules 同時關閉星座、無聲陪伴與訪客統計的瀏覽器直接寫入。

## ✦ v21.5 Encrypted Soul Backup

1. **裝置端加密**：Soul Key 足跡與未來信以 AES-256-GCM 在瀏覽器內加密後才寫入 Firestore，雲端不再保存可直接閱讀的內容。
2. **鑰匙與路徑分離**：雲端文件名稱改為 Soul Key 的 SHA-256 衍生識別碼，原始鑰匙不再作為 v3 文件路徑。
3. **相容遷移**：既有 v2 明文備份仍可讀取；密文寫入成功並由後端確認後，才刪除舊文件。
4. **完整刪除**：Room H 提供永久刪除雲端備份，後端同時清理 v2 與 v3 文件，本機足跡則保留。
5. **安全限制**：密文大小、格式、維護頻率與可用 Soul Key 格式皆有前後端驗證；錯誤鑰匙或遭竄改的密文無法解密。

## ✦ v21.6 Public Content Lifecycle

1. **180 天保留上限**：Room E／M／P／T 的公開投稿最多顯示 180 天，之後由前端查詢立即排除，並交由 Firestore TTL 清理。
2. **既有內容安全遷移**：一次性、可重複執行的後端遷移已替既有公開內容補上到期時間，不會因重試重複計數。
3. **累積數字不隨清理倒退**：房間終身總量改由伺服器交易維護，只保存投遞與修補數字，不保存原文、作者或可還原內容的片段。
4. **規則限制讀取範圍**：單筆直接讀取仍強制 180 天邊界；集合查詢限制為各房間畫面所需的固定筆數，避免無界限下載。Firestore 規則不是資料篩選器，因此集合查詢的時間排除由網站查詢與 TTL 共同完成。
5. **清楚揭露**：七個頁面的隱私說明都標示公開內容保留期，以及累積總量與原文分離的資料邊界。

## ✦ v21.7 Moderation Data Lifecycle

1. **匿名檢舉限期保留**：檢舉紀錄最多保留 180 天，足以支援處理與追蹤，又不讓匿名安全資料無限累積。
2. **稽核紀錄一年上限**：管理員處置紀錄最多保留 365 天；其中只保存必要的處置資訊，不複製被檢舉原文。
3. **伺服器掌控到期時間**：所有新紀錄由 Callable Function 寫入到期時間，瀏覽器無法延長或移除生命週期。
4. **既有資料安全遷移**：一次性遷移依原建立時間補上到期日，具鎖定與完成標記，重試不會重複改寫。
5. **自動清理**：`content_reports` 與 `moderation_audit` 都以 Firestore TTL 執行後端清理；實體刪除可能不是即時完成。

## ✦ v21.8 Anonymous Content Ownership

1. **不需帳號的收回權**：新版 Room E／M／P／T 投稿會收到高熵一次性刪除憑證，只有原投稿瀏覽器能顯示「收回」操作。
2. **憑證只留本機**：原始憑證保存在目前瀏覽器；後端只保存不可逆摘要，不建立可跨內容追蹤的公開身分。
3. **永久刪除需確認**：收回前會再次確認；驗證通過後由 Callable Function 原子刪除內容與私密憑證紀錄。
4. **憑證跟隨內容到期**：私密憑證紀錄使用與公開內容相同的 180 天 TTL，不會在內容消失後繼續存在。
5. **誠實的相容邊界**：既有投稿沒有歷史憑證，無法事後證明所有權；清除網站資料或更換裝置後也無法復原刪除能力。

## ✦ v21.9 Realtime Lifecycle Closure

1. **補齊共現提示生命週期**：五個房間的即時輸入提示納入統一訂閱管理，不再於頁面切到背景後持續佔用 Firestore listener。
2. **Room T 回聲可恢復**：自己的溫暖回聲監聽會在背景返回、資料重試與重新連線後安全重建。
3. **避免重複監聽**：所有輔助 listener 以固定鍵註冊；重新註冊時先關閉舊 listener，避免同一事件重複顯示或增加讀取。
4. **離頁完整清理**：`pagehide` 會關閉房間 feed、統計與輔助 listener；若瀏覽器從返回快取恢復頁面，`pageshow` 會重新連線。
5. **新投稿立即接管**：Room T 新投稿成功後立刻切換到新內容的回聲 listener，不必重新整理頁面。

## ✦ v22.0 Storage & Submission Resilience

1. **投稿可安全重試**：五個公開房間為每次待送內容產生 128 位 request ID；網路結果不確定時，相同內容會沿用同一個 ID，不會重複建立公開內容。
2. **內容與 ID 綁定**：後端以交易保存 48 小時私密收據；同一 ID 只能對應同一份正規化內容，若被改拿去送其他文字會直接拒絕。
3. **待送紀錄不複製原文**：瀏覽器只暫存 payload 指紋、request ID 與建立時間，不把文字或圖片另存成待送副本；成功回應後立即移除。
4. **儲存失敗不再反轉成功狀態**：localStorage 或 sessionStorage 被封鎖、額度已滿時，網站會退回目前分頁的記憶體儲存，避免後端已接受卻顯示投稿失敗。
5. **刪除能力仍不落庫**：後端可從 request ID 重建同一次投稿的刪除憑證，但資料庫仍只保存不可逆摘要，不保存原始刪除憑證或原始 request ID。

## ✦ v22.1 Observability & App Check Readiness

1. **一致的 Callable 監測事件**：12 個公開 Functions 都記錄成功、拒絕、App Check 驗證結果與粗略耗時區間，方便辨認真實故障與濫用流量。
2. **不記錄情緒內容**：監測事件不包含留言、圖片、文件 ID、request ID、IP、Soul Key 或錯誤訊息，只保留固定欄位與允許清單中的布林結果。
3. **嵌入式瀏覽器相容性**：User-Agent 只在請求期間被歸類為 iOS／Android／桌面及一般／App 內建瀏覽器，不保存原始字串，供 App Check 上線前找出相容性缺口。
4. **逐功能強制開關**：公開端不再共用單一 App Check 開關，可由低風險端點開始逐項啟用；本版仍維持監測模式，不會突然阻擋合法使用者。
5. **回歸測試**：新增監測隱私邊界、錯誤分類、瀏覽器粗略分類及逐功能設定測試；完整品質檢查目前共 45 項自動測試，另含七頁網站與安全檢查。

App Check 的觀察條件、查詢方式、啟用順序與回復程序記錄於 [`functions/OBSERVABILITY.md`](functions/OBSERVABILITY.md)。

## ✦ v22.2 Browser Smoke Tests

1. **真實瀏覽器回歸測試**：GitHub Actions 使用 Chromium 實際開啟首頁與六個房間，不再只檢查檔案字串與 JavaScript 語法。
2. **桌面與手機雙尺寸**：每個頁面分別以 1440×900 與 390×844 視窗測試，檢查主內容、唯一 `h1`、安全備援畫面及水平溢位。
3. **基本互動驗證**：自動展開設定面板、切換英文並確認 `<html lang>` 與 Room E 標題同步更新。
4. **零正式資料接觸**：測試會攔截 Functions、Firestore 與 Analytics 網路請求；不投稿、不讀取公開留言，也不增加正式訪客統計。
5. **失敗證據保留**：CI 失敗時保存畫面截圖、Playwright trace 與 HTML 報告 14 天，方便直接重現錯誤。

## ✦ v23.0 Modular Client — Phase 1

1. **Firebase 平台邊界獨立**：App 初始化、App Check、Firestore 連線策略與 Functions 地區設定移至 `firebase-client.mjs`，主程式不再自行建立後端連線。
2. **Callable 合約集中**：10 個公開 Callable 由單一唯讀物件建立與輸出，房間邏輯只取用既有合約，避免名稱或地區設定散落在主程式。
3. **行為保持不變**：本階段不修改投稿、回聲、Soul Key、語言、動畫或房間資料流程，只改變程式責任邊界。
4. **PWA 離線相容**：Service Worker 快取提升至 v23.0，並預先保存新的 Firebase client 模組；七個頁面同步更新模組版本。
5. **架構護欄**：新增來源合約測試，禁止 Firebase 初始化重新流回 `firebase-app.js`，並確認所有 Callable 與離線資產保持完整。

## ✦ v23.1 Modular Client — Phase 2

1. **Room E controller 獨立**：文字／塗鴉模式、公開／漂流投遞狀態與 Room E 網路流程移至 `room-e-controller.mjs`。
2. **畫面與資料責任分離**：`firebase-app.js` 保留動畫、DOM 與危機支持提示；controller 專注決定投稿路徑及 callable payload。
3. **既有體驗不變**：公開牆、匿名漂流信、塗鴉、父親節彩蛋、回聲與內容安全操作維持原本行為。
4. **狀態不再散落**：切換塗鴉時必定回到公開投遞，且無效模式不會污染 Room E 狀態。
5. **可獨立測試**：新增五項 controller 測試，驗證模式轉換、公開投稿、私人寄信與拾信資料合約。

## ✦ v23.2 Embedded Browser Resilience

1. **社群內建瀏覽器辨識**：新增 `browser-runtime.mjs`，辨認 Instagram／Threads、Facebook、LINE、WeChat 與 TikTok WebView。
2. **保守 Firestore 通道**：App 內瀏覽器改用強制 long-polling 與記憶體快取，避開 WebChannel 緩衝及受限 IndexedDB；Safari／Chrome 維持原本的自動偵測與多分頁離線快取。
3. **可理解的失敗指引**：若即時資料仍失敗，畫面會直接指示使用者透過 `⋯` 改用 Safari 或預設瀏覽器，不再只顯示抽象錯誤文案。
4. **Instagram 模擬 CI**：Playwright 新增 iPhone Instagram User-Agent 專案，七頁載入、語言切換與 Room E 狀態流程都會經過內建瀏覽器路徑。
5. **不改正式資料**：本版只調整瀏覽器連線策略與錯誤復原介面，不修改 Functions、Firestore Rules 或任何房間資料格式。

## ✦ v23.3 Modular Client — Phase 3

1. **Room E 公開牆獨立**：留言安全渲染、隱藏後移除、三筆預覽與分批展開狀態移至 `room-e-feed.mjs`。
2. **Room E 畫布獨立**：指標事件、Retina 尺寸換算、清除與 WebP 輸出移至 `room-e-canvas.mjs`。
3. **主程式只負責協調**：`firebase-app.js` 接收 Firestore 快照並交給 view module，不再持有公開牆或畫布的內部狀態。
4. **行為與資料合約不變**：文字、塗鴉、匿名檢舉、隱藏、投稿 Callable 與 Firestore 文件格式維持原樣。
5. **新增架構回歸測試**：驗證公開牆分頁／移除、圖片格式白名單、手機畫布尺寸與座標換算。

## ✦ v23.4 Modular Client — Phase 4

1. **Room M 單一星星狀態**：快取、Firestore 快照、隱藏與共鳴更新統一由 `room-m-model.mjs` 管理，不再同時修改區域與全域陣列。
2. **星空配置演算法獨立**：手機代表星數量、點擊命中、最近鄰與安全區碰撞移至 `room-m-layout.mjs`。
3. **可重現的星星位置**：缺少視覺座標的資料使用穩定種子配置，並限制亮度、色彩與相對位置範圍。
4. **既有體驗保持不變**：星空動畫、匿名思念、共鳴點亮、24 小時星系連線與資料格式維持原樣。
5. **新增 Room M 回歸測試**：驗證快取、隱藏、共鳴、手機抽樣、點擊命中與安全區配置，瀏覽器測試確認畫布實際初始化。

## ✦ v23.5 Modular Client — Phase 5

1. **Room P 單一碎片狀態**：Firestore 快照、隱藏、修補結果與全網統計統一由 `room-p-model.mjs` 管理。
2. **金繼畫布獨立**：瓷器繪製與 Retina backing pixels 移至 `room-p-canvas.mjs`，主程式只傳入療癒進度。
3. **手機尺寸即時校正**：以 `ResizeObserver` 處理旋轉、App 內瀏覽器工具列與可視區域變化，並限制最高 2 倍像素密度。
4. **資料合約保持不變**：Room P 投稿、金繼修補 Callable、Firestore 文件與全網統計格式維持原樣。
5. **新增 Room P 回歸測試**：覆蓋基準進度、隱藏／修補狀態、耐久總數協調、畫布尺寸與正式頁面初始化。

## ✦ v23.6 Room T pagination repair

- Room T 分頁與收起按鈕統一使用未隱藏的留言數，避免隱藏內容後需多次點擊才能收起。
- `room-t-feed.mjs` 管理資料、可見項目與每批六則的展開狀態；即時快照更新保留展開進度，清空後恢復六則。
- 新增預先隱藏、展開後隱藏、即時更新與移除的回歸測試。

## ✦ v23.7 Shared submission service

- 把公開房間投稿、回覆驗證、重試識別碼與刪除憑證協調移至 `submission-service.mjs`。
- 主程式注入 Callable、本機儲存與畫面刷新；模組不依賴 DOM 或 Firebase SDK。
- 保留失敗重試及憑證未保存時的 pending request；不改投稿 payload、資料格式或使用者介面。
- 下一批仍需處理 realtime／Soul 等前端邏輯、CSS 分層及 Functions 職責拆分；v23 整體尚未完成。

## ✦ v23.8 Realtime lifecycle

- 以 `realtime-lifecycle.mjs` 集中管理房間與統計的取消訂閱，以及 presence／warmth 輔助訂閱。
- 背景頁面不啟動監聽；重複恢復不重複建立統計訂閱；停止後保留輔助訂閱定義以便返回時恢復。
- 測試覆蓋背景／返回、替換／移除、清理失敗與啟動失敗後恢復；保留原本 Firestore 查詢與顯示行為。
- v23 後續仍包含 Soul、CSS 分層與 Functions 職責整理；本批未宣告整體完成。

## ✦ v23.9 Soul backup boundaries

- `soul-model.mjs` 管理旅程與信件的正規化、去重與合併規則。
- `soul-backup-service.mjs` 管理加密讀寫與舊備份讀取；Firebase 透過 adapter 注入，保留既有加密格式、儲存 ID、時間欄位與錯誤處理。
- 測試涵蓋加密往返、舊資料相容、損壞紀錄不降級讀取、寫入失敗、清理失敗與合併上限。
- Soul UI 與同步佇列仍在主程式；整體 v23 尚有 CSS、Functions 與其餘架構整理。

## ✦ v23.10 Soul automatic backup and sync UI

- `soul-sync-controller.mjs` 管理單頁自動備份佇列與同步區塊的畫面更新，透過函式注入取得最新旅程、鑰匙與 DOM 元素。
- 保留原有排隊順序、失敗回傳與重試、合併規則，以及寫入成功後才清理舊備份的順序。
- 本次僅拆分既有自動備份與同步 UI；手動載入、寄信、刪除仍保留原流程，不宣告跨分頁或所有寫入已序列化。
- 整體 v23 仍有其餘 Soul 操作、CSS、Functions 與 interactions 整理。

## ✦ v23.11 Soul manual operations

- `soul-actions.mjs` 抽出手動載入鑰匙、封存未來信與確認後刪除備份的資料流程。
- 主程式保留鑰匙驗證、節流、刪除確認、多語提示與成功後清空輸入框；模組透過注入函式操作本機與雲端。
- 保留先合併本機足跡再寫回雲端、寫入成功才清理舊備份、伺服器確認刪除完成才解除鑰匙的順序。
- 本批沒有改變並行寫入策略。整體 v23 尚有其餘 Soul 畫面、CSS、Functions 與 interactions 整理。

## ✦ v23.12 Soul rendering

- `soul-view.mjs` 集中旅程時間軸、空白狀態與已解鎖未來信的 DOM 渲染，透過注入函式讀取目前語言與旅程。
- 保留既有文案、樣式、40 字摘要、解鎖時間及測試模式；使用者文字仍以 `textContent` 顯示。
- 瀏覽器測試使用獨立本機頁面，驗證重新渲染、語言切換、解鎖邊界與 HTML 原樣顯示，不讀寫正式備份。
- 整體 v23 仍有 CSS、Functions、interactions 與主程式整合邏輯的整理。

## ✦ v23.13 CSS source boundaries

- CSS 依既有連續區段拆成 `styles/` 下八個來源檔，`manifest.json` 固定串接順序。
- 使用 `npm run build:css` 產生根目錄 `styles.css`；本次產物與拆分前逐位元相同，保留所有覆寫順序與相對資源路徑。
- 網站仍只載入同一個 CSS bundle；`npm test` 加入來源與產物一致性檢查，防止修改來源卻漏更新部署檔。
- 編輯流程與各檔責任見 [styles/README.md](styles/README.md)。本批是安全的來源拆分，尚未按語義重排規則。
- v23 後續仍包含 Functions、interactions 與其餘架構整理。

## ✦ v23.14 Functions: Soul maintenance

- `functions/lib/soul-maintenance.js` 抽出舊 Soul 備份清理與鑰匙持有人刪除流程；`index.js` 保留 callable 名稱、telemetry、secrets、App Check 與共享限流設定。
- 使用隔離交易測試驗證無效鑰匙、限流阻擋、加密備份前置條件、刪除結果與交易失敗；不讀寫正式資料。
- 此批為後端來源整理，前端仍是 v23.13。GitHub Pages 部署不會部署 Firebase Functions。
- 合併並通過測試後，在已登入 Firebase 的 repository 根目錄執行：`firebase deploy --project empath-62582 --only "functions:empath-backend:retireLegacySoulJourney,functions:empath-backend:deleteSoulJourney"`。
- v23 後續仍有其他 Functions、interactions 與整合邏輯拆分。

## ✦ v23.15 Functions: Drift letters

- `functions/lib/drift-letters.js` 抽出漂流信寄送與交易領取流程；入口保留 callable 名稱、telemetry、secrets、App Check 與限流依賴。
- 隔離測試涵蓋驗證、危機內容阻擋、限流、寄送保存期限、排除本人信件、交易重讀與領取競爭；不讀寫正式資料。
- 此批不改前端版本。合併後執行：`firebase deploy --project empath-62582 --only "functions:empath-backend:sendDriftLetter,functions:empath-backend:receiveDriftLetter"`。
- 修正 v23.14 部署指令的 codebase；整體 v23 架構整理仍持續進行。

## ✦ v23.16 Functions: Anonymous metrics

- `functions/lib/anonymous-metrics.js` 抽出安靜陪伴與匿名訪次計數；保留交易去重、來源上限、時間區段與 TTL。
- 入口繼續管理 callable、telemetry、secrets、App Check 與雜湊依賴；不新增追蹤欄位。
- 隔離測試涵蓋重複請求、來源上限、時間區段切換、數值邊界與交易失敗，不讀寫正式資料。
- 前端維持 v23.13。合併後執行：`firebase deploy --project empath-62582 --only "functions:empath-backend:joinSilentCompanionship,functions:empath-backend:recordSiteVisit"`。
- 整體 v23 尚有其他 Functions、interactions 與整合邏輯待整理。

## ✦ v23.17 Functions: Content withdrawal

- `functions/lib/content-withdrawal.js` 抽出投稿撤回流程；入口保留 callable、telemetry、secrets、App Check 與共用憑證雜湊。
- 保留有效期限、目標綁定與 token 驗證，並在同一交易刪除內容與憑證。憑證已消耗後再次請求仍回傳 `not-found`。
- 隔離測試驗證無效輸入、限流、過期／不符憑證、內容已不存在與交易失敗，不刪除正式資料。
- 前端維持 v23.13。合併後執行：`firebase deploy --project empath-62582 --only "functions:empath-backend:deleteRoomContent"`。
- 整體 v23 架構拆分仍持續進行。

## ✦ v23.18 Functions: Room reactions

- `functions/lib/room-reactions.js` 抽出星星、碎片與溫暖回聲的反應交易；保留去重、數值上限、星座連線與保存期限。
- 入口保留 callable、telemetry、secrets、App Check 與來源限流；沒有新增互動功能。
- 隔離測試涵蓋無效輸入、限流、重複反應、缺少內容、計數邊界、碎片只累計一次與交易失敗，不修改正式資料。
- 前端維持 v23.13。合併後執行：`firebase deploy --project empath-62582 --only "functions:empath-backend:reactToRoomContent"`。
- 整體 v23 架構整理尚未完成。

## ✦ v23.19 Functions: Room submission

- `functions/lib/room-submission.js` 抽出五個房間投稿與防重複投稿憑證流程；共用限流與刪除憑證雜湊仍由入口注入。
- 保留各房間資料格式、保存期限、原子計數、相同請求回用與不同內容衝突判定，不新增產品功能。
- 隔離交易測試驗證五個房間、圖片投稿、請求重試、憑證期限、刪除 token 重建與提交失敗；不投稿到正式資料庫。
- 前端維持 v23.13。合併後執行：`firebase deploy --project empath-62582 --only "functions:empath-backend:submitRoomContent"`。
- 整體 v23 尚有管理、保留期限、限流與前端整合待整理。

## ✦ v23.20 Functions: Moderation

- `functions/lib/moderation.js` 抽出檢舉清單與審核交易，保留管理員驗證、穩定分頁、內容摘要、審核紀錄與保存期限。
- 入口保留 callable 名稱與管理端強制 App Check。沒有變更前端或正式資料。
- 隔離測試驗證權限、分頁、摘要、駁回／移除、重複審核與交易失敗。
- 前端維持 v23.13。合併後執行：`firebase deploy --project empath-62582 --only "functions:empath-backend:listReports,functions:empath-backend:moderateReport"`。
- 整體 v23 仍有保存期限、限流及前端整合待整理。

## ✦ v23.21 Functions: Retention migrations

- `functions/lib/retention-migrations.js` 抽出公開內容與管理紀錄的保存期限初始化；保留執行鎖、完成標記、既有期限跳過與統計初始化。
- 此批僅拆分，不改保存期限或觸發正式資料遷移。隔離測試涵蓋輸入、限流、完成／鎖定狀態、期限補齊與失敗後重試。
- 前端維持 v23.13。合併後執行：`firebase deploy --project empath-62582 --only "functions:empath-backend:initializePublicRetention,functions:empath-backend:initializeModerationRetention"`。
- 部署只更新函式程式碼；不需手動呼叫初始化函式。整體 v23 尚有其餘後端與前端整合待整理。

## ✦ v23.22 Functions: Content reports

- 將匿名檢舉投稿流程拆至 `functions/lib/content-reports.js`，保留輸入驗證、限流、目標存在檢查、180 天保存期限與不含原文的日誌。
- callable 名稱、App Check 監測模式、secret 與前端版本維持原樣。
- 新增行為測試：無效輸入、限流、目標不存在、伺服器欄位、App Check 狀態與資料庫失敗。
- 只需部署 `firebase deploy --project empath-62582 --only "functions:empath-backend:submitContentReport"`；整體 v23 架構整理仍在進行。

## ✦ v23.23 Functions: Admin access and rate limits

- 將管理員授權與七種共用限流流程分別移至 `functions/lib/admin-access.js`、`functions/lib/rate-limits.js`；保留原有函式內容、限額、時間桶、雜湊方式與錯誤訊息。
- 新增授權與限流行為測試，涵蓋未驗證帳號、保留既有權限、限額邊界、投稿雙重上限、不同漂流信身分／動作及資料庫失敗。
- 此批不變更前端、App Check 策略或資料庫規則。共用限流影響多個函式，部署整個後端 codebase：`firebase deploy --project empath-62582 --only "functions:empath-backend"`。
- v23 架構整理仍持續進行，尚未加入私人情緒氣象台。

## ✦ v23.23.1 Functions startup fix

- 修正 v23.23 拆分時遺漏匯出與接回 `requestIp`、`rateLimitKey`，導致 Firebase 分析入口時出現 ReferenceError。
- 新增使用實際 Firebase SDK 載入入口、驗證全部 15 個 callable 的測試；CI 先安裝 Functions 依賴再執行測試。此測試不呼叫正式函式或寫入資料。
- 本機執行完整測試前先跑 `npm ci --prefix functions --ignore-scripts`。
- 更新後重新部署：`firebase deploy --project empath-62582 --only "functions:empath-backend"`。

## ✦ v23.24 Interactions source organization

- 將 `interactions.js` 拆成 `interactions/manifest.json` 所列的九個依序組合來源：電影式動態、既有每日心情記錄、微互動、概念體驗、內容節奏、閒置動態、工具列、視窗尺寸與內建瀏覽器適配。
- 編輯 `interactions/` 的對應檔案，再執行 `npm run build:interactions`，並一起提交來源與產物；不要直接編輯根目錄 `interactions.js`。
- `npm test` 會檢查來源清單完整性與產物一致性。此批產物與上一版逐位元相同，維持原有載入順序、快取版本與網站行為，無須部署 Firebase。
- 此批是既有程式整理，未新增私人情緒氣象台；v23 尚有前端整合工作待完成。

## ✦ v23.25 Frontend integration source organization

- 將 `firebase-app.js` 的 3,706 行整合程式按原順序拆成 `frontend/` 下十四個來源片段，涵蓋初始化、同意與狀態、動態、語言與對話框、回訪、音訊、即時資料、分享、Soul、E 房、星空、流沙、陪伴及時間初始化。
- 這些片段仍共享原有作用域，不是可直接載入的獨立模組。只在 `frontend/` 編輯，執行 `npm run build:frontend` 後一併提交來源與根目錄產物；既有 `*.mjs` 模組維持原樣。
- 網頁仍載入原本的 `firebase-app.js`。此批產物與前版逐位元相同，無須改 HTML、Service Worker、快取版本或部署 Firebase。
- `npm test` 加入來源清單與產物一致性檢查，避免只修改來源卻漏更新網站腳本。v23 仍需檢查共用狀態邊界與整體驗收，尚未宣告完成。

## ✦ v23.26 Realtime cleanup boundary

- 修正啟動訂閱期間同步停止、或停止後才取得取消函式時的清理：立即釋放遲到的 primary listener，停止後不再接續恢復輔助訂閱。
- 新增兩項回歸測試；前端與 Service Worker 快取版本更新至 v23.26.0。此批不修改 Firebase Functions，無須部署後端。
- v23 收尾狀態與尚待驗收項目見 [驗收清單](docs/v23-acceptance.md)，尚未宣告整體完成。

## ✦ v23.27 Presence and companionship lifecycle

- 停止訂閱時取消輸入提示的延遲寫入並重設輸入狀態，返回後可重新輸入；不取消已送出的網路請求。
- 五分鐘陪伴與每日靜默時鐘納入輔助資源管理：背景或離頁停止計時器與監聽，返回後恢復且不重複建立。
- 陪伴期限從開啟時計算，背景與等待加入回應的時間都計入；關閉後到達的加入回應不再啟動資源。過期後返回直接結束陪伴。
- 前端快取更新至 v23.27.0，無須部署 Firebase。自動化測試使用模擬 DOM／時鐘與既有訂閱管理器，真機驗收仍列於 v23 清單。

## ✦ v23.28 Mobile H/M layout and release gate

- M 房手機星空保留獨立空間，限制代表星數量與光暈，點擊判定只包含實際繪出的星星；H 房改用直向旅程與單欄每日紀錄。
- 瀏覽器回歸涵蓋 320／390／768px、密集高亮星星、文字邊界與點擊選取，詳見 [PR #75](https://github.com/EMPATH305/EMPATH-305/pull/75)。
- 使用者接受本次排版後，v23 本輪發布驗收結束，進入 v24；實際裝置／瀏覽器矩陣未完整記錄，不能視為獨立驗證的 iOS 相容性結果。

### 首次部署 v20.5

1. Firebase Authentication 啟用 Google 登入，並將正式網站網域加入 Authorized domains。
2. 專案切換至可部署 Cloud Functions 的 Blaze 方案，並安裝最新版 Firebase CLI。
3. 執行 `firebase functions:secrets:set ADMIN_EMAIL` 與 `firebase functions:secrets:set RATE_LIMIT_SALT`；值只在 CLI 隱藏提示中輸入。
4. 先執行 `firebase deploy --only functions`，成功後再執行 `firebase deploy --only firestore`。
5. Functions 與規則部署成功後，才合併並發布 v20.5 靜態前端，避免檢舉功能中斷。

---

## ✦ v20.1 信任與穩定性升級 (Trust & Stability)

1. **Room A 真正具備生命週期**：每則流沙秘密都寫入 Firestore `expireAt`；前端查詢會即時排除過期內容，安全規則限制單次讀取量並拒絕直接讀取過期文件，Firestore TTL 則負責後端自動清除。
2. **隱私預設更保守**：Firebase Analytics 預設關閉，只有使用者在隱私設定明確同意後才載入；選擇可隨時撤回。
3. **危機支援不再由語言推測地點**：使用者可獨立選擇所在地區；未選擇時導向國際支援目錄。
4. **無障礙與 SEO 修正**：獨立房間使用唯一 `h1`、語言偏好可保存並同步 `<html lang>`、互動控制符合 44px 觸控尺寸，外部連結補上安全屬性。
5. **PWA 與工程護欄**：補齊正確尺寸及 maskable 圖示、更新離線快取版本，新增零依賴自動檢查與 GitHub Actions。

### 資料與隱私說明

- 使用者不需要建立公開帳號；基礎設施仍可能產生維持服務與防止濫用所需的技術紀錄。
- Room A 到期內容會立即從網站查詢與安全規則中排除；Firestore TTL 的實體刪除是非即時的後端清理程序。
- Room A 的累積數字只記錄總投遞次數，不包含留言內容、作者或任何可還原原文的片段。
- 情緒年曆保存在目前裝置的 `localStorage`；無聲陪伴只使用五分鐘統計時間桶。
- 使用分析預設關閉，選擇儲存在目前瀏覽器的 `localStorage`。
- EMPATH 不是緊急服務或醫療替代方案；危機支援依使用者明確選擇的地區提供。

### 開發與部署

本機驗證（CI 使用 Node.js 22）：

```bash
npm ci
npm ci --prefix functions --ignore-scripts
npm test
```

需要瀏覽器回歸時，再執行：

```bash
npx playwright install --with-deps chromium webkit
npm run test:browser
```

| 修改來源 | 建置命令 | 必須一併提交的產物 |
| --- | --- | --- |
| `styles/` | `npm run build:css` | `styles.css` |
| `interactions/` | `npm run build:interactions` | `interactions.js` |
| `frontend/` | `npm run build:frontend` | `firebase-app.js` |

請修改來源檔後建置，不直接修改生成檔；`npm test` 會核對三份產物與來源是否一致。樣式邊界見 [styles/README.md](styles/README.md)，前端來源說明見 [frontend/README.md](frontend/README.md)。

GitHub Pages 發布靜態網站，不會部署 Firebase Functions 或資料庫規則。v24.1–v24.11 外觀更新無須部署後端；只有實際修改相應後端／規則並完成驗證時，才依變更範圍執行：

```bash
firebase deploy --project empath-62582 --only "functions:empath-backend"
firebase deploy --project empath-62582 --only firestore:rules,firestore:indexes
```

目前網站資產與 Service Worker 版本為 `24.10.0`；`package.json` 的套件版本仍為 `24.0.0`，不作為這一系列外觀更新的發布版本依據。文件單獨修訂不提高網站快取版本。

Firebase App Check 的 reCAPTCHA Enterprise 網站金鑰是公開的客戶端識別值，可放入靜態網站；其安全性來自受限制的網域與後端驗證。應先觀察指標，再逐步啟用強制執行。

## ✦ v19.3 成長與體驗升級紀錄 (Changelog)

1. **全房間獨立 SEO 與社群預覽標籤**：為 `room-e.html`～`room-h.html` 補齊獨立 `<title>`、`description`、`canonical` 與 Open Graph 標籤，並將 7 個頁面完整寫入 `sitemap.xml`。
2. **一鍵生成 IG 限動回聲卡／低語卡**：於「今晚回聲（Tonight's Echo）」與左下角「宇宙低語（`✦`）」彈窗新增一鍵生成金句圖片卡功能，並附上網站浮水印。
3. **首頁進場動畫提速與 Room H 動線優化**：將首次進場動畫由 4.1 秒縮短至 1.85 秒以降低社群導流跳出率；將「給未來的自己」時空信箱與分享卡按鈕改為預設直接顯示。
4. **修復 Service Worker 離線快取錯位**：修正 `sw.js` 導航請求覆蓋 `./index.html` 快取的問題。
