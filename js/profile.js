/* ==========================================================
   VOYAGE LUXE — USER PROFILE & EDIT PROFILE MODULE
   ========================================================== */
(function () {
  "use strict";

  const store = window.VoyageStore;
  const ui = window.VoyageUI;
  if (!store) return;

  const guard = document.getElementById("profile-auth-guard");
  const content = document.getElementById("profile-content");
  if (!guard || !content) return;

  const editBtn = document.getElementById("pf-edit-btn");
  const cancelBtn = document.getElementById("pf-cancel-btn");
  const viewMode = document.getElementById("pf-view-mode");
  const editForm = document.getElementById("pf-edit-form");
  const logoutBtn = document.getElementById("pf-logout-btn");
  const resetDemoBtn = document.getElementById("pf-reset-demo-btn");

  const pfName = document.getElementById("pfName");
  const pfEmail = document.getElementById("pfEmail");
  const pfPhone = document.getElementById("pfPhone");
  const pfCity = document.getElementById("pfCity");
  const pfStyle = document.getElementById("pfStyle");
  const pfFormError = document.getElementById("pfFormError");

  function renderProfile() {
    const user = store.getCurrentUser();
    if (!user) {
      guard.hidden = false;
      content.hidden = true;
      return;
    }

    guard.hidden = true;
    content.hidden = false;

    const bookings = store.getBookings();
    const upcomingCount = bookings.filter((b) => b.status === "Upcoming").length;
    const favCount = store.getFavorites().length;

    document.getElementById("pf-avatar").textContent = (user.name || "V").charAt(0).toUpperCase();
    document.getElementById("pf-display-name").textContent = user.name;
    document.getElementById("pf-display-email").textContent = user.email;

    document.getElementById("pf-stats").innerHTML = `
      <div class="ac-stat-row"><span>Member Since</span><strong>${ui.escapeHtml(user.createdAt || "2026")}</strong></div>
      <div class="ac-stat-row"><span>Total Bookings</span><strong>${bookings.length}</strong></div>
      <div class="ac-stat-row"><span>Upcoming Trips</span><strong>${upcomingCount}</strong></div>
      <div class="ac-stat-row" style="border-bottom:0;"><span>Saved Destinations</span><strong>${favCount}</strong></div>
    `;

    document.getElementById("pf-view-name").textContent = user.name;
    document.getElementById("pf-view-email").textContent = user.email;
    document.getElementById("pf-view-phone").textContent = user.phone || "Not provided";
    document.getElementById("pf-view-city").textContent = user.homeCity || "Not provided";
    document.getElementById("pf-view-style").textContent = user.preferredStyle || "Luxury";

    pfName.value = user.name || "";
    pfEmail.value = user.email || "";
    pfPhone.value = user.phone || "";
    pfCity.value = user.homeCity || "";
    pfStyle.value = user.preferredStyle || "Luxury";
  }

  function setMode(editing) {
    viewMode.hidden = editing;
    editForm.hidden = !editing;
    editBtn.hidden = editing;
    if (pfFormError) pfFormError.hidden = true;
  }

  if (editBtn) editBtn.addEventListener("click", () => setMode(true));
  if (cancelBtn) cancelBtn.addEventListener("click", () => {
    renderProfile();
    setMode(false);
  });

  if (editForm) {
    editForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (pfFormError) pfFormError.hidden = true;
      document.getElementById("pfNameError").textContent = "";
      document.getElementById("pfEmailError").textContent = "";
      document.getElementById("pfPhoneError").textContent = "";

      const name = pfName.value.trim();
      const email = pfEmail.value.trim();
      const phone = pfPhone.value.trim();
      const homeCity = pfCity.value.trim();
      const preferredStyle = pfStyle.value;

      let ok = true;
      if (name.length < 2) {
        document.getElementById("pfNameError").textContent = "Name must be at least 2 characters.";
        ok = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("pfEmailError").textContent = "Please enter a valid email address.";
        ok = false;
      }
      if (phone && (phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15)) {
        document.getElementById("pfPhoneError").textContent = "Enter a valid phone number or leave blank.";
        ok = false;
      }
      if (!ok) return;

      const res = store.updateProfile({ name, email, phone, homeCity, preferredStyle });
      if (!res.ok) {
        if (pfFormError) {
          pfFormError.textContent = res.error;
          pfFormError.hidden = false;
        }
        return;
      }

      if (ui) {
        ui.renderHeader();
        ui.toast("Profile changes saved locally.", "success");
      }
      renderProfile();
      setMode(false);
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      store.logoutUser();
      if (ui) ui.toast("Signed out successfully.", "success");
      window.location.href = "login.html";
    });
  }

  if (resetDemoBtn) {
    resetDemoBtn.addEventListener("click", () => {
      store.resetAllDemoData();
      if (ui) ui.toast("All local demo data cleared.", "success");
      window.location.href = "index.html";
    });
  }

  renderProfile();
})();
