(() => {
  const THEME_KEY = "jsm0976-theme";
  const LANG_KEY = "jsm0976-lang";

  const root = document.documentElement;
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  let currentLang = localStorage.getItem(LANG_KEY) || "ko";

  const FACTLAW_DATA = {
    citation: {
      note: {
        ko: "bench_*_report.json 기준 (TS3 V2.4 Recall 98.57%는 커밋 af0f004 기록)",
        en: "From bench_*_report.json (TS3 V2.4 Recall 98.57% from commit af0f004)"
      },
      rows: [
        { label: "TS1 Recall", value: 97.05, color: "" },
        { label: "TS2 Recall", value: 96.22, color: "" },
        { label: "TS3 Recall (V2.4)", value: 98.57, color: "teal" },
        { label: "TS3 Recall (base)", value: 92.65, color: "muted" },
        { label: "TS2 Strict Prec.", value: 69.99, color: "" },
        { label: "TS2 Soft Prec.", value: 78.10, color: "muted" },
        { label: "TS2 F1 (strict)", value: 76.47, color: "teal" },
        { label: "TS2 Exact Match", value: 51.12, color: "amber" }
      ]
    },
    accuracy: {
      note: {
        ko: "세 평가셋 모두 errors=0, format_ok=100%, 자치구 누출=0건",
        en: "All 3 sets: errors=0, format_ok=100%, district leak=0"
      },
      rows: [
        { label: "TS1 Strict Acc", value: 89.00, color: "" },
        { label: "TS1 Soft Acc", value: 91.87, color: "teal" },
        { label: "TS2 Strict Acc", value: 86.38, color: "" },
        { label: "TS2 Trap Defense", value: 97.00, color: "teal" },
        { label: "TS3 Strict Acc", value: 85.25, color: "" },
        { label: "TS3 Trap Defense", value: 88.00, color: "amber" },
        { label: "Other-City Def.", value: 100.00, color: "teal" }
      ]
    },
    bottlenecks: {
      note: {
        ko: "유형별 분석: 다중 조항 결합 및 TS3 가상규정·회색지대 금액이 핵심 병목",
        en: "Per-type breakdown: multi-clause synthesis & TS3 gray-zone/fake rules"
      },
      rows: [
        { label: "TS1 조건판단", labelEn: "TS1 Conditional", value: 95.00, color: "teal" },
        { label: "TS2 조건판단", labelEn: "TS2 Conditional", value: 96.00, color: "teal" },
        { label: "TS1 단답계산", labelEn: "TS1 Calculation", value: 91.49, color: "" },
        { label: "TS1 조항결합", labelEn: "TS1 Multi-clause", value: 74.53, color: "amber" },
        { label: "TS2 조항결합", labelEn: "TS2 Multi-clause", value: 73.00, color: "amber" },
        { label: "TS3 가상규정 방어", labelEn: "TS3 Fake Rule Def.", value: 76.00, color: "amber" },
        { label: "TS3 회색지대 방어", labelEn: "TS3 Gray Amount", value: 76.00, color: "amber" }
      ]
    }
  };

  const RUBRIC_DATA = {
    gap: {
      note: {
        ko: "로컬 Fact Law 2,500문항 재검증 결과 — 기존 요약표는 soft(부분 점수)를 strict로 표기하고 있었음 (math 오탐 0/2,500)",
        en: "Re-scored locally on 2,500 Fact Law outputs — prior summary merged partial credit into strict precision (0/2,500 math flags)"
      },
      scaleMax: 100,
      rows: [
        { label: "TS1 Soft Prec.", value: 76.61, color: "muted" },
        { label: "TS1 Strict Prec.", value: 67.88, color: "" },
        { label: "TS2 Soft Prec.", value: 78.10, color: "muted" },
        { label: "TS2 Strict Prec.", value: 69.99, color: "" },
        { label: "TS3 Soft Prec.", value: 76.23, color: "muted" },
        { label: "TS3 Strict Prec.", value: 68.99, color: "" }
      ]
    },
    demo: {
      note: {
        ko: "공개 80문항 합성 벤치마크 (Fixed 20 · Regressed 2: S011, S048) — 대회 원문 미포함",
        en: "Public 80-question synthetic benchmark (Fixed 20 · Regressed 2: S011, S048) — zero competition data"
      },
      scaleMax: 100,
      rows: [
        { label: "Recall (A → B)", value: 97.66, color: "teal" },
        { label: "Recall (Baseline)", value: 87.11, color: "muted" },
        { label: "Strict Acc (B)", value: 93.75, color: "teal" },
        { label: "Strict Acc (A)", value: 70.31, color: "muted" },
        { label: "Trap Def. (B)", value: 93.75, color: "" },
        { label: "Trap Def. (A)", value: 75.00, color: "amber" }
      ]
    }
  };

  const EEG_DATA = {
    acc: {
      note: {
        ko: "16명 held-out 피험자 (3,931 윈도우), val-selected 체크포인트 기준 · 출처: models/results/2026-11-03",
        en: "16 held-out subjects (3,931 windows), validation-selected checkpoints · models/results/2026-11-03"
      },
      scaleMax: 70,
      rows: [
        { label: "ShallowConvNet", value: 58.53, color: "" },
        { label: "EEG-TCNet (PR #2)", value: 57.85, color: "teal" },
        { label: "EEGNet", value: 57.49, color: "" },
        { label: "CSP + LDA", value: 55.89, color: "muted" },
        { label: "LMDA-Net", value: 55.58, color: "" },
        { label: "SVM Baseline", value: 50.34, color: "muted" }
      ]
    },
    rest: {
      note: {
        ko: "threshold=0.9 기준 Rest 구간 오명령률 (낮을수록 안전). 베이스라인 2종은 별도 CSV 미제공",
        en: "Test Rest false-command rate at threshold=0.9 (lower is safer)."
      },
      scaleMax: 8,
      rows: [
        { label: "ShallowConvNet", value: 2.31, color: "teal" },
        { label: "LMDA-Net", value: 3.36, color: "teal" },
        { label: "EEG-TCNet (PR #2)", value: 5.01, color: "amber" },
        { label: "EEGNet", value: 5.62, color: "amber" }
      ]
    }
  };

  const FACET_DATA = {
    kl: {
      note: {
        ko: "180문항 한국어 6축 실측 · EXAONE-3.5-2.4B (3,229 tok) vs Qwen2.5-3B (4,056 tok) — 낮을수록 안정적",
        en: "180 Korean prompts · EXAONE-3.5-2.4B (3,229 tok) vs Qwen2.5-3B (4,056 tok) — lower is more stable"
      },
      scaleMax: 0.9,
      unit: "",
      decimals: 3,
      rows: [
        { label: "Qwen NF4 · arith", value: 0.809, color: "amber" },
        { label: "EXAONE NF4 · cite", value: 0.510, color: "amber" },
        { label: "EXAONE NF4 · arith", value: 0.451, color: "amber" },
        { label: "Qwen NF4 · cite", value: 0.431, color: "" },
        { label: "Qwen NF4 · grammar", value: 0.340, color: "" },
        { label: "Qwen NF4 · long_ctx", value: 0.314, color: "" },
        { label: "Qwen INT8 (avg)", value: 0.145, color: "muted" },
        { label: "EXAONE INT8 (avg)", value: 0.023, color: "teal" }
      ]
    },
    flip: {
      note: {
        ko: "FP16 대비 Top-1 토큰 역전 비율 (%) · EXAONE NF4 VRAM -51.3%, Qwen NF4 VRAM -63.3%",
        en: "Top-1 token flip rate vs FP16 (%) · EXAONE NF4 VRAM -51.3%, Qwen NF4 VRAM -63.3%"
      },
      scaleMax: 28,
      unit: "%",
      decimals: 2,
      rows: [
        { label: "Qwen NF4 · arith", value: 24.11, color: "amber" },
        { label: "EXAONE NF4 · arith", value: 18.54, color: "amber" },
        { label: "Qwen NF4 · grammar", value: 15.01, color: "" },
        { label: "Qwen NF4 · long_ctx", value: 10.98, color: "" },
        { label: "Qwen NF4 (avg)", value: 10.80, color: "muted" },
        { label: "EXAONE NF4 (avg)", value: 6.26, color: "teal" },
        { label: "Qwen INT8 (avg)", value: 6.93, color: "" },
        { label: "EXAONE INT8 (avg)", value: 2.38, color: "teal" }
      ]
    }
  };

  function renderBars(containerId, noteId, rows, noteText, scaleMax = 100, unit = "%", decimals = 2) {
    const container = document.getElementById(containerId);
    const noteEl = document.getElementById(noteId);
    if (!container) return;

    container.innerHTML = rows.map((row) => {
      const label = currentLang === "en" && row.labelEn ? row.labelEn : row.label;
      const pct = Math.max(2, Math.min(100, (row.value / scaleMax) * 100));
      return `
        <div class="bar-row">
          <span class="bar-label" title="${label}">${label}</span>
          <div class="bar-track">
            <div class="bar-fill ${row.color}" style="width: ${pct.toFixed(1)}%"></div>
          </div>
          <span class="bar-val">${row.value.toFixed(decimals)}${unit}</span>
        </div>
      `;
    }).join("");

    if (noteEl) noteEl.textContent = noteText;
  }

  let factlawTab = "citation";
  let rubricTab = "gap";
  let facetTab = "kl";
  let eegTab = "acc";

  function updateCharts() {
    const fl = FACTLAW_DATA[factlawTab];
    renderBars("factlaw-bars", "factlaw-chart-note", fl.rows, fl.note[currentLang], 100);
    const rb = RUBRIC_DATA[rubricTab];
    renderBars("rubric-bars", "rubric-chart-note", rb.rows, rb.note[currentLang], rb.scaleMax);
    const fc = FACET_DATA[facetTab];
    renderBars("facet-bars", "facet-chart-note", fc.rows, fc.note[currentLang], fc.scaleMax, fc.unit, fc.decimals);
    const eg = EEG_DATA[eegTab];
    renderBars("eeg-bars", "eeg-chart-note", eg.rows, eg.note[currentLang], eg.scaleMax);
  }

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    root.setAttribute("lang", lang);

    document.querySelectorAll("[data-ko][data-en]").forEach((el) => {
      el.textContent = lang === "en" ? el.dataset.en : el.dataset.ko;
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = lang === "ko" ? "EN" : "KR";
      langBtn.setAttribute("aria-label", lang === "ko" ? "Switch to English" : "한국어로 전환");
    }

    updateCharts();
  }

  function syncThemeButton() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "Light" : "Dark";
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncThemeButton();
    applyLang(currentLang);

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem(THEME_KEY, next);
        syncThemeButton();
      });
    }

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLang(currentLang === "ko" ? "en" : "ko");
      });
    }

    // Fact Law metric tabs
    document.querySelectorAll("[data-fl-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        factlawTab = btn.dataset.flTab;
        document.querySelectorAll("[data-fl-tab]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        updateCharts();
      });
    });

    // rubric metric tabs
    document.querySelectorAll("[data-rubric-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rubricTab = btn.dataset.rubricTab;
        document.querySelectorAll("[data-rubric-tab]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        updateCharts();
      });
    });

    // facet metric tabs
    document.querySelectorAll("[data-facet-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        facetTab = btn.dataset.facetTab;
        document.querySelectorAll("[data-facet-tab]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        updateCharts();
      });
    });

    // EEG metric tabs
    document.querySelectorAll("[data-eeg-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        eegTab = btn.dataset.eegTab;
        document.querySelectorAll("[data-eeg-tab]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        updateCharts();
      });
    });

    // Project filters
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.dataset.filter;
        document.querySelectorAll("[data-filter]").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        document.querySelectorAll("[data-category]").forEach((card) => {
          const cats = (card.dataset.category || "").split(/\s+/);
          card.classList.toggle("hidden", f !== "all" && !cats.includes(f));
        });
      });
    });

    // Copy email
    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const email = "jsm0976@yonsei.ac.kr";
        const orig = btn.textContent;
        try {
          await navigator.clipboard.writeText(email);
          btn.textContent = currentLang === "en" ? "Copied" : "복사됨";
          showToast(currentLang === "en" ? `Copied: ${email}` : `복사됨: ${email}`);
        } catch {
          btn.textContent = email;
          showToast(email);
        }
        clearTimeout(btn.__copyTimer);
        btn.__copyTimer = setTimeout(() => {
          btn.textContent = currentLang === "en" && btn.dataset.en ? btn.dataset.en : (btn.dataset.ko || orig);
        }, 1800);
      });
    });

    // Print CV
    document.querySelectorAll("[data-print-cv]").forEach((btn) => {
      btn.addEventListener("click", () => window.print());
    });

    // Active nav scroll spy
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px" });
      sections.forEach((s) => obs.observe(s));
    }
  });
})();
