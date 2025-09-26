document.addEventListener("DOMContentLoaded", function () {
  const savedName = localStorage.getItem("userName") || "Guest";
  const greetingEl = document.getElementById("greeting");

  if (greetingEl) {
    if (savedName === "Guest") {
      greetingEl.textContent = "Hi, Welcome To Website";
    } else {
      greetingEl.textContent = `Hi ${savedName}, Welcome To Website`;
    }
  }

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const birthdate = document.getElementById("birthdate").value;
      const gender =
        document.querySelector('input[name="gender"]:checked')?.value || "-";
      const message = document.getElementById("message").value.trim();

      if (!name || !birthdate || !message) {
        alert("Semua field wajib diisi!");
        return;
      }

      localStorage.setItem("userName", name);

      if (greetingEl) {
        greetingEl.textContent = `Hi ${name}, Welcome To Website`;
      }

      const now = new Date();
      const timeStr = now.toLocaleString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      // Tampilkan output
      document.getElementById("currentTime").textContent = timeStr;
      document.getElementById("outputName").textContent = name;
      document.getElementById("outputBirthdate").textContent = birthdate;
      document.getElementById("outputGender").textContent = gender;
      document.getElementById("outputMessage").textContent = message;

      document.getElementById("output").classList.add("show");
    });
  }
});
