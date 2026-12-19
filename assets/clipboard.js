(function () {
  'use strict';

  var COPY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  var CHECK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
  var ERROR_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

  // Strip line-number spans so copied code stays clean.
  function extractCode(code) {
    var clone = code.cloneNode(true);
    var ignored = clone.querySelectorAll('.ln, .lnt');
    for (var i = 0; i < ignored.length; i++) {
      if (ignored[i].parentNode) {
        ignored[i].parentNode.removeChild(ignored[i]);
      }
    }
    return clone.textContent.replace(/\n$/, '');
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);

    var active = document.activeElement;
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }

    document.body.removeChild(textarea);
    if (active && typeof active.focus === 'function') {
      try {
        active.focus({ preventScroll: true });
      } catch (e) {
        active.focus();
      }
    }
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return fallbackCopy(text); }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function setButtonState(button, state) {
    var icon = button.querySelector('.code-copy-icon');

    button.classList.remove('is-copied', 'is-failed');
    window.clearTimeout(button._copyResetTimer);

    if (state === 'copied') {
      button.classList.add('is-copied');
      icon.innerHTML = CHECK_ICON;
      button.setAttribute('aria-label', '已复制');
      button.setAttribute('title', '已复制');
    } else if (state === 'failed') {
      button.classList.add('is-failed');
      icon.innerHTML = ERROR_ICON;
      button.setAttribute('aria-label', '复制失败');
      button.setAttribute('title', '复制失败');
    } else {
      icon.innerHTML = COPY_ICON;
      button.setAttribute('aria-label', '复制代码');
      button.setAttribute('title', '复制代码');
    }

    if (state) {
      button._copyResetTimer = window.setTimeout(function () {
        setButtonState(button, '');
      }, 2000);
    }
  }

  function addCopyButton(block, code) {
    if (block.querySelector('.code-copy')) {
      return;
    }

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-copy';
    button.setAttribute('aria-label', '复制代码');
    button.setAttribute('title', '复制代码');
    button.innerHTML = '<span class="code-copy-icon">' + COPY_ICON + '</span>';

    button.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      copyText(extractCode(code)).then(function (ok) {
        setButtonState(button, ok ? 'copied' : 'failed');
      });
    });

    block.appendChild(button);
  }

  function init() {
    var blocks = document.querySelectorAll('.markdown .highlight');
    for (var i = 0; i < blocks.length; i++) {
      var code = blocks[i].querySelector('pre code');
      if (code) {
        addCopyButton(blocks[i], code);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
