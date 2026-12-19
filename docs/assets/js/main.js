// MigiSpace showcase site: small, dependency-free script.

// >>> Set your public contact email here to switch on the contact form. <<<
var MIGISPACE_CONTACT_EMAIL = "support@migispace.com";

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

// Contact form: sends the enquiry straight to MIGISPACE_CONTACT_EMAIL in the
// background through FormSubmit (https://formsubmit.co). No email app opens.
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var button = form.querySelector("button[type=submit]");

  // Pre-select "I am a..." from ?type=owner|investor|tenant
  var type = new URLSearchParams(window.location.search).get("type");
  var map = { owner: "Land owner", investor: "Investor", tenant: "Tenant / guest" };
  if (type && map[type]) form.elements["role"].value = map[type];

  function show(kind, text) {
    status.className = "form-status " + kind;
    status.textContent = text;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;

    // Spam trap: real visitors never see or fill this field.
    if (f["_honey"] && f["_honey"].value) return;

    if (!f["phone"].value.trim() && !f["email"].value.trim()) {
      show("warn", "Please give us a phone number or an email address so we can reply.");
      f["phone"].focus();
      return;
    }

    var data = {
      "I am a": f["role"].value,
      "Name": f["name"].value,
      "Phone": f["phone"].value,
      "Email": f["email"].value,
      "Location": f["location"].value,
      "Message": f["message"].value,
      "_subject": "MigiSpace enquiry – " + f["role"].value + " – " + f["name"].value,
      "_template": "table",
      "_captcha": "false"
    };
    if (f["email"].value) data["_replyto"] = f["email"].value;

    button.disabled = true;
    button.textContent = "Sending…";
    show("", "");

    fetch("https://formsubmit.co/ajax/" + MIGISPACE_CONTACT_EMAIL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (res) { return res.json().then(function (j) { return { ok: res.ok, body: j }; }); })
      .then(function (r) {
        if (r.ok && String(r.body.success) === "true") {
          form.reset();
          show("ok", "Thank you! Your message has been sent. We'll get back to you soon.");
        } else {
          throw new Error((r.body && r.body.message) || "Send failed");
        }
      })
      .catch(function () {
        show("warn", "Sorry, your message couldn't be sent. Please try again, or email us at " + MIGISPACE_CONTACT_EMAIL + ".");
      })
      .then(function () {
        button.disabled = false;
        button.textContent = "Send message";
      });
  });
})();
