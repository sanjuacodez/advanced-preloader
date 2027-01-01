(function ($) {
  "use strict";

  // Wait for the DOM so this also works when an optimizer moves the script into <head>.
  // (If the DOM is ready already, jQuery runs the callback straight away.)
  $(function () {
    var preloader = $("#advanced-preloader");
    if (!preloader.length) {
      return;
    }

    // All times are milliseconds, converted from the settings on the server.
    var delayMs = parseInt(preloader.data("delay"), 10) || 0;
    var speedMs = parseInt(preloader.data("animation-speed"), 10);
    if (isNaN(speedMs)) {
      speedMs = 1000;
    }
    var maxWaitMs = parseInt(preloader.data("max-wait"), 10) || 0;
    var frequency = preloader.data("frequency");

    var started = false;
    var hideTimer = null;

    // Remember the visit for the "once per visit" / "first visit only" rules.
    function remember() {
      try {
        if (frequency === "session") {
          window.sessionStorage.setItem("advancedPreloaderSeen", "1");
        } else if (frequency === "once") {
          window.localStorage.setItem("advancedPreloaderSeen", "1");
        }
      } catch (e) {
        // Storage can be blocked (private mode, strict privacy settings); just show it every time.
      }
    }

    function remove() {
      preloader.remove();
    }

    // Runs once: when the page has finished loading, or when the maximum wait is over,
    // whichever comes first. A slow or hanging resource can no longer keep visitors out.
    function start() {
      if (started) {
        return;
      }
      started = true;
      remember();

      if (document.documentElement.classList.contains("ap-skip")) {
        remove();
        return;
      }

      hideTimer = setTimeout(function () {
        preloader.fadeOut(speedMs, remove);
      }, delayMs);
    }

    // The optional Skip button is printed hidden and only shown here, once its click
    // handler exists, so it is never a button that does nothing.
    preloader.on("click", ".ap-skip-button", function () {
      started = true;
      remember();
      clearTimeout(hideTimer);
      preloader.stop(true, true).fadeOut(Math.min(speedMs, 300), remove);
    });
    preloader.find(".ap-skip-button").prop("hidden", false);

    if (document.readyState === "complete") {
      // The page finished loading before this ran (deferred or delayed scripts).
      start();
    } else {
      $(window).on("load", start);
    }

    if (maxWaitMs > 0) {
      setTimeout(start, maxWaitMs);
    }
  });
})(jQuery);
