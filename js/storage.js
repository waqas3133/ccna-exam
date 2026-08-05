/**
 * Storage & Database Engine for CCNA Exam Platform
 * IndexedDB persistence, AES Web Crypto encryption, state auto-save,
 * and JSON/CSV export capabilities for instructor review.
 */

window.ExamStorage = (function () {
  const DB_NAME = "CCNA_ExamDB";
  const DB_VERSION = 1;
  let dbPromise = null;
  let cryptoKey = null;

  // Initialize WebCrypto Key derived from a fixed salt + master secret
  async function getEncryptionKey() {
    if (cryptoKey) return cryptoKey;

    try {
      const enc = new TextEncoder();
      const masterSecret = enc.encode("CCNA_EXAM_SECURE_KEY_2026_PROCTOR");
      const keyMaterial = await window.crypto.subtle.importKey(
        "raw",
        masterSecret,
        { name: "PBKDF2" },
        false,
        ["deriveBits", "deriveKey"]
      );

      cryptoKey = await window.crypto.subtle.deriveKey(
        {
          name: "PBKDF2",
          salt: enc.encode("CiscoCCNAExamSalt"),
          iterations: 100000,
          hash: "SHA-256"
        },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
      );
      return cryptoKey;
    } catch (err) {
      console.error("Crypto Key Derivation Failed:", err);
      return null;
    }
  }

  // Encrypt JSON object to AES-GCM Base64 string
  async function encryptData(dataObj) {
    try {
      const key = await getEncryptionKey();
      if (!key) return JSON.stringify(dataObj);

      const enc = new TextEncoder();
      const encodedData = enc.encode(JSON.stringify(dataObj));
      const iv = window.crypto.getRandomValues(new Uint8Array(12));

      const encryptedContent = await window.crypto.subtle.encrypt(
        { name: "AES-GCM", iv: iv },
        key,
        encodedData
      );

      const combined = new Uint8Array(iv.length + encryptedContent.byteLength);
      combined.set(iv, 0);
      combined.set(new Uint8Array(encryptedContent), iv.length);

      return btoa(String.fromCharCode.apply(null, combined));
    } catch (e) {
      console.warn("Encryption fallback to JSON:", e);
      return JSON.stringify(dataObj);
    }
  }

  // Decrypt AES-GCM Base64 string back to JSON object
  async function decryptData(encryptedBase64) {
    try {
      const key = await getEncryptionKey();
      if (!key) return JSON.parse(encryptedBase64);

      const binaryStr = atob(encryptedBase64);
      const combined = new Uint8Array(binaryStr.length);
      for (let i = 0; i < binaryStr.length; i++) {
        combined[i] = binaryStr.charCodeAt(i);
      }

      const iv = combined.slice(0, 12);
      const data = combined.slice(12);

      const decryptedContent = await window.crypto.subtle.decrypt(
        { name: "AES-GCM", iv: iv },
        key,
        data
      );

      const dec = new TextDecoder();
      return JSON.parse(dec.decode(decryptedContent));
    } catch (e) {
      console.warn("Decryption fallback/parse:", e);
      try {
        return JSON.parse(encryptedBase64);
      } catch (err) {
        return null;
      }
    }
  }

  // Open / Initialize IndexedDB
  function initDB() {
    if (dbPromise) return dbPromise;

    dbPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        console.warn("IndexedDB not supported, falling back to LocalStorage.");
        resolve(null);
        return;
      }

      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains("sessions")) {
          db.createObjectStore("sessions", { keyPath: "sessionId" });
        }
        if (!db.objectStoreNames.contains("active_progress")) {
          db.createObjectStore("active_progress", { keyPath: "sessionId" });
        }
        if (!db.objectStoreNames.contains("audit_logs")) {
          db.createObjectStore("audit_logs", { keyPath: "id", autoIncrement: true });
        }
      };

      request.onsuccess = (event) => {
        resolve(event.target.result);
      };

      request.onerror = (event) => {
        console.error("IndexedDB Open Failed:", event.target.error);
        resolve(null);
      };
    });

    return dbPromise;
  }

  // Save session record to IndexedDB and LocalStorage fallback
  async function saveSession(sessionRecord) {
    const encryptedPayload = await encryptData(sessionRecord);

    // Save to LocalStorage fallback
    try {
      const allSessionsRaw = localStorage.getItem("CCNA_EXAM_SESSIONS") || "[]";
      let allSessions = JSON.parse(allSessionsRaw);
      allSessions = allSessions.filter((s) => s.sessionId !== sessionRecord.sessionId);
      allSessions.push({
        sessionId: sessionRecord.sessionId,
        studentId: sessionRecord.studentId,
        userName: sessionRecord.userName,
        timestamp: sessionRecord.startTime,
        payload: encryptedPayload
      });
      localStorage.setItem("CCNA_EXAM_SESSIONS", JSON.stringify(allSessions));
    } catch (err) {
      console.warn("LocalStorage save issue:", err);
    }

    // Save to IndexedDB
    const db = await initDB();
    if (db) {
      return new Promise((resolve) => {
        const tx = db.transaction("sessions", "readwrite");
        const store = tx.objectStore("sessions");
        store.put({
          sessionId: sessionRecord.sessionId,
          studentId: sessionRecord.studentId,
          userName: sessionRecord.userName,
          updatedAt: new Date().toISOString(),
          encryptedData: encryptedPayload
        });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    }
  }

  // Save 5-second auto-save progress
  async function saveActiveProgress(progressObj) {
    const encryptedPayload = await encryptData(progressObj);

    try {
      localStorage.setItem("CCNA_EXAM_ACTIVE_PROGRESS", encryptedPayload);
    } catch (e) {}

    const db = await initDB();
    if (db) {
      const tx = db.transaction("active_progress", "readwrite");
      tx.objectStore("active_progress").put({
        sessionId: progressObj.sessionId,
        encryptedData: encryptedPayload,
        timestamp: new Date().toISOString()
      });
    }
  }

  // Load Active Progress (for resume if crashed)
  async function getActiveProgress() {
    let encryptedPayload = null;

    try {
      encryptedPayload = localStorage.getItem("CCNA_EXAM_ACTIVE_PROGRESS");
    } catch (e) {}

    if (!encryptedPayload) {
      const db = await initDB();
      if (db) {
        encryptedPayload = await new Promise((resolve) => {
          const tx = db.transaction("active_progress", "readonly");
          const req = tx.objectStore("active_progress").getAll();
          req.onsuccess = () => {
            if (req.result && req.result.length > 0) {
              resolve(req.result[req.result.length - 1].encryptedData);
            } else resolve(null);
          };
          req.onerror = () => resolve(null);
        });
      }
    }

    if (encryptedPayload) {
      return await decryptData(encryptedPayload);
    }
    return null;
  }

  // Clear Active Progress on exam submission
  async function clearActiveProgress() {
    try {
      localStorage.removeItem("CCNA_EXAM_ACTIVE_PROGRESS");
    } catch (e) {}

    const db = await initDB();
    if (db) {
      const tx = db.transaction("active_progress", "readwrite");
      tx.objectStore("active_progress").clear();
    }
  }

  // Load all sessions for instructor portal
  async function getAllSessions() {
    const sessionList = [];

    // LocalStorage fallback
    try {
      const raw = localStorage.getItem("CCNA_EXAM_SESSIONS");
      if (raw) {
        const lsSessions = JSON.parse(raw);
        for (const s of lsSessions) {
          const decrypted = await decryptData(s.payload);
          if (decrypted) sessionList.push(decrypted);
        }
      }
    } catch (e) {}

    // IndexedDB check
    const db = await initDB();
    if (db) {
      const dbSessions = await new Promise((resolve) => {
        const tx = db.transaction("sessions", "readonly");
        const req = tx.objectStore("sessions").getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      });

      for (const item of dbSessions) {
        if (!sessionList.some((s) => s.sessionId === item.sessionId)) {
          const decrypted = await decryptData(item.encryptedData);
          if (decrypted) sessionList.push(decrypted);
        }
      }
    }

    return sessionList;
  }

  // Save audit logs
  async function saveSecurityLogs(logs) {
    try {
      localStorage.setItem("CCNA_EXAM_AUDIT_LOGS", JSON.stringify(logs));
    } catch (e) {}
  }

  // Export session data as JSON file
  function exportAsJSON(sessionData) {
    const filename = `CCNA_Exam_Report_${sessionData.studentId}_${sessionData.sessionId.slice(0, 8)}.json`;
    const jsonStr = JSON.stringify(sessionData, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Export session data as CSV file for Instructor Review
  function exportAsCSV(sessionData) {
    const filename = `CCNA_Exam_Report_${sessionData.studentId}_${sessionData.sessionId.slice(0, 8)}.csv`;

    let csvContent = "CCNA CERTIFICATION EXAMINATION ATTEMPT REPORT\n";
    csvContent += `Student Name,${escapeCSV(sessionData.userName)}\n`;
    csvContent += `Student ID,${escapeCSV(sessionData.studentId)}\n`;
    csvContent += `Session ID,${escapeCSV(sessionData.sessionId)}\n`;
    csvContent += `Status,${escapeCSV(sessionData.status)}\n`;
    csvContent += `Start Time,${escapeCSV(sessionData.startTime)}\n`;
    csvContent += `End Time,${escapeCSV(sessionData.endTime)}\n`;
    csvContent += `Duration (minutes),${(sessionData.durationSeconds / 60).toFixed(1)}\n`;
    csvContent += `Total Score,${sessionData.score} / ${sessionData.maxScore}\n`;
    csvContent += `Percentage,${sessionData.percentage}%\n`;
    csvContent += `Passing Grade,${sessionData.percentage >= 80 ? "PASS" : "FAIL"}\n\n`;

    csvContent += "TOPIC PERFORMANCE BREAKDOWN\n";
    csvContent += "Topic Name,Correct,Total,Percentage,Status\n";
    if (sessionData.topicBreakdown) {
      Object.keys(sessionData.topicBreakdown).forEach((topic) => {
        const t = sessionData.topicBreakdown[topic];
        const status = t.percentage >= 60 ? "STRONG" : "WEAK";
        csvContent += `${escapeCSV(topic)},${t.correct},${t.total},${t.percentage}%,${status}\n`;
      });
    }

    csvContent += "\nANTI-CHEATING AUDIT METRICS\n";
    csvContent += `Tab Switch Count,${sessionData.securityMetrics?.tabSwitchCount || 0}\n`;
    csvContent += `Fullscreen Exit Count,${sessionData.securityMetrics?.fullscreenExitCount || 0}\n`;
    csvContent += `Focus Loss Count,${sessionData.securityMetrics?.focusLossCount || 0}\n`;
    csvContent += `Mouse Leave Count,${sessionData.securityMetrics?.mouseLeaveCount || 0}\n`;

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function escapeCSV(str) {
    if (!str) return '""';
    const s = String(str).replace(/"/g, '""');
    return `"${s}"`;
  }

  return {
    saveSession,
    saveActiveProgress,
    getActiveProgress,
    clearActiveProgress,
    getAllSessions,
    saveSecurityLogs,
    exportAsJSON,
    exportAsCSV
  };
})();
