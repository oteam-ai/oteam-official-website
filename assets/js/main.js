/* oteam official website — interactions + bilingual switch */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  root.classList.add('js');

  /* ======================================================================
     i18n
     ====================================================================== */
  var EN = window.OTEAM_EN || { text: {}, aria: {}, meta: {}, ui: { zh: {}, en: {} } };
  var LANG_KEY = 'oteam_lang';
  var currentLang = 'zh';
  var textRecords = [];
  var ariaRecords = [];
  var metaOriginals = {};
  var copyStates = new WeakMap();

  var langButtons = Array.prototype.slice.call(doc.querySelectorAll('[data-lang]'));
  var copyButtons = doc.querySelectorAll('[data-copy-target]');
  var marqueeButton = doc.querySelector('.marquee-toggle');
  var marqueeTrack = doc.getElementById('provider-track');
  var toggle = doc.querySelector('.nav-toggle');
  var menu = doc.getElementById('mobile-menu');
  var backdrop = doc.getElementById('menu-backdrop');

  function normalize(value) {
    return value.replace(/\s+/g, ' ').trim();
  }

  function preserveWhitespace(original, translated) {
    var leading = original.match(/^\s*/)[0];
    var trailing = original.match(/\s*$/)[0];
    return leading + translated + trailing;
  }

  function uiLabel(key) {
    var table = EN.ui && EN.ui[currentLang];
    return table && table[key] ? table[key] : key;
  }

  function collectTextRecords() {
    if (!doc.createTreeWalker || !window.NodeFilter) return;
    var walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentNode;
        if (!parent) return NodeFilter.FILTER_REJECT;
        var tag = parent.nodeName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.closest && parent.closest('.lang-switch')) return NodeFilter.FILTER_REJECT;
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      textRecords.push({ node: node, original: node.nodeValue, key: normalize(node.nodeValue) });
    }
  }

  function collectAriaRecords() {
    Array.prototype.forEach.call(doc.querySelectorAll('[aria-label]'), function (el) {
      if (el.closest && el.closest('.lang-switch')) return;
      var value = el.getAttribute('aria-label');
      if (value && /[\u3400-\u9fff]/.test(value)) {
        ariaRecords.push({ el: el, original: value });
      }
    });
  }

  function readAttr(selector, attr) {
    var el = doc.querySelector(selector);
    return el ? el.getAttribute(attr) || '' : '';
  }

  function captureMeta() {
    var jsonLd = doc.querySelector('script[type="application/ld+json"]');
    metaOriginals = {
      title: doc.title,
      description: readAttr('meta[name="description"]', 'content'),
      ogTitle: readAttr('meta[property="og:title"]', 'content'),
      ogDescription: readAttr('meta[property="og:description"]', 'content'),
      ogImage: readAttr('meta[property="og:image"]', 'content'),
      ogImageAlt: readAttr('meta[property="og:image:alt"]', 'content'),
      ogLocale: readAttr('meta[property="og:locale"]', 'content'),
      ogUrl: readAttr('meta[property="og:url"]', 'content'),
      canonical: readAttr('link[rel="canonical"]', 'href'),
      twitterTitle: readAttr('meta[name="twitter:title"]', 'content'),
      twitterDescription: readAttr('meta[name="twitter:description"]', 'content'),
      twitterImage: readAttr('meta[name="twitter:image"]', 'content'),
      twitterImageAlt: readAttr('meta[name="twitter:image:alt"]', 'content'),
      jsonLd: jsonLd ? jsonLd.textContent : ''
    };
  }

  function setAttr(selector, attr, value) {
    var el = doc.querySelector(selector);
    if (el && typeof value === 'string') el.setAttribute(attr, value);
  }

  function applyMeta(lang) {
    var jsonLd = doc.querySelector('script[type="application/ld+json"]');

    if (lang === 'en') {
      var m = EN.meta || {};
      doc.title = m.title;
      setAttr('meta[name="description"]', 'content', m.description);
      setAttr('meta[property="og:title"]', 'content', m.ogTitle);
      setAttr('meta[property="og:description"]', 'content', m.ogDescription);
      setAttr('meta[property="og:image"]', 'content', m.ogImage);
      setAttr('meta[property="og:image:alt"]', 'content', m.ogImageAlt);
      setAttr('meta[property="og:locale"]', 'content', m.ogLocale);
      setAttr('meta[property="og:url"]', 'content', m.ogUrl);
      setAttr('link[rel="canonical"]', 'href', m.canonical);
      setAttr('meta[name="twitter:title"]', 'content', m.twitterTitle);
      setAttr('meta[name="twitter:description"]', 'content', m.twitterDescription);
      setAttr('meta[name="twitter:image"]', 'content', m.twitterImage);
      setAttr('meta[name="twitter:image:alt"]', 'content', m.twitterImageAlt);

      if (jsonLd && metaOriginals.jsonLd) {
        try {
          var data = JSON.parse(metaOriginals.jsonLd);
          data.description = m.jsonLdDescription;
          data.inLanguage = 'en';
          data.featureList = m.jsonLdFeatures;
          jsonLd.textContent = JSON.stringify(data, null, 2);
        } catch (error) { /* leave the original structured data in place */ }
      }
    } else {
      doc.title = metaOriginals.title;
      setAttr('meta[name="description"]', 'content', metaOriginals.description);
      setAttr('meta[property="og:title"]', 'content', metaOriginals.ogTitle);
      setAttr('meta[property="og:description"]', 'content', metaOriginals.ogDescription);
      setAttr('meta[property="og:image"]', 'content', metaOriginals.ogImage);
      setAttr('meta[property="og:image:alt"]', 'content', metaOriginals.ogImageAlt);
      setAttr('meta[property="og:locale"]', 'content', metaOriginals.ogLocale);
      setAttr('meta[property="og:url"]', 'content', metaOriginals.ogUrl);
      setAttr('link[rel="canonical"]', 'href', metaOriginals.canonical);
      setAttr('meta[name="twitter:title"]', 'content', metaOriginals.twitterTitle);
      setAttr('meta[name="twitter:description"]', 'content', metaOriginals.twitterDescription);
      setAttr('meta[name="twitter:image"]', 'content', metaOriginals.twitterImage);
      setAttr('meta[name="twitter:image:alt"]', 'content', metaOriginals.twitterImageAlt);
      if (jsonLd && metaOriginals.jsonLd) jsonLd.textContent = metaOriginals.jsonLd;
    }
  }

  function updateUrl(lang) {
    try {
      var url = new URL(window.location.href);
      if (lang === 'en') url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      var next = url.pathname + url.search + url.hash;
      var current = window.location.pathname + window.location.search + window.location.hash;
      if (next !== current) window.history.replaceState(null, '', next);
    } catch (error) { /* file:// or restricted history */ }
  }

  function syncLangButtons() {
    langButtons.forEach(function (button) {
      var active = button.getAttribute('data-lang') === currentLang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function syncCopyButton() {
    Array.prototype.forEach.call(copyButtons, function (button) {
      var copiedNow = copyStates.get(button) === true;
      var kind = button.getAttribute('data-copy-kind') === 'install' ? 'Install' : '';
      var label = button.querySelector('span');
      if (label) label.textContent = copiedNow ? uiLabel('copied') : uiLabel('copy');
      button.setAttribute('aria-label', copiedNow ? uiLabel('copied' + kind + 'Aria') : uiLabel('copy' + kind + 'Aria'));
      button.classList.toggle('is-copied', copiedNow);
    });
  }

  function syncPauseButton() {
    if (!marqueeButton) return;
    var paused = marqueeTrack && marqueeTrack.classList.contains('is-paused');
    marqueeButton.setAttribute('aria-pressed', String(!!paused));
    var label = marqueeButton.querySelector('span');
    if (label) label.textContent = paused ? uiLabel('play') : uiLabel('pause');
  }

  function syncMenuLabel() {
    if (!toggle) return;
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-label', open ? uiLabel('menuClose') : uiLabel('menuOpen'));
  }

  function syncDynamicLabels() {
    syncCopyButton();
    syncPauseButton();
    syncMenuLabel();
  }

  function applyLanguage(lang, initial) {
    currentLang = lang === 'en' ? 'en' : 'zh';

    if (currentLang === 'en') {
      textRecords.forEach(function (record) {
        var translated = EN.text[record.key];
        if (typeof translated === 'string') {
          record.node.nodeValue = preserveWhitespace(record.original, translated);
        }
      });
      ariaRecords.forEach(function (record) {
        var translated = EN.aria[record.original];
        if (typeof translated === 'string') record.el.setAttribute('aria-label', translated);
      });
      applyMeta('en');
    } else {
      textRecords.forEach(function (record) {
        record.node.nodeValue = record.original;
      });
      ariaRecords.forEach(function (record) {
        record.el.setAttribute('aria-label', record.original);
      });
      applyMeta('zh');
    }

    root.lang = currentLang === 'en' ? 'en' : 'zh-CN';
    syncLangButtons();
    syncDynamicLabels();

    var stageEl = doc.querySelector('.console__stage');
    if (stageEl) {
      stageEl.style.height = '';
      stageEl.classList.remove('is-resizing');
    }

    try { window.localStorage.setItem(LANG_KEY, currentLang); } catch (error) { /* private mode */ }
    updateUrl(currentLang);

    root.classList.remove('i18n-loading');
    root.classList.add('i18n-ready');

    doc.dispatchEvent(new CustomEvent('oteam:langchange', { detail: { lang: currentLang } }));
  }

  function resolveInitialLang() {
    var queryLang = null;
    try { queryLang = new URLSearchParams(window.location.search).get('lang'); } catch (error) { /* ignore */ }
    if (queryLang === 'en' || queryLang === 'zh') return queryLang;
    try {
      var storedLang = window.localStorage.getItem(LANG_KEY);
      if (storedLang === 'en' || storedLang === 'zh') return storedLang;
    } catch (error) { /* ignore */ }
    return 'zh';
  }

  collectTextRecords();
  collectAriaRecords();
  captureMeta();

  langButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      applyLanguage(button.getAttribute('data-lang'), false);
    });
  });

  applyLanguage(resolveInitialLang(), true);

  /* ---------- sticky header ---------- */
  var header = doc.querySelector('.site-header');
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    syncMenuLabel();
    menu.hidden = !open;
    menu.classList.toggle('is-open', open);
    if (backdrop) backdrop.hidden = !open;
    doc.body.classList.toggle('menu-open', open);
    doc.body.style.overflow = open ? 'hidden' : '';
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setMenu(false);
        toggle.focus();
      });
    }
    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && toggle.getAttribute('aria-expanded') === 'true') setMenu(false);
    });
  }

  /* ---------- provider marquee pause ---------- */
  if (marqueeButton && marqueeTrack) {
    marqueeButton.addEventListener('click', function () {
      marqueeTrack.classList.toggle('is-paused');
      syncPauseButton();
    });
  }

  /* ---------- capability tabs ---------- */
  var tabRoot = doc.querySelector('[data-tabs]');
  if (tabRoot) {
    var tabs = Array.prototype.slice.call(tabRoot.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(tabRoot.querySelectorAll('[role="tabpanel"]'));
    var stage = tabRoot.querySelector('.console__stage');
    var rail = tabRoot.querySelector('.console__rail');

    var railMinHeight = function () {
      if (!rail) return 0;
      var style = window.getComputedStyle(rail);
      var height = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      var children = Array.prototype.slice.call(rail.children);
      children.forEach(function (child) { height += child.offsetHeight; });
      height += Math.max(0, children.length - 1) * (parseFloat(style.rowGap) || 0);
      return height;
    };

    var activate = function (tab, moveFocus) {
      var animate = stage && window.innerWidth > 980 && !reduceMotion;
      var targetPanel = null;

      if (animate) {
        stage.style.height = stage.offsetHeight + 'px';
        stage.classList.add('is-resizing');
        void stage.offsetHeight;
      }

      tabs.forEach(function (item) {
        var selected = item === tab;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      panels.forEach(function (panel) {
        var selected = panel.id === tab.getAttribute('aria-controls');
        panel.hidden = !selected;
        panel.classList.toggle('is-active', selected);
        if (selected) targetPanel = panel;
      });

      if (animate && targetPanel) {
        var style = window.getComputedStyle(stage);
        var target = Math.max(
          targetPanel.offsetHeight + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom),
          railMinHeight()
        );
        window.requestAnimationFrame(function () {
          stage.style.height = target + 'px';
        });
        var onEnd = function (event) {
          if (event.propertyName !== 'height' || event.target !== stage) return;
          stage.removeEventListener('transitionend', onEnd);
          stage.style.height = '';
          stage.classList.remove('is-resizing');
        };
        stage.addEventListener('transitionend', onEnd);
        window.setTimeout(function () {
          if (!stage.classList.contains('is-resizing')) return;
          stage.style.height = '';
          stage.classList.remove('is-resizing');
        }, 600);
      }

      if (moveFocus) tab.focus();
    };

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { activate(tab, false); });
    });

    tabRoot.querySelector('[role="tablist"]').addEventListener('keydown', function (event) {
      var index = tabs.indexOf(doc.activeElement);
      if (index === -1) return;
      var next = null;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      event.preventDefault();
      activate(tabs[next], true);
    });

    window.addEventListener('resize', function () {
      if (stage) {
        stage.style.height = '';
        stage.classList.remove('is-resizing');
      }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealItems = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-in'); });
  }

  /* ---------- hero orbit parallax ---------- */
  var orbit = doc.querySelector('[data-parallax]');
  var hero = doc.querySelector('.hero');
  if (orbit && hero && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    var frame = null;
    hero.addEventListener('mousemove', function (event) {
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        frame = null;
        var rect = hero.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        orbit.style.transform = 'translate3d(' + (x * 9).toFixed(2) + 'px,' + (y * 9).toFixed(2) + 'px,0)';
      });
    });
    hero.addEventListener('mouseleave', function () {
      orbit.style.transform = '';
    });
  }

  /* ---------- copy deploy commands ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var area = doc.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    doc.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = doc.execCommand('copy'); } catch (error) { ok = false; }
    doc.body.removeChild(area);
    return ok;
  }

  Array.prototype.forEach.call(copyButtons, function (button) {
    var timer = null;
    button.addEventListener('click', function () {
      var target = doc.getElementById(button.getAttribute('data-copy-target'));
      if (!target) return;
      var text = target.innerText.split('\n').filter(function (line) {
        return line.trim() && line.indexOf('▲') !== 0;
      }).map(function (line) {
        return line.replace(/^\$ /, '');
      }).join('\n');

      copyText(text).then(function (ok) {
        if (!ok) return;
        copyStates.set(button, true);
        syncCopyButton();
        if (timer) window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          copyStates.set(button, false);
          syncCopyButton();
        }, 1800);
      });
    });
  });

  /* ---------- keep future years honest ---------- */
  var year = doc.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
