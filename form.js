/* ==========================================================================
   form.js — commission inquiry form
   --------------------------------------------------------------------------
   No third-party form service, no cookies, no tracking.

   Default behaviour: the browser validates the fields, then the visitor's own
   email program opens with the inquiry pre-filled (mailto). Nothing is sent
   or stored by this website.

   Want to use a hosted form service later? Put its POST endpoint in
   POST_ENDPOINT below; the form then submits to it normally and the mailto
   path is skipped. No other change is needed.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------- CONFIGURATION ------------------------------ */

  var CONTACT_EMAIL = "YOUR_EMAIL@example.com";  /* where inquiries go       */
  var POST_ENDPOINT = "";                        /* leave empty for mailto   */

  /* ---------------------------------------------------------------------- */

  function t(key, fallback) {
    var value = window.ForgeI18n ? window.ForgeI18n.t(key) : null;
    return value === null || value === undefined ? fallback : value;
  }

  function labelFor(field) {
    var keys = {
      name: "inquire.form.name",
      email: "inquire.form.email",
      country: "inquire.form.country",
      category: "inquire.form.category",
      details: "inquire.form.details",
      refs: "inquire.form.refs"
    };
    return t(keys[field], field);
  }

  function selectedCategoryLabel(form) {
    var select = form.elements.category;
    if (!select || select.selectedIndex < 0) return "";
    return select.options[select.selectedIndex].textContent.trim();
  }

  function buildMessage(form) {
    var lines = [
      labelFor("name") + ": " + form.elements.name.value.trim(),
      labelFor("email") + ": " + form.elements.email.value.trim(),
      labelFor("country") + ": " + form.elements.country.value.trim(),
      labelFor("category") + ": " + selectedCategoryLabel(form),
      "",
      labelFor("details") + ":",
      form.elements.details.value.trim(),
      ""
    ];

    var refs = form.elements.refs.value.trim();
    if (refs) lines.push(labelFor("refs") + ": " + refs, "");

    lines.push(t("inquire.form.check1", "Confirmed: 18 years or older."));
    lines.push(t("inquire.form.check2", "Confirmed: responsible for local weapons and import laws."));

    return lines.join("\n");
  }

  function init() {
    var form = document.getElementById("inquiryForm");
    if (!form) return;

    /* A hosted endpoint was configured: let the browser post to it. */
    if (POST_ENDPOINT) {
      form.setAttribute("action", POST_ENDPOINT);
      form.setAttribute("method", "post");
      return;
    }

    var fallback = document.getElementById("mailFallback");
    var fallbackText = document.getElementById("mailFallbackText");
    var copyButton = document.getElementById("copyInquiry");

    form.setAttribute("action", "mailto:" + CONTACT_EMAIL);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var body = buildMessage(form);
      var subject = t("inquire.form.mailsubject", "Commission inquiry") +
                    " \u2014 " + form.elements.name.value.trim();

      var href = "mailto:" + encodeURIComponent(CONTACT_EMAIL) +
                 "?subject=" + encodeURIComponent(subject) +
                 "&body=" + encodeURIComponent(body);

      /* Always show the copy-and-paste fallback: some browsers and webmail
         setups silently ignore mailto links. */
      if (fallback && fallbackText) {
        fallbackText.value = body;
        fallback.hidden = false;
      }

      window.location.href = href;
    });

    if (copyButton && fallbackText) {
      copyButton.addEventListener("click", function () {
        var done = function () {
          copyButton.textContent = t("inquire.form.copied", "Copied");
          window.setTimeout(function () {
            copyButton.textContent = t("inquire.form.copy", "Copy text");
          }, 2000);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(fallbackText.value).then(done, function () {
            fallbackText.select();
          });
        } else {
          fallbackText.select();
          try { document.execCommand("copy"); done(); } catch (e) { /* manual copy */ }
        }
      });
    }

    /* Keep the email address in the aside and the mailto links in step with
       CONTACT_EMAIL, so there is only one place to edit. */
    Array.prototype.forEach.call(
      document.querySelectorAll('a[href^="mailto:YOUR_EMAIL@example.com"]'),
      function (link) {
        link.setAttribute("href", "mailto:" + CONTACT_EMAIL);
        if (link.textContent.indexOf("@") !== -1) link.textContent = CONTACT_EMAIL;
      }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
