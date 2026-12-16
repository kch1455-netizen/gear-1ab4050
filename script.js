/* 기어랩4050 (GearLab 4050) — small progressive enhancements.
   The site works without JavaScript; calculators and checklists are extras. */
(function () {
  "use strict";

  /* ---------------------------------------------------- Mobile navigation -- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setNav(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target && event.target.closest && event.target.closest("a")) {
        setNav(false);
      }
    });

    document.addEventListener("click", function (event) {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setNav(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setNav(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------- Header scroll shadow -- */
  var header = document.querySelector(".site-header");
  if (header) {
    var updateHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* --------------------------------------------- Table of contents tracker -- */
  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll('.toc a[href^="#"]')
  );

  if (tocLinks.length && "IntersectionObserver" in window) {
    var linkById = {};
    var headings = [];

    tocLinks.forEach(function (link) {
      var id = decodeURIComponent(link.getAttribute("href").slice(1));
      var heading = document.getElementById(id);
      if (heading) {
        linkById[id] = link;
        headings.push(heading);
      }
    });

    var setActive = function (id) {
      tocLinks.forEach(function (link) {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      });
      var active = linkById[id];
      if (active) {
        active.classList.add("is-active");
        active.setAttribute("aria-current", "location");
      }
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-92px 0px -68% 0px", threshold: 0 }
    );

    headings.forEach(function (heading) {
      observer.observe(heading);
    });
  }

  /* --------------------------------------------- Checklist localStorage -- */
  var boxes = Array.prototype.slice.call(
    document.querySelectorAll(".checklist-box")
  );

  if (boxes.length) {
    var storageKey =
      "gearlab4050:checklist:" +
      (document.body.getAttribute("data-page") || window.location.pathname);
    var saved = {};

    try {
      saved = JSON.parse(window.localStorage.getItem(storageKey) || "{}") || {};
    } catch (error) {
      saved = {};
    }

    boxes.forEach(function (box) {
      var key = box.getAttribute("data-key") || String(boxes.indexOf(box));
      if (saved[key]) box.checked = true;

      box.addEventListener("change", function () {
        saved[key] = box.checked;
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(saved));
        } catch (error) {
          /* Storage can be full or blocked — the checklist still works. */
        }
      });
    });
  }

  /* ----------------------------------------------------- Copy template text -- */
  var copyButtons = Array.prototype.slice.call(
    document.querySelectorAll(".copy-btn")
  );

  copyButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var box = button.closest(".template-box");
      var quote = box ? box.querySelector("blockquote") : null;
      if (!quote) return;

      var text = quote.innerText.trim();
      var original = button.textContent;

      var done = function (ok) {
        button.textContent = ok ? "복사됨!" : "Ctrl+C로 복사";
        window.setTimeout(function () {
          button.textContent = original;
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            done(true);
          },
          function () {
            done(false);
          }
        );
      } else {
        var range = document.createRange();
        range.selectNodeContents(quote);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        var ok = false;
        try {
          ok = document.execCommand("copy");
        } catch (error) {
          ok = false;
        }
        done(ok);
      }
    });
  });

  /* ------------------------------------------------------------ Calculators -- */
  function numberValue(el, fallback) {
    var value = parseFloat(String(el.value).replace(/,/g, ""));
    return isFinite(value) ? value : fallback;
  }

  function formatWon(value) {
    return Math.round(value).toLocaleString("ko-KR") + "원";
  }

  /* Filter cost: 1년 필터비 = 세트가 × 12 ÷ 교체 주기(개월) */
  var filterCalc = document.querySelector('[data-calc="filter"]');
  if (filterCalc) {
    var fPreset = filterCalc.querySelector("[data-filter-preset]");
    var fPrice = filterCalc.querySelector("[data-filter-price]");
    var fCycle = filterCalc.querySelector("[data-filter-cycle]");
    var fOut = filterCalc.querySelector("[data-filter-out]");
    var fNote = filterCalc.querySelector("[data-filter-note]");

    var presets = {
      lg-genuine: { price: 89000, cycle: 12, name: "LG 퓨리케어 360 정품 PFSAJC01" },
      lg-filtermoa: { price: 32000, cycle: 12, name: "LG용 호환 필터모아 (6~12개월 → 12개월 기준)" },
      samsung-genuine: { price: 79000, cycle: 12, name: "삼성 큐브 정품 CFX-H170D" },
      samsung-daemyung: { price: 34900, cycle: 12, name: "삼성용 호환 대명필터" },
      winix-genuine: { price: 59000, cycle: 12, name: "위닉스 제로4.0 정품 CAF-P0S3" },
      winix-major: { price: 28500, cycle: 12, name: "위닉스용 호환 메이저필터" },
      xiaomi-genuine: { price: 42800, cycle: 12, name: "샤오미 미에어 정품 M8R-FLH" },
      custom: null
    };

    var runFilterCalc = function () {
      var price = numberValue(fPrice, 0);
      var cycle = numberValue(fCycle, 12);
      if (cycle <= 0) cycle = 12;
      var perYear = price * (12 / cycle);
      fOut.innerHTML =
        "1년 필터비 <strong>" + formatWon(perYear) + "</strong> · 3년 누적 " +
        formatWon(perYear * 3) + " (연 " + (12 / cycle).toFixed(1) + "세트 교체 기준)";
      if (fNote) {
        var key = fPreset ? fPreset.value : "";
        fNote.textContent = presets[key]
          ? presets[key].name + " — 세트가와 교체 주기는 2026년 소비자원 시험·제조사 안내 기준이며, 실제 구입가는 달라질 수 있습니다."
          : "직접 입력한 값으로 계산한 참고치입니다. 배송비·할인은 제외했습니다.";
      }
    };

    if (fPreset) {
      fPreset.addEventListener("change", function () {
        var preset = presets[fPreset.value];
        if (preset) {
          fPrice.value = preset.price;
          fCycle.value = preset.cycle;
        }
        runFilterCalc();
      });
    }

    [fPrice, fCycle].forEach(function (el) {
      if (el) el.addEventListener("input", runFilterCalc);
    });

    runFilterCalc();
  }

  /* Dust bag cost: 1년 = 개당 가격 × (12 ÷ 교체 주기) */
  var bagCalc = document.querySelector('[data-calc="dustbag"]');
  if (bagCalc) {
    var bPreset = bagCalc.querySelector("[data-bag-preset]");
    var bPrice = bagCalc.querySelector("[data-bag-price]");
    var bCycle = bagCalc.querySelector("[data-bag-cycle]");
    var bOut = bagCalc.querySelector("[data-bag-out]");
    var bNote = bagCalc.querySelector("[data-bag-note]");

    var bagPresets = {
      "lg-1": { price: 7967, cycle: 1, name: "LG 로보킹 AI 올인원 — 개당 7,967원, 1개월 주기" },
      "lg-2": { price: 7967, cycle: 2, name: "LG 로보킹 AI 올인원 — 개당 7,967원, 2개월 주기" },
      "samsung-3": { price: 3980, cycle: 3, name: "삼성 비스포크 AI 스팀 — 개당 3,980원, 3개월 주기" },
      "samsung-1": { price: 3980, cycle: 1, name: "삼성 비스포크 AI 스팀 — 개당 3,980원, 여름철 1개월 주기" },
      "roborock-7w": { price: 4988, cycle: 1.61, name: "로보락 S10 MaxV Ultra — 개당 4,988원, 7주(약 1.6개월) 주기" },
      "dreame-75d": { price: 5000, cycle: 2.5, name: "드리미 L10s Ultra Gen2 — 개당 5,000원, 75일(약 2.5개월) 주기" },
      "dreame-4": { price: 5000, cycle: 4, name: "드리미 L10s Ultra Gen2 — 개당 5,000원, 4개월 주기" },
      custom: null
    };

    var runBagCalc = function () {
      var price = numberValue(bPrice, 0);
      var cycle = numberValue(bCycle, 1);
      if (cycle <= 0) cycle = 1;
      var perYear = price * (12 / cycle);
      bOut.innerHTML =
        "1년 더스트백값 <strong>" + formatWon(perYear) + "</strong> · 3년 " +
        formatWon(perYear * 3) + " (연 " + (12 / cycle).toFixed(1) + "개 교체 기준)";
      if (bNote) {
        var key = bPreset ? bPreset.value : "";
        bNote.textContent = bagPresets[key]
          ? bagPresets[key].name + " — 공개 가격·공식 안내 주기 기준의 참고치이며, 실제 지출은 집 먼지 양과 사용 빈도에 따라 달라집니다."
          : "직접 입력한 값으로 계산한 참고치입니다. 배송비·할인은 제외했습니다.";
      }
    };

    if (bPreset) {
      bPreset.addEventListener("change", function () {
        var preset = bagPresets[bPreset.value];
        if (preset) {
          bPrice.value = preset.price;
          bCycle.value = preset.cycle;
        }
        runBagCalc();
      });
    }

    [bPrice, bCycle].forEach(function (el) {
      if (el) el.addEventListener("input", runBagCalc);
    });

    runBagCalc();
  }
})();
