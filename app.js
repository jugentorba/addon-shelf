(function () {
  'use strict';

  var ADDONS = window.NUVIO_ADDONS || [];
  var CATEGORIES = window.ADDON_CATEGORIES || [{ id: 'all', label: 'All' }];
  var TYPES = window.ADDON_TYPES || [{ id: 'any', label: 'Any' }];
  var PROVIDES = window.ADDON_PROVIDES || [{ id: 'any', label: 'Any' }];
  var SETUP = window.ADDON_SETUP || [{ id: 'any', label: 'Any' }];

  var state = {
    category: 'all',
    query: '',
    onlineOnly: false,
    prefs: { type: 'any', provides: 'any', setup: 'any' },
    status: {} // id -> { state: 'checking'|'online'|'offline', ms?, error? }
  };

  var listEl = document.getElementById('list');
  var emptyEl = document.getElementById('empty');
  var chipsEl = document.getElementById('chips');
  var searchEl = document.getElementById('search');
  var onlineOnlyEl = document.getElementById('onlineOnly');
  var recheckEl = document.getElementById('recheck');
  var statsEl = document.getElementById('stats');
  var toastEl = document.getElementById('toast');
  var countEl = document.getElementById('count');
  var clearEl = document.getElementById('clear');
  var toastTimer = null;

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function labelOf(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i].label;
    }
    return id;
  }

  function categoryLabel(id) { return labelOf(CATEGORIES, id); }
  function typeLabel(id) { return labelOf(TYPES, id); }
  function providesLabel(id) { return labelOf(PROVIDES, id); }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function getStatus(addon) {
    return state.status[addon.id] || { state: 'checking' };
  }

  function setupKind(addon) {
    return addon.configureUrl ? 'configurable' : 'ready';
  }

  function hasActivePrefs() {
    return state.prefs.type !== 'any' || state.prefs.provides !== 'any' || state.prefs.setup !== 'any';
  }

  function hasAnyFilter() {
    return state.category !== 'all' || state.query.trim() !== '' || state.onlineOnly || hasActivePrefs();
  }

  function matches(addon) {
    if (state.category !== 'all' && addon.category !== state.category) return false;
    if (state.prefs.type !== 'any' && (addon.types || []).indexOf(state.prefs.type) === -1) return false;
    if (state.prefs.provides !== 'any' && (addon.provides || []).indexOf(state.prefs.provides) === -1) return false;
    if (state.prefs.setup !== 'any' && setupKind(addon) !== state.prefs.setup) return false;

    var status = getStatus(addon);
    if (state.onlineOnly && status.state !== 'online' && status.state !== 'checking') return false;

    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    var haystack = [
      addon.name,
      addon.description,
      addon.note || '',
      categoryLabel(addon.category),
      (addon.tags || []).join(' '),
      (addon.types || []).map(typeLabel).join(' '),
      (addon.provides || []).map(providesLabel).join(' ')
    ].join(' ').toLowerCase();
    return haystack.indexOf(q) !== -1;
  }

  function statusMarkup(status) {
    if (status.state === 'online') {
      return '<span class="status" data-state="online"><span class="dot"></span>Online' +
        (status.ms != null ? ' · ' + esc(status.ms) + ' ms' : '') + '</span>';
    }
    if (status.state === 'unverified') {
      return '<span class="status" data-state="unverified" title="' + esc(status.error || 'The addon server does not allow browser checks. It still works in Nuvio.') + '"><span class="dot"></span>Can\'t verify here</span>';
    }
    if (status.state === 'offline') {
      return '<span class="status" data-state="offline" title="' + esc(status.error || 'Unreachable') + '"><span class="dot"></span>Unreachable here</span>';
    }
    return '<span class="status" data-state="checking"><span class="dot"></span>Checking…</span>';
  }

  function cardMarkup(addon) {
    var status = getStatus(addon);
    var tags = '';
    if ((addon.tags || []).indexOf('Preinstalled') !== -1) {
      tags += '<span class="tag pre">Preinstalled</span>';
    }
    tags += addon.configureUrl
      ? '<span class="tag setup">Needs setup</span>'
      : '<span class="tag ready">Ready to paste</span>';

    var typeText = (addon.types || []).map(typeLabel).join(' · ');
    var providesText = (addon.provides || []).map(providesLabel).join(', ');

    var buttons = '';
    if (addon.configureUrl) {
      buttons += '<a class="btn primary" href="' + esc(addon.configureUrl) + '" target="_blank" rel="noopener noreferrer">Open setup ↗</a>';
    }
    buttons += '<button type="button" class="btn ' + (addon.configureUrl ? 'ghost' : 'primary') + '" data-copy="' + esc(addon.id) + '">Copy link</button>';

    return '' +
      '<article class="card" data-id="' + esc(addon.id) + '">' +
        '<div class="card-head">' +
          '<h2>' + esc(addon.name) + '</h2>' +
          '<span class="category-badge">' + esc(categoryLabel(addon.category)) + '</span>' +
        '</div>' +
        '<div class="meta-line">' + esc(typeText) + ' <span class="sep">•</span> ' + esc(providesText) + '</div>' +
        '<div class="tags">' + tags + '</div>' +
        '<p class="desc">' + esc(addon.description) + '</p>' +
        (addon.note ? '<p class="note">' + esc(addon.note) + '</p>' : '') +
        '<div class="url-row">' +
          '<code title="' + esc(addon.manifestUrl) + '">' + esc(addon.manifestUrl.replace(/^https?:\/\//, '')) + '</code>' +
          statusMarkup(status) +
        '</div>' +
        '<div class="card-actions">' +
          '<div class="buttons">' + buttons + '</div>' +
        '</div>' +
      '</article>';
  }

  function render() {
    var visible = ADDONS.filter(matches);
    listEl.innerHTML = visible.map(cardMarkup).join('');
    emptyEl.hidden = visible.length !== 0;
    listEl.hidden = visible.length === 0;
    countEl.textContent = 'Showing ' + visible.length + ' of ' + ADDONS.length + ' addons';
    clearEl.hidden = !hasAnyFilter();
    updateStats();
  }

  function updateStats() {
    var online = 0;
    var offline = 0;
    var unverified = 0;
    var checking = 0;
    ADDONS.forEach(function (addon) {
      var s = getStatus(addon).state;
      if (s === 'online') online++;
      else if (s === 'offline') offline++;
      else if (s === 'unverified') unverified++;
      else checking++;
    });
    if (checking > 0) {
      statsEl.textContent = 'Checking addons… ' + online + '/' + ADDONS.length + ' online';
    } else if (offline > 0 || unverified > 0) {
      statsEl.textContent = online + ' of ' + ADDONS.length + ' online' +
        (unverified > 0 ? ' · ' + unverified + ' unverified' : '');
    } else {
      statsEl.textContent = 'All ' + ADDONS.length + ' addons online';
    }
  }

  function checkAll() {
    recheckEl.disabled = true;
    recheckEl.textContent = 'Checking…';

    // On first run every addon starts as "checking"; on re-check, keep the last
    // known result visible until the fresh one arrives.
    ADDONS.forEach(function (addon) {
      if (!state.status[addon.id]) state.status[addon.id] = { state: 'checking' };
    });
    render();

    // Check a few at a time so one slow host never holds up the rest.
    var queue = ADDONS.slice();
    function worker() {
      if (!queue.length) return Promise.resolve();
      var addon = queue.shift();
      return checkOne(addon).then(function (result) {
        state.status[addon.id] = result;
        var card = listEl.querySelector('.card[data-id="' + cssEscape(addon.id) + '"]');
        if (card) {
          var old = card.querySelector('.status');
          if (old) old.outerHTML = statusMarkup(result);
        }
        updateStats();
        return worker();
      });
    }

    var workers = [];
    for (var i = 0; i < 6; i++) workers.push(worker());

    Promise.all(workers).then(function () {
      recheckEl.disabled = false;
      recheckEl.textContent = 'Re-check all';
      if (state.onlineOnly) render();
      updateStats();
    });
  }

  function cssEscape(value) {
    if (window.CSS && CSS.escape) return CSS.escape(value);
    return String(value).replace(/["\\]/g, '\\$&');
  }

  function checkOne(addon) {
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 15000) : null;
    var started = (window.performance && performance.now) ? performance.now() : Date.now();

    return fetch(addon.manifestUrl, {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).then(function (data) {
      if (!data || !data.id || !data.name) throw new Error('Not a valid addon manifest');
      var now = (window.performance && performance.now) ? performance.now() : Date.now();
      return { state: 'online', ms: Math.max(1, Math.round(now - started)) };
    }).catch(function (err) {
      if (err && err.name === 'AbortError') return { state: 'offline', error: 'Timed out' };
      // A normal fetch fails both when a host is down and when it simply does not
      // allow browser (CORS) requests. An opaque no-cors request tells them apart:
      // if it resolves, the addon is reachable but cannot be verified from here.
      return fetch(addon.manifestUrl, {
        method: 'GET',
        mode: 'no-cors',
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      }).then(function () {
        return { state: 'unverified', error: 'This addon server does not allow browser checks (CORS). It can still be installed in Nuvio.' };
      }).catch(function () {
        var msg = 'Unreachable';
        if (err && err.message) msg = err.message;
        return { state: 'offline', error: msg };
      });
    }).then(function (result) {
      if (timer) clearTimeout(timer);
      return result;
    });
  }

  function prefChipsMarkup(options, prefName, current) {
    return options.map(function (opt) {
      return '<button type="button" class="chip small" role="radio" data-pref="' + esc(prefName) +
        '" data-val="' + esc(opt.id) + '" aria-checked="' + (current === opt.id ? 'true' : 'false') + '">' +
        esc(opt.label) + '</button>';
    }).join('');
  }

  function renderPrefs() {
    document.getElementById('pref-type').innerHTML = prefChipsMarkup(TYPES, 'type', state.prefs.type);
    document.getElementById('pref-provides').innerHTML = prefChipsMarkup(PROVIDES, 'provides', state.prefs.provides);
    document.getElementById('pref-setup').innerHTML = prefChipsMarkup(SETUP, 'setup', state.prefs.setup);
  }

  function renderChips() {
    chipsEl.innerHTML = CATEGORIES.map(function (cat) {
      var count = cat.id === 'all'
        ? ADDONS.length
        : ADDONS.filter(function (a) { return a.category === cat.id; }).length;
      return '<button type="button" class="chip" role="tab" data-cat="' + esc(cat.id) + '" aria-selected="' +
        (state.category === cat.id ? 'true' : 'false') + '">' + esc(cat.label) + ' <span aria-hidden="true">· ' + count + '</span></button>';
    }).join('');
  }

  chipsEl.addEventListener('click', function (event) {
    var chip = event.target.closest('.chip');
    if (!chip) return;
    state.category = chip.getAttribute('data-cat');
    renderChips();
    render();
  });

  document.querySelector('.prefs').addEventListener('click', function (event) {
    var chip = event.target.closest('.chip[data-pref]');
    if (!chip) return;
    var pref = chip.getAttribute('data-pref');
    state.prefs[pref] = chip.getAttribute('data-val');
    renderPrefs();
    render();
  });

  searchEl.addEventListener('input', function () {
    state.query = searchEl.value;
    render();
  });

  onlineOnlyEl.addEventListener('change', function () {
    state.onlineOnly = onlineOnlyEl.checked;
    render();
  });

  recheckEl.addEventListener('click', checkAll);

  clearEl.addEventListener('click', function () {
    state.category = 'all';
    state.query = '';
    state.onlineOnly = false;
    onlineOnlyEl.checked = false;
    searchEl.value = '';
    state.prefs = { type: 'any', provides: 'any', setup: 'any' };
    renderChips();
    renderPrefs();
    render();
  });

  listEl.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-copy]');
    if (!btn) return;
    var id = btn.getAttribute('data-copy');
    var addon = ADDONS.filter(function (a) { return a.id === id; })[0];
    if (!addon) return;
    copyText(addon.manifestUrl).then(function (ok) {
      if (ok) {
        showToast('Link copied — paste it into Nuvio → Settings → Addons → Add Addon');
      } else {
        showToast('Could not copy automatically. Long-press the link on the card to copy it.');
      }
    });
  });

  renderChips();
  renderPrefs();
  render();
  checkAll();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* offline shell is optional */ });
    });
  }
})();
