/* MD SIAM Official — original front-end JS: reveal on scroll, mobile menu, journey accordion, mailto contact form. */
(function () {
  "use strict";

  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", function () {
      links.classList.toggle("open");
      btn.textContent = links.classList.contains("open") ? "Close" : "Menu";
    });
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Journey accordion
  document.querySelectorAll(".step-head").forEach(function (head) {
    head.addEventListener("click", function () {
      var step = head.parentElement;
      var body = step.querySelector(".step-body");
      var isOpen = step.classList.contains("open");
      document.querySelectorAll(".step.open").forEach(function (s) {
        s.classList.remove("open");
        s.querySelector(".step-body").style.maxHeight = null;
      });
      if (!isOpen) {
        step.classList.add("open");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });
  // Open the first step by default
  var firstStep = document.querySelector(".step");
  if (firstStep) {
    firstStep.classList.add("open");
    var fb = firstStep.querySelector(".step-body");
    if (fb) fb.style.maxHeight = fb.scrollHeight + "px";
  }

  // Contact form -> opens the visitor's email app (nothing is stored on this site)
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var subject = document.getElementById("cf-subject").value.trim() || "Website enquiry";
      var message = document.getElementById("cf-message").value.trim();
      var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
      window.location.href = "mailto:spsiamahmed1111@gmail.com?subject=" +
        encodeURIComponent("[MD SIAM Official] " + subject) +
        "&body=" + encodeURIComponent(body);
      var note = document.getElementById("form-status");
      if (note) note.textContent = "Your email app should now open with the message ready to send.";
    });
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
