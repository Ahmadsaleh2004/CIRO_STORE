// ══════════════════════════════════════════════════════════════
// js/core/no-zoom.js — no pinch zoom on phones, store and admin alike
// ══════════════════════════════════════════════════════════════
//
// The owner's decision: the site behaves like an app on a phone, so a two-finger pinch
// must not scale the page. Three layers, because no single one covers every browser:
//
//   · the viewport meta (maximum-scale=1, user-scalable=no) — Android Chrome honours it,
//     and it also stops iOS zooming into a form field on focus;
//   · `touch-action: pan-x pan-y` on <html> (base/reset.css) — no pinch and no double-tap
//     zoom wherever touch-action is supported;
//   · this file — iOS Safari ignores user-scalable=no since iOS 10, and its pinch arrives
//     as its own non-standard gesture events, which can be cancelled.
//
// ⚠️ This is an accessibility trade-off taken knowingly: a visitor with weak sight cannot
// enlarge the page. Lighthouse's meta-viewport audit is switched off in lighthouserc.json
// for this reason, and that note points back here.
(function () {
    'use strict';

    function cancel(e) { e.preventDefault(); }

    // iOS Safari: the pinch itself.
    ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (type) {
        document.addEventListener(type, cancel, { passive: false });
    });

    // Any other touch browser that ignores the two layers above: a move with two or more
    // fingers on it is a pinch. One-finger moves — scrolling, the sliders — pass untouched.
    document.addEventListener('touchmove', function (e) {
        if (e.touches && e.touches.length > 1) {
            e.preventDefault();
        }
    }, { passive: false });
})();
