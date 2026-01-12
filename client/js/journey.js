const API = "http://localhost:5000/api";
const token = localStorage.getItem("token");

// Redirect if not logged in
if (!token) {
  window.location = "login.html";
}

/* START JOURNEY */
function startJourney() {
  fetch(`${API}/journey/start`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({
      startLocation: document.getElementById("from").value,
      destination: document.getElementById("to").value,
      timeoutMinutes: Number(document.getElementById("time").value)
    })
  })
    .then(res => res.json())
    .then(() => {
      fetchJourneys(); // refresh list after start
    });
}

/* FETCH JOURNEY HISTORY */
function fetchJourneys() {
  fetch(`${API}/journey`, {
    headers: {
      "Authorization": "Bearer " + token
    }
  })
    .then(res => res.json())
    .then(journeys => {
      const table = document.getElementById("journeyTable");
      table.innerHTML = "";

      if (!journeys.length) return;

      journeys.forEach((j, index) => {
        const row = document.createElement("tr");

        // highlight latest journey
        if (index === journeys.length - 1) {
          row.classList.add("latest");
        }

        row.innerHTML = `
          <td>${index + 1}</td>
          <td>${j.startLocation}</td>
          <td>${j.destination}</td>
          <td class="${j.status}">
            ${j.status.toUpperCase()}
          </td>
          <td>${j.timeoutMinutes}</td>
        `;

        table.appendChild(row);
      });

      // 🔔 ALERT ONLY IF LATEST JOURNEY IS EMERGENCY
      const latest = journeys[journeys.length - 1];
      if (latest) {
  const map = document.getElementById("map");
  map.src =
    `https://www.google.com/maps?q=${latest.startLocation} to ${latest.destination}&output=embed`;
}

      const lastAlerted = localStorage.getItem("lastAlertedJourney");

      if (
        latest &&
        latest.status === "emergency" &&
        lastAlerted !== latest._id
      ) {
        alert("🚨 EMERGENCY! Immediate attention required.");
        localStorage.setItem("lastAlertedJourney", latest._id);
      }
    });
}
function clearJourneys() {
  fetch(`${API}/journey/clear`, {
    method: "DELETE",
    headers: {
      "Authorization": "Bearer " + token
    }
  }).then(() => fetchJourneys());
}

/* LOGOUT */
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("lastAlertedJourney");
  window.location = "login.html";
}

// Auto refresh every 10 seconds
setInterval(fetchJourneys, 10000);

// Initial load
fetchJourneys();
