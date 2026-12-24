/* Files demo (layouts/shortcodes/files-demo.html, the hero visual on
   /remote-file-management/). Plays once when it comes into view: in the
   terminal, the install command allows file access and connects a
   Raspberry Pi. The browser comes to the front and opens the Pi's Files tab, a
   CSV is dragged onto the Documents row and uploads, then the terminal
   comes forward and lists it. Last, the browser downloads the logs folder
   as logs.zip, which lands in Chrome's download bubble. The end holds for
   a few seconds, then the windows fade, reset and the story plays again,
   only while the demo is on screen. Under reduced motion it draws the end
   state at once and stays there. Returns at once on pages without the
   demo.

   State classes on .fmdemo drive the CSS: .is-browser-front (which window
   is in front), .is-online, .is-toast, .is-selected, .is-pressed,
   .is-downloading and .is-downloaded. */
(function () {
  var root = document.querySelector("[data-fm-demo]");
  if (!root) return;

  var reduce =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var local = root.querySelector("[data-fm-local]");
  var term = root.querySelector(".fmdemo__term");
  var browser = root.querySelector(".fmdemo__browser");
  var fm = root.querySelector(".fm");
  var ghost = root.querySelector("[data-fm-ghost]");
  var docRow = root.querySelector('[data-fm-row="documents"]');
  var logsRow = root.querySelector('[data-fm-row="logs"]');
  var docMod = docRow.querySelector("[data-fm-mod]");
  var docModText = docMod.textContent;
  var desk = root.querySelector(".fmdemo__desk");
  var toast = root.querySelector("[data-fm-toast]");
  var toastTitle = toast.querySelector("[data-fm-toast-title]");
  var fill = toast.querySelector("[data-fm-fill]");
  var meta = toast.querySelector("[data-fm-meta]");
  var version = root.getAttribute("data-cli-version") || "";
  var text = {
    up: root.getAttribute("data-up"),
    upDone: root.getAttribute("data-up-done"),
    down: root.getAttribute("data-down"),
    downDone: root.getAttribute("data-down-done"),
    justNow: root.getAttribute("data-just-now")
  };

  /* The Pi's terminal, kept short so the file part comes quickly. Strings
     follow static/install.sh and `pinggy device login` in
     content/docs/devices/, with the email sign-in left out: it asks once
     whether the dashboard may reach the files (the prompt trimmed to its
     first sentence), connects, prints the dashboard link and returns to the
     shell, with the agent running in the background. A typed line has
     `type`; `wait` is the pause after a line. */
  var TRANSCRIPT = [
    { html: '<span class="t-prompt">$</span> ', type: "curl -fsSL https://pinggy.io/install.sh | sh", speed: 22, wait: 200 },
    { html: "Installed pinggy " + version + " to ~/.pinggy/bin/pinggy", wait: 400 },
    { html: "Allow file access from the Pinggy dashboard? [Y/n] ", type: "y", speed: 100, wait: 200 },
    { html: "Connecting to Pinggy...", cls: "t-dim", wait: 700 },
    { html: '<span class="t-ok">&#10003;</span> Connected. This machine is <b>raspberrypi</b>.', wait: 250 },
    { html: '<span class="t-url">https://dashboard.pinggy.io/pinggy-devices</span>', wait: 0 }
  ];
  var LS = "ls ~/Documents";
  var LS_OUT = "invoice-2026.pdf  notes.md  <b>sensor-readings.csv</b>";

  var UPLOAD = { size: 12.6, speed: "24.3 MB/s", ms: 1700 };
  var DOWNLOAD = { size: 48.2, speed: "61.7 MB/s", ms: 1500 };

  var runId = 0;
  var timers = [];
  var started = false;
  var inView = false;
  var waiting = false; // the end has been held and waits to come back into view

  /* How long the finished state stays before the story plays again. */
  var HOLD = 6000;

  /* A pause that rejects once a newer run supersedes this one. */
  function wait(ms) {
    var id = runId;
    return new Promise(function (resolve, reject) {
      timers.push(
        setTimeout(function () {
          if (id === runId) resolve();
          else reject(new Error("superseded"));
        }, ms)
      );
    });
  }

  function addLine(html, cls) {
    var el = document.createElement("div");
    el.className = "duo__line" + (cls ? " " + cls : "");
    el.innerHTML = html;
    local.appendChild(el);
    local.scrollTop = local.scrollHeight;
    return el;
  }

  function typeInto(el, str, speed) {
    var out = el.querySelector("[data-typed]") || el;
    var i = 0;
    function next() {
      if (i >= str.length) return Promise.resolve();
      out.textContent += str.charAt(i++);
      local.scrollTop = local.scrollHeight;
      // A little jitter so the typing reads as a person, not a ticker.
      return wait(speed + Math.floor(Math.random() * speed * 0.7)).then(next);
    }
    return next();
  }

  function dropCaret(el) {
    var c = el && el.querySelector(".duo__caret");
    if (c) c.parentNode.removeChild(c);
  }

  /* Type a line at the prompt: caret, then the text, then the caret goes. */
  function typeLine(html, str, speed, after) {
    var el = addLine(html + '<span data-typed></span><span class="duo__caret"></span>');
    return wait(350)
      .then(function () {
        return typeInto(el, str, speed);
      })
      .then(function () {
        return wait(after);
      })
      .then(function () {
        dropCaret(el);
      });
  }

  function runRows(rows, chain) {
    rows.forEach(function (row) {
      chain = chain.then(function () {
        if (!row.type) {
          addLine(row.html, row.cls);
          return wait(row.wait);
        }
        return typeLine(row.html, row.type, row.speed, row.wait);
      });
    });
    return chain;
  }

  function idlePrompt() {
    return addLine('<span class="t-prompt">$</span> <span class="duo__caret"></span>');
  }

  /* Bring one window to the front, the way a click on it would: it
     lifts over the other with a short rise, and the one behind greys its
     traffic lights (CSS). */
  function front(which) {
    var toBrowser = which === "browser";
    if (root.classList.contains("is-browser-front") === toBrowser) return wait(0);
    root.classList.toggle("is-browser-front", toBrowser);
    (toBrowser ? browser : term).animate(
      [{ transform: "translateY(6px) scale(0.985)" }, { transform: "none" }],
      { duration: 320, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" }
    );
    return wait(380);
  }

  /* The toast fills over `ms`, with the bytes so far and the speed. */
  function showToast(title) {
    toast.classList.remove("is-done");
    toastTitle.textContent = title;
    fill.style.width = "0%";
    meta.textContent = "";
    root.classList.add("is-toast");
  }

  function progress(job) {
    var steps = 14;
    var chain = Promise.resolve();
    for (var n = 1; n <= steps; n++) {
      (function (n) {
        chain = chain.then(function () {
          var share = n / steps;
          fill.style.width = (share * 100).toFixed(1) + "%";
          meta.textContent =
            (job.size * share).toFixed(1) + " / " + job.size + " MB \u00b7 " + job.speed;
          return wait(job.ms / steps);
        });
      })(n);
    }
    return chain;
  }

  function finishToast(title, job) {
    toast.classList.add("is-done");
    toastTitle.textContent = title;
    fill.style.width = "100%";
    meta.textContent = job.size + " MB";
  }

  /* The file comes in from the lower right, the way a drag from another
     window would, and settles on the Documents row, which lights up as
     the drop target once the file is over it. */
  function drag() {
    var box = fm.getBoundingClientRect();
    var row = docRow.getBoundingClientRect();
    var g = ghost.getBoundingClientRect();
    var x0 = box.width - g.width - 24;
    var y0 = box.height - g.height - 8;
    // It settles past the row's "Drop to upload here" tag, on the dates.
    var x1 = Math.min(box.width * 0.72, box.width - g.width - 12);
    var y1 = row.top - box.top + row.height / 2 - g.height * 0.42;
    var move = ghost.animate(
      [
        { transform: "translate(" + x0 + "px," + y0 + "px)", opacity: 0 },
        { transform: "translate(" + (x0 - 12) + "px," + (y0 - 10) + "px)", opacity: 1, offset: 0.15 },
        { transform: "translate(" + x1 + "px," + y1 + "px)", opacity: 1 }
      ],
      { duration: 1400, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" }
    );
    return wait(950)
      .then(function () {
        docRow.classList.add("is-drop");
        return wait(800);
      })
      .then(function () {
        move.cancel();
        ghost.animate(
          [
            { transform: "translate(" + x1 + "px," + y1 + "px) scale(1)", opacity: 1 },
            { transform: "translate(" + x1 + "px," + (y1 + 6) + "px) scale(0.6)", opacity: 0 }
          ],
          { duration: 220, easing: "ease-in", fill: "forwards" }
        );
        docRow.classList.remove("is-drop");
        return wait(240);
      });
  }

  function upload() {
    showToast(text.up);
    return progress(UPLOAD).then(function () {
      finishToast(text.upDone, UPLOAD);
      docMod.textContent = text.justNow;
      docRow.classList.add("is-fresh");
      return wait(700);
    });
  }

  /* On the Pi, the new file is there. */
  function listOnPi(promptEl) {
    dropCaret(promptEl);
    promptEl.innerHTML = '<span class="t-prompt">$</span> <span data-typed></span><span class="duo__caret"></span>';
    return typeInto(promptEl, LS, 60)
      .then(function () {
        return wait(300);
      })
      .then(function () {
        dropCaret(promptEl);
        addLine(LS_OUT, "duo__line--in");
        return idlePrompt();
      });
  }

  function download() {
    root.classList.remove("is-toast");
    logsRow.classList.add("is-checked");
    root.classList.add("is-selected");
    return wait(800)
      .then(function () {
        root.classList.add("is-pressed");
        return wait(260);
      })
      .then(function () {
        root.classList.remove("is-pressed");
        root.classList.add("is-downloading");
        showToast(text.down);
        return progress(DOWNLOAD);
      })
      .then(function () {
        finishToast(text.downDone, DOWNLOAD);
        root.classList.add("is-downloaded");
      });
  }

  function play() {
    runId++;
    var chain = runRows(TRANSCRIPT, wait(700))
      .then(function () {
        idlePrompt();
        return wait(400);
      })
      .then(function () {
        return front("browser");
      })
      .then(function () {
        root.classList.add("is-online");
        return wait(900);
      })
      .then(drag)
      .then(upload)
      .then(function () {
        return front("term");
      })
      .then(function () {
        return listOnPi(local.lastElementChild);
      })
      .then(function () {
        return wait(700);
      })
      .then(function () {
        return front("browser");
      })
      .then(download)
      .then(function () {
        return wait(HOLD);
      })
      .then(replay);
    chain.catch(function () {
      /* A newer run took over. */
    });
  }

  /* Back to the first frame: an empty terminal in front, the browser
     waiting for a device, every row, toast and bubble as they started. */
  function reset() {
    local.innerHTML = "";
    root.classList.remove("is-browser-front", "is-online", "is-toast", "is-selected", "is-pressed", "is-downloading", "is-downloaded");
    docMod.textContent = docModText;
    docRow.classList.remove("is-fresh", "is-drop");
    logsRow.classList.remove("is-checked");
    toast.classList.remove("is-done");
    fill.style.width = "0%";
    ghost.getAnimations().forEach(function (a) {
      a.cancel();
    });
  }

  /* Fade the windows out, reset them and play again. Off screen, it waits
     until the demo is back in view, so it never runs unseen. */
  function replay() {
    if (!inView) {
      waiting = true;
      return;
    }
    waiting = false;
    var out = desk.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, easing: "ease-in", fill: "forwards" });
    return wait(450)
      .then(function () {
        reset();
        out.cancel();
        desk.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: "ease-out" });
        play();
      })
      .catch(function () {
        /* A newer run took over. */
      });
  }

  function drawEndState() {
    TRANSCRIPT.forEach(function (row) {
      addLine(row.html + (row.type || ""), row.cls);
    });
    addLine('<span class="t-prompt">$</span> ' + LS);
    addLine(LS_OUT);
    addLine('<span class="t-prompt">$</span> ');
    root.classList.add("is-browser-front", "is-online", "is-selected", "is-downloading", "is-downloaded", "is-toast");
    docMod.textContent = text.justNow;
    docRow.classList.add("is-fresh");
    logsRow.classList.add("is-checked");
    finishToast(text.downDone, DOWNLOAD);
  }

  function begin() {
    if (started) return;
    started = true;
    if (reduce) drawEndState();
    else play();
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        inView = entries[0].isIntersecting;
        if (!inView) return;
        if (!started) begin();
        else if (waiting) replay();
      },
      { threshold: 0.35 }
    );
    io.observe(root);
  } else {
    inView = true;
    begin();
  }
})();
