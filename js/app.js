(function () {
  var cases = window.CLEARTICKET_CASES || [];
  var state = {
    caseId: cases[0] ? cases[0].id : null,
    view: "overview"
  };

  var pickerEl = document.getElementById("case-picker");
  var stageEl = document.getElementById("stage-bar");
  var bodyEl = document.getElementById("viewer-body");

  var TICKET_FIELDS = [
    ["Title", "title"],
    ["Requester description", "requesterDescription"],
    ["Exact error text", "errorText"],
    ["App and version", "appAndVersion"],
    ["Device and operating system", "deviceAndOs"],
    ["Steps to reproduce", "stepsToReproduce"],
    ["What changed recently", "whatChanged"],
    ["What was already tried", "alreadyTried"],
    ["How many people are affected", "peopleAffected"],
    ["Urgency", "urgency"]
  ];

  function currentCase() {
    for (var i = 0; i < cases.length; i += 1) {
      if (cases[i].id === state.caseId) return cases[i];
    }
    return cases[0];
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isMissing(value) {
    return !value || String(value).toLowerCase() === "not provided";
  }

  function fieldValueHtml(value) {
    var text = value || "not provided";
    if (isMissing(text)) {
      return '<span class="missing">not provided</span>';
    }
    if (String(text).indexOf("not provided") !== -1) {
      return escapeHtml(text).replace(/not provided/g, '<span class="missing">not provided</span>');
    }
    return escapeHtml(text);
  }

  function ticketPlainText(demoCase) {
    var t = demoCase.ticket;
    var lines = TICKET_FIELDS.map(function (pair) {
      return pair[0] + ": " + (t[pair[1]] || "not provided");
    });
    lines.push("Screenshot: original image attached" + (demoCase.extracted.redactions.length ? " (redacted)" : ""));
    return lines.join("\n");
  }

  function mailboxChip(redacted) {
    if (redacted) {
      return '<span class="mail-chip is-redacted">[redacted email]</span>';
    }
    return '<span class="mail-chip">j.patel@northline.example</span>';
  }

  function renderOutlook(redacted) {
    return (
      '<div class="mock mock-outlook" role="img" aria-label="Synthetic Outlook export dialog showing Request timed out">' +
        '<div class="win-titlebar">' +
          '<span class="win-dots" aria-hidden="true"></span>' +
          '<span class="win-title">Outlook — Inbox — Northline Office</span>' +
          mailboxChip(redacted) +
        "</div>" +
        '<div class="outlook-ribbon">' +
          "<span>File</span><span>Home</span><span>Send / Receive</span><span>View</span>" +
        "</div>" +
        '<div class="outlook-body">' +
          '<aside class="outlook-folders">' +
            "<p>Favorites</p><p>Inbox</p><p>Sent Items</p><p>Archive</p>" +
          "</aside>" +
          '<div class="outlook-list">' +
            "<p><strong>Month-end report</strong><span>Need the 30 day CSV</span></p>" +
            "<p><strong>Vendor statement</strong><span>Attached</span></p>" +
            "<p><strong>Front desk</strong><span>Printer still acting up</span></p>" +
            "<p><strong>Office manager</strong><span>Can you resend last month?</span></p>" +
            "<p><strong>Payroll</strong><span>Timesheets due Friday</span></p>" +
            "<p><strong>IT queue</strong><span>Waiting on export</span></p>" +
          "</div>" +
        "</div>" +
        '<div class="dialog">' +
          "<h3>Export to a file</h3>" +
          "<p>Create a file of a specific type.</p>" +
          '<label class="choice is-on">Comma Separated Values (CSV)</label>' +
          '<label class="choice">Outlook Data File (.pst)</label>' +
          '<div class="dialog-row"><span>Folder</span><span>Inbox</span></div>' +
          '<div class="dialog-row"><span>Date range</span><span>Last 30 days</span></div>' +
          '<p class="error-line">Request timed out</p>' +
          '<div class="dialog-actions"><span>Cancel</span><span class="primary">Export</span></div>' +
        "</div>" +
      "</div>"
    );
  }

  function renderVpn() {
    return (
      '<div class="photo-scene" role="img" aria-label="Synthetic phone photo of a laptop showing HarborLink VPN error HL-4419">' +
        '<div class="laptop">' +
          '<div class="laptop-screen">' +
            '<div class="mock mock-vpn">' +
              '<div class="win-titlebar">' +
                '<span class="win-dots" aria-hidden="true"></span>' +
                "<span>HarborLink VPN</span>" +
              "</div>" +
              '<div class="vpn-body">' +
                "<p class=\"vpn-kicker\">Northline Office</p>" +
                "<h3>Disconnected</h3>" +
                '<p class="error-line">Unable to establish a secure tunnel.<br>Error HL-4419</p>' +
                '<div class="vpn-meta"><span>Profile</span><span>Northline Office</span></div>' +
                '<div class="vpn-meta"><span>Last try</span><span>Just now</span></div>' +
                '<div class="dialog-actions"><span class="primary">Connect</span></div>' +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="laptop-base"></div>' +
        "</div>" +
        '<p class="photo-caption">Phone photo of the monitor, taken at an angle</p>' +
      "</div>"
    );
  }

  function renderPrinter() {
    return (
      '<div class="mock mock-printer" role="img" aria-label="Synthetic Windows printer page showing Offline beside a printer panel that says Ready">' +
        '<div class="win-titlebar">' +
          '<span class="win-dots" aria-hidden="true"></span>' +
          "<span>Settings — Printers &amp; scanners</span>" +
        "</div>" +
        '<div class="printer-layout">' +
          '<div class="printer-windows">' +
            "<p class=\"crumb\">Windows 11</p>" +
            "<h3>Office LaserJet</h3>" +
            '<p class="status-bad">Offline</p>' +
            "<p>Jobs in queue: 4</p>" +
            "<p>Driver: not shown</p>" +
            '<div class="queue">' +
              "<p>invoice-1842.pdf — Error</p>" +
              "<p>invoice-1843.pdf — Error</p>" +
            "</div>" +
          "</div>" +
          '<div class="printer-device">' +
            '<div class="printer-top"></div>' +
            '<div class="printer-lcd">Ready</div>' +
            '<div class="printer-slot"></div>' +
            "<p>Office LaserJet</p>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function renderTeams() {
    return (
      '<div class="mock mock-teams" role="img" aria-label="Synthetic Teams meeting where the microphone is not picking up sound">' +
        '<div class="win-titlebar teams-bar">' +
          '<span class="win-dots" aria-hidden="true"></span>' +
          "<span>Teams meeting — Client check-in</span>" +
        "</div>" +
        '<div class="teams-grid">' +
          '<div class="tile speaking"><span>AR</span><em>Alex R.</em></div>' +
          '<div class="tile speaking"><span>MK</span><em>Morgan K.</em></div>' +
          '<div class="tile"><span>JL</span><em>Jordan L.</em></div>' +
          '<div class="tile self"><span>You</span><em>Mic silent</em></div>' +
        "</div>" +
        '<p class="error-line teams-warn">Your microphone isn\'t picking up sound</p>' +
        '<div class="teams-controls">' +
          "<span>Camera</span>" +
          "<span>Headset</span>" +
          '<span class="mic-bad">Mic: Speakers (Room Audio)</span>' +
          "<span>Leave</span>" +
        "</div>" +
      "</div>"
    );
  }

  function renderUpdate() {
    return (
      '<div class="mock mock-update" role="img" aria-label="Synthetic Windows Update screen showing error 0x800f0922 and a rollback">' +
        '<div class="win-titlebar">' +
          '<span class="win-dots" aria-hidden="true"></span>' +
          "<span>Settings — Windows Update</span>" +
        "</div>" +
        '<div class="update-body">' +
          "<p class=\"crumb\">Windows 11</p>" +
          "<h3>Update failed</h3>" +
          '<p class="error-line">We couldn\'t install this update. Error 0x800f0922.</p>' +
          "<p>Undoing changes. Do not turn off your computer.</p>" +
          '<div class="update-row"><span>Cumulative Update KB5034123</span><span>Failed</span></div>' +
          '<div class="progress"><span></span></div>' +
          "<p>Retry</p>" +
        "</div>" +
      "</div>"
    );
  }

  function renderMock(demoCase, redacted) {
    if (demoCase.mock === "outlook") return renderOutlook(redacted);
    if (demoCase.mock === "vpn") return renderVpn();
    if (demoCase.mock === "printer") return renderPrinter();
    if (demoCase.mock === "teams") return renderTeams();
    return renderUpdate();
  }

  function renderInput(demoCase) {
    return (
      '<article class="stage-panel">' +
        '<p class="stage-kicker">Messy input</p>' +
        "<h3>What the user actually sent</h3>" +
        '<p class="one-liner">“' + escapeHtml(demoCase.oneLiner) + '”</p>' +
        renderMock(demoCase, false) +
      "</article>"
    );
  }

  function renderExtracted(demoCase) {
    var facts = demoCase.extracted.facts.map(function (fact) {
      return "<div><dt>" + escapeHtml(fact.label) + "</dt><dd>" + fieldValueHtml(fact.value) + "</dd></div>";
    }).join("");

    var redactionHtml = "";
    if (demoCase.extracted.redactions.length) {
      redactionHtml = demoCase.extracted.redactions.map(function (item) {
        return (
          '<div class="redact-card">' +
            "<p><strong>" + escapeHtml(item.type) + " found</strong></p>" +
            "<p>Visible on the screenshot: <span class=\"secret\">" + escapeHtml(item.original) + "</span></p>" +
            "<p>After redaction: <span class=\"mail-chip is-redacted\">" + escapeHtml(item.replacement) + "</span></p>" +
          "</div>"
        );
      }).join("");
    } else {
      redactionHtml = '<p class="quiet">No password or email address was visible on this capture. The user can still remove anything else before submit.</p>';
    }

    var gaps = demoCase.extracted.gaps.map(function (gap) {
      return "<li>" + escapeHtml(gap) + "</li>";
    }).join("");

    return (
      '<article class="stage-panel">' +
        '<p class="stage-kicker">Extracted from the image</p>' +
        "<h3>What ClearTicket could read</h3>" +
        "<p>" + escapeHtml(demoCase.extracted.summary) + "</p>" +
        '<dl class="fact-list">' + facts + "</dl>" +
        "<h4>Redaction pass</h4>" +
        redactionHtml +
        '<p class="review-note">' + escapeHtml(demoCase.extracted.reviewNote) + "</p>" +
        "<h4>Left unconfirmed</h4>" +
        '<ul class="gap-list">' + gaps + "</ul>" +
      "</article>"
    );
  }

  function renderFollowUp(demoCase) {
    var items = demoCase.followUps.map(function (item, index) {
      return (
        '<li>' +
          "<p class=\"q\">Question " + (index + 1) + ": " + escapeHtml(item.question) + "</p>" +
          "<p class=\"a\">" + escapeHtml(item.answer) + "</p>" +
        "</li>"
      );
    }).join("");

    return (
      '<article class="stage-panel">' +
        '<p class="stage-kicker">Follow-up</p>' +
        "<h3>Only the missing questions, at most three</h3>" +
        '<ol class="qa-list">' + items + "</ol>" +
      "</article>"
    );
  }

  function renderTicket(demoCase) {
    var rows = TICKET_FIELDS.map(function (pair) {
      return (
        "<div>" +
          "<dt>" + escapeHtml(pair[0]) + "</dt>" +
          "<dd>" + fieldValueHtml(demoCase.ticket[pair[1]]) + "</dd>" +
        "</div>"
      );
    }).join("");

    return (
      '<article class="stage-panel ticket-panel">' +
        '<div class="ticket-head">' +
          "<div>" +
            '<p class="stage-kicker">Finished ticket</p>' +
            "<h3>Ready for first touch</h3>" +
          "</div>" +
          '<button type="button" class="copy-btn" data-copy="ticket">Copy ticket</button>' +
        "</div>" +
        '<p class="review-note">In the live product the user reviews and edits this draft, including redactions, before submit. This demo shows the locked canned ticket.</p>' +
        '<dl class="ticket-fields">' + rows + "</dl>" +
        "<h4>Screenshot</h4>" +
        renderMock(demoCase, true) +
        '<p class="copy-status" id="copy-status" hidden></p>' +
        '<label class="copy-fallback" id="copy-fallback" hidden>Ticket text<textarea id="copy-fallback-text" readonly rows="12"></textarea></label>' +
      "</article>"
    );
  }

  function renderOverview(demoCase) {
    return (
      '<div class="before-after">' +
        renderInput(demoCase) +
        renderTicket(demoCase) +
      "</div>"
    );
  }

  function renderPicker() {
    pickerEl.innerHTML = cases.map(function (demoCase) {
      var selected = demoCase.id === state.caseId;
      return (
        '<button type="button" role="tab" class="case-tab' + (selected ? " is-active" : "") +
        '" data-case="' + escapeHtml(demoCase.id) + '" aria-selected="' + selected + '">' +
        escapeHtml(demoCase.label) +
        "</button>"
      );
    }).join("");
  }

  function renderStages() {
    var stages = [
      ["overview", "Before / after"],
      ["input", "1. Messy input"],
      ["extracted", "2. Extracted"],
      ["followup", "3. Follow-up"],
      ["ticket", "4. Finished ticket"]
    ];
    stageEl.innerHTML = stages.map(function (stage) {
      var selected = state.view === stage[0];
      return (
        '<button type="button" role="tab" class="stage-tab' + (selected ? " is-active" : "") +
        '" data-view="' + stage[0] + '" aria-selected="' + selected + '">' +
        stage[1] +
        "</button>"
      );
    }).join("");
  }

  function renderBody() {
    var demoCase = currentCase();
    if (!demoCase) {
      bodyEl.innerHTML = "<p>No demo cases loaded.</p>";
      return;
    }
    if (state.view === "input") bodyEl.innerHTML = renderInput(demoCase);
    else if (state.view === "extracted") bodyEl.innerHTML = renderExtracted(demoCase);
    else if (state.view === "followup") bodyEl.innerHTML = renderFollowUp(demoCase);
    else if (state.view === "ticket") bodyEl.innerHTML = renderTicket(demoCase);
    else bodyEl.innerHTML = renderOverview(demoCase);
  }

  function render() {
    renderPicker();
    renderStages();
    renderBody();
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function showCopyStatus(message) {
    var status = document.getElementById("copy-status");
    if (!status) return;
    status.hidden = false;
    status.textContent = message;
  }

  function showCopyFallback(text) {
    var wrap = document.getElementById("copy-fallback");
    var area = document.getElementById("copy-fallback-text");
    if (!wrap || !area) {
      showCopyStatus("Copy failed. Select the ticket text and copy it manually.");
      return;
    }
    wrap.hidden = false;
    area.value = text;
    area.focus();
    area.select();
    showCopyStatus("Clipboard access was blocked. The ticket text is selected. Press Ctrl+C to copy.");
  }

  function finishCopy(text, copied) {
    if (copied) {
      showCopyStatus("Ticket copied as plain text.");
      return;
    }
    showCopyFallback(text);
  }

  function copyTicket() {
    var text = ticketPlainText(currentCase());
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        finishCopy(text, true);
      }).catch(function () {
        finishCopy(text, fallbackCopy(text));
      });
      return;
    }
    finishCopy(text, fallbackCopy(text));
  }

  pickerEl.addEventListener("click", function (event) {
    var button = event.target.closest("[data-case]");
    if (!button) return;
    state.caseId = button.getAttribute("data-case");
    render();
  });

  stageEl.addEventListener("click", function (event) {
    var button = event.target.closest("[data-view]");
    if (!button) return;
    state.view = button.getAttribute("data-view");
    render();
  });

  bodyEl.addEventListener("click", function (event) {
    if (event.target.closest("[data-copy='ticket']")) copyTicket();
  });

  render();
})();
