/* ==========================================================
   VOYAGE LUXE — CONTACT, RESPONSE & FEEDBACK MODULE (AFREEN)
   ========================================================== */
(function () {
  "use strict";

  const data = window.VoyageData;
  const store = window.VoyageStore;
  const ui = window.VoyageUI;
  if (!data || !store) return;

  const contactForm = document.getElementById("contactForm");
  const feedbackForm = document.getElementById("feedbackForm");
  const feedbackListEl = document.getElementById("feedbackList");
  const faqListEl = document.getElementById("faqList");

  const user = store.getCurrentUser();

  function escape(str) {
    return ui ? ui.escapeHtml(str) : String(str || "");
  }

  /* ---------- Contact Form ---------- */
  if (contactForm) {
    const cName = document.getElementById("contactName");
    const cEmail = document.getElementById("contactEmail");
    const cCat = document.getElementById("contactCategory");
    const cSubject = document.getElementById("contactSubject");
    const cMessage = document.getElementById("contactMessage");
    const cStatus = document.getElementById("contactStatus");
    const cReset = document.getElementById("contactResetBtn");

    if (user) {
      if (cName && !cName.value) cName.value = user.name || "";
      if (cEmail && !cEmail.value) cEmail.value = user.email || "";
    }

    function setErr(id, msg) {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
    }

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (cStatus) cStatus.hidden = true;

      const name = cName.value.trim();
      const email = cEmail.value.trim();
      const category = cCat.value;
      const subject = cSubject.value.trim();
      const message = cMessage.value.trim();

      let valid = true;
      setErr("contactNameError", "");
      setErr("contactEmailError", "");
      setErr("contactCategoryError", "");
      setErr("contactSubjectError", "");
      setErr("contactMessageError", "");

      if (name.length < 2) {
        setErr("contactNameError", "Please enter your full name.");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setErr("contactEmailError", "Please enter a valid email address.");
        valid = false;
      }
      if (!category) {
        setErr("contactCategoryError", "Please choose an inquiry category.");
        valid = false;
      }
      if (subject.length < 3) {
        setErr("contactSubjectError", "Please enter a brief subject.");
        valid = false;
      }
      if (message.length < 10) {
        setErr("contactMessageError", "Message should be at least 10 characters.");
        valid = false;
      }

      if (!valid) return;

      store.addContactMessage({ name, email, category, subject, message });
      if (cStatus) {
        cStatus.textContent = `Thank you, ${name}! Your message ("${subject}") was saved locally as a demo submission (no external email is sent).`;
        cStatus.hidden = false;
      }
      if (ui) ui.toast("Contact message saved (demo mode).", "success");
      contactForm.reset();
    });

    if (cReset) {
      cReset.addEventListener("click", () => {
        contactForm.reset();
        [
          "contactNameError",
          "contactEmailError",
          "contactCategoryError",
          "contactSubjectError",
          "contactMessageError"
        ].forEach((id) => setErr(id, ""));
        if (cStatus) cStatus.hidden = true;
      });
    }
  }

  /* ---------- Feedback & Star Rating ---------- */
  let selectedRating = 0;
  const ratingLabels = [
    "Poor Experience",
    "Needs Improvement",
    "Average Experience",
    "Good Experience",
    "Excellent Experience!"
  ];

  function renderFeedbackHistory() {
    if (!feedbackListEl) return;
    const list = store.getFeedbacks();
    if (!list.length) {
      feedbackListEl.innerHTML =
        '<div class="vl-empty"><p>No feedback entries yet. Be the first to leave one!</p></div>';
      return;
    }

    feedbackListEl.innerHTML = list
      .slice(0, 6)
      .map(
        (item) => `
        <article class="vl-card ct-feedback-item">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <strong style="color:var(--vl-ink);">${escape(item.name)}</strong>
            <span class="vl-badge vl-badge-gold">${escape(item.category || "General")}</span>
          </div>
          <div style="color:var(--vl-gold-dark);font-size:14px;margin-bottom:6px;" aria-label="${item.rating} out of 5 stars">
            ${"★".repeat(item.rating)}${"☆".repeat(5 - item.rating)}
          </div>
          <p style="margin:0 0 6px;font-size:13.5px;color:var(--vl-charcoal);">${escape(item.message)}</p>
          <small style="color:var(--vl-muted);font-size:11.5px;">Saved ${escape(item.createdAt)}</small>
        </article>
      `
      )
      .join("");
  }

  if (feedbackForm) {
    const stars = document.querySelectorAll("#ratingStars .ct-star-btn");
    const ratingText = document.getElementById("ratingText");
    const ratingErr = document.getElementById("ratingError");
    const fName = document.getElementById("feedbackName");
    const fCat = document.getElementById("feedbackCategory");
    const fMsg = document.getElementById("feedbackMessage");
    const fNameErr = document.getElementById("feedbackNameError");
    const fMsgErr = document.getElementById("feedbackMessageError");
    const fStatus = document.getElementById("feedbackStatus");
    const fReset = document.getElementById("feedbackResetBtn");

    if (user && fName && !fName.value) fName.value = user.name || "";

    function updateStars(rating) {
      selectedRating = rating;
      stars.forEach((btn) => {
        const val = Number(btn.dataset.rating);
        btn.classList.toggle("is-selected", val <= rating);
      });
      if (ratingText) {
        ratingText.textContent = rating > 0 ? ratingLabels[rating - 1] : "Select 1 to 5 stars";
      }
    }

    stars.forEach((btn) => {
      btn.addEventListener("click", () => {
        updateStars(Number(btn.dataset.rating));
        if (ratingErr) ratingErr.textContent = "";
      });
    });

    feedbackForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (fStatus) fStatus.hidden = true;
      if (ratingErr) ratingErr.textContent = "";
      if (fNameErr) fNameErr.textContent = "";
      if (fMsgErr) fMsgErr.textContent = "";

      const name = fName.value.trim();
      const category = fCat ? fCat.value : "Overall Experience";
      const message = fMsg.value.trim();

      let valid = true;
      if (selectedRating < 1) {
        if (ratingErr) ratingErr.textContent = "Please choose a star rating first.";
        valid = false;
      }
      if (name.length < 2) {
        if (fNameErr) fNameErr.textContent = "Please enter your name.";
        valid = false;
      }
      if (message.length < 6) {
        if (fMsgErr) fMsgErr.textContent = "Please enter at least 6 characters of feedback.";
        valid = false;
      }

      if (!valid) return;

      store.addFeedback({
        name,
        category,
        rating: selectedRating,
        message
      });

      if (fStatus) {
        fStatus.textContent = `Thank you, ${name}! Your ${selectedRating}-star feedback has been saved locally in this demo.`;
        fStatus.hidden = false;
      }
      if (ui) ui.toast("Feedback saved locally!", "success");
      feedbackForm.reset();
      updateStars(0);
      renderFeedbackHistory();
    });

    if (fReset) {
      fReset.addEventListener("click", () => {
        feedbackForm.reset();
        updateStars(0);
        if (ratingErr) ratingErr.textContent = "";
        if (fNameErr) fNameErr.textContent = "";
        if (fMsgErr) fMsgErr.textContent = "";
        if (fStatus) fStatus.hidden = true;
      });
    }
  }

  /* ---------- FAQs ---------- */
  if (faqListEl && data.FAQS) {
    faqListEl.innerHTML = data.FAQS.map(
      (faq, idx) => `
      <details class="ct-faq-item"${idx === 0 ? " open" : ""}>
        <summary>${escape(faq.q)}</summary>
        <p>${escape(faq.a)}</p>
      </details>
    `
    ).join("");
  }

  renderFeedbackHistory();
})();
