(function () {
  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-menu]");
  var desktop = window.matchMedia("(min-width: 1101px)");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setInert(on) {
    ["main", "footer"].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) el.inert = on;
    });
  }

  function setOpen(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    setInert(open);
    if (open) {
      var first = menu.querySelector("a, summary");
      if (first) first.focus();
    }
  }

  if (toggle && menu) {
    setOpen(false);
    toggle.addEventListener("click", function () {
      var willOpen = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(willOpen);
      if (!willOpen) toggle.focus();
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    desktop.addEventListener("change", function (e) {
      if (e.matches) setOpen(false);
    });
  }

  document.addEventListener("click", function (e) {
    document.querySelectorAll("header details[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute("open");
    });
  });

  var form = document.getElementById("inquiry");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var body = [
        "Business or team: " + data.get("who"),
        "",
        "Workflow: " + data.get("workflow"),
        "",
        "Name: " + data.get("name"),
        "Email: " + data.get("email")
      ].join("\n");
      window.location.href = "mailto:intelligentartificialness@gmail.com?subject=" +
        encodeURIComponent("Inquiry") + "&body=" + encodeURIComponent(body);
    });
  }
})();
