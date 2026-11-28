/* SehatLink – interactive touches: font size, language switcher, demo reading screen. */
(function () {
  'use strict';

  var root = document.documentElement;
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };

  /* (a) Font size toggle: 18px base, A+ steps up, A- steps back down (never below 18px) */
  var SCALES = [1, 1.15, 1.3, 1.5];
  var scaleIndex = parseInt(store.get('sehatlink-font-step'), 10);
  if (!(scaleIndex >= 0 && scaleIndex < SCALES.length)) scaleIndex = 0;

  function applyScale() {
    root.style.setProperty('--text-scale', SCALES[scaleIndex]);
    store.set('sehatlink-font-step', String(scaleIndex));
    document.querySelectorAll('[data-font="down"]').forEach(function (b) { b.disabled = scaleIndex === 0; });
    document.querySelectorAll('[data-font="up"]').forEach(function (b) { b.disabled = scaleIndex === SCALES.length - 1; });
  }

  /* (b) Language switcher: English / Punjabi / Hindi via data-en, data-pa, data-hi */
  var LANGS = ['en', 'pa', 'hi'];
  var lang = store.get('sehatlink-lang');
  if (LANGS.indexOf(lang) === -1) lang = 'en';

  function applyLang() {
    document.querySelectorAll('[data-en]').forEach(function (el) {
      var text = el.getAttribute('data-' + lang) || el.getAttribute('data-en');
      el.textContent = text;
      if (lang === 'en') { el.removeAttribute('lang'); } else { el.setAttribute('lang', lang); }
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    store.set('sehatlink-lang', lang);
  }

  function init() {
    applyScale();
    applyLang();

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-font], [data-lang]');
      if (!btn) return;
      if (btn.hasAttribute('data-font')) {
        scaleIndex = Math.max(0, Math.min(SCALES.length - 1, scaleIndex + (btn.getAttribute('data-font') === 'up' ? 1 : -1)));
        applyScale();
      } else {
        lang = btn.getAttribute('data-lang');
        applyLang();
      }
    });

    initDemo();
  }

  /* (c) Demo reading screen (topic.html) – illustrative range only, not medical advice */
  function initDemo() {
    var demo = document.getElementById('demo');
    if (!demo) return;

    var LOW = 70, HIGH = 140, MIN = 20, MAX = 600;
    var input = demo.querySelector('#bg-value');
    var feedback = demo.querySelector('#demo-feedback');
    var log = demo.querySelector('#demo-log');
    var voiceBtn = demo.querySelector('#demo-voice');
    var readings = [];

    function show(type, icon, title, detail) {
      feedback.innerHTML = '';
      var box = document.createElement('div');
      box.className = 'feedback ' + type;
      var i = document.createElement('span');
      i.className = 'icon';
      i.setAttribute('aria-hidden', 'true');
      i.textContent = icon;
      var t = document.createElement('div');
      t.textContent = title;
      var s = document.createElement('small');
      s.textContent = detail;
      t.appendChild(s);
      box.appendChild(i);
      box.appendChild(t);
      feedback.appendChild(box);
    }

    function current() { return parseInt(input.value, 10); }

    demo.querySelectorAll('[data-step]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = current();
        if (isNaN(v)) v = 100;
        var next = Math.max(MIN, Math.min(MAX, v + parseInt(b.getAttribute('data-step'), 10)));
        input.value = next;
      });
    });

    function renderLog() {
      log.innerHTML = '';
      readings.slice(-3).reverse().forEach(function (r) {
        var li = document.createElement('li');
        var a = document.createElement('span');
        a.textContent = r.time + ' – ' + r.value + ' mg/dL';
        var b = document.createElement('span');
        b.textContent = r.ok ? 'In range' : 'Check';
        li.appendChild(a);
        li.appendChild(b);
        log.appendChild(li);
      });
    }

    demo.querySelector('#demo-save').addEventListener('click', function () {
      var v = current();
      if (isNaN(v) || v < MIN || v > MAX) {
        show('info', 'ℹ', 'Please enter a number', 'Type a value between ' + MIN + ' and ' + MAX + ' mg/dL.');
        input.focus();
        return;
      }
      var ok = v >= LOW && v <= HIGH;
      var now = new Date();
      readings.push({ value: v, ok: ok, time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
      if (ok) {
        show('ok', '✔', 'In range', 'Saved on this device. It would sync when the connection returns.');
      } else {
        show('warn', '⚠', 'Check with your doctor',
          (v < LOW ? 'Below' : 'Above') + ' the example range of ' + LOW + '–' + HIGH + ' mg/dL. Saved on this device and flagged for the family.');
      }
      renderLog();
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') demo.querySelector('#demo-save').click();
    });

    /* Voice input is optional: only offered where the browser supports speech recognition */
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      voiceBtn.hidden = true;
      return;
    }
    voiceBtn.addEventListener('click', function () {
      var rec = new SR();
      rec.lang = 'en-IN';
      rec.maxAlternatives = 1;
      voiceBtn.disabled = true;
      show('info', '🎤', 'Listening…', 'Say your reading, for example “one hundred and ten”.');
      rec.onresult = function (ev) {
        var said = ev.results[0][0].transcript;
        var digits = said.match(/\d+/);
        if (digits) {
          input.value = digits[0];
          show('info', '🎤', 'I heard “' + said + '”', 'Check the number, then press Save reading.');
        } else {
          show('info', '🎤', 'I heard “' + said + '”', 'Try again, or type the number.');
        }
      };
      rec.onerror = function () { show('info', '🎤', 'Voice input unavailable', 'Please type the number instead.'); };
      rec.onend = function () { voiceBtn.disabled = false; };
      try { rec.start(); } catch (err) { voiceBtn.disabled = false; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
