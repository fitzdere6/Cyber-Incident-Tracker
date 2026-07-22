const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static("public"));

let incidents = [
  {
    id: 1,
    title: "Suspicious Login Attempt",
    description: "Multiple failed login attempts detected from an unknown IP address.",
    severity: "High",
    status: "Open"
  }
];

function validateIncident(incident) {
  const validSeverities = ["Low", "Medium", "High", "Critical"];

  if (!incident.title || typeof incident.title !== "string") {
    return false;
  }

  if (!incident.description || typeof incident.description !== "string") {
    return false;
  }

  if (!validSeverities.includes(incident.severity)) {
    return false;
  }

  return true;
}

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy"
  });
});

app.get("/api/incidents", (req, res) => {
  res.status(200).json(incidents);
});

app.post("/api/incidents", (req, res) => {
  if (!validateIncident(req.body)) {
    return res.status(400).json({
      error: "Title, description, and a valid severity are required."
    });
  }

  const newIncident = {
    id: Date.now(),
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    severity: req.body.severity,
    status: "Open"
  };

  incidents.push(newIncident);

  return res.status(201).json(newIncident);
});

app.patch("/api/incidents/:id/resolve", (req, res) => {
  const incident = incidents.find(
    (currentIncident) => currentIncident.id === Number(req.params.id)
  );

  if (!incident) {
    return res.status(404).json({
      error: "Incident not found."
    });
  }

  incident.status = "Resolved";

  return res.status(200).json(incident);
});

app.delete("/api/incidents/:id", (req, res) => {
  const incidentIndex = incidents.findIndex(
    (incident) => incident.id === Number(req.params.id)
  );

  if (incidentIndex === -1) {
    return res.status(404).json({
      error: "Incident not found."
    });
  }

  incidents.splice(incidentIndex, 1);

  return res.status(204).send();
});

module.exports = {
  app,
  validateIncident
};