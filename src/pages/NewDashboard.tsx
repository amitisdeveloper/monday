import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MOCK_PROJECTS_DATA } from "../data/mockProjectsData";
import { LOCATION_DATA } from "../data/mockLocationData";

/* ---------------- STATUS COLORS ---------------- */

const STATUS_COLORS: Record<string, string> = {
  OPEN: "#dc3545",
  IN_PROGRESS: "#0d6efd",
  ESCALATED: "#fd7e14",
  RESOLVED: "#28a745",
  DELAYED: "#6c757d",
  UNAVAILABLE: "#212529",
};

/* ---------------- DASHBOARD ---------------- */

export default function NewDashboard() {
  const navigate = useNavigate();

  const [activeProjectCode, setActiveProjectCode] = useState<string>("ELTA");
  const [selectedLocation, setSelectedLocation] = useState<any>(null);

  // 🔥 TIMELINE STATE (RESTORED)
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [isTimelineOpen, setIsTimelineOpen] = useState(false);

  /* ---------------- MAP INIT ---------------- */

  useEffect(() => {
    const map = L.map("indiaMap", {
      center: [22.5, 80],
      zoom: 5,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
    }).addTo(map);

    const activeProject = MOCK_PROJECTS_DATA.find(
      (p) => p.name === activeProjectCode
    );

    if (activeProject) {
      activeProject.cities
        .filter((city: string) => LOCATION_DATA[city])
        .forEach((city: string) => {
          const loc = LOCATION_DATA[city];

          const marker = L.circleMarker([loc.lat, loc.lng], {
            radius: 9,
            color: STATUS_COLORS.OPEN,
            fillOpacity: 0.9,
          });

          marker.on("click", () => {
            setSelectedLocation(loc);
            setSelectedRequest(null);
            setIsTimelineOpen(false);
          });

          marker.addTo(map);
        });
    }

    return () => {
      map.remove();
    };
  }, [activeProjectCode]);

  /* ---------------- UI ---------------- */

  return (
    <div style={{ width: "100%", height: "100%" }}>
      {/* PROJECT CARDS */}
      <div style={{ padding: "12px", borderBottom: "1px solid #e5e7eb" }}>
        <div style={{ display: "flex", gap: 12 }}>
          {MOCK_PROJECTS_DATA.map((p) => (
            <div
              key={p.name}
              onClick={() => {
                setActiveProjectCode(p.name);
                setSelectedLocation(null);
                setSelectedRequest(null);
                setIsTimelineOpen(false);
              }}
              style={{
                cursor: "pointer",
                padding: "10px 16px",
                borderRadius: 10,
                background: "#fff",
                border:
                  activeProjectCode === p.name
                    ? "2px solid #2563eb"
                    : "1px solid #e5e7eb",
              }}
            >
              <div style={{ fontWeight: 600 }}>{p.name}</div>
              <div style={{ fontSize: 12 }}>
                Total requests: {p.total}
              </div>
              <div style={{ fontSize: 12 }}>
                <span style={{ color: "#dc3545" }}>{p.urgent} Urgent</span>,{" "}
                <span style={{ color: "#fd7e14" }}>{p.medium} Medium</span>,{" "}
                <span style={{ color: "#28a745" }}>{p.completed} Completed</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MAP + DETAILS */}
      <div style={{ display: "flex", height: "600px" }}>
        {/* MAP */}
        <div style={{ width: "50%", borderRight: "1px solid #e5e7eb" }}>
          <div id="indiaMap" style={{ width: "100%", height: "100%" }} />
        </div>

        {/* RIGHT PANEL */}
        <div style={{ width: "50%", padding: 16, overflowY: "auto" }}>
          {!selectedLocation ? (
            <div
              style={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#6b7280",
              }}
            >
              Click a marker to view details
            </div>
          ) : (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <h3>{selectedLocation.city}</h3>

                <button
                  onClick={() =>
                    navigate(
                      `/location/${selectedLocation.city.toUpperCase()}`
                    )
                  }
                  style={{
                    background: "#00C875",
                    color: "#fff",
                    border: "none",
                    padding: "6px 14px",
                    borderRadius: 6,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Project Data
                </button>
              </div>

              {/* REQUEST LIST */}
              {selectedLocation.requests.map((req: any) => (
                <div
                  key={req.id}
                  onClick={() => {
                    setSelectedRequest(req);
                    setIsTimelineOpen(true);
                  }}
                  style={{
                    cursor: "pointer",
                    padding: 12,
                    marginBottom: 10,
                    border: "1px solid #ddd",
                    borderLeft: `6px solid ${STATUS_COLORS[req.status]}`,
                    borderRadius: 6,
                    background: "#f9fafb",
                  }}
                >
                  <strong>{req.title}</strong>
                  <div style={{ fontSize: 13 }}>{req.system}</div>
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: 6,
                      padding: "2px 8px",
                      fontSize: 12,
                      borderRadius: 12,
                      background: STATUS_COLORS[req.status],
                      color: "#fff",
                    }}
                  >
                    {req.status}
                  </span>
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      {/* 🔥 TIMELINE DRAWER */}
      {isTimelineOpen && selectedRequest && (
        <div
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            width: 420,
            height: "100vh",
            background: "#fff",
            borderLeft: "1px solid #e5e7eb",
            boxShadow: "-4px 0 12px rgba(0,0,0,0.15)",
            padding: 16,
            zIndex: 1000,
            overflowY: "auto",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <h3>Request Timeline</h3>
            <button onClick={() => setIsTimelineOpen(false)}>✕</button>
          </div>

          <h4>{selectedRequest.title}</h4>
          <p style={{ color: "#555" }}>{selectedRequest.system}</p>

          <div style={{ marginTop: 16 }}>
            {selectedRequest.timeline.map((t: any, idx: number) => (
              <div
                key={idx}
                style={{
                  padding: 10,
                  marginBottom: 8,
                  borderLeft: `4px solid ${STATUS_COLORS[t.type] || "#ccc"}`,
                  background: "#f8fafc",
                }}
              >
                <div style={{ fontSize: 12, color: "#555" }}>{t.timestamp}</div>
                <div style={{ fontWeight: 600 }}>{t.type}</div>
                <div style={{ fontSize: 13 }}>{t.remarks}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
