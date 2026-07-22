const incidentForm = document.querySelector("#incident-form");
const incidentList = document.querySelector("#incident-list");
const message = document.querySelector("#message");
const refreshButton = document.querySelector("#refresh-button");

async function loadIncidents() {
  incidentList.innerHTML = "<p>Loading incidents...</p>";

  try {
    const response = await fetch("/api/incidents");

    if (!response.ok) {
      throw new Error("Unable to retrieve incidents.");
    }

    const incidents = await response.json();

    if (incidents.length === 0) {
      incidentList.innerHTML = "<p>No incidents have been reported.</p>";
      return;
    }

    incidentList.innerHTML = incidents
      .map(
        (incident) => `
          <article class="incident-card">
            <div>
              <span class="severity ${incident.severity.toLowerCase()}">
                ${incident.severity}
              </span>
              <span class="status">${incident.status}</span>
            </div>

            <h3>${escapeHtml(incident.title)}</h3>
            <p>${escapeHtml(incident.description)}</p>

            <div class="actions">
              ${
                incident.status !== "Resolved"
                  ? `<button onclick="resolveIncident(${incident.id})">
                      Resolve
                    </button>`
                  : ""
              }

              <button
                class="danger"
                onclick="deleteIncident(${incident.id})"
              >
                Delete
              </button>
            </div>
          </article>
        `
      )
      .join("");
  } catch (error) {
    incidentList.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

incidentForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(incidentForm);

  const incident = {
    title: formData.get("title"),
    description: formData.get("description"),
    severity: formData.get("severity")
  };

  try {
    const response = await fetch("/api/incidents", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(incident)
    });

    const responseBody = await response.json();

    if (!response.ok) {
      throw new Error(responseBody.error || "Unable to create incident.");
    }

    incidentForm.reset();
    message.textContent = "Incident created successfully.";
    await loadIncidents();
  } catch (error) {
    message.textContent = error.message;
  }
});

async function resolveIncident(id) {
  const response = await fetch(`/api/incidents/${id}/resolve`, {
    method: "PATCH"
  });

  if (response.ok) {
    await loadIncidents();
  }
}

async function deleteIncident(id) {
  const response = await fetch(`/api/incidents/${id}`, {
    method: "DELETE"
  });

  if (response.ok) {
    await loadIncidents();
  }
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

refreshButton.addEventListener("click", loadIncidents);

loadIncidents();