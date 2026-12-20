(function () {
  'use strict';

  var ADDONS = window.NUVIO_ADDONS || [];
  var CATEGORIES = window.ADDON_CATEGORIES || [{ id: 'all', label: 'All' }];

  var state = {
    category: 'all',
    query: '',
    onlineOnly: false,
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
  var toastTimer = null;

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function categoryLabel(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return CATEGORIES[i].label;
    }
    return id;
  }

  function manifestId(url) {
    if (!url) return '';
    try {
      var u = new URL(url);
      return u.hostname.replace(/^www\./, '');
    } catch (e) {
      return url;
    }
  }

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

  function matches(addon) {
    if (state.category !== 'all' && addon.category !== state.category) return false;

    var status = getStatus(addon);
    if (state.onlineOnly && status.state !== 'online' && status.state !== 'checking') return false;

    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    var haystack = [addon.name, addon.description, addon.note || '', categoryLabel(addon.category)]
      .concat(addon.tags || [])
      .join(' ')
      .toLowerCase();
    return haystack.indexOf(q) !== -1;
  }

  function statusMarkup(status) {
    if (status.state === 'online') {
      return '<span class="status" data-state="online"><span class="dot"></span>Online' +
        (status.ms != null ? ' · ' + esc(status.ms) + ' ms' : '') + '</span>';
    }
    if (status.state === 'offline') {
      return '<span class="status" data-state="offline" title="' + esc(status.error || 'Unreachable') + '"><span class="dot"></span>Unreachable here</span>';
    }
    return '<span class="status" data-state="checking"><span class="dot"></span>Checking…</span>';
  }

  function cardMarkup(addon) {
    var status = getStatus(addon);
    var tags = (addon.tags || []).map(function (tag) {
      var cls = tag.toLowerCase() === 'preinstalled' ? 'tag pre' : 'tag';
      return '<span class="' + cls + '">' + esc(tag) + '</span>';
    }).join('');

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
        (tags ? '<div class="tags">' + tags + '</div>' : '') +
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
    updateStats();
  }

  function updateStats() {
    var online = 0;
    var offline = 0;
    var checking = 0;
    ADDONS.forEach(function (addon) {
      var s = getStatus(addon).state;
      if (s === 'online') online++;
      else if (s === 'offline') offline++;
      else checking++;
    });
    if (checking > 0) {
      statsEl.textContent = 'Checking addons… ' + online + '/' + ADDONS.length + ' online';
    } else if (offline > 0) {
      statsEl.textContent = online + ' of ' + ADDONS.length + ' online';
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

    Promise.all(ADDONS.map(function (addon) {
      return checkOne(addon).then(function (result) {
        state.status[addon.id] = result;
        var card = listEl.querySelector('.card[data-id="' + cssEscape(addon.id) + '"]');
        if (card) {
          var old = card.querySelector('.status');
          if (old) old.outerHTML = statusMarkup(result);
        }
        updateStats();
      });
    })).then(function () {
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
    var timer = controller ? setTimeout(function () { controller.abort(); }, 9000) : null;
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
      var msg = 'Unreachable';
      if (err && err.name === 'AbortError') msg = 'Timed out';
      else if (err && err.message) msg = err.message;
      return { state: 'offline', error: msg };
    }).then(function (result) {
      if (timer) clearTimeout(timer);
      return result;
    });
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

  searchEl.addEventListener('input', function () {
    state.query = searchEl.value;
    render();
  });

  onlineOnlyEl.addEventListener('change', function () {
    state.onlineOnly = onlineOnlyEl.checked;
    render();
  });

  recheckEl.addEventListener('click', checkAll);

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
  render();
  checkAll();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* offline shell is optional */ });
    });
  }
})();
