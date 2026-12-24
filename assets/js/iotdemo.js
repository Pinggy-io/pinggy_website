/* IoT demo (layouts/shortcodes/iot-demo.html, the hero visual on
   /iot-remote-access/). Plays when it comes into view, then loops while
   it stays on screen:

   1. Dial out: a Raspberry Pi behind CGNAT, a gateway on 4G and a kiosk
      behind a firewall each draw a line up to Pinggy and turn Online in
      the dashboard's device list.
   2. Overview: a cursor opens greenhouse-pi, and its CPU and memory
      meters fill.
   3. Terminal: the shell reads the board's temperature and the last lines
      of the sensor log.
   4. Tunnels: the saved `dashboard` tunnel starts, and its HTTPS link
      opens the Pi's own web page in a second tab, where the chart draws.
   5. Power cut: the tab closes, the browser goes back to the list, and
      the devices go offline one by one. The next run brings them back
      online, as autostart does, so the loop has no jump.

   Each step is a state class on .iotdemo, with CSS transitions, so taking
   a class away plays a step backwards. The stage is drawn at 560 x 528 and
   scaled to the column through --iot-s. Under reduced motion it draws the
   finished story at once and stays there. Returns at once on pages
   without the demo. */
(function () {
  var root = document.querySelector("[data-iot-demo]");
  if (!root) return;

  var reduce =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stage = root.querySelector(".iotdemo__stage");
  var cursor = root.querySelector(".iotcursor");
  var term = root.querySelector("[data-iot-term]");
  var statusEl = root.querySelector(".iotstatus");
  var statusText = root.querySelector("[data-iot-status]");
  var target = {
    row: root.querySelector("[data-iot-row] b"),
    term: root.querySelector('[data-iot-tab="term"]'),
    tun: root.querySelector('[data-iot-tab="tun"]'),
    start: root.querySelector("[data-iot-start]"),
    url: root.querySelector("[data-iot-url]")
  };
  function attr(name) {
    return root.getAttribute("data-" + name) || "";
  }
  var text = {
    dial: attr("s-dial"),
    back: attr("s-back"),
    online: attr("s-online"),
    open: attr("s-open"),
    check: attr("s-check"),
    share: attr("s-share"),
    done: attr("s-done"),
    power: attr("s-power")
  };

  /* The stage is drawn at 560 x 528; scale it to the column. */
  var W = 560;
  function fit() {
    var w = root.clientWidth;
    if (w) root.style.setProperty("--iot-s", (w / W).toFixed(4));
  }
  fit();
  if ("ResizeObserver" in window) new ResizeObserver(fit).observe(root);
  else window.addEventListener("resize", fit);

  /* What the Pi's shell prints. The temperature comes from the board's
     firmware tool; the sensor log matches the web page's readings. */
  var PROMPT =
    '<span class="t-host">pi@greenhouse-pi</span>:<span class="t-path">~</span>$ ';
  var TEMP = "vcgencmd measure_temp";
  var TEMP_OUT = "temp=48.3'C";
  var TAIL = "tail -n 3 sensors.csv";
  var TAIL_OUT = [
    "2026-12-20 11:38,24.0,61,41",
    "2026-12-20 11:39,24.2,60,41",
    "2026-12-20 11:40,24.3,60,41"
  ];

  var runId = 0;
  var runs = 0;
  var started = false;
  var inView = false;
  var waiting = false; // the end has been held and waits to come back into view

  /* How long the finished story stays before the power cut. */
  var HOLD = 3500;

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

  function on(cls) {
    root.classList.add.apply(root.classList, cls.split(" "));
  }

  function off(cls) {
    root.classList.remove.apply(root.classList, cls.split(" "));
  }

  /* The status line beside the Pinggy pill: a spinner while something
     runs, a check when it is done. A new text fades the old one out. */
  function setStatus(str, ok) {
    if (!root.classList.contains("is-status")) {
      statusText.textContent = str;
      statusEl.classList.toggle("is-ok", !!ok);
      on("is-status");
      return Promise.resolve();
    }
    statusEl.classList.add("is-swap");
    return wait(200).then(function () {
      statusText.textContent = str;
      statusEl.classList.toggle("is-ok", !!ok);
      statusEl.classList.remove("is-swap");
    });
  }

  /* Move the cursor to an element, in stage pixels: its left edge plus
     dx, its middle plus dy. */
  function moveTo(el, dx, dy, ms) {
    var s = stage.getBoundingClientRect();
    var r = el.getBoundingClientRect();
    var k = s.width / W || 1;
    var x = (r.left - s.left) / k + (dx == null ? r.width / k / 2 : dx);
    var y = (r.top - s.top) / k + r.height / k / 2 + (dy || 0);
    cursor.style.setProperty("--cx", x.toFixed(1) + "px");
    cursor.style.setProperty("--cy", y.toFixed(1) + "px");
    // The move takes 0.6s; the cursor then rests a moment before it clicks.
    return wait((ms || 650) + 160);
  }

  function click() {
    on("is-press");
    return wait(150).then(function () {
      off("is-press");
    });
  }

  function termLine(html) {
    var line = document.createElement("div");
    line.innerHTML = html;
    term.appendChild(line);
    return line;
  }

  /* Type a command at the prompt: caret, then the text, then the caret
     goes. */
  function typeLine(cmd, speed, after) {
    var line = termLine(PROMPT + '<span data-typed></span><span class="duo__caret"></span>');
    var out = line.querySelector("[data-typed]");
    var i = 0;
    function next() {
      if (i >= cmd.length) return Promise.resolve();
      out.textContent += cmd.charAt(i++);
      return wait(speed + Math.floor(Math.random() * speed * 0.7)).then(next);
    }
    return wait(300)
      .then(next)
      .then(function () {
        return wait(after);
      })
      .then(function () {
        var c = line.querySelector(".duo__caret");
        if (c) c.parentNode.removeChild(c);
      });
  }

  /* One device dials out: its line draws to Pinggy with traffic on it,
     then it turns online in its tile and in the list. */
  function connect(n) {
    on("is-w" + n + " is-f" + n);
    return wait(420).then(function () {
      on("is-on" + n);
      return wait(380);
    });
  }

  function play() {
    runId++;
    var first = runs === 0;
    runs++;
    var chain = wait(500)
      .then(function () {
        return setStatus(first ? text.dial : text.back);
      })
      .then(function () {
        return wait(300);
      })
      .then(function () {
        return connect(1);
      })
      .then(function () {
        return connect(2);
      })
      .then(function () {
        return connect(3);
      })
      .then(function () {
        off("is-f1 is-f2 is-f3");
        return setStatus(text.online, true);
      })
      .then(function () {
        return wait(1200);
      })
      // Open greenhouse-pi: its Overview.
      .then(function () {
        return setStatus(text.open);
      })
      .then(function () {
        on("is-cur");
        return wait(120);
      })
      .then(function () {
        return moveTo(target.row, 30, 0);
      })
      .then(function () {
        on("is-hover-row");
        return wait(220);
      })
      .then(click)
      .then(function () {
        off("is-hover-row");
        on("is-dev is-f1 is-fh");
        return wait(2000);
      })
      // Terminal: the board's temperature and the sensor log.
      .then(function () {
        return setStatus(text.check);
      })
      .then(function () {
        return moveTo(target.term, null, 0, 600);
      })
      .then(click)
      .then(function () {
        on("is-term");
        return wait(250);
      })
      .then(function () {
        return typeLine(TEMP, 30, 250);
      })
      .then(function () {
        termLine(TEMP_OUT);
        return wait(450);
      })
      .then(function () {
        return typeLine(TAIL, 30, 250);
      })
      .then(function () {
        TAIL_OUT.forEach(termLine);
        termLine(PROMPT + '<span class="duo__caret"></span>');
        return wait(1400);
      })
      // Tunnels: start the saved dashboard tunnel.
      .then(function () {
        return setStatus(text.share);
      })
      .then(function () {
        return moveTo(target.tun, null, 0, 600);
      })
      .then(click)
      .then(function () {
        on("is-tun");
        return wait(300);
      })
      .then(function () {
        off("is-term");
        return wait(300);
      })
      .then(function () {
        return moveTo(target.start, null, 0, 650);
      })
      .then(function () {
        on("is-press-start");
        return click();
      })
      .then(function () {
        off("is-press-start");
        return wait(300);
      })
      .then(function () {
        on("is-tun-on");
        return wait(1000);
      })
      // Open the link: the Pi's own web page in a new tab.
      .then(function () {
        return moveTo(target.url, 60, 0, 650);
      })
      .then(function () {
        on("is-hover-url");
        return wait(250);
      })
      .then(click)
      .then(function () {
        off("is-hover-url");
        on("is-web");
        return wait(350);
      })
      .then(function () {
        off("is-cur");
        return wait(450);
      })
      .then(function () {
        return setStatus(text.done, true);
      })
      .then(function () {
        return wait(1250);
      })
      .then(function () {
        off("is-f1 is-fh");
        return wait(HOLD);
      })
      .then(next);
    chain.catch(noop);
  }

  /* The power cut, which is also the way back to the first frame: the
     web page's tab closes, the browser goes back to the list, and the
     devices go offline one by one. Off screen, it waits until the demo is
     back in view, so it never runs unseen. */
  function next() {
    if (!inView) {
      waiting = true;
      return;
    }
    waiting = false;
    var id = runId;
    return setStatus(text.power)
      .then(function () {
        off("is-web");
        // Hidden since the link was opened: back to its first spot.
        cursor.style.removeProperty("--cx");
        cursor.style.removeProperty("--cy");
        return wait(500);
      })
      .then(function () {
        off("is-dev");
        return wait(400);
      })
      .then(function () {
        off("is-tun-on is-tun is-term");
        term.innerHTML = "";
        return wait(300);
      })
      .then(function () {
        off("is-on3 is-w3");
        return wait(380);
      })
      .then(function () {
        off("is-on2 is-w2");
        return wait(380);
      })
      .then(function () {
        off("is-on1 is-w1");
        return wait(1100);
      })
      .then(function () {
        if (id === runId) play();
      })
      .catch(noop);
  }

  function drawEndState() {
    termLine(PROMPT + TEMP);
    termLine(TEMP_OUT);
    termLine(PROMPT + TAIL);
    TAIL_OUT.forEach(termLine);
    statusText.textContent = text.done;
    statusEl.classList.add("is-ok");
    on("is-status is-w1 is-w2 is-w3 is-on1 is-on2 is-on3 is-dev is-tun is-tun-on is-web");
  }

  function begin() {
    if (started) return;
    started = true;
    play();
  }

  // Under reduced motion nothing plays, so the end state is drawn at once.
  if (reduce) {
    drawEndState();
    return;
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
