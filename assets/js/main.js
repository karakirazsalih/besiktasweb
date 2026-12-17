/* Atlas Danışmanlık — arayüz etkileşimleri
   Bağımlılık yok. Tümü vanilla JS. */

(function () {
  "use strict";

  /* 1) Mobil menü */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && window.innerWidth <= 720) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* 2) Yıl bilgisi */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* 3) Kaydırınca belirme animasyonu */
  var items = document.querySelectorAll(".card, .quote, .cta, .section-head, .steps");
  if ("IntersectionObserver" in window && items.length) {
    items.forEach(function (el) { el.classList.add("reveal"); });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    items.forEach(function (el) { io.observe(el); });
  }

  /* 4) İletişim formu — sunucu gerektirmez.
     Gerçek gönderim için README.md içindeki "Formu çalıştırma" bölümüne bakın. */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var status = document.getElementById("formStatus");
      var name = form.querySelector("#name");
      var email = form.querySelector("#email");
      var message = form.querySelector("#message");

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        if (status) {
          status.style.color = "#b3261e";
          status.textContent = "Lütfen ad, e-posta ve mesaj alanlarını doldurun.";
        }
        return;
      }

      if (status) {
        status.style.color = "#1c7a4a";
        status.textContent = "Teşekkürler " + name.value.trim() + ", mesajınız alındı. En kısa sürede dönüş yapacağız.";
      }
      form.reset();
    });
  }
})();
