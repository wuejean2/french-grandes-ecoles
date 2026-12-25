(function () {
  "use strict";

  const data = window.FRENCH_BS_DATA;
  if (!data) return;

  const cityById = Object.fromEntries(data.cities.map((c) => [c.id, c]));
  const schoolById = Object.fromEntries(data.schools.map((s) => [s.id, s]));

  // State
  const state = {
    view: "cards", // "cards" | "table"
    mapMode: "svg", // "svg" | "geo"
    search: "",
    tier: "all",
    city: "all",
    gmat: "all",
    route: "all",
    dorm: "all",
    maxTuition: 60000,
    sort: "rank",
    activeCityId: "paris",
    activeSchoolId: "hec",
    compareIds: []
  };
  let leafletMap = null;

  // Helpers
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const fmtEur = (num) => "€" + Math.round(num).toLocaleString("en-US");
  const fmtTwd = (num) => "NT$ " + Math.round(num).toLocaleString("en-US");

  const DOC_STORAGE_KEY = "french_bs_doc_checks_v1";

  function loadDocChecks() {
    try {
      const raw = window.localStorage.getItem(DOC_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_e) {
      return {};
    }
  }

  function saveDocChecks(map) {
    try {
      window.localStorage.setItem(DOC_STORAGE_KEY, JSON.stringify(map));
    } catch (_e) {
      // ignore storage quota / privacy mode errors
    }
  }

  function getSchoolDocChecks(schoolId) {
    const all = loadDocChecks();
    return Array.isArray(all[schoolId]) ? all[schoolId] : [];
  }

  function toggleSchoolDocCheck(schoolId, idx, checked) {
    const all = loadDocChecks();
    const list = new Set(Array.isArray(all[schoolId]) ? all[schoolId] : []);
    if (checked) list.add(idx);
    else list.delete(idx);
    all[schoolId] = Array.from(list);
    saveDocChecks(all);
    return all[schoolId];
  }

  function resetSchoolDocChecks(schoolId) {
    const all = loadDocChecks();
    delete all[schoolId];
    saveDocChecks(all);
  }

  function getProgramHighlights(school, limit = 3) {
    const allItems = (school.programs || []).flatMap((g) => g.items || []);
    return allItems.slice(0, limit).map((p) => p.name);
  }

  function schoolMatchesCity(school, cityId) {
    if (cityId === "all") return true;
    if (school.primaryCityId === cityId) return true;
    const city = cityById[cityId];
    if (!city) return false;
    const cityKeyword = cityId === "paris" ? "Paris" : city.frName.split("/")[0].trim();
    return school.franceCampuses.some((c) =>
      c.toLowerCase().includes(cityKeyword.toLowerCase())
    );
  }

  function isGmatRequired(school) {
    return /強制|核心/.test(school.admission.gmatRequired);
  }

  function getFilteredSchools() {
    const q = state.search.trim().toLowerCase();
    const list = data.schools.filter((s) => {
      if (state.tier !== "all" && s.tier !== state.tier) return false;
      if (!schoolMatchesCity(s, state.city)) return false;
      if (state.gmat === "required" && !isGmatRequired(s)) return false;
      if (state.gmat === "optional" && isGmatRequired(s)) return false;
      if (state.route !== "all" && s.applicationRoute !== state.route) return false;
      if (state.dorm !== "all" && s.housing?.dormType !== state.dorm) return false;
      if (s.tuition.mimTotalMin > state.maxTuition) return false;

      if (q) {
        const city = cityById[s.primaryCityId];
        const haystack = [
          s.name,
          s.zhName,
          s.campusLabel,
          s.summary,
          city ? city.name : "",
          city ? city.region : "",
          ...s.franceCampuses,
          ...s.globalCampuses,
          ...s.strengths,
          ...s.scholarships,
          ...(s.programs || []).flatMap((g) => [
            g.category,
            ...(g.items || []).flatMap((p) => [p.name, p.zh, p.format])
          ]),
          s.documentChecklist?.summary || "",
          s.documentChecklist?.portalNote || "",
          ...(s.documentChecklist?.items || []).flatMap((d) => [d.item, d.required, d.detail])
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (state.sort === "rank") return a.sigemRank - b.sigemRank;
      if (state.sort === "tuition-asc") return a.tuition.mimTotalMin - b.tuition.mimTotalMin;
      if (state.sort === "tuition-desc") return b.tuition.mimTotalMax - a.tuition.mimTotalMax;
      if (state.sort === "living-asc") {
        const ca = cityById[a.primaryCityId]?.monthlyLivingMin ?? 9999;
        const cb = cityById[b.primaryCityId]?.monthlyLivingMin ?? 9999;
        return ca - cb;
      }
      return 0;
    });

    return list;
  }

  // Populate initial selects
  function initSelectors() {
    const cityFilter = document.getElementById("cityFilter");
    const calcCity = document.getElementById("calcCity");
    const calcSchool = document.getElementById("calcSchool");

    data.cities.forEach((city) => {
      const opt1 = new Option(`${city.name} (${city.frName.split("/")[0].trim()})`, city.id);
      cityFilter.add(opt1);

      const opt2 = new Option(
        `${city.name}（約 ${fmtEur(city.monthlyLivingMin)}–${fmtEur(city.monthlyLivingMax)}/月）`,
        city.id
      );
      calcCity.add(opt2);
    });

    data.schools.forEach((school) => {
      const opt = new Option(
        `#${school.sigemRank} ${school.name}｜${school.zhName}（MiM 約 ${fmtEur(school.tuition.mimTotalMin)} 起）`,
        school.id
      );
      calcSchool.add(opt);
    });

    calcSchool.value = "hec";
    calcCity.value = schoolById["hec"].primaryCityId;
  }

  // Render Directory (Cards & Table)
  function renderDirectory() {
    const filtered = getFilteredSchools();
    const gridEl = document.getElementById("schoolsGrid");
    const tableWrap = document.getElementById("schoolsTableWrap");
    const tableBody = document.getElementById("schoolsTableBody");
    const countEl = document.getElementById("resultCount");

    countEl.textContent = `顯示 ${filtered.length} / ${data.schools.length} 所高商`;

    if (state.view === "cards") {
      gridEl.classList.remove("hidden");
      tableWrap.classList.add("hidden");
    } else {
      gridEl.classList.add("hidden");
      tableWrap.classList.remove("hidden");
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:2.5rem;background:#fff;border:1px solid var(--border);border-radius:var(--radius);">
          <p style="margin:0 0 0.75rem;font-weight:600;color:var(--navy);">沒有符合目前篩選條件的高商</p>
          <button class="btn btn-outline btn-sm" id="emptyResetBtn" type="button">重設所有篩選條件</button>
        </div>
      `;
      tableBody.innerHTML = `<tr><td colspan="11" style="text-align:center;padding:2rem;">沒有符合目前篩選條件的高商</td></tr>`;
      const emptyBtn = document.getElementById("emptyResetBtn");
      if (emptyBtn) emptyBtn.addEventListener("click", resetFilters);
      return;
    }

    // Cards HTML
    gridEl.innerHTML = filtered
      .map((s) => {
        const city = cityById[s.primaryCityId];
        const checked = state.compareIds.includes(s.id) ? "checked" : "";
        const tierClass = s.tier === "top5" ? "tier-top5" : s.tier === "top10" ? "tier-top10" : "";
        const routeTag =
          s.applicationRoute === "join-france" ? "Join a School 聯招" : "官網獨立申請";

        return `
          <article class="school-card">
            <div>
              <div class="card-top">
                <span class="rank-pill ${tierClass}">SIGEM #${s.sigemRank}・${esc(s.tierLabel)}</span>
                <label class="compare-check">
                  <input type="checkbox" class="compare-checkbox" data-id="${esc(s.id)}" ${checked} />
                  加入比較
                </label>
              </div>
              <h3 class="school-name">${esc(s.name)}</h3>
              <div class="school-zh">${esc(s.zhName)}・創校 ${s.founded}</div>
              <div class="campus-badge">📍 ${esc(s.campusLabel)}</div>

              <div class="card-metrics">
                <div class="metric-item">
                  <span>2 年 MiM 總學費</span>
                  <strong>${fmtEur(s.tuition.mimTotalMin)} – ${fmtEur(s.tuition.mimTotalMax)}</strong>
                </div>
                <div class="metric-item">
                  <span>主校區預估生活費</span>
                  <strong>${city ? `${fmtEur(city.monthlyLivingMin)}–${fmtEur(city.monthlyLivingMax)}/月` : "-"}</strong>
                </div>
                <div class="metric-item">
                  <span>GMAT / GRE</span>
                  <strong>${esc(s.admission.gmatRequired)}</strong>
                </div>
                <div class="metric-item">
                  <span>英文檢定參考</span>
                  <strong>${esc(s.admission.englishDetail.split("（")[0])}</strong>
                </div>
              </div>

              <div class="tag-list">
                <a href="${esc((s.applicationLinks && s.applicationLinks[0]?.url) || s.website)}" target="_blank" rel="noopener noreferrer" class="tag tag-route tag-route-link" title="前往申請系統">
                  ${esc(routeTag)} ↗
                </a>
                <span class="tag ${s.housing?.dormType === "on-campus" ? "tag-dorm-yes" : "tag-dorm-no"}">
                  ${s.housing?.dormType === "on-campus" ? "🏠 " : "🏘️ "}${esc(s.housing?.hasDorm || "合作平台")}
                </span>
                ${s.strengths
                  .slice(0, 2)
                  .map((st) => `<span class="tag">${esc(st)}</span>`)
                  .join("")}
              </div>

              <div class="card-extra-box">
                <div class="card-extra-row">
                  <span class="extra-label">🎓 代表校系</span>
                  <span class="extra-val">${esc(getProgramHighlights(s, 3).join("・"))}</span>
                </div>
                <div class="card-extra-row">
                  <span class="extra-label">📋 必備文件</span>
                  <span class="extra-val">${esc(s.documentChecklist?.summary || s.admission.documents)}</span>
                </div>
              </div>

              <p class="card-summary">${esc(s.summary)}</p>
            </div>

            <div class="card-footer">
              <button class="btn btn-primary btn-sm open-detail-btn" data-id="${esc(s.id)}" type="button">
                查看校系、文件與獎學金
              </button>
              <div style="display:flex;gap:0.55rem;align-items:center;">
                <a href="${esc((s.applicationLinks && s.applicationLinks[0]?.url) || s.website)}" target="_blank" rel="noopener noreferrer" class="btn-link">
                  申請 ↗
                </a>
                <a href="${esc(s.website)}" target="_blank" rel="noopener noreferrer" class="btn-link">
                  官網 ↗
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Table HTML
    tableBody.innerHTML = filtered
      .map((s) => {
        const city = cityById[s.primaryCityId];
        const checked = state.compareIds.includes(s.id) ? "checked" : "";
        return `
          <tr>
            <td><strong>#${s.sigemRank}</strong></td>
            <td>
              <strong>${esc(s.name)}</strong><br />
              <span style="color:var(--text-muted);font-size:0.8rem;">${esc(s.zhName)}</span>
            </td>
            <td>
              ${esc(city ? city.name : s.campusLabel)}<br />
              <span style="color:var(--text-muted);font-size:0.76rem;">${esc(city ? city.region : "")}</span>
            </td>
            <td style="min-width:190px;">
              ${(s.programs || [])
                .slice(0, 2)
                .map(
                  (grp) => `
                  <div style="margin-bottom:0.25rem;">
                    <span style="font-size:0.72rem;font-weight:700;color:var(--accent);">${esc(grp.category.split("（")[0])}：</span>
                    <span style="font-size:0.78rem;">${esc((grp.items || []).slice(0, 2).map((i) => i.name).join("、"))}</span>
                  </div>`
                )
                .join("")}
            </td>
            <td style="min-width:190px;font-size:0.8rem;">
              ${esc(s.documentChecklist?.summary || s.admission.documents)}
            </td>
            <td>
              <strong>${fmtEur(s.tuition.mimTotalMin)}–${fmtEur(s.tuition.mimTotalMax)}</strong><br />
              <span style="color:var(--text-muted);font-size:0.76rem;">MSc: ${esc(s.tuition.mscDisplay.split("（")[0])}</span>
            </td>
            <td>
              <span class="tag ${s.housing?.dormType === "on-campus" ? "tag-dorm-yes" : "tag-dorm-no"}">
                ${esc(s.housing?.hasDorm || "-")}
              </span>
            </td>
            <td>${esc(s.admission.gmatRequired)}</td>
            <td>${esc(s.admission.englishDetail.split("（")[0])}</td>
            <td>
              ${(s.applicationLinks || [{ label: s.applicationRoute === "join-france" ? "聯招 / 直申" : "官網直申", url: s.website }])
                .map((lnk) => `<a href="${esc(lnk.url)}" target="_blank" rel="noopener noreferrer" class="btn-link" style="display:block;padding:0.1rem 0;font-size:0.8rem;">${esc(lnk.label)} ↗</a>`)
                .join("")}
            </td>
            <td style="white-space:nowrap;">
              <button class="btn-link open-detail-btn" data-id="${esc(s.id)}" type="button">詳情</button>
              <label class="compare-check" style="margin-left:0.35rem;">
                <input type="checkbox" class="compare-checkbox" data-id="${esc(s.id)}" ${checked} />
                比較
              </label>
            </td>
          </tr>
        `;
      })
      .join("");

    bindDirectoryActions();
  }

  function bindDirectoryActions() {
    document.querySelectorAll(".open-detail-btn").forEach((btn) => {
      btn.addEventListener("click", () => openSchoolModal(btn.dataset.id));
    });

    document.querySelectorAll(".compare-checkbox").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const id = e.target.dataset.id;
        if (e.target.checked) {
          if (state.compareIds.length >= 3) {
            e.target.checked = false;
            alert("最多可同時並排比較 3 所高商，請先取消其中一所。");
            return;
          }
          if (!state.compareIds.includes(id)) state.compareIds.push(id);
        } else {
          state.compareIds = state.compareIds.filter((x) => x !== id);
        }
        renderCompareBar();
        syncCheckboxes();
      });
    });
  }

  function syncCheckboxes() {
    document.querySelectorAll(".compare-checkbox").forEach((cb) => {
      cb.checked = state.compareIds.includes(cb.dataset.id);
    });
  }

  function renderCompareBar() {
    const bar = document.getElementById("compareBar");
    const chipsEl = document.getElementById("compareSelectedChips");

    if (state.compareIds.length === 0) {
      bar.classList.add("hidden");
      return;
    }

    bar.classList.remove("hidden");
    chipsEl.innerHTML =
      `<span style="font-size:0.86rem;color:#cbd5e1;">已選比較 (${state.compareIds.length}/3)：</span>` +
      state.compareIds
        .map((id) => {
          const s = schoolById[id];
          return `
            <span class="compare-chip">
              ${esc(s.name)}
              <button type="button" class="remove-compare-btn" data-id="${esc(id)}" aria-label="移除 ${esc(s.name)}">✕</button>
            </span>
          `;
        })
        .join("");

    chipsEl.querySelectorAll(".remove-compare-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.compareIds = state.compareIds.filter((x) => x !== btn.dataset.id);
        renderCompareBar();
        syncCheckboxes();
      });
    });
  }

  // School Detail Modal
  function openSchoolModal(schoolId) {
    const s = schoolById[schoolId];
    if (!s) return;
    const city = cityById[s.primaryCityId];
    const modal = document.getElementById("schoolModal");
    const body = document.getElementById("schoolModalBody");

    body.innerHTML = `
      <span class="rank-pill tier-top5">SIGEM #${s.sigemRank}・${esc(s.tierLabel)}</span>
      <h2 id="modalTitle" style="margin:0.5rem 0 0.2rem;color:var(--navy);">${esc(s.name)}</h2>
      <div style="color:var(--text-muted);margin-bottom:0.8rem;">${esc(s.zhName)}・三大國際認證：${esc(s.accreditations.join(" / "))}</div>
      <p style="margin:0;font-size:0.94rem;">${esc(s.summary)}</p>

      <div class="modal-section">
        <h4>📍 校區與所在地區</h4>
        <dl class="modal-kv">
          <dt>主要校區</dt><dd>${esc(s.campusLabel)}</dd>
          <dt>法國境內校區</dt><dd>${esc(s.franceCampuses.join("、"))}</dd>
          <dt>海外校區/據點</dt><dd>${s.globalCampuses.length ? esc(s.globalCampuses.join("、")) : "無（以合作交換為主）"}</dd>
          <dt>主校區生活費預估</dt><dd>${city ? `${esc(city.name)}：約 ${fmtEur(city.monthlyLivingMin)}–${fmtEur(city.monthlyLivingMax)}/月（房租 ${esc(city.rentEstimate)}）` : "-"}</dd>
        </dl>
      </div>

      <div class="modal-section">
        <h4>🏠 宿舍與住宿資源</h4>
        <dl class="modal-kv">
          <dt>有無附設宿舍</dt><dd><strong>${esc(s.housing?.hasDorm || "-")}</strong></dd>
          <dt>住宿申請說明</dt><dd>${esc(s.housing?.detail || "-")}</dd>
        </dl>
      </div>

      <div class="modal-section">
        <h4>🎓 開設校系與熱門學程（MiM / MSc / MBA）</h4>
        <div class="programs-container">
          ${(s.programs || [])
            .map(
              (grp) => `
            <div class="programs-group">
              <div class="programs-group-title">${esc(grp.category)}</div>
              <div class="program-list">
                ${(grp.items || [])
                  .map(
                    (p) => `
                  <div class="program-item">
                    <div class="program-head">
                      <strong>${esc(p.name)}</strong>
                      <span class="program-format">${esc(p.format)}</span>
                    </div>
                    <div class="program-zh">${esc(p.zh)}</div>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="modal-section">
        <div class="doc-section-header">
          <h4>📋 申請需要準備的文件清單（可勾選追蹤）</h4>
          <div class="doc-progress-wrap">
            <span class="doc-progress-text" id="docProgressText"></span>
            <button type="button" class="btn-link" id="resetDocChecksBtn" style="font-size:0.78rem;padding:0;">重設勾選</button>
          </div>
        </div>
        ${
          s.documentChecklist?.portalNote
            ? `<div class="doc-portal-note">💡 <strong>送件提醒：</strong>${esc(s.documentChecklist.portalNote)}</div>`
            : ""
        }
        <div class="doc-checklist" id="modalDocChecklist">
          ${(s.documentChecklist?.items || [])
            .map((d, idx) => {
              const checkedIndices = getSchoolDocChecks(s.id);
              const isChecked = checkedIndices.includes(idx);
              const badgeCls = /必備|核心/.test(d.required)
                ? "doc-badge-required"
                : /初審|流程/.test(d.required)
                  ? "doc-badge-process"
                  : "doc-badge-optional";
              return `
                <label class="doc-item ${isChecked ? "is-checked" : ""}">
                  <input type="checkbox" class="doc-check-input" data-idx="${idx}" ${isChecked ? "checked" : ""} />
                  <div class="doc-item-body">
                    <div class="doc-item-top">
                      <strong>${esc(d.item)}</strong>
                      <span class="doc-badge ${badgeCls}">${esc(d.required)}</span>
                    </div>
                    <div class="doc-item-detail">${esc(d.detail)}</div>
                  </div>
                </label>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="modal-section">
        <h4>📝 入學申請基本條件（MiM / Grande École）</h4>
        <dl class="modal-kv">
          <dt>申請管道</dt>
          <dd>
            <strong>${esc(s.applicationRouteLabel)}</strong>
            <div class="apply-links-wrap">
              ${(s.applicationLinks || [])
                .map((lnk) => `<a href="${esc(lnk.url)}" target="_blank" rel="noopener noreferrer" class="apply-link-pill">${esc(lnk.label)} ↗</a>`)
                .join("")}
            </div>
          </dd>
          <dt>學歷要求</dt><dd>${esc(s.admission.degree)}</dd>
          <dt>GMAT / GRE</dt><dd><strong>${esc(s.admission.gmatRequired)}</strong> — ${esc(s.admission.gmatDetail)}</dd>
          <dt>英文檢定</dt><dd>${esc(s.admission.englishDetail)}</dd>
          <dt>法語要求</dt><dd>${esc(s.admission.frenchDetail)}</dd>
          <dt>審查文件與面試</dt><dd>${esc(s.admission.documents)}</dd>
        </dl>
      </div>

      <div class="modal-section">
        <h4>💶 學費與學徒制資訊</h4>
        <dl class="modal-kv">
          <dt>MiM (PGE) 學費</dt><dd><strong>${esc(s.tuition.mimDisplay)}</strong></dd>
          <dt>MSc 專業碩士</dt><dd>${esc(s.tuition.mscDisplay)}</dd>
          <dt>申請費</dt><dd>${esc(s.tuition.appFee)}（另入學後每年須繳法國 CVEC 學生生活費約 €105）</dd>
          <dt>學徒制 Alternance</dt><dd>${esc(s.tuition.alternance)}</dd>
        </dl>
      </div>

      <div class="modal-section">
        <h4>🎓 獎學金機會</h4>
        <ul class="modal-bullets">
          ${s.scholarships.map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.35rem;padding-top:1rem;border-top:1px solid var(--border);">
        <a href="${esc((s.applicationLinks && s.applicationLinks[0]?.url) || s.website)}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-sm">前往申請系統 ↗</a>
        <a href="${esc(s.website)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">前往官方網站 ↗</a>
        <button type="button" class="btn btn-outline btn-sm" id="modalCalcBtn">帶入兩年預算試算機</button>
      </div>
    `;

    modal.classList.remove("hidden");

    const docItems = s.documentChecklist?.items || [];
    const updateDocProgress = () => {
      const checked = getSchoolDocChecks(s.id).filter((i) => i >= 0 && i < docItems.length);
      const progressEl = document.getElementById("docProgressText");
      if (progressEl) {
        progressEl.textContent = `已備妥 ${checked.length} / ${docItems.length} 項`;
      }
    };
    updateDocProgress();

    document.querySelectorAll("#modalDocChecklist .doc-check-input").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const idx = Number(e.target.dataset.idx);
        toggleSchoolDocCheck(s.id, idx, e.target.checked);
        const label = e.target.closest(".doc-item");
        if (label) label.classList.toggle("is-checked", e.target.checked);
        updateDocProgress();
      });
    });

    const resetDocBtn = document.getElementById("resetDocChecksBtn");
    if (resetDocBtn) {
      resetDocBtn.addEventListener("click", () => {
        resetSchoolDocChecks(s.id);
        document.querySelectorAll("#modalDocChecklist .doc-check-input").forEach((cb) => {
          cb.checked = false;
          const label = cb.closest(".doc-item");
          if (label) label.classList.remove("is-checked");
        });
        updateDocProgress();
      });
    }

    document.getElementById("modalCalcBtn").addEventListener("click", () => {
      modal.classList.add("hidden");
      const calcSchool = document.getElementById("calcSchool");
      const calcCity = document.getElementById("calcCity");
      calcSchool.value = s.id;
      calcCity.value = s.primaryCityId;
      syncSchoolCalculatorOptions(s.id);
      renderCalculator();
      document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
    });
  }

  // Compare Modal
  function openCompareModal() {
    if (state.compareIds.length === 0) return;
    const selected = state.compareIds.map((id) => schoolById[id]).filter(Boolean);
    const modal = document.getElementById("compareModal");
    const body = document.getElementById("compareModalBody");

    const rows = [
      { label: "SIGEM 排名", fn: (s) => `#${s.sigemRank}（${esc(s.tierLabel)}）` },
      { label: "主要校區與大區", fn: (s) => esc(s.campusLabel) },
      { label: "校內宿舍有無", fn: (s) => `<strong>${esc(s.housing?.hasDorm || "-")}</strong><br><small style="color:var(--text-muted);">${esc(s.housing?.detail || "")}</small>` },
      { label: "主校區月生活費", fn: (s) => {
        const c = cityById[s.primaryCityId];
        return c ? `${fmtEur(c.monthlyLivingMin)}–${fmtEur(c.monthlyLivingMax)}/月` : "-";
      }},
      { label: "2 年 MiM 總學費", fn: (s) => `<strong>${fmtEur(s.tuition.mimTotalMin)}–${fmtEur(s.tuition.mimTotalMax)}</strong><br><small style="color:var(--text-muted);">${esc(s.tuition.mimDisplay)}</small>` },
      { label: "MSc 學費區間", fn: (s) => esc(s.tuition.mscDisplay) },
      { label: "申請管道", fn: (s) => `
        <div><strong>${esc(s.applicationRouteLabel)}</strong></div>
        <div class="apply-links-wrap">
          ${(s.applicationLinks || [])
            .map((lnk) => `<a href="${esc(lnk.url)}" target="_blank" rel="noopener noreferrer" class="apply-link-pill">${esc(lnk.label)} ↗</a>`)
            .join("")}
        </div>
      ` },
      { label: "GMAT / GRE", fn: (s) => `<strong>${esc(s.admission.gmatRequired)}</strong><br><small style="color:var(--text-muted);">${esc(s.admission.gmatDetail)}</small>` },
      { label: "英文門檻", fn: (s) => esc(s.admission.englishDetail) },
      {
        label: "開設校系與熱門學程",
        fn: (s) =>
          (s.programs || [])
            .map(
              (g) => `
              <div style="margin-bottom:0.45rem;">
                <div style="font-size:0.75rem;font-weight:700;color:var(--accent);">${esc(g.category)}</div>
                <ul style="margin:0.15rem 0 0;padding-left:1rem;font-size:0.8rem;">
                  ${(g.items || []).map((p) => `<li><strong>${esc(p.name)}</strong> <span style="color:var(--text-muted);">(${esc(p.format)})</span></li>`).join("")}
                </ul>
              </div>`
            )
            .join("")
      },
      {
        label: "申請必備文件清單",
        fn: (s) => `
          <div style="font-size:0.78rem;color:var(--navy);margin-bottom:0.35rem;">${esc(s.documentChecklist?.portalNote || "")}</div>
          <ul style="margin:0;padding-left:1.05rem;font-size:0.8rem;">
            ${(s.documentChecklist?.items || []).map((d) => `<li><strong>${esc(d.item)}</strong>（${esc(d.required)}）</li>`).join("")}
          </ul>
        `
      },
      { label: "學徒制 Alternance", fn: (s) => esc(s.tuition.alternance) },
      { label: "主要獎學金", fn: (s) => `<ul style="margin:0;padding-left:1.1rem;">${s.scholarships.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` }
    ];

    body.innerHTML = `
      <table class="schools-table">
        <thead>
          <tr>
            <th style="width:150px;">比較項目</th>
            ${selected.map((s) => `<th>${esc(s.name)}<br><small style="font-weight:400;opacity:0.85;">${esc(s.zhName)}</small></th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r) => `
              <tr>
                <td><strong>${esc(r.label)}</strong></td>
                ${selected.map((s) => `<td>${r.fn(s)}</td>`).join("")}
              </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
    modal.classList.remove("hidden");
  }

  // Geographic projection for detailed France SVG map (viewBox="0 0 680 600")
  function projectFrance(lat, lng) {
    const x = 62 + (lng - -5.2) * 37.5;
    const y = 46 + (51.15 - lat) * 54.5;
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
  }

  // Zoomed projection for Île-de-France inset box (x: 16..196, y: 16..158)
  function projectParisInset(lat, lng) {
    const x = 18 + ((lng - 1.9) / (2.58 - 1.9)) * 174;
    const y = 36 + ((49.12 - lat) / (49.12 - 48.66)) * 114;
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
  }

  function renderMapBaseLayer() {
    const base = document.getElementById("mapBaseLayer");
    if (!base) return;
    const svgNs = "http://www.w3.org/2000/svg";
    base.innerHTML = "";

    const mainlandCoords = [
      [51.07, 2.55], [50.78, 3.15], [50.30, 4.15], [50.15, 4.82], [49.55, 5.82],
      [49.12, 6.95], [48.97, 8.23], [48.58, 7.80], [47.59, 7.59], [47.45, 7.05],
      [46.85, 6.45], [46.20, 6.12], [46.40, 6.75], [45.92, 6.95], [45.10, 6.70],
      [44.70, 6.95], [44.15, 7.55], [43.78, 7.50], [43.70, 7.26], [43.55, 7.02],
      [43.25, 6.64], [43.10, 5.93], [43.29, 5.37], [43.40, 4.70], [43.55, 3.95],
      [43.28, 3.50], [42.90, 3.05], [42.44, 3.17], [42.40, 2.00], [42.60, 1.45],
      [42.70, 0.20], [42.85, -0.75], [43.36, -1.78], [43.65, -1.45], [44.55, -1.25],
      [45.57, -1.07], [46.16, -1.18], [46.50, -1.78], [47.27, -2.22], [47.55, -2.95],
      [47.80, -4.35], [48.04, -4.73], [48.35, -4.77], [48.72, -3.98], [48.88, -3.05],
      [48.65, -2.02], [48.64, -1.51], [49.68, -1.94], [49.64, -1.25], [49.35, -0.50],
      [49.49, 0.10], [49.93, 1.08], [50.22, 1.55], [50.72, 1.58], [50.96, 1.85]
    ];

    const corsicaCoords = [
      [43.00, 9.35], [42.55, 9.53], [41.92, 9.40], [41.39, 9.16],
      [41.92, 8.74], [42.57, 8.76], [42.70, 9.30]
    ];

    const toPoints = (arr, fn = projectFrance) =>
      arr.map(([lat, lng]) => {
        const p = fn(lat, lng);
        return `${p.x},${p.y}`;
      }).join(" ");

    const makeEl = (tag, attrs, text) => {
      const el = document.createElementNS(svgNs, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      if (text) el.textContent = text;
      return el;
    };

    // Mainland & Corsica
    const defs = makeEl("defs", {});
    const clip = makeEl("clipPath", { id: "franceMainlandClip" });
    clip.appendChild(makeEl("polygon", { points: toPoints(mainlandCoords) }));
    defs.appendChild(clip);
    base.appendChild(defs);

    base.appendChild(makeEl("polygon", { class: "france-outline", points: toPoints(mainlandCoords) }));

    // 13 Metropolitan Regions (法國本土一級行政區 / 省區分區填色與界線)
    const regionsGroup = makeEl("g", { "clip-path": "url(#franceMainlandClip)" });
    const regionPolygons = [
      {
        id: "hdf",
        fill: "#f4efe2",
        coords: [[51.3, 1.4], [51.3, 4.9], [50.15, 4.82], [49.55, 4.15], [49.05, 3.40], [49.25, 3.09], [49.20, 2.58], [49.30, 1.85], [49.77, 1.75], [50.06, 1.37]]
      },
      {
        id: "normandie",
        fill: "#ebe6d8",
        coords: [[50.06, 1.37], [49.77, 1.75], [49.28, 1.78], [49.08, 1.48], [48.74, 1.37], [48.52, 0.55], [48.43, 0.09], [48.59, -0.65], [48.35, -1.20], [48.64, -1.51], [49.85, -2.1], [50.2, 1.4]]
      },
      {
        id: "bretagne",
        fill: "#f5efe0",
        coords: [[48.64, -1.51], [48.35, -1.20], [48.12, -1.21], [47.72, -1.37], [47.65, -2.08], [47.45, -2.45], [47.7, -5.0], [49.0, -5.0], [48.9, -1.5]]
      },
      {
        id: "pdl",
        fill: "#eee8d6",
        coords: [[48.64, -1.51], [48.59, -0.65], [48.43, 0.09], [47.90, 0.65], [47.18, 0.10], [46.85, -0.30], [46.30, -0.65], [46.16, -1.18], [46.3, -2.6], [47.45, -2.45], [47.65, -2.08], [47.72, -1.37], [48.12, -1.21], [48.35, -1.20]]
      },
      {
        id: "idf",
        fill: "#fae7e1",
        coords: [[49.28, 1.78], [49.30, 1.85], [49.20, 2.58], [49.25, 3.09], [49.05, 3.40], [48.55, 3.45], [48.20, 2.85], [48.35, 2.00], [48.74, 1.37], [49.08, 1.48]]
      },
      {
        id: "grandest",
        fill: "#e9edf0",
        coords: [[50.15, 4.82], [49.55, 5.82], [49.0, 8.4], [47.59, 7.59], [47.45, 7.05], [47.75, 6.45], [47.85, 5.30], [48.10, 4.15], [48.55, 3.45], [49.05, 3.40], [49.55, 4.15]]
      },
      {
        id: "centre",
        fill: "#f7f3ea",
        coords: [[48.74, 1.37], [48.35, 2.00], [48.20, 2.85], [48.55, 3.45], [48.10, 4.15], [47.60, 3.10], [46.99, 3.16], [46.50, 2.50], [46.40, 1.70], [46.65, 0.90], [46.85, 0.10], [47.18, 0.10], [47.90, 0.65], [48.43, 0.09], [48.52, 0.55]]
      },
      {
        id: "bfc",
        fill: "#ede9de",
        coords: [[48.10, 4.15], [47.85, 5.30], [47.75, 6.45], [47.45, 7.05], [46.20, 6.12], [46.20, 5.60], [46.30, 4.80], [46.50, 3.85], [46.99, 3.16], [47.60, 3.10]]
      },
      {
        id: "na",
        fill: "#f3ede0",
        coords: [[46.85, 0.10], [46.65, 0.90], [46.40, 1.70], [46.50, 2.50], [46.15, 2.55], [45.35, 2.40], [44.95, 1.95], [44.40, 1.25], [44.05, 0.70], [43.30, 0.05], [42.85, -0.75], [43.3, -2.0], [46.16, -1.18], [46.30, -0.65], [46.85, -0.30], [47.18, 0.10]]
      },
      {
        id: "ara",
        fill: "#eaeee9",
        coords: [[46.99, 3.16], [46.50, 3.85], [46.30, 4.80], [46.20, 5.60], [46.20, 6.12], [46.4, 7.1], [44.70, 6.95], [44.45, 5.45], [44.30, 4.65], [44.50, 3.85], [44.80, 2.90], [44.95, 1.95], [45.35, 2.40], [46.15, 2.55], [46.50, 2.50]]
      },
      {
        id: "occitanie",
        fill: "#f7efe2",
        coords: [[44.95, 1.95], [44.80, 2.90], [44.50, 3.85], [44.30, 4.65], [43.40, 4.70], [43.55, 3.95], [42.4, 3.3], [42.3, -0.8], [42.85, -0.75], [43.30, 0.05], [44.05, 0.70], [44.40, 1.25]]
      },
      {
        id: "paca",
        fill: "#f4e6db",
        coords: [[44.70, 6.95], [44.15, 7.65], [43.2, 7.6], [43.0, 4.6], [43.40, 4.70], [44.30, 4.65], [44.45, 5.45]]
      }
    ];

    regionPolygons.forEach((reg) => {
      regionsGroup.appendChild(
        makeEl("polygon", {
          class: "region-poly",
          fill: reg.fill,
          points: toPoints(reg.coords)
        })
      );
    });
    base.appendChild(regionsGroup);

    // Re-draw crisp outer border on top of clipped region polygons
    base.appendChild(makeEl("polygon", { class: "france-outline", style: "fill:none;", points: toPoints(mainlandCoords) }));
    base.appendChild(makeEl("polygon", { class: "france-outline", style: "fill:#f4e6db;", points: toPoints(corsicaCoords) }));
    const corLabelPos = projectFrance(42.15, 9.05);
    base.appendChild(makeEl("text", { x: corLabelPos.x, y: corLabelPos.y + 38, class: "region-label", "text-anchor": "middle" }, "科西嘉 Corse"));

    // Major Rivers
    const rivers = [
      { name: "塞納河", coords: [[49.49, 0.10], [49.44, 1.09], [48.99, 1.72], [48.85, 2.35], [48.54, 2.66], [48.10, 4.08]] },
      { name: "羅亞爾河", coords: [[47.27, -2.22], [47.21, -1.55], [47.47, -0.55], [47.39, 0.69], [47.90, 1.91], [46.99, 3.16], [46.04, 4.07]] },
      { name: "加龍河", coords: [[45.57, -1.07], [44.84, -0.57], [44.20, 0.62], [43.60, 1.44]] },
      { name: "隆河", coords: [[46.20, 6.12], [45.76, 4.83], [44.93, 4.89], [43.95, 4.80], [43.40, 4.70]] },
      { name: "萊茵河", coords: [[47.59, 7.59], [48.58, 7.80], [48.97, 8.23]] }
    ];
    rivers.forEach((r) => {
      base.appendChild(makeEl("polyline", { class: "france-river", points: toPoints(r.coords) }));
    });

    // 13 Region & County/City Labels placed in clear interior spaces
    const regionLabels = [
      { lat: 50.00, lng: 2.85, zh: "上法蘭西", sub: "Hauts-de-France (諾爾省/里爾)" },
      { lat: 49.15, lng: 0.25, zh: "諾曼第", sub: "Normandie (魯昂/卡昂)" },
      { lat: 48.22, lng: -3.25, zh: "布列塔尼", sub: "Bretagne (雷恩)" },
      { lat: 47.72, lng: -0.55, zh: "羅亞爾河區", sub: "Pays de la Loire (南特)" },
      { lat: 48.88, lng: 5.55, zh: "大東部", sub: "Grand Est (漢斯/史特拉斯堡)" },
      { lat: 47.42, lng: 1.85, zh: "中央-羅亞爾河谷", sub: "Centre-Val de Loire (奧爾良)" },
      { lat: 47.05, lng: 5.65, zh: "勃艮第-法蘭琪-康堤", sub: "Bourgogne-F.-C. (第戎)" },
      { lat: 45.65, lng: 0.45, zh: "新阿基坦", sub: "Nouvelle-Aquitaine (波爾多)" },
      { lat: 45.65, lng: 3.30, zh: "奧弗涅-隆-阿爾卑斯", sub: "Auvergne-Rhône-Alpes (里昂/格勒)" },
      { lat: 43.95, lng: 2.55, zh: "奧克西塔尼", sub: "Occitanie (圖盧茲/蒙佩利爾)" },
      { lat: 44.02, lng: 5.95, zh: "普羅旺斯-蔚藍海岸", sub: "PACA (馬賽/尼斯)" }
    ];

    regionLabels.forEach((lbl) => {
      const p = projectFrance(lbl.lat, lbl.lng);
      base.appendChild(makeEl("text", { x: p.x, y: p.y, class: "region-label", "text-anchor": "middle" }, lbl.zh));
      base.appendChild(makeEl("text", { x: p.x, y: p.y + 10.5, class: "region-sublabel", "text-anchor": "middle" }, lbl.sub));
    });

    // Seas & neighboring countries labels
    base.appendChild(makeEl("text", { x: 240, y: 78, class: "map-sea-label", "text-anchor": "middle" }, "英吉利海峽"));
    base.appendChild(makeEl("text", { x: 108, y: 360, class: "map-sea-label", "text-anchor": "middle" }, "大西洋 / 比斯開灣"));
    base.appendChild(makeEl("text", { x: 465, y: 550, class: "map-sea-label", "text-anchor": "middle" }, "地中海"));

    base.appendChild(makeEl("text", { x: 428, y: 52, class: "map-border-label" }, "比利時 BELGIUM"));
    base.appendChild(makeEl("text", { x: 562, y: 145, class: "map-border-label" }, "德國 GERMANY"));
    base.appendChild(makeEl("text", { x: 545, y: 295, class: "map-border-label" }, "瑞士 SWITZERLAND"));
    base.appendChild(makeEl("text", { x: 558, y: 402, class: "map-border-label" }, "義大利 ITALY"));
    base.appendChild(makeEl("text", { x: 245, y: 558, class: "map-border-label", "text-anchor": "middle" }, "西班牙 SPAIN"));

    // Île-de-France Zoom Inset Box in top-left corner
    const parisCenter = projectFrance(48.86, 2.30);
    base.appendChild(makeEl("circle", {
      cx: parisCenter.x,
      cy: parisCenter.y,
      r: 22,
      fill: "rgba(200,75,49,0.12)",
      stroke: "#c84b31",
      "stroke-dasharray": "4 3",
      "stroke-width": 1.3
    }));
    base.appendChild(makeEl("line", {
      x1: 196,
      y1: 110,
      x2: parisCenter.x - 18,
      y2: parisCenter.y - 6,
      stroke: "#132238",
      "stroke-dasharray": "3 3",
      "stroke-width": 1.2
    }));

    base.appendChild(makeEl("rect", { x: 14, y: 14, width: 186, height: 148, class: "paris-inset-box" }));
    base.appendChild(makeEl("text", {
      x: 23,
      y: 30,
      style: "font-size:10px;font-weight:700;fill:#132238;"
    }, "🔍 法蘭西島大巴黎省界放大圖"));

    // 4 key Île-de-France département boundaries inside inset (95 Val-d'Oise / 78 Yvelines / 92 Hauts-de-Seine / 75 Paris)
    base.appendChild(makeEl("polyline", {
      class: "dept-border",
      points: toPoints([[49.10, 2.26], [48.94, 2.24], [48.89, 2.29], [48.84, 2.26], [48.70, 2.25]], projectParisInset)
    }));
    base.appendChild(makeEl("polyline", {
      class: "dept-border",
      points: toPoints([[48.96, 1.92], [48.94, 2.24], [48.89, 2.55]], projectParisInset)
    }));
    base.appendChild(makeEl("ellipse", {
      cx: projectParisInset(48.86, 2.34).x,
      cy: projectParisInset(48.86, 2.34).y,
      rx: 15,
      ry: 10,
      class: "dept-border"
    }));

    const deptLabels = [
      { lat: 49.07, lng: 2.02, txt: "95 瓦茲河谷省" },
      { lat: 48.71, lng: 2.04, txt: "78 伊夫林省" },
      { lat: 48.92, lng: 2.15, txt: "92 上塞納" },
      { lat: 48.85, lng: 2.41, txt: "75 巴黎市" }
    ];
    deptLabels.forEach((d) => {
      const dp = projectParisInset(d.lat, d.lng);
      base.appendChild(makeEl("text", { x: dp.x, y: dp.y, class: "dept-label" }, d.txt));
    });

    base.appendChild(makeEl("polyline", {
      class: "france-river",
      points: toPoints([[49.02, 1.92], [48.96, 2.15], [48.89, 2.24], [48.85, 2.35], [48.72, 2.48]], projectParisInset)
    }));
  }

  // Interactive France Map (Detailed SVG 16-School Map)
  function renderMap() {
    renderMapBaseLayer();
    const group = document.getElementById("mapNodesGroup");
    const svgNs = "http://www.w3.org/2000/svg";
    group.innerHTML = "";

    const shortLabels = {
      hec: "HEC Paris",
      essec: "ESSEC",
      escp: "ESCP",
      edhec: "EDHEC",
      emlyon: "emlyon",
      skema: "SKEMA",
      neoma: "NEOMA",
      audencia: "Audencia",
      gem: "GEM",
      kedge: "KEDGE",
      tbs: "TBS",
      rennes: "Rennes SB",
      ieseg: "IÉSEG",
      mbs: "MBS",
      bsb: "BSB",
      emstrasbourg: "EM Stras."
    };

    const parisInsetIds = ["hec", "essec", "escp"];

    // 1. Plot regional schools on the mainland map + Paris cluster marker
    data.schools.forEach((school) => {
      if (!school.coords) return;
      const inParisInset = parisInsetIds.includes(school.id);
      const pos = inParisInset
        ? projectParisInset(school.coords.lat, school.coords.lng)
        : projectFrance(school.coords.lat, school.coords.lng);

      const isSelected = school.id === state.activeSchoolId || school.primaryCityId === state.activeCityId;
      const color =
        school.tier === "top5" ? "#c84b31" : school.tier === "top10" ? "#b8862d" : "#1d6f5f";

      const g = document.createElementNS(svgNs, "g");
      g.setAttribute("class", `map-node ${isSelected ? "active" : ""}`);
      g.setAttribute("data-school", school.id);
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `${school.name} (${school.campusLabel})`);

      const circle = document.createElementNS(svgNs, "circle");
      circle.setAttribute("cx", pos.x);
      circle.setAttribute("cy", pos.y);
      circle.setAttribute("r", school.id === state.activeSchoolId ? "8.5" : "6.5");
      circle.setAttribute("fill", color);

      const label = document.createElementNS(svgNs, "text");
      let dx = 9;
      let dy = 4;
      let anchor = "start";

      if (inParisInset) {
        if (school.id === "essec") { dx = 9; dy = 3; anchor = "start"; }
        if (school.id === "escp") { dx = -8; dy = -8; anchor = "end"; }
        if (school.id === "hec") { dx = 9; dy = 5; anchor = "start"; }
      } else {
        if (["rennes", "audencia", "kedge", "ieseg"].includes(school.id)) {
          dx = -9;
          anchor = "end";
        }
        if (school.id === "edhec") { dx = 9; dy = -4; }
        if (school.id === "ieseg") { dx = -9; dy = 8; }
        if (["skema", "emstrasbourg"].includes(school.id)) {
          dx = 0; dy = -10; anchor = "middle";
        }
        if (school.id === "mbs") {
          dx = 0; dy = 16; anchor = "middle";
        }
        if (school.id === "tbs") {
          dx = -8; dy = 14; anchor = "middle";
        }
      }

      label.setAttribute("x", pos.x + dx);
      label.setAttribute("y", pos.y + dy);
      label.setAttribute("text-anchor", anchor);
      label.textContent = `${shortLabels[school.id] || school.name}${school.housing?.dormType === "on-campus" ? "🏠" : ""}`;

      g.appendChild(circle);
      g.appendChild(label);

      const selectSchoolOnMap = () => {
        state.activeSchoolId = school.id;
        state.activeCityId = school.primaryCityId;
        renderMap();
        renderCityDetail();
      };
      g.addEventListener("click", selectSchoolOnMap);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectSchoolOnMap();
        }
      });

      group.appendChild(g);
    });

    // Also add Paris La Défense marker inside the Paris Inset for IÉSEG Paris branch
    const ladPos = projectParisInset(48.892, 2.238);
    const ladG = document.createElementNS(svgNs, "g");
    ladG.setAttribute("class", "map-node");
    ladG.setAttribute("tabindex", "0");
    ladG.setAttribute("role", "button");
    ladG.setAttribute("aria-label", "IÉSEG 巴黎 La Défense 校區");
    const ladDot = document.createElementNS(svgNs, "circle");
    ladDot.setAttribute("cx", ladPos.x);
    ladDot.setAttribute("cy", ladPos.y);
    ladDot.setAttribute("r", "5");
    ladDot.setAttribute("fill", "#1d6f5f");
    const ladText = document.createElementNS(svgNs, "text");
    ladText.setAttribute("x", ladPos.x - 7);
    ladText.setAttribute("y", ladPos.y + 4);
    ladText.setAttribute("text-anchor", "end");
    ladText.setAttribute("style", "font-size:10px;");
    ladText.textContent = "IÉSEG(巴黎)";
    ladG.appendChild(ladDot);
    ladG.appendChild(ladText);
    ladG.addEventListener("click", () => {
      state.activeSchoolId = "ieseg";
      state.activeCityId = "paris";
      renderMap();
      renderCityDetail();
    });
    group.appendChild(ladG);

    // Center dot on mainland Paris so users see all Paris schools sit here
    const pMain = projectFrance(48.86, 2.32);
    const pDot = document.createElementNS(svgNs, "circle");
    pDot.setAttribute("cx", pMain.x);
    pDot.setAttribute("cy", pMain.y);
    pDot.setAttribute("r", "5.5");
    pDot.setAttribute("fill", "#c84b31");
    pDot.setAttribute("stroke", "#fff");
    pDot.setAttribute("stroke-width", "1.8");
    group.appendChild(pDot);
    const pLbl = document.createElementNS(svgNs, "text");
    pLbl.setAttribute("x", pMain.x + 8);
    pLbl.setAttribute("y", pMain.y + 13);
    pLbl.setAttribute("style", "font-size:10.5px;font-weight:700;fill:#c84b31;paint-order:stroke;stroke:#fff;stroke-width:3px;");
    pLbl.textContent = "大巴黎(3+校)";
    group.appendChild(pLbl);
  }

  // Real Geographic Map (Leaflet + OpenStreetMap) — lazy-init when user clicks OSM tab
  function initGeoMap() {
    if (leafletMap || typeof window.L === "undefined") return;

    leafletMap = window.L.map("geoMapContainer", {
      center: [46.75, 2.35],
      zoom: 6,
      scrollWheelZoom: true
    });

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18
    }).addTo(leafletMap);

    data.schools.forEach((s) => {
      if (!s.coords) return;
      const color =
        s.tier === "top5" ? "#c84b31" : s.tier === "top10" ? "#b8862d" : "#1d6f5f";
      const hasDorm = s.housing?.dormType === "on-campus";

      const marker = window.L.circleMarker([s.coords.lat, s.coords.lng], {
        radius: hasDorm ? 9 : 7.5,
        color: "#ffffff",
        weight: 2.2,
        fillColor: color,
        fillOpacity: 0.95
      }).addTo(leafletMap);

      const city = cityById[s.primaryCityId];
      const shortName = s.name.replace(" Business School", "").replace(" School of Management", "").replace(" École de Management (GEM)", " (GEM)");

      marker.bindTooltip(`${shortName}${hasDorm ? " 🏠" : ""}`, {
        permanent: !["hec", "essec", "escp", "ieseg"].includes(s.id),
        direction: "top",
        offset: [0, -6],
        className: "school-map-tooltip"
      });

      marker.bindPopup(`
        <div style="min-width:210px;font-family:inherit;">
          <div style="font-size:11px;font-weight:700;color:#c84b31;">SIGEM #${s.sigemRank}</div>
          <strong style="font-size:14px;color:#132238;">${esc(s.name)}</strong>
          <div style="font-size:12px;color:#556275;margin-bottom:6px;">${esc(s.zhName)}・${esc(s.campusLabel)}</div>
          <div style="font-size:12px;margin-bottom:3px;"><strong>2年MiM：</strong>${fmtEur(s.tuition.mimTotalMin)}–${fmtEur(s.tuition.mimTotalMax)}</div>
          <div style="font-size:12px;margin-bottom:3px;"><strong>宿舍：</strong>${esc(s.housing?.hasDorm || "-")}</div>
          <div style="font-size:12px;margin-bottom:8px;"><strong>月生活費：</strong>${city ? `${fmtEur(city.monthlyLivingMin)}–${fmtEur(city.monthlyLivingMax)}` : "-"}</div>
          <button type="button" class="btn btn-primary btn-sm popup-detail-btn" data-id="${esc(s.id)}" style="width:100%;padding:4px 8px;font-size:12px;">
            查看完整入學與宿舍資料
          </button>
        </div>
      `);

      marker.on("click", () => {
        state.activeSchoolId = s.id;
        state.activeCityId = s.primaryCityId;
        renderMap();
        renderCityDetail();
      });
    });

    document.getElementById("geoMapContainer").addEventListener("click", (e) => {
      const btn = e.target.closest(".popup-detail-btn");
      if (btn) openSchoolModal(btn.dataset.id);
    });
  }

  function renderCityDetail() {
    const city = cityById[state.activeCityId];
    if (!city) return;
    const panel = document.getElementById("cityDetailPanel");

    const primarySchools = data.schools.filter((s) => s.primaryCityId === city.id);
    const branchSchools = data.schools.filter(
      (s) => s.primaryCityId !== city.id && schoolMatchesCity(s, city.id)
    );

    panel.innerHTML = `
      <div class="city-detail-header">
        <span class="city-region-tag">${esc(city.region)}</span>
        <h3>${esc(city.name)}（${esc(city.frName)}）</h3>
      </div>

      <div class="city-kv-grid">
        <div class="city-kv">
          <span>學生月生活費預估</span>
          <strong>${fmtEur(city.monthlyLivingMin)} – ${fmtEur(city.monthlyLivingMax)} / 月</strong>
        </div>
        <div class="city-kv">
          <span>房租參考區間</span>
          <strong>${esc(city.rentEstimate)}</strong>
        </div>
        <div class="city-kv">
          <span>學生交通月票</span>
          <strong>${esc(city.transport)}</strong>
        </div>
        <div class="city-kv">
          <span>氣候與區位</span>
          <strong>${esc(city.climate)}</strong>
        </div>
      </div>

      <p style="font-size:0.88rem;color:var(--text-muted);margin:0 0 1rem;">
        <strong style="color:var(--navy);">區域產業與生活特色：</strong>${esc(city.highlights)}
      </p>

      <div>
        <strong style="font-size:0.9rem;color:var(--navy);">🏫 主校區設於此處的高商（${primarySchools.length} 所）</strong>
        <div class="city-schools-list">
          ${
            primarySchools.length
              ? primarySchools
                  .map(
                    (s) => `
                  <div class="city-school-pill" data-school-id="${esc(s.id)}">
                    <div>
                      <strong>#${s.sigemRank} ${esc(s.name)}</strong>
                      <span style="font-size:0.8rem;color:var(--text-muted);display:block;">
                        ${esc(s.zhName)}・MiM 約 ${fmtEur(s.tuition.mimTotalMin)} 起・${s.housing?.dormType === "on-campus" ? "🏠 " : "🏘️ "}${esc(s.housing?.hasDorm || "")}
                      </span>
                    </div>
                    <span class="btn-link">詳情 →</span>
                  </div>`
                  )
                  .join("")
              : `<div style="font-size:0.84rem;color:var(--text-muted);">此城市主要為其他名校之法國分校區。</div>`
          }
        </div>
      </div>

      ${
        branchSchools.length
          ? `
        <div style="margin-top:0.95rem;">
          <strong style="font-size:0.86rem;color:var(--text-muted);">📍 在此設有分校區 / 雙城軌的高商（${branchSchools.length} 所）</strong>
          <div style="font-size:0.84rem;color:var(--navy);margin-top:0.25rem;">
            ${branchSchools.map((s) => `#${s.sigemRank} ${esc(s.name)}`).join("、")}
          </div>
        </div>`
          : ""
      }

      <div style="margin-top:1.1rem;padding-top:0.9rem;border-top:1px solid var(--border);display:flex;gap:0.75rem;flex-wrap:wrap;">
        <button type="button" class="btn btn-outline btn-sm" id="filterByMapCityBtn">在上方高商列表篩選此城市</button>
      </div>
    `;

    panel.querySelectorAll(".city-school-pill").forEach((el) => {
      el.addEventListener("click", () => openSchoolModal(el.dataset.schoolId));
    });

    document.getElementById("filterByMapCityBtn").addEventListener("click", () => {
      state.city = city.id;
      document.getElementById("cityFilter").value = city.id;
      renderDirectory();
      document.getElementById("directory").scrollIntoView({ behavior: "smooth" });
    });
  }

  // MiM vs MBA Definition & Guides
  function renderDegreeGuide() {
    if (!data.degreeGuide) return;
    const introEl = document.getElementById("degreeIntroText");
    const cardsEl = document.getElementById("degreeCardsGrid");
    const tbodyEl = document.getElementById("degreeCompareBody");

    if (introEl) introEl.textContent = data.degreeGuide.intro;
    if (cardsEl) {
      cardsEl.innerHTML = data.degreeGuide.cards
        .map(
          (c) => `
          <article class="degree-card">
            <div>
              <span class="degree-code">${esc(c.code)}</span>
              <span class="degree-badge">${esc(c.badge)}</span>
            </div>
            <h3>${esc(c.title)}</h3>
            <p class="degree-def">${esc(c.definition)}</p>
            <ul class="degree-list">
              ${c.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
            </ul>
          </article>
        `
        )
        .join("");
    }
    if (tbodyEl) {
      tbodyEl.innerHTML = data.degreeGuide.comparisonRows
        .map(
          (r) => `
          <tr>
            <td><strong>${esc(r.label)}</strong></td>
            <td>${esc(r.mim)}</td>
            <td>${esc(r.mba)}</td>
            <td>${esc(r.msc)}</td>
          </tr>
        `
        )
        .join("");
    }
  }

  // Scholarships & Timeline
  function renderStaticGuides() {
    const schGrid = document.getElementById("scholarshipsGrid");
    schGrid.innerHTML = data.scholarshipsGuide
      .map(
        (item) => `
        <article class="scholarship-card">
          <span class="sch-cat">${esc(item.category)}</span>
          <h3>${esc(item.name)}</h3>
          <div class="sch-meta"><strong>主辦機構：</strong>${esc(item.organizer)}</div>
          <div class="sch-meta"><strong>補助內容：</strong>${esc(item.benefit)}</div>
          <div class="sch-meta"><strong>申請時程：</strong>${esc(item.timeline)}</div>
          <div class="sch-meta"><strong>申請資格：</strong>${esc(item.eligibility)}</div>
          <div class="sch-tip">💡 <strong>申請策略：</strong>${esc(item.tip)}</div>
        </article>
      `
      )
      .join("");

    const tlGrid = document.getElementById("timelineGrid");
    tlGrid.innerHTML = data.timeline
      .map(
        (step) => `
        <article class="timeline-card">
          <div class="timeline-period">${esc(step.period)}</div>
          <h3>${esc(step.title)}</h3>
          <p>${esc(step.desc)}</p>
        </article>
      `
      )
      .join("");

    const commonDocsEl = document.getElementById("commonDocsGrid");
    if (commonDocsEl && data.commonDocumentsGuide) {
      commonDocsEl.innerHTML = data.commonDocumentsGuide
        .map(
          (phase) => `
          <article class="common-doc-card">
            <div class="common-doc-head">
              <h4>${esc(phase.phase)}</h4>
              <span class="common-doc-badge">${esc(phase.badge)}</span>
            </div>
            <ul class="common-doc-list">
              ${phase.items.map((item) => `<li>${esc(item)}</li>`).join("")}
            </ul>
          </article>
        `
        )
        .join("");
    }
  }

  // Sync school-specific waiver options & alternance support hint
  function syncSchoolCalculatorOptions(schoolId) {
    const school = schoolById[schoolId];
    if (!school) return;

    const waiverSel = document.getElementById("calcWaiver");
    const customWrap = document.getElementById("calcCustomWaiverWrap");
    const altHint = document.getElementById("calcAlternanceHint");

    waiverSel.innerHTML = "";
    (school.waiverOptions || []).forEach((opt, idx) => {
      const optionEl = new Option(opt.label, String(idx));
      waiverSel.add(optionEl);
    });
    waiverSel.add(new Option("自訂總學費減免比例（%）", "custom"));

    // 預設選取第 2 個選項（常見早鳥/基礎減免）讓使用者直觀看到各校差異
    if ((school.waiverOptions || []).length > 1) {
      waiverSel.value = "1";
    } else {
      waiverSel.value = "0";
    }
    customWrap.classList.add("hidden");

    if (altHint) {
      altHint.textContent = school.alternanceSupported
        ? `✅ 該校支援度：${school.tuition.alternance}`
        : `⚠️ 該校實務提示：${school.tuition.alternance}`;
    }
  }

  // Fetch live EUR -> TWD exchange rate
  async function fetchLiveExchangeRate() {
    const rateInput = document.getElementById("calcRate");
    const statusEl = document.getElementById("fxStatus");
    if (!rateInput || !statusEl) return;

    statusEl.textContent = "正在取得當下即時歐元匯率…";

    const tryApis = [
      async () => {
        const res = await fetch("https://open.er-api.com/v6/latest/EUR");
        if (!res.ok) throw new Error("er-api error");
        const json = await res.json();
        if (!json?.rates?.TWD) throw new Error("missing TWD");
        return {
          rate: Number(json.rates.TWD),
          date: json.time_last_update_utc ? json.time_last_update_utc.slice(0, 16) : "今日",
          source: "ExchangeRate-API"
        };
      },
      async () => {
        const res = await fetch("https://api.frankfurter.app/latest?from=EUR&to=TWD");
        if (!res.ok) throw new Error("frankfurter error");
        const json = await res.json();
        if (!json?.rates?.TWD) throw new Error("missing TWD");
        return {
          rate: Number(json.rates.TWD),
          date: json.date || "今日",
          source: "Frankfurter (ECB)"
        };
      }
    ];

    for (const fetcher of tryApis) {
      try {
        const info = await fetcher();
        rateInput.value = info.rate.toFixed(2);
        statusEl.textContent = `🟢 已同步即時匯率：1 EUR = ${info.rate.toFixed(2)} TWD（${info.source}・${info.date}）`;
        renderCalculator();
        return;
      } catch (_err) {
        // try next source
      }
    }

    const fallback = data.meta.defaultEurToTwd || 35.75;
    rateInput.value = fallback.toFixed(2);
    statusEl.textContent = `🟡 無法連線至匯率伺服器，暫用最新參考匯率 1 EUR = ${fallback.toFixed(2)} TWD（可手動修改）`;
    renderCalculator();
  }

  // Budget Calculator
  function renderCalculator() {
    const schoolId = document.getElementById("calcSchool").value;
    const cityId = document.getElementById("calcCity").value;
    const lifestyle = document.getElementById("calcLifestyle").value;
    const waiverKey = document.getElementById("calcWaiver").value;
    const customWrap = document.getElementById("calcCustomWaiverWrap");
    const customPct = parseFloat(document.getElementById("calcCustomWaiver").value) || 0;
    const hasFranceEx = document.getElementById("calcFranceExcellence").checked;
    const hasAlternance = document.getElementById("calcAlternance").checked;
    const altPanel = document.getElementById("alternanceSalaryPanel");
    const altSalary = Math.max(0, parseFloat(document.getElementById("calcAlternanceSalary").value) || 0);
    const altMonths = Math.min(24, Math.max(0, parseFloat(document.getElementById("calcAlternanceMonths").value) || 0));
    const flightTwdEach = Math.max(0, parseFloat(document.getElementById("calcFlightTwd").value) || 0);
    const flightTrips = Math.max(0, parseInt(document.getElementById("calcFlightTrips").value, 10) || 0);
    const hasCaf = document.getElementById("calcCaf").checked;
    const cafPanel = document.getElementById("cafDetailPanel");
    const cafHint = document.getElementById("calcCafHint");
    const cafMonthly = Math.max(0, parseFloat(document.getElementById("calcCafMonthly").value) || 0);
    const cafMonths = Math.min(24, Math.max(0, parseFloat(document.getElementById("calcCafMonths").value) || 0));
    const rate = parseFloat(document.getElementById("calcRate").value) || data.meta.defaultEurToTwd;

    const school = schoolById[schoolId];
    const city = cityById[cityId];
    if (!school || !city) return;

    altPanel.classList.toggle("hidden", !hasAlternance);
    cafPanel.classList.toggle("hidden", !hasCaf);
    customWrap.classList.toggle("hidden", waiverKey !== "custom");

    if (cafHint) {
      cafHint.textContent =
        hasFranceEx || hasAlternance
          ? "✅ 您已勾選法國獎學金或學徒制工作合約，符合非歐盟學生 CAF 申請資格！"
          : "⚠️ 提醒：非歐盟學生須持法國政府獎學金或合法當地工作/學徒合約才具 CAF 資格；純自費無收入者僅作模擬參考。";
    }

    const baseTuition = Math.round((school.tuition.mimTotalMin + school.tuition.mimTotalMax) / 2);
    const alternanceTuitionSaved = hasAlternance ? baseTuition * 0.5 : 0;
    const remainingTuitionBeforeWaiver = Math.max(0, baseTuition - alternanceTuitionSaved);

    let waiverSaved = 0;
    let waiverLabel = "0%";
    if (waiverKey === "custom") {
      const clampedPct = Math.min(100, Math.max(0, customPct));
      waiverSaved = remainingTuitionBeforeWaiver * (clampedPct / 100);
      waiverLabel = `自訂 ${clampedPct}%`;
    } else {
      const opt = (school.waiverOptions || [])[Number(waiverKey)];
      if (opt) {
        if (opt.type === "fixed") {
          waiverSaved = Math.min(remainingTuitionBeforeWaiver, opt.value);
          waiverLabel = opt.value > 0 ? `校方定額 -${fmtEur(opt.value)}` : "€0";
        } else {
          waiverSaved = remainingTuitionBeforeWaiver * opt.value;
          waiverLabel = `${Math.round(opt.value * 100)}%`;
        }
      }
    }

    const netTuition = Math.max(0, remainingTuitionBeforeWaiver - waiverSaved);

    let monthlyLiving = Math.round((city.monthlyLivingMin + city.monthlyLivingMax) / 2);
    if (lifestyle === "frugal") monthlyLiving = city.monthlyLivingMin;
    if (lifestyle === "comfort") monthlyLiving = Math.round(city.monthlyLivingMax * 1.15);

    const living24m = monthlyLiving * 24;
    const cvecAndVisa = 210 + 180; // 兩年 CVEC 約 €210 + 簽證與行政預估 €180
    const flightTotalTwd = flightTwdEach * flightTrips;
    const flightTotalEur = flightTotalTwd / rate;
    const franceExAid = hasFranceEx ? 8600 : 0;
    const cafTotalAid = hasCaf ? cafMonthly * cafMonths : 0;
    const altSalaryTotal = hasAlternance ? altSalary * altMonths : 0;

    const totalBeforeSalary = Math.max(
      0,
      netTuition + living24m + cvecAndVisa + flightTotalEur - franceExAid - cafTotalAid
    );
    const netBalanceEur = totalBeforeSalary - altSalaryTotal;
    const totalOutPocketEur = Math.max(0, netBalanceEur);
    const totalTwd = totalOutPocketEur * rate;
    const surplusEur = netBalanceEur < 0 ? Math.abs(netBalanceEur) : 0;

    const out = document.getElementById("calcOutput");
    out.innerHTML = `
      <div class="calc-total-box">
        <div class="calc-total-label">
          預估 2 年（24 個月）淨自籌資金需求｜${esc(school.name)} × ${esc(city.name)}
        </div>
        <div class="calc-total-eur">
          ${surplusEur > 0 ? `€0 <span style="font-size:1rem;color:#86efac;">（預估淨盈餘 +${fmtEur(surplusEur)}）</span>` : fmtEur(totalOutPocketEur)}
        </div>
        <div class="calc-total-twd">
          ${
            surplusEur > 0
              ? `約合新台幣盈餘 +${fmtTwd(surplusEur * rate)}（以 1 EUR = ${rate.toFixed(2)} TWD 估算）`
              : `約合新台幣 ${fmtTwd(totalTwd)}（以 1 EUR = ${rate.toFixed(2)} TWD 估算）`
          }
        </div>
      </div>

      <div class="calc-breakdown">
        <div class="breakdown-row">
          <span>2 年 MiM 原始學費參考均值</span>
          <strong>${fmtEur(baseTuition)}</strong>
        </div>
        ${
          hasAlternance
            ? `<div class="breakdown-row discount">
                <span>第 2 年學徒制 Alternance 企業負擔學費（50%）</span>
                <strong>- ${fmtEur(alternanceTuitionSaved)}</strong>
              </div>`
            : ""
        }
        ${
          waiverSaved > 0
            ? `<div class="breakdown-row discount">
                <span>該校獎學金／早鳥減免（${esc(waiverLabel)}）</span>
                <strong>- ${fmtEur(waiverSaved)}</strong>
              </div>`
            : ""
        }
        <div class="breakdown-row">
          <span>實付學費小計</span>
          <strong>${fmtEur(netTuition)}</strong>
        </div>
        <div class="breakdown-row">
          <span>24 個月生活費（約 ${fmtEur(monthlyLiving)}/月 × 24）</span>
          <strong>${fmtEur(living24m)}</strong>
        </div>
        <div class="breakdown-row">
          <span>台北 ↔ 法國來回機票（${flightTrips} 趟 × ${fmtTwd(flightTwdEach)}）</span>
          <strong>${fmtEur(flightTotalEur)}</strong>
        </div>
        <div class="breakdown-row">
          <span>兩年 CVEC 學生生活稅與行政雜支估計</span>
          <strong>${fmtEur(cvecAndVisa)}</strong>
        </div>
        ${
          hasCaf
            ? `<div class="breakdown-row discount">
                <span>法國 CAF 房屋補助（${fmtEur(cafMonthly)}/月 × ${cafMonths} 個月）</span>
                <strong>- ${fmtEur(cafTotalAid)}</strong>
              </div>`
            : ""
        }
        ${
          hasFranceEx
            ? `<div class="breakdown-row discount">
                <span>France Excellence 留法精英生活津貼（10 個月）</span>
                <strong>- ${fmtEur(franceExAid)}</strong>
              </div>`
            : ""
        }
        ${
          hasAlternance
            ? `<div class="breakdown-row discount">
                <span>學徒制預估薪資收入（${fmtEur(altSalary)}/月 × ${altMonths} 個月）</span>
                <strong>- ${fmtEur(altSalaryTotal)}</strong>
              </div>`
            : ""
        }
      </div>

      <p style="margin:0.9rem 0 0;font-size:0.8rem;color:var(--text-muted);">
        註：法國 2026 年底法定最低薪資 SMIC 稅前為 €1,897.35/月（一般全職稅後約 €1,500/月）；學徒制依年齡保障 53%–100% SMIC 且享部分社會稅減免。未啟用學徒制時，多數高商生仍會進行 6–12 個月帶薪實習（€600–€1,500+/月），實際現金負擔可再降低。
      </p>
    `;
  }

  function resetFilters() {
    state.search = "";
    state.tier = "all";
    state.city = "all";
    state.gmat = "all";
    state.route = "all";
    state.dorm = "all";
    state.maxTuition = 60000;
    state.sort = "rank";

    document.getElementById("searchInput").value = "";
    document.getElementById("tierFilter").value = "all";
    document.getElementById("cityFilter").value = "all";
    document.getElementById("gmatFilter").value = "all";
    document.getElementById("routeFilter").value = "all";
    document.getElementById("dormFilter").value = "all";
    document.getElementById("tuitionRange").value = 60000;
    document.getElementById("tuitionRangeVal").textContent = "€60,000（不限）";
    document.getElementById("sortSelect").value = "rank";

    renderDirectory();
  }

  // Event Listeners
  function bindEvents() {
    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderDirectory();
    });
    document.getElementById("tierFilter").addEventListener("change", (e) => {
      state.tier = e.target.value;
      renderDirectory();
    });
    document.getElementById("cityFilter").addEventListener("change", (e) => {
      state.city = e.target.value;
      renderDirectory();
    });
    document.getElementById("gmatFilter").addEventListener("change", (e) => {
      state.gmat = e.target.value;
      renderDirectory();
    });
    document.getElementById("routeFilter").addEventListener("change", (e) => {
      state.route = e.target.value;
      renderDirectory();
    });
    document.getElementById("dormFilter").addEventListener("change", (e) => {
      state.dorm = e.target.value;
      renderDirectory();
    });
    document.getElementById("tuitionRange").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      state.maxTuition = val;
      document.getElementById("tuitionRangeVal").textContent =
        val >= 60000 ? "€60,000（不限）" : fmtEur(val);
      renderDirectory();
    });
    document.getElementById("sortSelect").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderDirectory();
    });
    document.getElementById("resetFiltersBtn").addEventListener("click", resetFilters);

    // View switch
    document.getElementById("viewCardsBtn").addEventListener("click", () => {
      state.view = "cards";
      document.getElementById("viewCardsBtn").classList.add("active");
      document.getElementById("viewTableBtn").classList.remove("active");
      renderDirectory();
    });
    document.getElementById("viewTableBtn").addEventListener("click", () => {
      state.view = "table";
      document.getElementById("viewTableBtn").classList.add("active");
      document.getElementById("viewCardsBtn").classList.remove("active");
      renderDirectory();
    });

    // Map mode switch
    const geoBtn = document.getElementById("mapGeoBtn");
    const svgBtn = document.getElementById("mapSvgBtn");
    const geoBox = document.getElementById("geoMapContainer");
    const svgBox = document.getElementById("svgMapContainer");
    geoBtn.addEventListener("click", () => {
      if (typeof window.L === "undefined") {
        alert("目前無法載入 OpenStreetMap 線上圖磚，請使用手繪全法精細向量地圖。");
        return;
      }
      state.mapMode = "geo";
      geoBtn.classList.add("active");
      svgBtn.classList.remove("active");
      geoBox.classList.remove("hidden");
      svgBox.classList.add("hidden");
      initGeoMap();
      if (leafletMap) setTimeout(() => leafletMap.invalidateSize(), 60);
    });
    svgBtn.addEventListener("click", () => {
      state.mapMode = "svg";
      svgBtn.classList.add("active");
      geoBtn.classList.remove("active");
      svgBox.classList.remove("hidden");
      geoBox.classList.add("hidden");
    });

    // Compare Bar
    document.getElementById("clearCompareBtn").addEventListener("click", () => {
      state.compareIds = [];
      renderCompareBar();
      syncCheckboxes();
    });
    document.getElementById("openCompareBtn").addEventListener("click", openCompareModal);

    // Modals close
    const schoolModal = document.getElementById("schoolModal");
    const compareModal = document.getElementById("compareModal");
    document.getElementById("closeSchoolModal").addEventListener("click", () => schoolModal.classList.add("hidden"));
    document.getElementById("closeCompareModal").addEventListener("click", () => compareModal.classList.add("hidden"));
    [schoolModal, compareModal].forEach((m) => {
      m.addEventListener("click", (e) => {
        if (e.target === m) m.classList.add("hidden");
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        schoolModal.classList.add("hidden");
        compareModal.classList.add("hidden");
      }
    });

    // Calculator bindings
    document.getElementById("calcSchool").addEventListener("change", (e) => {
      const s = schoolById[e.target.value];
      if (s) document.getElementById("calcCity").value = s.primaryCityId;
      syncSchoolCalculatorOptions(e.target.value);
      renderCalculator();
    });
    [
      "calcCity",
      "calcLifestyle",
      "calcWaiver",
      "calcCustomWaiver",
      "calcFranceExcellence",
      "calcAlternance",
      "calcAlternanceSalary",
      "calcAlternanceMonths",
      "calcFlightTwd",
      "calcFlightTrips",
      "calcCaf",
      "calcCafMonthly",
      "calcCafMonths",
      "calcRate"
    ].forEach((id) => {
      document.getElementById(id).addEventListener("input", renderCalculator);
      document.getElementById(id).addEventListener("change", renderCalculator);
    });

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("calcAlternanceSalary").value = btn.dataset.salary;
        renderCalculator();
      });
    });

    document.getElementById("calcAlternanceSalary").addEventListener("input", () => {
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    });

    document.querySelectorAll(".flight-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".flight-preset-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("calcFlightTwd").value = btn.dataset.flight;
        renderCalculator();
      });
    });

    document.getElementById("calcFlightTwd").addEventListener("input", () => {
      document.querySelectorAll(".flight-preset-btn").forEach((b) => b.classList.remove("active"));
    });

    document.getElementById("refreshFxBtn").addEventListener("click", fetchLiveExchangeRate);

    // Mobile Nav Toggle
    const navToggle = document.getElementById("navToggle");
    const mainNav = document.querySelector(".main-nav");
    navToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Boot
  initSelectors();
  syncSchoolCalculatorOptions("hec");
  bindEvents();
  renderDegreeGuide();
  renderDirectory();
  renderMap();
  renderCityDetail();
  renderStaticGuides();
  renderCalculator();
  fetchLiveExchangeRate();
})();
