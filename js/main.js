(function () {
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  var outdoorEl = document.getElementById("outdoor-temp");
  var outdoorNote = document.getElementById("outdoor-note");
  var statusChip = document.getElementById("hours-status");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  if (outdoorEl) {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=29.7604&longitude=-95.3698&current=temperature_2m&temperature_unit=fahrenheit"
    )
      .then(function (res) {
        if (!res.ok) throw new Error("weather");
        return res.json();
      })
      .then(function (data) {
        var temp = Math.round(data.current.temperature_2m);
        outdoorEl.textContent = String(temp);
        if (outdoorNote) {
          if (temp >= 90) {
            outdoorNote.textContent = "Houston heat, live.";
          } else if (temp <= 50) {
            outdoorNote.textContent = "A Houston cold snap. Heat still matters.";
          } else {
            outdoorNote.textContent = "Right now outside. Comfort is still 72° inside.";
          }
        }
      })
      .catch(function () {
        outdoorEl.textContent = "--";
        if (outdoorNote) {
          outdoorNote.textContent = "Live reading unavailable — comfort inside is still the job.";
        }
      });
  }

  if (statusChip) {
    var now = new Date();
    var houston = new Date(
      now.toLocaleString("en-US", { timeZone: "America/Chicago" })
    );
    var day = houston.getDay();
    var minutes = houston.getHours() * 60 + houston.getMinutes();
    var open = false;

    if (day >= 1 && day <= 5) {
      open = minutes >= 7 * 60 + 30 && minutes < 17 * 60 + 30;
    } else if (day === 6) {
      open = minutes >= 8 * 60 && minutes < 13 * 60 + 30;
    }

    statusChip.textContent = open
      ? "Open now (Houston time)"
      : "Currently closed — call anyway for emergencies";
    statusChip.classList.toggle("is-open", open);
  }
})();
