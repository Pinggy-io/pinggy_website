/* AI demo (layouts/shortcodes/ai-demo.html, the hero visual on
   /ai-computer-control/). Plays when it comes into view, then loops while
   it stays on screen:

   1. Chat: a request is typed into Claude and sent. Claude lists the
      Pinggy devices and finds a Windows PC and a Linux laptop.
   2. Network: the chat shrinks into a Claude node. Lines run through the
      Pinggy hub to both devices, whose icons grow into their screens.
   3. Windows: PowerShell runs `npm run dev`, then opens the app in Edge.
      A Pinggy toast says the tunnel is live, and Pinggy's icon stays in
      the tray.
   4. Linux: a terminal opens Firefox on the tunnel's URL. The page loads,
      the cursor types a test task and clicks Add, and the task shows up.
   5. The screens fold back, the node grows into the chat again, and
      Claude answers. The answer holds, fades, and the greeting returns
      for the next run, so the loop has no jump.

   Each step is a state class on .aidemo, with CSS transitions, so taking
   a class away plays a step backwards. The stage is drawn at 560 x 528 and
   scaled to the column through --ai-s. Under reduced motion it draws the
   finished network view at once and stays there. Returns at once on pages
   without the demo. */
(function () {
  var root = document.querySelector("[data-ai-demo]");
  if (!root) return;

  var reduce =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var log = root.querySelector("[data-ai-log]");
  var typed = root.querySelector("[data-ai-typed]");
  var ps = root.querySelector("[data-ai-ps]");
  var lt = root.querySelector("[data-ai-lt]");
  var task = root.querySelector("[data-ai-task]");
  var statusEl = root.querySelector(".aistatus");
  var statusText = root.querySelector("[data-ai-status]");
  function attr(name) {
    return root.getAttribute("data-" + name) || "";
  }
  var text = {
    ask: attr("ask"),
    found: attr("found"),
    tools: attr("tools"),
    reply: attr("reply"),
    sApp: attr("s-app"),
    sLocal: attr("s-local"),
    sShare: attr("s-share"),
    sOpen: attr("s-open"),
    sCheck: attr("s-check"),
    sDone: attr("s-done"),
    newTask: attr("new-task")
  };

  /* The stage is drawn at 560 x 528; scale it to the column. */
  var W = 560;
  function fit() {
    var w = root.clientWidth;
    if (w) root.style.setProperty("--ai-s", (w / W).toFixed(4));
  }
  fit();
  if ("ResizeObserver" in window) new ResizeObserver(fit).observe(root);
  else window.addEventListener("resize", fit);

  /* What the two terminals print. The dev server is Vite's (port 5173);
     the tunnel's host is the one in the toast and Firefox's address bar. */
  var HOST = "webapp-qa.a.pinggy.link";
  var PS_PROMPT = '<span class="t-dim">PS C:\\webapp&gt;</span> ';
  var PS_OUT = [
    { html: "&gt; webapp@1.0.0 dev", wait: 90 },
    { html: "&gt; vite", wait: 500 },
    { html: '  <span class="t-ok">VITE</span> v6.0.3  ready in 412 ms', wait: 250 },
    { html: '  <span class="t-ok">&#10140;</span>  Local:   <span class="t-url">http://localhost:5173/</span>', wait: 0 }
  ];
  var PS_OPEN = "start http://localhost:5173";
  var LT_PROMPT = '<span class="t-prompt">$</span> ';
  var LT_CMD = "firefox https://" + HOST;

  /* Every state class a run adds, so a reset can take them all away. */
  var STATES = [
    "is-typing", "is-sent", "is-chatting", "is-node", "is-net", "is-dev",
    "is-win", "is-lin", "is-flow-win", "is-flow-lin", "is-ps", "is-edge",
    "is-edge-on", "is-toast", "is-tray", "is-lterm", "is-ff", "is-ff-on",
    "is-cur", "is-cur1", "is-cur2", "is-focus", "is-press", "is-added"
  ];

  var runId = 0;
  var started = false;
  var inView = false;
  var waiting = false; // the answer has been held and waits to come back into view

  /* How long Claude's answer stays before the next run. */
  var HOLD = 4000;

  function noop() {}

  /* A pause that rejects once a newer run supersedes this one. */
  function wait(ms) {
    var id = runId;
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        if (id === runId) resolve();
        else reject(new Error("superseded"));
      }, ms);
    });
  }

  function jitter(speed) {
    return speed + Math.floor(Math.random() * speed * 0.7);
  }

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function on(cls) {
    root.classList.add.apply(root.classList, cls.split(" "));
  }

  function off(cls) {
    root.classList.remove.apply(root.classList, cls.split(" "));
  }

  function typeText(target, str, speed, after) {
    var i = 0;
    function next() {
      if (i >= str.length) return Promise.resolve();
      target.textContent += str.charAt(i++);
      if (after) after();
      return wait(jitter(speed)).then(next);
    }
    return next();
  }

  function scrollLog() {
    log.scrollTop = log.scrollHeight;
  }

  /* ---- Chat ---- */

  function ask() {
    on("is-typing");
    return typeText(typed, text.ask, 15)
      .then(function () {
        return wait(320);
      })
      .then(function () {
        on("is-sent");
        return wait(180);
      })
      .then(function () {
        off("is-sent is-typing");
        typed.textContent = "";
        on("is-chatting");
        log.appendChild(el("div", "aichat__msg aichat__msg--user")).textContent = text.ask;
        scrollLog();
        return wait(450);
      });
  }

  /* Claude's turn: its mark, then a column for tool calls and text. A
     thinking line holds the place until the first tool call. */
  function turn() {
    var t = el(
      "div",
      "aichat__turn",
      '<svg class="aichat__avatar"><use href="#ai-mark-claude" /></svg>' +
        '<div class="aichat__body"><span class="aichat__think"><i></i><i></i><i></i></span></div>'
    );
    log.appendChild(t);
    scrollLog();
    return t.querySelector(".aichat__body");
  }

  function unthink(body) {
    var think = body.querySelector(".aichat__think");
    if (think) think.parentNode.removeChild(think);
  }

  function toolRow(body, html) {
    unthink(body);
    var row = el(
      "div",
      "aichat__tool",
      '<span class="aichat__state"><span class="aichat__spin"></span><i class="bi bi-check-lg"></i></span>' + html
    );
    body.appendChild(row);
    scrollLog();
    return row;
  }

  function tool(body, name) {
    return toolRow(body, "Pinggy <b>" + name + "</b>");
  }

  function done(row) {
    row.classList.add("is-done");
  }

  /* Text streams in a word at a time. A word holding the tunnel's host
     turns into a link. */
  function say(body, str) {
    unthink(body);
    var p = el("p");
    body.appendChild(p);
    var words = str.split(" ");
    var i = 0;
    function next() {
      if (i >= words.length) return Promise.resolve();
      var word = words[i];
      if (i) p.appendChild(document.createTextNode(" "));
      var at = word.indexOf(HOST);
      if (at === -1) {
        p.appendChild(document.createTextNode(word));
      } else {
        p.appendChild(document.createTextNode(word.slice(0, at)));
        p.appendChild(el("span", "aichat__link")).textContent = HOST;
        p.appendChild(document.createTextNode(word.slice(at + HOST.length)));
      }
      i++;
      scrollLog();
      return wait(32 + Math.floor(Math.random() * 30)).then(next);
    }
    return next();
  }

  /* ---- Network ---- */

  /* The status under the node crossfades to its new line. */
  function setStatus(str, ok) {
    statusEl.classList.add("is-swap");
    wait(200)
      .then(function () {
        statusText.textContent = str;
        statusEl.classList.toggle("is-ok", !!ok);
        statusEl.classList.remove("is-swap");
      })
      .catch(noop);
  }

  /* The moving dash runs on the line to the device in use. */
  function flow(which) {
    off("is-flow-win is-flow-lin");
    if (which) on("is-flow-" + which);
  }

  function termLine(term, html) {
    var line = el("div", null, html);
    term.appendChild(line);
    term.scrollTop = term.scrollHeight;
    return line;
  }

  function typeLine(term, promptHtml, str, speed) {
    var line = termLine(term, promptHtml + '<span></span><span class="duo__caret"></span>');
    var out = line.children[line.children.length - 2];
    return wait(250)
      .then(function () {
        return typeText(out, str, speed, function () {
          term.scrollTop = term.scrollHeight;
        });
      })
      .then(function () {
        return wait(220);
      })
      .then(function () {
        var caret = line.querySelector(".duo__caret");
        if (caret) caret.parentNode.removeChild(caret);
      });
  }

  function lines(term, rows) {
    var chain = Promise.resolve();
    rows.forEach(function (row) {
      chain = chain.then(function () {
        termLine(term, row.html);
        return wait(row.wait);
      });
    });
    return chain;
  }

  function play() {
    runId++;
    var body;
    var row;
    var chain = wait(600)
      .then(ask)
      .then(function () {
        body = turn();
        return wait(600);
      })
      .then(function () {
        row = tool(body, "list_devices");
        return wait(650);
      })
      .then(function () {
        done(row);
        return wait(200);
      })
      .then(function () {
        return say(body, text.found);
      })
      .then(function () {
        return wait(700);
      })
      // The chat becomes the Claude node, and the lines reach both devices.
      .then(function () {
        on("is-node");
        return wait(700);
      })
      .then(function () {
        statusText.textContent = text.sApp;
        on("is-net");
        return wait(700);
      })
      .then(function () {
        on("is-dev");
        return wait(400);
      })
      .then(function () {
        on("is-win");
        return wait(160);
      })
      .then(function () {
        on("is-lin");
        return wait(650);
      })
      // Windows: start the app, open it in Edge, and Pinggy shares it.
      .then(function () {
        flow("win");
        on("is-ps");
        return wait(400);
      })
      .then(function () {
        return typeLine(ps, PS_PROMPT, "npm run dev", 55);
      })
      .then(function () {
        return lines(ps, PS_OUT);
      })
      .then(function () {
        setStatus(text.sLocal);
        return typeLine(ps, PS_PROMPT, PS_OPEN, 26);
      })
      .then(function () {
        on("is-edge");
        return wait(1100);
      })
      .then(function () {
        on("is-edge-on");
        return wait(900);
      })
      .then(function () {
        setStatus(text.sShare);
        return wait(550);
      })
      .then(function () {
        on("is-toast is-tray");
        return wait(1700);
      })
      .then(function () {
        off("is-toast");
        return wait(250);
      })
      // Linux: open Firefox on the tunnel's URL, then check the page.
      .then(function () {
        setStatus(text.sOpen);
        flow("lin");
        on("is-lterm");
        return wait(400);
      })
      .then(function () {
        return typeLine(lt, LT_PROMPT, LT_CMD, 22);
      })
      .then(function () {
        return wait(300);
      })
      .then(function () {
        on("is-ff");
        return wait(1100);
      })
      .then(function () {
        on("is-ff-on");
        return wait(500);
      })
      .then(function () {
        setStatus(text.sCheck);
        on("is-cur");
        return wait(120);
      })
      .then(function () {
        on("is-cur1");
        return wait(700);
      })
      .then(function () {
        on("is-focus");
        return typeText(task, text.newTask, 45);
      })
      .then(function () {
        return wait(200);
      })
      .then(function () {
        off("is-cur1");
        on("is-cur2");
        return wait(700);
      })
      .then(function () {
        on("is-press");
        return wait(170);
      })
      .then(function () {
        off("is-press is-focus");
        task.textContent = "";
        on("is-added");
        return wait(1100);
      })
      .then(function () {
        flow(null);
        off("is-cur");
        setStatus(text.sDone, true);
        return wait(2000);
      })
      // Fold back into the chat, and Claude answers.
      .then(function () {
        off("is-win is-lin");
        return wait(500);
      })
      .then(function () {
        off("is-dev is-net");
        return wait(450);
      })
      .then(function () {
        off("is-node");
        return wait(800);
      })
      .then(function () {
        done(toolRow(body, "<b>" + text.tools + "</b>"));
        return wait(450);
      })
      .then(function () {
        return say(body, text.reply);
      })
      .then(function () {
        return wait(HOLD);
      })
      .then(next);
    chain.catch(noop);
  }

  /* Back to the first frame: the greeting, an empty composer, every
     screen and window closed. Only runs in the chat view, where all of it
     is hidden. */
  function reset() {
    log.innerHTML = "";
    typed.textContent = "";
    ps.innerHTML = "";
    lt.innerHTML = "";
    task.textContent = "";
    statusText.textContent = "";
    statusEl.classList.remove("is-ok", "is-swap");
    off(STATES.join(" "));
  }

  /* Fade the answer out and play again. Off screen, it waits until the
     demo is back in view, so it never runs unseen. */
  function next() {
    if (!inView) {
      waiting = true;
      return;
    }
    waiting = false;
    on("is-clearing");
    return wait(450)
      .then(function () {
        reset();
        off("is-clearing");
        play();
      })
      .catch(noop);
  }

  function drawEndState() {
    termLine(ps, PS_PROMPT + "npm run dev");
    PS_OUT.forEach(function (row) {
      termLine(ps, row.html);
    });
    termLine(ps, PS_PROMPT + PS_OPEN);
    termLine(lt, LT_PROMPT + LT_CMD);
    statusText.textContent = text.sDone;
    statusEl.classList.add("is-ok");
    on("is-chatting is-node is-net is-dev is-win is-lin is-ps is-edge is-edge-on is-tray is-lterm is-ff is-ff-on is-added");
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
        else if (waiting) next();
      },
      { threshold: 0.35 }
    );
    io.observe(root);
  } else {
    inView = true;
    begin();
  }
})();
