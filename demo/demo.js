// tiny-toast demo page. Uses the UMD build, exposed as window.tinyToast.
(function () {
  'use strict';

  var toast = window.tinyToast;
  var $ = function (sel) { return document.querySelector(sel); };

  var SAMPLES = {
    en: {
      success: ['Saved', 'Your changes have been saved'],
      error: ['Payment failed', 'Your card was declined, please try another one'],
      info: ['Heads up', 'A new version of the app is available'],
      warning: ['Session ending', 'You will be signed out in 2 minutes'],
      loading: ['', 'Uploading invoice.pdf…'],
      default: ['', 'Link copied to clipboard'],
      upload: ['Uploading report.pdf…', 'report.pdf uploaded', 'Upload failed: the server took too long'],
      labels: { region: 'Notifications', close: 'Dismiss notification' },
    },
    ur: {
      success: ['کامیاب', 'آپ کی تبدیلیاں محفوظ ہو گئیں'],
      error: ['خرابی', 'ادائیگی ناکام ہو گئی، براہِ کرم دوبارہ کوشش کریں'],
      info: ['اطلاع', 'ایپ کا نیا ورژن دستیاب ہے'],
      warning: ['انتباہ', 'آپ کا سیشن دو منٹ میں ختم ہو جائے گا'],
      loading: ['', 'فائل اپ لوڈ ہو رہی ہے…'],
      default: ['', 'لنک کاپی ہو گیا'],
      upload: ['رپورٹ اپ لوڈ ہو رہی ہے…', 'رپورٹ اپ لوڈ ہو گئی', 'اپ لوڈ ناکام ہو گیا'],
      labels: { region: 'اطلاعات', close: 'اطلاع بند کریں' },
    },
  };

  function state() {
    var duration = $('#opt-duration').value;
    var theme = $('#opt-theme').value;
    return {
      position: document.querySelector('input[name="position"]:checked').value,
      title: $('#opt-title').value.trim(),
      message: $('#opt-message').value.trim(),
      duration: duration === '' ? null : Number(duration),
      maxVisible: Number($('#opt-max').value),
      overflow: $('#opt-overflow').value,
      themeChoice: theme,
      theme: theme === 'page' ? window.demoTheme() : theme,
      closeButton: $('#opt-close').checked,
      dismissOnClick: $('#opt-click').checked,
      swipeToDismiss: $('#opt-swipe').checked,
      pauseOnHover: $('#opt-hover').checked,
      rtl: $('#opt-rtl').checked,
    };
  }

  function lang(s) { return SAMPLES[s.rtl ? 'ur' : 'en']; }

  function apply() {
    var s = state();
    toast.configure({
      position: s.position,
      maxVisible: s.maxVisible,
      overflow: s.overflow,
      theme: s.theme,
      closeButton: s.closeButton,
      dismissOnClick: s.dismissOnClick,
      swipeToDismiss: s.swipeToDismiss,
      pauseOnHover: s.pauseOnHover,
      dir: s.rtl ? 'rtl' : 'auto',
      labels: lang(s).labels,
    });
    renderCode(s, lastType);
    return s;
  }

  function perToast(s) {
    var o = {};
    if (s.duration !== null) o.duration = s.duration;
    if (s.rtl) o.lang = 'ur';
    return o;
  }

  var lastType = 'success';

  function show(type) {
    lastType = type;
    var s = apply();
    var sample = lang(s)[type];
    var o = perToast(s);
    var title = s.title || sample[0];
    if (title) o.title = title;
    var message = s.message || sample[1];
    if (type === 'default') toast(message, o);
    else toast[type](message, o);
    renderCode(s, type);
  }

  function upload(ok) {
    var s = apply();
    var text = lang(s).upload;
    var o = perToast(s);
    toast.promise(new Promise(function (resolve, reject) {
      setTimeout(function () { ok ? resolve() : reject(new Error('timeout')); }, 1800);
    }), { loading: text[0], success: text[1], error: text[2] }, o).catch(function () { /* shown as a toast */ });
  }

  // Code preview: only options that differ from the defaults.
  function q(v) { return "'" + String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; }

  function renderCode(s, type) {
    var cfg = [];
    if (s.position !== 'bottom-right') cfg.push('position: ' + q(s.position));
    if (s.maxVisible !== 3) cfg.push('maxVisible: ' + s.maxVisible);
    if (s.overflow !== 'dismiss') cfg.push('overflow: ' + q(s.overflow));
    if (s.themeChoice !== 'auto') cfg.push('theme: ' + q(s.theme));
    if (!s.closeButton) cfg.push('closeButton: false');
    if (!s.dismissOnClick) cfg.push('dismissOnClick: false');
    if (!s.swipeToDismiss) cfg.push('swipeToDismiss: false');
    if (!s.pauseOnHover) cfg.push('pauseOnHover: false');
    if (s.rtl) {
      cfg.push('dir: ' + q('rtl'));
      cfg.push('labels: { region: ' + q(lang(s).labels.region) + ', close: ' + q(lang(s).labels.close) + ' }');
    }

    var sample = lang(s)[type];
    var opts = [];
    var title = s.title || sample[0];
    if (title) opts.push('title: ' + q(title));
    if (s.duration !== null) opts.push('duration: ' + s.duration);
    if (s.rtl) opts.push('lang: ' + q('ur'));
    var call = (type === 'default' ? 'toast(' : 'toast.' + type + '(') + q(s.message || sample[1]) +
      (opts.length ? ', {\n  ' + opts.join(',\n  ') + ',\n}' : '') + ');';

    var code = "import toast from '@asimcreative/tiny-toast';\n\n";
    if (cfg.length) code += 'toast.configure({\n  ' + cfg.join(',\n  ') + ',\n});\n\n';
    code += call;
    var el = $('#config-code');
    el.textContent = code;
    window.demoHighlight(el);
  }

  document.querySelectorAll('[data-type]').forEach(function (btn) {
    btn.addEventListener('click', function () { show(btn.getAttribute('data-type')); });
  });
  document.querySelectorAll('.controls input, .controls select').forEach(function (input) {
    input.addEventListener('change', apply);
  });
  $('#opt-title').addEventListener('input', apply);
  $('#opt-message').addEventListener('input', apply);
  $('#promise-ok').addEventListener('click', function () { upload(true); });
  $('#promise-fail').addEventListener('click', function () { upload(false); });
  $('#dismiss-all').addEventListener('click', function () { toast.dismiss(); });

  $('#hero-try').addEventListener('click', function () {
    apply();
    toast.success('This is tiny-toast. Hover me to pause, swipe or click to dismiss.', { title: 'Hello' });
  });
  $('#hero-promise').addEventListener('click', function () { upload(true); });

  document.addEventListener('demo:theme', function () {
    if ($('#opt-theme').value === 'page') apply();
  });

  apply();
})();
