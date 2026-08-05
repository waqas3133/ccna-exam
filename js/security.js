/**
 * Security & Anti-Cheating Engine for CCNA Exam Platform
 * Enforces Fullscreen, Tab-switch detection, Focus monitoring, Event Logging,
 * Shortcut blocking, and Network status management.
 */

window.ExamSecurity = (function () {
  let isExamActive = false;
  let tabSwitchCount = 0;
  let fullscreenExitCount = 0;
  let focusLossCount = 0;
  let mouseLeaveCount = 0;
  let lastInactiveTime = null;
  let inactiveCheckTimer = null;

  const securityLogs = [];

  function logEvent(type, severity, details = "") {
    const timestamp = new Date().toISOString();
    const logEntry = { timestamp, type, severity, details };
    securityLogs.push(logEntry);
    console.warn(`[SECURITY LOG - ${severity.toUpperCase()}] ${type}: ${details}`);

    if (window.ExamStorage && window.ExamStorage.saveSecurityLogs) {
      window.ExamStorage.saveSecurityLogs(securityLogs);
    }
    return logEntry;
  }

  function initSecurity() {
    // 1. Right Click Prevention
    document.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      logEvent("RIGHT_CLICK_ATTEMPT", "warning", "User attempted to open context menu.");
      showWarningModal("Right-click context menu is disabled during the exam.");
      return false;
    });

    // 2. Copy/Paste/Cut Prevention
    ["copy", "paste", "cut", "drag", "drop"].forEach((eventType) => {
      document.addEventListener(eventType, (e) => {
        e.preventDefault();
        logEvent(`${eventType.toUpperCase()}_ATTEMPT`, "warning", `User attempted to ${eventType} content.`);
        showWarningModal(`Copying, pasting, and dragging content is strictly prohibited.`);
        return false;
      });
    });

    // 3. Keyboard Shortcut Blocking
    document.addEventListener("keydown", (e) => {
      if (!isExamActive) return;

      const key = e.key ? e.key.toUpperCase() : "";
      const isCtrl = e.ctrlKey || e.metaKey;

      // F12 or Inspect shortcuts or Ctrl+C/V/U/P/S
      if (
        key === "F12" ||
        (isCtrl && (key === "C" || key === "V" || key === "U" || key === "P" || key === "S" || key === "A" || key === "X")) ||
        (isCtrl && e.shiftKey && (key === "I" || key === "J" || key === "C" || key === "K" || key === "M"))
      ) {
        e.preventDefault();
        e.stopPropagation();
        logEvent("KEYBOARD_SHORTCUT_BLOCKED", "warning", `Blocked shortcut key: ${key}`);
        showWarningModal(`Keyboard shortcut (${key}) is blocked for exam security.`);
        return false;
      }
    });

    // 4. Tab / Window Switch Prevention (visibilitychange)
    document.addEventListener("visibilitychange", () => {
      if (!isExamActive) return;

      if (document.hidden) {
        tabSwitchCount++;
        lastInactiveTime = Date.now();
        logEvent("TAB_SWITCH", "critical", `User switched tab/minimized window. Count: ${tabSwitchCount}`);

        // Start 5-second inactivity timer auto-submit rule
        inactiveCheckTimer = setTimeout(() => {
          if (document.hidden && isExamActive) {
            logEvent("AUTO_SUBMIT_INACTIVE", "critical", "Tab inactive for > 5 seconds. Triggering auto-submit.");
            if (window.ExamApp && window.ExamApp.autoSubmitExam) {
              window.ExamApp.autoSubmitExam("Tab inactive for over 5 seconds (Anti-cheating violation)");
            }
          }
        }, 5000);

        if (tabSwitchCount >= 2) {
          logEvent("TAB_SWITCH_MAX_EXCEEDED", "critical", "Maximum allowed tab switches (2) exceeded.");
          if (window.ExamApp && window.ExamApp.autoSubmitExam) {
            window.ExamApp.autoSubmitExam("Exceeded maximum tab switch limit (2 times). Exam terminated.");
          }
        } else {
          showWarningModal(
            `<strong>WARNING (Strike ${tabSwitchCount}/2):</strong> You switched tabs or minimized the browser! Standard anti-cheating policy prohibits switching tabs. A 2nd violation will terminate and auto-submit your exam immediately.`
          );
        }
      } else {
        // Returned to tab
        if (inactiveCheckTimer) {
          clearTimeout(inactiveCheckTimer);
        }
        lastInactiveTime = null;
      }
    });

    // 5. Window Blur & Focus Tracking
    window.addEventListener("blur", () => {
      if (!isExamActive) return;
      focusLossCount++;
      logEvent("FOCUS_LOSS", "warning", `Window lost focus. Total count: ${focusLossCount}`);
    });

    window.addEventListener("focus", () => {
      if (!isExamActive) return;
      logEvent("FOCUS_REGAINED", "info", "Window regained focus.");
    });

    // 6. Mouse Leaving Window Bounds
    document.addEventListener("mouseleave", () => {
      if (!isExamActive) return;
      mouseLeaveCount++;
      logEvent("MOUSE_LEAVE", "info", `Cursor left exam viewport boundary. Count: ${mouseLeaveCount}`);
    });

    // 7. Fullscreen Change Monitoring
    const handleFullscreenChange = () => {
      if (!isExamActive) return;

      const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);

      if (!isFS) {
        fullscreenExitCount++;
        logEvent("FULLSCREEN_EXIT", "critical", `User exited full screen. Count: ${fullscreenExitCount}`);

        showWarningModal(
          `<strong>SECURITY ALERT:</strong> Full-Screen mode was exited! You must stay in full-screen mode. Re-entering full-screen automatically...`
        );

        // Attempt re-enter after brief pause or auto-submit if persistent
        setTimeout(() => {
          if (isExamActive && !document.fullscreenElement) {
            requestFullscreenMode().catch(() => {
              if (fullscreenExitCount >= 2 && window.ExamApp && window.ExamApp.autoSubmitExam) {
                window.ExamApp.autoSubmitExam("Exited Full-Screen mode repeatedly.");
              }
            });
          }
        }, 2000);
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("mozfullscreenchange", handleFullscreenChange);
    document.addEventListener("MSFullscreenChange", handleFullscreenChange);

    // 8. Navigation History Blocking (Prevent Back/Forward button)
    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", () => {
      if (isExamActive) {
        window.history.pushState(null, "", window.location.href);
        logEvent("NAVIGATION_ATTEMPT", "warning", "User attempted browser Back/Forward navigation.");
        showWarningModal("Browser back/forward navigation is disabled during the exam.");
      }
    });

    // 9. Prevent page unload / refresh
    window.addEventListener("beforeunload", (e) => {
      if (isExamActive) {
        logEvent("UNLOAD_ATTEMPT", "critical", "User attempted to close or refresh page.");
        e.preventDefault();
        e.returnValue = "Exam is in progress. Navigating away will submit your exam attempt.";
        return e.returnValue;
      }
    });

    // 10. Network Status Listeners
    window.addEventListener("online", () => {
      logEvent("NETWORK_RECONNECTED", "info", "Network connection restored.");
      showNetworkBanner(true);
      if (window.ExamApp && window.ExamApp.syncOfflineData) {
        window.ExamApp.syncOfflineData();
      }
    });

    window.addEventListener("offline", () => {
      logEvent("NETWORK_DISCONNECTED", "warning", "Network connection lost. Saving answers locally.");
      showNetworkBanner(false);
    });

    // 11. Disable WebRTC Peer Connections for Screen Sharing Prevention
    disableWebRTC();
  }

  function requestFullscreenMode() {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      return elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      return elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      return elem.msRequestFullscreen();
    } else if (elem.mozRequestFullScreen) {
      return elem.mozRequestFullScreen();
    }
    return Promise.reject("Fullscreen API not supported");
  }

  function disableWebRTC() {
    try {
      if (window.RTCPeerConnection) {
        const origPeerConnection = window.RTCPeerConnection;
        window.RTCPeerConnection = function (...args) {
          logEvent("WEBRTC_ATTEMPT", "critical", "Attempted WebRTC peer connection (possible screen sharing/streaming).");
          console.warn("WebRTC connections disabled for exam security.");
          return new origPeerConnection(...args);
        };
      }
    } catch (err) {
      console.warn("WebRTC guard error:", err);
    }
  }

  function startExamSecurity() {
    isExamActive = true;
    tabSwitchCount = 0;
    fullscreenExitCount = 0;
    focusLossCount = 0;
    mouseLeaveCount = 0;
    securityLogs.length = 0; // reset logs

    logEvent("EXAM_SECURITY_STARTED", "info", "Exam anti-cheating proctoring engine activated.");
    requestFullscreenMode().catch((err) => {
      logEvent("FULLSCREEN_REQUEST_FAILED", "warning", `Fullscreen failed: ${err.message || err}`);
    });
  }

  function stopExamSecurity() {
    isExamActive = false;
    if (inactiveCheckTimer) clearTimeout(inactiveCheckTimer);
    logEvent("EXAM_SECURITY_STOPPED", "info", "Exam anti-cheating engine deactivated.");

    if (document.fullscreenElement) {
      if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
    }
  }

  function showWarningModal(htmlMessage) {
    let modal = document.getElementById("security-warning-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "security-warning-modal";
      modal.className = "modal-overlay security-modal-overlay";
      modal.innerHTML = `
        <div class="modal-card warning-card pulse-warning">
          <div class="warning-header">
            <span class="warning-icon">⚠️</span>
            <h3>SECURITY & ANTI-CHEATING ALERT</h3>
          </div>
          <div class="modal-body" id="security-warning-msg"></div>
          <div class="modal-footer">
            <button class="btn btn-primary" id="btn-ack-security">I Understand & Acknowledge</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      document.getElementById("btn-ack-security").addEventListener("click", () => {
        modal.classList.remove("active");
        if (isExamActive && !document.fullscreenElement) {
          requestFullscreenMode().catch(() => {});
        }
      });
    }

    document.getElementById("security-warning-msg").innerHTML = htmlMessage;
    modal.classList.add("active");
  }

  function showNetworkBanner(isOnline) {
    let banner = document.getElementById("network-status-banner");
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "network-status-banner";
      banner.className = "network-banner";
      document.body.appendChild(banner);
    }

    if (isOnline) {
      banner.className = "network-banner online";
      banner.innerHTML = "<span>🟢 Connection Restored. Local answers synced safely.</span>";
      setTimeout(() => { banner.style.display = "none"; }, 4000);
    } else {
      banner.className = "network-banner offline";
      banner.style.display = "block";
      banner.innerHTML = "<span>🔴 Connection Lost! Offline mode active. All progress is saved locally.</span>";
    }
  }

  function getMetrics() {
    return {
      tabSwitchCount,
      fullscreenExitCount,
      focusLossCount,
      mouseLeaveCount,
      totalViolations: tabSwitchCount + fullscreenExitCount + Math.floor(focusLossCount / 2),
      logs: [...securityLogs]
    };
  }

  // Initialize event listeners on page load
  document.addEventListener("DOMContentLoaded", initSecurity);

  return {
    startExamSecurity,
    stopExamSecurity,
    logEvent,
    getMetrics,
    requestFullscreenMode,
    showWarningModal
  };
})();
