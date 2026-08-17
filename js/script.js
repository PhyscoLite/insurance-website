// ============ Service tabs ============
const SERVICES = {
  health: {
    label: "Health Insurance",
    title: "Ensuring Your<br />Health Coverage",
    price: "₹22",
    unit: "per day",
    art: '<svg viewBox="0 0 64 64"><path d="M32 54C19 45 9 36 9 24.5A11.5 11.5 0 0 1 32 21a11.5 11.5 0 0 1 23 3.5C55 36 45 45 32 54z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M19 32h7l3-7 5 13 4-8h7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  life: {
    label: "Life Insurance",
    title: "Protecting Your<br />Family's Future",
    price: "₹16",
    unit: "per day",
    art: '<svg viewBox="0 0 64 64"><path d="M32 9a23 23 0 0 1 23 23H9A23 23 0 0 1 32 9z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M20 32c0-9 4-23 12-23s12 14 12 23" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M32 6v3M32 32v15a5.5 5.5 0 0 0 11 0" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  },
  car: {
    label: "Car Insurance",
    title: "Covering Every<br />Mile You Drive",
    price: "₹499",
    unit: "per month",
    art: '<svg viewBox="0 0 64 64"><path d="M12 38l4.2-11.5A5.5 5.5 0 0 1 21.4 23h21.2a5.5 5.5 0 0 1 5.2 3.5L52 38" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><rect x="8" y="38" width="48" height="11" rx="4" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="18" cy="51" r="4.5" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="46" cy="51" r="4.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15 43.5h6M43 43.5h6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  },
  bike: {
    label: "Bike Insurance",
    title: "Riding Safe,<br />Every Single Day",
    price: "₹6",
    unit: "per day",
    art: '<svg viewBox="0 0 64 64"><circle cx="15" cy="45" r="8.5" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="49" cy="45" r="8.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15 45l9-17h13l12 17M37 28l-4.5-8H26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 28h13" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  },
  home: {
    label: "Home Insurance",
    title: "Sheltering the<br />Place You Love",
    price: "₹399",
    unit: "per month",
    art: '<svg viewBox="0 0 64 64"><path d="M9 30 32 11l23 19" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 27.5V52h34V27.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M27 52V38h10v14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/></svg>',
  },
  business: {
    label: "Business Insurance",
    title: "Backing Your<br />Every Ambition",
    price: "₹999",
    unit: "per month",
    art: '<svg viewBox="0 0 64 64"><rect x="9" y="22" width="46" height="29" rx="4.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M24 22v-4.5A4.5 4.5 0 0 1 28.5 13h7a4.5 4.5 0 0 1 4.5 4.5V22M9 34h46" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M29 34v5h6v-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/></svg>',
  },
};

const tabs = document.querySelectorAll(".services__tab");
const labelEl = document.getElementById("serviceLabel");
const titleEl = document.getElementById("serviceTitle");
const priceEl = document.getElementById("servicePrice");
const unitEl = document.getElementById("servicePriceUnit");
const artEl = document.getElementById("serviceArt");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const data = SERVICES[tab.dataset.service];
    if (!data) return;

    tabs.forEach((t) => {
      t.classList.toggle("is-active", t === tab);
      t.setAttribute("aria-selected", t === tab ? "true" : "false");
    });

    labelEl.textContent = data.label;
    titleEl.innerHTML = data.title;
    priceEl.textContent = data.price;
    unitEl.textContent = data.unit;
    artEl.innerHTML = data.art;
  });
});

// ============ Lead form ============
const leadForm = document.getElementById("leadForm");
if (leadForm) {
  leadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!leadForm.reportValidity()) return;

    const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
    const name = esc(leadForm.elements.name.value.trim().split(/\s+/)[0]);
    const phone = esc(leadForm.elements.phone.value.trim());
    const service = esc(leadForm.elements.service.value);

    leadForm.innerHTML = `
      <div class="lead-form__success" role="status">
        <span class="lead-form__success-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5 10 18 19.5 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <h3>Thank you, ${name}!</h3>
        <p>Your request for <strong>${service}</strong> is in. An advisor will call you at <strong>${phone}</strong> within the next 30 minutes.</p>
      </div>`;
  });
}

// ============ FAQ accordion ============
document.querySelectorAll(".faq__item").forEach((item) => {
  const q = item.querySelector(".faq__q");
  q.addEventListener("click", () => {
    const open = item.classList.toggle("is-open");
    q.setAttribute("aria-expanded", open ? "true" : "false");
    document.querySelectorAll(".faq__item.is-open").forEach((other) => {
      if (other !== item) {
        other.classList.remove("is-open");
        other.querySelector(".faq__q").setAttribute("aria-expanded", "false");
      }
    });
  });
});

// ============ Partners marquee ============
const partnersTrack = document.getElementById("partnersTrack");
if (partnersTrack) {
  // Duplicate the logo set so the -50% translate loops seamlessly
  partnersTrack.innerHTML += partnersTrack.innerHTML;

  partnersTrack.addEventListener("click", (e) => {
    const partner = e.target.closest(".partner");
    if (!partner) return;
    partner.classList.remove("is-popped");
    void partner.offsetWidth; // restart the animation on rapid re-clicks
    partner.classList.add("is-popped");
  });

  partnersTrack.addEventListener("animationend", (e) => {
    if (e.target.classList && e.target.classList.contains("is-popped")) {
      e.target.classList.remove("is-popped");
    }
  }, true);
}

// ============ Mobile nav ============
const burger = document.getElementById("navBurger");
const navLinks = document.getElementById("navLinks");

function closeSubmenus() {
  navLinks.querySelectorAll(".nav__item.is-open").forEach((item) => {
    item.classList.remove("is-open");
    item.querySelector(".nav__toggle").setAttribute("aria-expanded", "false");
  });
}

function closeMenu() {
  navLinks.classList.remove("is-open");
  burger.classList.remove("is-open");
  burger.setAttribute("aria-expanded", "false");
  closeSubmenus();
}

burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  burger.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", open ? "true" : "false");
  if (!open) closeSubmenus();
});

// Submenu toggles (accordion on mobile, click-to-pin on desktop)
navLinks.querySelectorAll(".nav__item").forEach((item) => {
  const toggle = item.querySelector(".nav__toggle");
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = item.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    navLinks.querySelectorAll(".nav__item.is-open").forEach((other) => {
      if (other !== item) {
        other.classList.remove("is-open");
        other.querySelector(".nav__toggle").setAttribute("aria-expanded", "false");
      }
    });
  });
});

// Close pinned dropdowns when clicking elsewhere
document.addEventListener("click", (e) => {
  if (!navLinks.contains(e.target)) closeSubmenus();
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    // Deep-link submenu items to their service tab
    const service = link.dataset.tab;
    if (service) {
      const tab = document.querySelector(`.services__tab[data-service="${service}"]`);
      if (tab) tab.click();
    }
    closeMenu();
  });
});
