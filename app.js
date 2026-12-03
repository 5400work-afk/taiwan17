/**
 * 島嶼尋根：臺灣原住民族 17 族探險圖鑑 - 主互動邏輯
 */
(function () {
  "use strict";

  const STORAGE_KEY = "taiwan17_stamped_tribes_v1";
  const TRIBES = window.TRIBES_DATA || [];
  const QUIZ_BANK = window.QUIZ_BANK || [];
  const MATCH_SETS = window.MATCH_SETS || [];

  const TOPIC_TABS = [
    { key: "culture", label: "🌿 重要文化" },
    { key: "ritual", label: "🔥 傳統祭儀" },
    { key: "legend", label: "📖 傳說故事" },
    { key: "clothing", label: "👘 傳統服飾" },
    { key: "tools", label: "🧺 生活器物" },
    { key: "food", label: "🍠 傳統食物" },
    { key: "industry", label: "🌾 產業活動" }
  ];

  const state = {
    activeView: "explore",
    regionFilter: "all",
    searchQuery: "",
    stampedIds: loadStampedIds(),
    currentModalTribeId: null,
    currentModalTopic: "culture",
    // Quiz state
    quizQuestions: [],
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    // Match game state
    matchLevel: 0,
    matchSelectedLeft: null,
    matchMatchedIds: new Set(),
    matchRightItems: [],
    matchAttempts: 0
  };

  let activeGreetingAudio = null;

  function stopGreetingAudio() {
    if (activeGreetingAudio) {
      try {
        activeGreetingAudio.pause();
        activeGreetingAudio.currentTime = 0;
      } catch (err) {
        // 略過停止音訊錯誤
      }
      activeGreetingAudio = null;
    }
  }

  /* -------------------- 工具函式 -------------------- */
  function loadStampedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch (err) {
      return new Set();
    }
  }

  function saveStampedIds() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(state.stampedIds)));
    } catch (err) {
      // 若環境禁止 localStorage，仍維持記憶體狀態
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function playGentleChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.08, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.26);
      });
    } catch (err) {
      // 略過音效不支援情況
    }
  }

  /* -------------------- 探險護照進度更新 -------------------- */
  function updatePassportBar() {
    const count = state.stampedIds.size;
    const total = TRIBES.length;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;

    document.getElementById("collectedCount").textContent = String(count);
    document.getElementById("passportProgressFill").style.width = pct + "%";

    const rankIcon = document.getElementById("passportRankIcon");
    const rankText = document.getElementById("passportRankText");

    if (count === 0) {
      rankIcon.textContent = "🌱";
      rankText.textContent = "新手小旅人";
    } else if (count < 6) {
      rankIcon.textContent = "🧭";
      rankText.textContent = "好奇探險家";
    } else if (count < 12) {
      rankIcon.textContent = "🏕️";
      rankText.textContent = "部落好朋友";
    } else if (count < total) {
      rankIcon.textContent = "🦅";
      rankText.textContent = "山海文化小博士";
    } else {
      rankIcon.textContent = "👑";
      rankText.textContent = "臺灣 17 族文化大師！";
    }
  }

  /* -------------------- 篩選與搜尋 -------------------- */
  function getFilteredTribes() {
    const q = state.searchQuery.trim().toLowerCase();
    return TRIBES.filter((t) => {
      let regionMatch = true;
      if (state.regionFilter === "new2026") {
        regionMatch = Boolean(t.isNew2026);
      } else if (state.regionFilter !== "all") {
        regionMatch = t.region === state.regionFilter;
      }

      if (!regionMatch) return false;
      if (!q) return true;

      const flattenItems = (arr) =>
        (arr || []).map((x) => `${x.title || x.name || x.label || ""} ${x.text || x.desc || ""}`).join(" ");

      const searchable = [
        t.name,
        t.nativeName,
        t.regionLabel,
        t.location,
        t.summary,
        (t.quickIcons || []).join(" "),
        flattenItems(t.culture.bullets),
        flattenItems(t.ritual.bullets),
        t.legend.title,
        flattenItems(t.legend.steps),
        flattenItems(t.clothing.bullets),
        flattenItems(t.tools),
        flattenItems(t.food),
        flattenItems(t.industry)
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(q);
    });
  }

  /* -------------------- 互動地圖繪製 -------------------- */
  function renderMapPins(filteredTribes) {
    const layer = document.getElementById("mapPinsLayer");
    if (!layer) return;

    const visibleSet = new Set(filteredTribes.map((t) => t.id));
    const ns = "http://www.w3.org/2000/svg";
    layer.innerHTML = "";

    TRIBES.forEach((tribe) => {
      const isVisible = visibleSet.has(tribe.id);
      const isStamped = state.stampedIds.has(tribe.id);

      const g = document.createElementNS(ns, "g");
      g.setAttribute("class", "map-pin");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `${tribe.name}（${tribe.regionLabel}）`);
      g.style.opacity = isVisible ? "1" : "0.22";

      let pinColor = "#C84B31";
      if (isStamped) pinColor = "#10B981";
      else if (tribe.isNew2026) pinColor = "#F59E0B";

      const pulse = document.createElementNS(ns, "circle");
      pulse.setAttribute("cx", tribe.mapPos.x);
      pulse.setAttribute("cy", tribe.mapPos.y);
      pulse.setAttribute("r", tribe.isNew2026 ? "11" : "8.5");
      pulse.setAttribute("fill", pinColor);
      pulse.setAttribute("opacity", "0.28");

      const circle = document.createElementNS(ns, "circle");
      circle.setAttribute("cx", tribe.mapPos.x);
      circle.setAttribute("cy", tribe.mapPos.y);
      circle.setAttribute("r", tribe.isNew2026 ? "7.2" : "5.8");
      circle.setAttribute("fill", pinColor);
      circle.setAttribute("stroke", "#FFFFFF");
      circle.setAttribute("stroke-width", "2");

      const label = document.createElementNS(ns, "text");
      label.setAttribute("x", tribe.mapPos.x);
      label.setAttribute("y", tribe.mapPos.y - 10);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("class", "map-pin-label");
      label.textContent = tribe.name === "雅美族／達悟族" ? "達悟(雅美)" : tribe.name;

      g.appendChild(pulse);
      g.appendChild(circle);
      g.appendChild(label);

      const showPreview = () => {
        const box = document.getElementById("mapPreviewBox");
        box.innerHTML = `
          <strong>${escapeHtml(tribe.order)}. ${escapeHtml(tribe.name)}</strong>
          <span style="color:#64748B;">（${escapeHtml(tribe.nativeName)}）</span><br/>
          <span style="font-size:0.86rem;">📍 ${escapeHtml(tribe.location)}</span>
        `;
      };

      g.addEventListener("mouseenter", showPreview);
      g.addEventListener("focus", showPreview);
      g.addEventListener("click", () => openTribeModal(tribe.id));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openTribeModal(tribe.id);
        }
      });

      layer.appendChild(g);
    });
  }

  /* -------------------- 17 族卡片列表 -------------------- */
  function renderTribeCards() {
    const filtered = getFilteredTribes();
    const grid = document.getElementById("tribeCardsGrid");
    const emptyState = document.getElementById("emptySearchState");
    const visibleCount = document.getElementById("visibleCount");

    visibleCount.textContent = String(filtered.length);
    renderMapPins(filtered);

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    grid.innerHTML = filtered
      .map((tribe) => {
        const isStamped = state.stampedIds.has(tribe.id);
        const cardClasses = [
          "tribe-card",
          tribe.isNew2026 ? "is-new-2026" : "",
          isStamped ? "is-stamped" : ""
        ]
          .filter(Boolean)
          .join(" ");

        return `
          <article class="${cardClasses}" data-tribe-id="${escapeHtml(tribe.id)}" tabindex="0" role="button" aria-label="探索 ${escapeHtml(tribe.name)}">
            <div class="card-top">
              <div class="card-emblem">${tribe.emblemSvg}</div>
              <div class="card-title-group">
                <h4>${tribe.order}. ${escapeHtml(tribe.name)}</h4>
                <div class="card-native-name">${escapeHtml(tribe.nativeName)}</div>
              </div>
            </div>
            <div class="card-tags">
              <span class="tag-pill">${escapeHtml(tribe.regionLabel)}</span>
              ${tribe.isNew2026 ? '<span class="tag-pill new-pill">⭐ 2026 第 17 族</span>' : ""}
            </div>
            <p class="card-summary">${escapeHtml(tribe.summary)}</p>
            <div class="quick-icon-row">
              ${(tribe.quickIcons || [])
                .map((ic) => `<span class="quick-icon-pill">${escapeHtml(ic)}</span>`)
                .join("")}
            </div>
            <div class="card-action-hint">
              <span>點開看圖示重點</span>
              <span>➔</span>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".tribe-card").forEach((card) => {
      const id = card.getAttribute("data-tribe-id");
      card.addEventListener("click", () => openTribeModal(id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openTribeModal(id);
        }
      });
    });
  }

  /* -------------------- 部落詳細彈窗 (Modal) -------------------- */
  function openTribeModal(tribeId, topicKey) {
    const tribe = TRIBES.find((t) => t.id === tribeId);
    if (!tribe) return;

    stopGreetingAudio();
    state.currentModalTribeId = tribeId;
    state.currentModalTopic = topicKey || "culture";

    renderTribeModalContent(tribe);
    const modal = document.getElementById("tribeModal");
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeTribeModal() {
    stopGreetingAudio();
    document.getElementById("tribeModal").classList.add("hidden");
    document.body.style.overflow = "";
    state.currentModalTribeId = null;
  }

  function renderTribeModalContent(tribe) {
    const container = document.getElementById("modalBodyContent");
    const isStamped = state.stampedIds.has(tribe.id);
    const idx = TRIBES.findIndex((t) => t.id === tribe.id);
    const prevTribe = TRIBES[(idx - 1 + TRIBES.length) % TRIBES.length];
    const nextTribe = TRIBES[(idx + 1) % TRIBES.length];

    container.innerHTML = `
      <div class="modal-hero" style="background: linear-gradient(135deg, ${escapeHtml(tribe.color)} 0%, #1E293B 100%);">
        <div class="modal-emblem-large">${tribe.emblemSvg}</div>
        <div class="modal-hero-info">
          <div style="font-size:0.88rem;font-weight:700;opacity:0.9;">
            臺灣原住民族第 ${tribe.order} 族 ${tribe.isNew2026 ? "｜ ⭐ 2026 年最新正式核定" : ""}
          </div>
          <h2 id="modalTribeName">${escapeHtml(tribe.name)} <small style="font-size:1.05rem;font-weight:600;opacity:0.9;">(${escapeHtml(tribe.nativeName)})</small></h2>
          <p style="margin:0;font-size:0.96rem;opacity:0.95;">📍 主要分布：${escapeHtml(tribe.location)}</p>
          <div class="modal-meta-row">
            <span class="modal-meta-badge">🗺️ ${escapeHtml(tribe.regionLabel)}</span>
            <span class="modal-meta-badge">${isStamped ? "✅ 已獲得部落印章" : "🔖 尚未蓋章探索"}</span>
          </div>
        </div>
      </div>

      <div class="greeting-box">
        <div class="greeting-text">
          🗣️ <strong>學一句族語打招呼：</strong>
          <span style="font-size:1.1rem;font-weight:800;color:#B45309;">${escapeHtml(tribe.greeting.phrase)}</span>
          <span>—— 唸起來像：<strong>${escapeHtml(tribe.greeting.phonetic)}</strong></span>
          <div style="font-size:0.85rem;color:#78350F;">${escapeHtml(tribe.greeting.meaning)}</div>
        </div>
        ${
          tribe.greeting.audioFile
            ? `<button class="say-hello-btn" id="speakGreetingBtn" type="button">🔊 聽真人族語發音</button>`
            : `<a class="say-hello-btn say-hello-link" href="${escapeHtml(tribe.greeting.externalAudioUrl || "#")}" target="_blank" rel="noopener noreferrer">📖 西拉雅語官方教材與發音</a>`
        }
      </div>

      <div class="detail-tabs" role="tablist" aria-label="族群文化七大主題">
        ${TOPIC_TABS.map(
          (tab) => `
          <button
            class="detail-tab-btn ${state.currentModalTopic === tab.key ? "active" : ""}"
            data-topic="${tab.key}"
            role="tab"
            aria-selected="${state.currentModalTopic === tab.key}"
          >${tab.label}</button>
        `
        ).join("")}
      </div>

      <div class="detail-body" id="modalTopicPanel">
        ${renderTopicPanelHtml(tribe, state.currentModalTopic)}
      </div>

      <div class="modal-footer-bar">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn-secondary" id="modalPrevBtn">⬅️ 上一族：${escapeHtml(prevTribe.name)}</button>
          <button class="btn-secondary" id="modalNextBtn">下一族：${escapeHtml(nextTribe.name)} ➡️</button>
        </div>
        <button class="btn-stamp ${isStamped ? "already-stamped" : ""}" id="stampTribeBtn">
          ${isStamped ? "✅ 已蓋下「" + escapeHtml(tribe.name) + "」探險印章" : "🎖️ 讀完了！蓋下探險印章"}
        </button>
      </div>
    `;

    // 綁定七大主題頁籤
    container.querySelectorAll(".detail-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentModalTopic = btn.getAttribute("data-topic");
        container.querySelectorAll(".detail-tab-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        document.getElementById("modalTopicPanel").innerHTML = renderTopicPanelHtml(
          tribe,
          state.currentModalTopic
        );
      });
    });

    // 綁定真人原住民族語音檔播放（只念原住民族語，不使用中文合成語音）
    const speakBtn = document.getElementById("speakGreetingBtn");
    if (speakBtn && tribe.greeting.audioFile) {
      speakBtn.addEventListener("click", () => {
        stopGreetingAudio();
        const audio = new Audio(tribe.greeting.audioFile);
        activeGreetingAudio = audio;
        speakBtn.classList.add("is-playing");
        speakBtn.textContent = "🔊 播放族語原音中…";

        const resetBtn = () => {
          if (activeGreetingAudio === audio) {
            activeGreetingAudio = null;
          }
          speakBtn.classList.remove("is-playing");
          speakBtn.textContent = "🔊 聽真人族語發音";
        };

        audio.addEventListener("ended", resetBtn);
        audio.addEventListener("error", () => {
          resetBtn();
          speakBtn.textContent = "⚠️ 音檔載入失敗，請重試";
        });

        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            resetBtn();
          });
        }
      });
    }

    // 綁定蓋章按鈕
    document.getElementById("stampTribeBtn").addEventListener("click", () => {
      if (!state.stampedIds.has(tribe.id)) {
        state.stampedIds.add(tribe.id);
        saveStampedIds();
        playGentleChime();
      } else {
        // 允許重複點擊時播音效提示
        playGentleChime();
      }
      updatePassportBar();
      renderTribeCards();
      renderTribeModalContent(tribe);
    });

    document.getElementById("modalPrevBtn").addEventListener("click", () => {
      openTribeModal(prevTribe.id, state.currentModalTopic);
    });
    document.getElementById("modalNextBtn").addEventListener("click", () => {
      openTribeModal(nextTribe.id, state.currentModalTopic);
    });
  }

  function renderBulletCards(bullets) {
    return `
      <div class="bullet-card-list">
        ${(bullets || [])
          .map(
            (b) => `
          <div class="bullet-card">
            <div class="bullet-icon-badge" aria-hidden="true">${escapeHtml(b.icon)}</div>
            <div class="bullet-card-text">
              <strong>${escapeHtml(b.title)}</strong>
              <span>${escapeHtml(b.text)}</span>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderIconItemsGrid(items, bgHex) {
    return `
      <div class="item-icon-grid">
        ${(items || [])
          .map(
            (item) => `
          <div class="item-icon-card">
            <div class="item-icon-top">
              <div class="item-emoji-circle" style="background:${bgHex || "#E0F2FE"};" aria-hidden="true">${escapeHtml(item.icon)}</div>
              <strong>${escapeHtml(item.name)}</strong>
            </div>
            <p>${escapeHtml(item.desc)}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderTopicPanelHtml(tribe, topicKey) {
    switch (topicKey) {
      case "culture":
        return `
          <div class="topic-panel">
            <h3>🌿 重要文化重點</h3>
            ${renderBulletCards(tribe.culture.bullets)}
            ${
              tribe.culture.tip
                ? `<div class="fact-highlight"><strong>💡 小筆記：</strong>${escapeHtml(tribe.culture.tip)}</div>`
                : ""
            }
          </div>
        `;
      case "ritual":
        return `
          <div class="topic-panel">
            <h3>🔥 重要祭儀重點</h3>
            ${renderBulletCards(tribe.ritual.bullets)}
          </div>
        `;
      case "legend":
        return `
          <div class="legend-story-card">
            <h3 style="margin:0 0 6px;color:#92400E;">📖 故事屋：${escapeHtml(tribe.legend.title)}</h3>
            <div class="story-steps-grid">
              ${(tribe.legend.steps || [])
                .map(
                  (st) => `
                <div class="story-step-box">
                  <div class="story-step-head">
                    <span class="story-step-icon" aria-hidden="true">${escapeHtml(st.icon)}</span>
                    <span>${escapeHtml(st.label)}</span>
                  </div>
                  <div style="font-size:0.94rem;color:#334155;">${escapeHtml(st.text)}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `;
      case "clothing":
        return `
          <div class="topic-panel">
            <h3>👘 傳統服飾特色</h3>
            <div class="clothing-showcase">
              <div class="clothing-pattern-box">
                ${tribe.clothing.patternSvg}
                <span style="font-size:0.76rem;color:#64748B;margin-top:6px;">傳統圖紋示意</span>
              </div>
              <div class="clothing-text">
                ${renderBulletCards(tribe.clothing.bullets)}
              </div>
            </div>
          </div>
        `;
      case "tools":
        return `
          <div class="topic-panel">
            <h3>🧺 生活器物與樂器</h3>
            ${renderIconItemsGrid(tribe.tools, "#FEF3C7")}
          </div>
        `;
      case "food":
        return `
          <div class="topic-panel">
            <h3>🍠 美味傳統食物</h3>
            ${renderIconItemsGrid(tribe.food, "#FEECE8")}
          </div>
        `;
      case "industry":
        return `
          <div class="topic-panel">
            <h3>🌾 過去與現在的產業</h3>
            ${renderIconItemsGrid(tribe.industry, "#DCFCE7")}
          </div>
        `;
      default:
        return "";
    }
  }

  /* -------------------- 探險護照印章冊 Modal -------------------- */
  function openPassportModal() {
    const grid = document.getElementById("passportStampsGrid");
    grid.innerHTML = TRIBES.map((tribe) => {
      const earned = state.stampedIds.has(tribe.id);
      return `
        <div class="stamp-slot ${earned ? "earned" : ""}" data-tribe-id="${escapeHtml(tribe.id)}" role="button" tabindex="0">
          <div style="display:flex;justify-content:center;">${tribe.emblemSvg}</div>
          <div class="stamp-slot-name">${tribe.order}. ${escapeHtml(tribe.name)}</div>
          <div class="stamp-slot-status">${earned ? "✅ 已收集印章" : "🔒 點擊去探索"}</div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".stamp-slot").forEach((slot) => {
      const id = slot.getAttribute("data-tribe-id");
      slot.addEventListener("click", () => {
        closePassportModal();
        switchView("explore");
        openTribeModal(id);
      });
    });

    document.getElementById("passportModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closePassportModal() {
    document.getElementById("passportModal").classList.add("hidden");
    document.body.style.overflow = "";
  }

  /* -------------------- 視圖二：文化比一比 -------------------- */
  function initCompareView() {
    const selA = document.getElementById("compareSelectA");
    const selB = document.getElementById("compareSelectB");
    if (!selA || !selB) return;

    const optionsHtml = TRIBES.map(
      (t) => `<option value="${escapeHtml(t.id)}">${t.order}. ${escapeHtml(t.name)}（${escapeHtml(t.regionLabel)}）</option>`
    ).join("");

    selA.innerHTML = optionsHtml;
    selB.innerHTML = optionsHtml;
    selA.value = "amis";
    selB.value = "siraya";

    selA.addEventListener("change", renderCompareBoard);
    selB.addEventListener("change", renderCompareBoard);
    document.getElementById("randomCompareBtn").addEventListener("click", () => {
      const picks = shuffleArray(TRIBES).slice(0, 2);
      selA.value = picks[0].id;
      selB.value = picks[1].id;
      renderCompareBoard();
    });

    renderCompareBoard();
  }

  function formatBulletsHtml(items) {
    return `<ul class="compare-mini-list">${(items || [])
      .map(
        (it) =>
          `<li>${escapeHtml(it.icon)} <strong>${escapeHtml(it.title || it.name)}：</strong>${escapeHtml(it.text || it.desc)}</li>`
      )
      .join("")}</ul>`;
  }

  function renderCompareBoard() {
    const idA = document.getElementById("compareSelectA").value;
    const idB = document.getElementById("compareSelectB").value;
    const a = TRIBES.find((t) => t.id === idA) || TRIBES[0];
    const b = TRIBES.find((t) => t.id === idB) || TRIBES[16] || TRIBES[1];

    const rows = [
      { label: "📍 分布地區", htmlA: escapeHtml(a.location), htmlB: escapeHtml(b.location) },
      {
        label: "🗣️ 族語問候",
        htmlA: `<strong>${escapeHtml(a.greeting.phrase)}</strong>（${escapeHtml(a.greeting.phonetic)}）`,
        htmlB: `<strong>${escapeHtml(b.greeting.phrase)}</strong>（${escapeHtml(b.greeting.phonetic)}）`
      },
      { label: "🌿 重要文化", htmlA: formatBulletsHtml(a.culture.bullets), htmlB: formatBulletsHtml(b.culture.bullets) },
      { label: "🔥 傳統祭儀", htmlA: formatBulletsHtml(a.ritual.bullets), htmlB: formatBulletsHtml(b.ritual.bullets) },
      {
        label: "📖 傳說故事",
        htmlA: `<strong>《${escapeHtml(a.legend.title)}》</strong><br/>${escapeHtml((a.legend.steps[2] || {}).text || "")}`,
        htmlB: `<strong>《${escapeHtml(b.legend.title)}》</strong><br/>${escapeHtml((b.legend.steps[2] || {}).text || "")}`
      },
      { label: "👘 傳統服飾", htmlA: formatBulletsHtml(a.clothing.bullets), htmlB: formatBulletsHtml(b.clothing.bullets) },
      { label: "🧺 生活器物", htmlA: formatBulletsHtml(a.tools), htmlB: formatBulletsHtml(b.tools) },
      { label: "🍠 傳統食物", htmlA: formatBulletsHtml(a.food), htmlB: formatBulletsHtml(b.food) },
      { label: "🌾 產業活動", htmlA: formatBulletsHtml(a.industry), htmlB: formatBulletsHtml(b.industry) }
    ];

    const board = document.getElementById("compareBoard");
    board.innerHTML = `
      <div class="compare-head-row">
        <div class="compare-cell compare-label">比較項目</div>
        <div class="compare-cell" style="display:flex;align-items:center;gap:10px;">
          ${a.emblemSvg}
          <div>
            <div style="font-size:1.12rem;color:${escapeHtml(a.color)};">${escapeHtml(a.name)}</div>
            <div style="font-size:0.82rem;color:#64748B;">${escapeHtml(a.nativeName)}</div>
          </div>
        </div>
        <div class="compare-cell" style="display:flex;align-items:center;gap:10px;">
          ${b.emblemSvg}
          <div>
            <div style="font-size:1.12rem;color:${escapeHtml(b.color)};">${escapeHtml(b.name)}</div>
            <div style="font-size:0.82rem;color:#64748B;">${escapeHtml(b.nativeName)}</div>
          </div>
        </div>
      </div>
      ${rows
        .map(
          (r) => `
        <div class="compare-row">
          <div class="compare-cell compare-label">${r.label}</div>
          <div class="compare-cell">${r.htmlA}</div>
          <div class="compare-cell">${r.htmlB}</div>
        </div>
      `
        )
        .join("")}
    `;
  }

  /* -------------------- 視圖三：小勇士闖關 -------------------- */
  function startNewQuiz() {
    state.quizQuestions = shuffleArray(QUIZ_BANK).slice(0, 10);
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    renderQuizStep();
  }

  function renderQuizStep() {
    const box = document.getElementById("quizBox");
    if (!box) return;

    if (state.quizIndex >= state.quizQuestions.length) {
      const score = state.quizScore;
      const total = state.quizQuestions.length;
      const badge = score >= 9 ? "🏆 超級文化大師！" : score >= 6 ? "🌟 勇敢的部落小勇士！" : "🌱 繼續加油探險家！";
      box.innerHTML = `
        <div style="text-align:center;padding:18px 10px;">
          <div style="font-size:3rem;">🎉</div>
          <h3 style="font-size:1.6rem;margin:8px 0;">測驗完成！${badge}</h3>
          <p style="font-size:1.18rem;">你答對了 <strong style="color:#059669;font-size:1.45rem;">${score}</strong> / ${total} 題！</p>
          <p style="color:#475569;">每一道題目都藏著原住民族祖先的智慧，歡迎回到地圖圖鑑再多認識其他族群！</p>
          <div style="margin-top:18px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <button class="btn-primary" id="retryQuizBtn">🔄 再挑戰一次（隨機新題組）</button>
            <button class="btn-secondary" id="backToExploreFromQuizBtn">🗺️ 回去看 17 族圖鑑</button>
          </div>
        </div>
      `;
      document.getElementById("retryQuizBtn").addEventListener("click", startNewQuiz);
      document.getElementById("backToExploreFromQuizBtn").addEventListener("click", () => switchView("explore"));
      return;
    }

    const q = state.quizQuestions[state.quizIndex];
    state.quizAnswered = false;

    box.innerHTML = `
      <div class="quiz-header-bar">
        <span>第 ${state.quizIndex + 1} 題 ／ 共 ${state.quizQuestions.length} 題</span>
        <span>目前得分：${state.quizScore} 分</span>
      </div>
      <h3 class="quiz-question">${escapeHtml(q.question)}</h3>
      <div class="quiz-options" id="quizOptionsWrap">
        ${q.options
          .map(
            (opt, idx) =>
              `<button class="quiz-option-btn" data-idx="${idx}">${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</button>`
          )
          .join("")}
      </div>
      <div id="quizFeedbackWrap" class="hidden"></div>
    `;

    const buttons = box.querySelectorAll(".quiz-option-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const picked = Number(btn.getAttribute("data-idx"));
        const isCorrect = picked === q.answer;
        if (isCorrect) {
          state.quizScore += 1;
          playGentleChime();
        }

        buttons.forEach((b) => {
          b.disabled = true;
          const idx = Number(b.getAttribute("data-idx"));
          if (idx === q.answer) b.classList.add("correct");
          else if (idx === picked && !isCorrect) b.classList.add("wrong");
        });

        const fb = document.getElementById("quizFeedbackWrap");
        fb.className = `quiz-feedback ${isCorrect ? "" : "wrong-fb"}`;
        fb.innerHTML = `
          <div><strong>${isCorrect ? "✅ 答對了！太棒了！" : "❌ 哎呀，再記一下喔！"}</strong></div>
          <p style="margin:6px 0 12px;">${escapeHtml(q.explain)}</p>
          <button class="btn-primary" id="nextQuizBtn">
            ${state.quizIndex + 1 < state.quizQuestions.length ? "下一題 ➡️" : "看我的成績單 🎉"}
          </button>
        `;
        document.getElementById("nextQuizBtn").addEventListener("click", () => {
          state.quizIndex += 1;
          renderQuizStep();
        });
      });
    });
  }

  /* -------------------- 小遊戲 B：文化寶物配對 -------------------- */
  function startMatchLevel(levelIndex) {
    state.matchLevel = levelIndex % MATCH_SETS.length;
    const set = MATCH_SETS[state.matchLevel];
    state.matchSelectedLeft = null;
    state.matchMatchedIds = new Set();
    state.matchAttempts = 0;
    state.matchRightItems = shuffleArray(set.pairs);
    renderMatchBoard();
  }

  function renderMatchBoard() {
    const box = document.getElementById("matchBox");
    if (!box) return;
    const set = MATCH_SETS[state.matchLevel];
    const allDone = state.matchMatchedIds.size === set.pairs.length;

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <h3 style="margin:0;color:#124E43;">${escapeHtml(set.title)}</h3>
          <p style="margin:4px 0 0;color:#475569;font-size:0.93rem;">
            玩法：先點選左邊一項「文化寶物」，再點選右邊對應的「原住民族」！
          </p>
        </div>
        <div style="display:flex;gap:8px;">
          ${MATCH_SETS.map(
            (_, idx) => `
            <button class="filter-chip ${idx === state.matchLevel ? "active" : ""}" data-level="${idx}">
              第 ${idx + 1} 關
            </button>
          `
          ).join("")}
        </div>
      </div>

      ${
        allDone
          ? `<div style="margin-top:20px;padding:20px;background:#ECFDF5;border:2px solid #10B981;border-radius:16px;text-align:center;">
               <h3 style="margin:0 0 6px;color:#065F46;">🎊 太厲害了！你成功配對全部 5 項文化寶物！（共嘗試 ${state.matchAttempts} 次）</h3>
               <button class="btn-primary" id="nextMatchLevelBtn" style="margin-top:8px;">
                 ${state.matchLevel + 1 < MATCH_SETS.length ? "挑戰下一關 ➡️" : "再玩一次第一關 🔄"}
               </button>
             </div>`
          : ""
      }

      <div class="match-grid">
        <div class="match-col">
          <div style="font-weight:800;color:#B45309;">✨ 文化特色與寶物</div>
          ${set.pairs
            .map((p) => {
              const matched = state.matchMatchedIds.has(p.id);
              const selected = state.matchSelectedLeft === p.id;
              return `
              <button
                class="match-item-btn left-item ${matched ? "matched" : ""} ${selected ? "selected" : ""}"
                data-id="${escapeHtml(p.id)}"
                ${matched ? "disabled" : ""}
              >${matched ? "✅ " : ""}${escapeHtml(p.left)}</button>
            `;
            })
            .join("")}
        </div>
        <div class="match-col">
          <div style="font-weight:800;color:#0369A1;">🏡 對應的原住民族</div>
          ${state.matchRightItems
            .map((p) => {
              const matched = state.matchMatchedIds.has(p.id);
              return `
              <button
                class="match-item-btn right-item ${matched ? "matched" : ""}"
                data-id="${escapeHtml(p.id)}"
                ${matched ? "disabled" : ""}
              >${matched ? "✅ " : ""}${escapeHtml(p.right)}</button>
            `;
            })
            .join("")}
        </div>
      </div>
    `;

    box.querySelectorAll("[data-level]").forEach((btn) => {
      btn.addEventListener("click", () => startMatchLevel(Number(btn.getAttribute("data-level"))));
    });

    if (allDone) {
      document.getElementById("nextMatchLevelBtn").addEventListener("click", () => {
        startMatchLevel((state.matchLevel + 1) % MATCH_SETS.length);
      });
    }

    box.querySelectorAll(".left-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.matchSelectedLeft = btn.getAttribute("data-id");
        renderMatchBoard();
      });
    });

    box.querySelectorAll(".right-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.matchSelectedLeft) return;
        const rightId = btn.getAttribute("data-id");
        state.matchAttempts += 1;

        if (rightId === state.matchSelectedLeft) {
          state.matchMatchedIds.add(rightId);
          state.matchSelectedLeft = null;
          playGentleChime();
          renderMatchBoard();
        } else {
          btn.classList.add("shake");
          setTimeout(() => btn.classList.remove("shake"), 420);
        }
      });
    });
  }

  /* -------------------- 視圖四：17 族快速一覽表 -------------------- */
  function renderDirectoryTable() {
    const wrap = document.getElementById("directoryTableWrap");
    if (!wrap) return;

    wrap.innerHTML = `
      <table class="directory-table">
        <thead>
          <tr>
            <th>編號</th>
            <th>族名</th>
            <th>自我稱呼</th>
            <th>主要分布區域</th>
            <th>代表文化與祭儀</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          ${TRIBES.map(
            (t) => `
            <tr>
              <td><strong>${t.order}</strong></td>
              <td>
                <strong>${escapeHtml(t.name)}</strong>
                ${t.isNew2026 ? '<span class="tag-pill new-pill" style="margin-left:4px;">2026 新正名</span>' : ""}
              </td>
              <td>${escapeHtml(t.nativeName)}</td>
              <td>${escapeHtml(t.regionLabel)}</td>
              <td>${escapeHtml(t.summary)}</td>
              <td>
                <button class="filter-chip" data-open-tribe="${escapeHtml(t.id)}">查看詳情</button>
              </td>
            </tr>
          `
          ).join("")}
        </tbody>
      </table>
    `;

    wrap.querySelectorAll("[data-open-tribe]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-open-tribe");
        switchView("explore");
        openTribeModal(id);
      });
    });
  }

  /* -------------------- 導覽切換 -------------------- */
  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === "view-" + viewName);
    });
    document.querySelectorAll(".main-nav .nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* -------------------- 初始化與事件綁定 -------------------- */
  function init() {
    updatePassportBar();
    renderTribeCards();
    initCompareView();
    startNewQuiz();
    startMatchLevel(0);
    renderDirectoryTable();

    // 導覽列點擊
    document.querySelectorAll(".main-nav .nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.getAttribute("data-view")));
    });

    document.getElementById("brandHomeBtn").addEventListener("click", () => switchView("explore"));

    // 地區篩選
    document.querySelectorAll(".region-filters .filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.regionFilter = chip.getAttribute("data-region");
        document.querySelectorAll(".region-filters .filter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderTribeCards();
      });
    });

    // 搜尋輸入
    document.getElementById("tribeSearchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderTribeCards();
    });

    document.getElementById("resetFilterBtn").addEventListener("click", () => {
      state.regionFilter = "all";
      state.searchQuery = "";
      document.getElementById("tribeSearchInput").value = "";
      document.querySelectorAll(".region-filters .filter-chip").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-region") === "all");
      });
      renderTribeCards();
    });

    // 遊戲分頁切換
    document.querySelectorAll(".game-mode-tabs .game-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.getAttribute("data-game");
        document.querySelectorAll(".game-mode-tabs .game-tab").forEach((t) => t.classList.toggle("active", t === tab));
        document.getElementById("quizGamePanel").classList.toggle("active", mode === "quiz");
        document.getElementById("matchGamePanel").classList.toggle("active", mode === "match");
      });
    });

    // Modal 開關
    document.getElementById("closeTribeModalBtn").addEventListener("click", closeTribeModal);
    document.getElementById("tribeModal").addEventListener("click", (e) => {
      if (e.target.id === "tribeModal") closeTribeModal();
    });

    // 印章冊 Modal 開關
    document.getElementById("openPassportModalBtn").addEventListener("click", openPassportModal);
    document.getElementById("closePassportModalBtn").addEventListener("click", closePassportModal);
    document.getElementById("closePassportDoneBtn").addEventListener("click", closePassportModal);
    document.getElementById("passportModal").addEventListener("click", (e) => {
      if (e.target.id === "passportModal") closePassportModal();
    });

    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      state.stampedIds.clear();
      saveStampedIds();
      updatePassportBar();
      renderTribeCards();
      openPassportModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeTribeModal();
        closePassportModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
