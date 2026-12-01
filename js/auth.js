/* ==========================================================
   VOYAGE LUXE — DEMO LOGIN & REGISTRATION MODULE
   ========================================================== */
(function () {
  "use strict";

  const store = window.VoyageStore;
  const ui = window.VoyageUI;
  if (!store) return;

  // Toggle show/hide password buttons
  document.querySelectorAll("[data-toggle-pw]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.togglePw);
      if (!target) return;
      const isHidden = target.type === "password";
      target.type = isHidden ? "text" : "password";
      btn.textContent = isHidden ? "Hide" : "Show";
    });
  });

  function setFieldError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  /* ---------- Login Page ---------- */
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    const emailInput = document.getElementById("loginEmail");
    const pwInput = document.getElementById("loginPassword");
    const formErr = document.getElementById("loginFormError");
    const demoBtn = document.getElementById("demoLoginBtn");

    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (formErr) formErr.hidden = true;
      setFieldError("loginEmailError", "");
      setFieldError("loginPasswordError", "");

      const email = emailInput.value.trim();
      const password = pwInput.value;
      let ok = true;

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError("loginEmailError", "Please enter a valid email address.");
        ok = false;
      }
      if (!password) {
        setFieldError("loginPasswordError", "Please enter your password.");
        ok = false;
      }
      if (!ok) return;

      const res = await store.loginUser(email, password);
      if (!res.ok) {
        if (formErr) {
          formErr.textContent = res.error;
          formErr.hidden = false;
        }
        return;
      }

      if (ui) ui.toast(`Welcome back, ${res.user.name}!`, "success");
      window.location.href = "profile.html";
    });

    if (demoBtn) {
      demoBtn.addEventListener("click", async () => {
        await store.loginDemoAccount();
        if (ui) ui.toast("Signed in as Demo Traveler.", "success");
        window.location.href = "profile.html";
      });
    }
  }

  /* ---------- Registration Page ---------- */
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    const nameInput = document.getElementById("regName");
    const emailInput = document.getElementById("regEmail");
    const phoneInput = document.getElementById("regPhone");
    const pwInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("regConfirm");
    const strengthFill = document.getElementById("pwStrengthFill");
    const strengthText = document.getElementById("pwStrengthText");
    const formErr = document.getElementById("registerFormError");

    function evaluatePassword(pw) {
      let score = 0;
      if (pw.length >= 8) score++;
      if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
      if (/\d/.test(pw)) score++;
      if (/[^A-Za-z0-9]/.test(pw)) score++;
      return score;
    }

    if (pwInput && strengthFill && strengthText) {
      pwInput.addEventListener("input", () => {
        const val = pwInput.value;
        const score = evaluatePassword(val);
        const widths = ["0%", "25%", "50%", "75%", "100%"];
        const colors = ["#ccc", "#e74c3c", "#e67e22", "#d6b36a", "#1f8a5b"];
        const labels = [
          "Use at least 8 characters with uppercase, lowercase, numbers, or symbols.",
          "Weak — add more characters, numbers, and symbols.",
          "Fair — add uppercase letters or symbols to strengthen.",
          "Good — strong enough for demo registration.",
          "Strong password!"
        ];
        strengthFill.style.width = val ? widths[score] : "0%";
        strengthFill.style.background = colors[score];
        strengthText.textContent = labels[val ? score : 0];
      });
    }

    registerForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (formErr) formErr.hidden = true;
      [
        "regNameError",
        "regEmailError",
        "regPhoneError",
        "regPasswordError",
        "regConfirmError"
      ].forEach((id) => setFieldError(id, ""));

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const phone = phoneInput.value.trim();
      const password = pwInput.value;
      const confirm = confirmInput.value;

      let ok = true;
      if (name.length < 2) {
        setFieldError("regNameError", "Please enter your full name (min 2 characters).");
        ok = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError("regEmailError", "Please enter a valid email address.");
        ok = false;
      }
      if (phone && (phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15)) {
        setFieldError("regPhoneError", "Enter a valid phone number (7–15 digits) or leave blank.");
        ok = false;
      }
      if (password.length < 8) {
        setFieldError("regPasswordError", "Password must be at least 8 characters.");
        ok = false;
      }
      if (confirm !== password) {
        setFieldError("regConfirmError", "Passwords do not match.");
        ok = false;
      }
      if (!ok) return;

      const res = await store.registerUser({ name, email, phone, password });
      if (!res.ok) {
        if (formErr) {
          formErr.textContent = res.error;
          formErr.hidden = false;
        }
        return;
      }

      if (ui) ui.toast("Account created! Welcome to Voyage Luxe.", "success");
      window.location.href = "profile.html";
    });
  }
})();
