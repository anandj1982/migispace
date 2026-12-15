// MigiSpace showcase site: small, dependency-free script.

// >>> Set your public contact email here to switch on the contact form. <<<
var MIGISPACE_CONTACT_EMAIL = ""; // e.g. "hello@yourdomain.in"

document.documentElement.classList.remove("no-js");

// Mobile menu toggle
(function () {
  var btn = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Close" : "Menu";
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "Menu";
      btn.focus();
    }
  });
})();

// Footer year
(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

// Contact form: opens the visitor's email app with the message filled in.
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");

  // Pre-select "I am a..." from ?type=owner|investor|tenant
  var type = new URLSearchParams(window.location.search).get("type");
  var map = { owner: "Land owner", investor: "Investor", tenant: "Tenant / guest" };
  if (type && map[type]) form.elements["role"].value = map[type];

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!MIGISPACE_CONTACT_EMAIL) {
      status.className = "form-status warn";
      status.textContent = "Our contact email is being set up. Please check back soon.";
      return;
    }
    var f = form.elements;
    var subject = "MigiSpace enquiry – " + f["role"].value + " – " + f["name"].value;
    var body =
      "I am a: " + f["role"].value + "\n" +
      "Name: " + f["name"].value + "\n" +
      "Phone: " + f["phone"].value + "\n" +
      "Email: " + f["email"].value + "\n" +
      "Location: " + f["location"].value + "\n\n" +
      f["message"].value;
    window.location.href = "mailto:" + MIGISPACE_CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    status.className = "form-status ok";
    status.textContent = "Your email app will open with your message. Press send and we'll reply soon.";
  });
})();
