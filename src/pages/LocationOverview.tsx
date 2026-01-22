import React from "react";
import { useParams } from "react-router-dom";
import { LOCATION_DATA } from "./mockLocationData";

export default function LocationOverview() {
  const { city } = useParams<{ city: string }>();
  const locationKey = city?.toUpperCase() || "";
  const data = LOCATION_DATA[locationKey];

  if (!data) {
    return <h3 style={{ padding: 24 }}>Location not found</h3>;
  }

  const zones = Object.values(
    data.machines.reduce((acc: any, machine: any) => {
      if (!acc[machine.type]) {
        acc[machine.type] = {
          title: machine.type,
          machines: []
        };
      }

      acc[machine.type].machines.push({
        name: machine.name,
        status:
          machine.status === "ESCALATED" || machine.status === "OPEN"
            ? "error"
            : "ok"
      });

      return acc;
    }, {})
  );

  const dgRunning = data.machines
    .filter(m => m.type.toLowerCase().includes("dg"))
    .map(m => ({
      name: m.name,
      hours: Math.floor(Math.random() * 10),
      reading: Math.floor(Math.random() * 200)
    }));

  const transmission = data.machines
    .filter(m => m.type.toLowerCase().includes("antenna"))
    .map(m => ({
      antenna: m.name,
      running: Math.random().toFixed(2),
      hours: Math.random().toFixed(2)
    }));

  const dailyActivity = data.dailyActivity ?? [];

  const {
    machines = [],
    systemFailures = [],
    shipment = [],
    inventory = { inward: 0, outward: 0 }
  } = data;

  return (
    <div style={{ padding: 20, background: "#f5f7fb" }}>

      {/* ================= CITY HEADER ================= */}
      <h2 style={{ textAlign: "center", color: "#0d6efd", marginBottom: 20 }}>
        {data.city}
      </h2>

      {/* ================================================= */}
      {/* SECTION A — ZONES + FAULT ANALYSIS (Screenshot 2) */}
      {/* ================================================= */}
      <div style={{ display: "flex", gap: 16 }}>

        {/* LEFT — ZONES */}
        <div style={{ width: "65%" }}>
          {zones.map((zone: any) => (
            <div key={zone.title} style={{ marginBottom: 16 }}>
              <div style={{
                background: "#0d6efd",
                color: "#fff",
                padding: 8,
                borderRadius: 4,
                marginBottom: 8
              }}>
                {zone.title}
              </div>

              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 8
              }}>
                {zone.machines.map(machine => (
                  <div
                    key={machine.name}
                    style={{
                      padding: 8,
                      textAlign: "center",
                      borderRadius: 4,
                      cursor: "pointer",
                      background:
                        machine.status === "error" ? "#dc3545" : "#d4f8df",
                      color:
                        machine.status === "error" ? "#fff" : "#000",
                      border: "1px solid #28a745"
                    }}
                  >
                    {machine.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT — FAULT ANALYSIS */}
        <div style={{
          width: "35%",
          background: "#fff",
          padding: 16,
          borderRadius: 6
        }}>
          <h4>Fault Analysis</h4>

          <div style={{
            height: 300,
            background: "#eef2ff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12
          }}>
            Chart Placeholder
          </div>

          <div style={{ fontSize: 14 }}>
            <b>Legend:</b>
            <ul>
              <li>🔴 Open</li>
              <li>🟢 In Progress</li>
              <li>🟡 Escalated</li>
              <li>🔵 Resolved</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ================================================= */}
      {/* SECTION B — OPERATIONAL SUMMARY (Screenshot 3) */}
      {/* ================================================= */}
      <div style={{ display: "flex", gap: 16, marginTop: 24 }}>

        {/* LEFT — SYSTEM FAILURE */}
        <div style={{ width: "60%", background: "#fff", padding: 16, borderRadius: 6 }}>
          <h3>System Failure</h3>

          <table width="100%" border={1} cellPadding={8} style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#0d6efd", color: "#fff" }}>
                <th>Installed System</th>
                <th>Total</th>
                <th>Closed</th>
                <th>Running</th>
              </tr>
            </thead>
            <tbody>
              {data.systemFailures.map(row => (
                <tr key={row.system}>
                  <td>{row.system}</td>
                  <td>{row.total}</td>
                  <td>{row.closed}</td>
                  <td>{row.running}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* RIGHT — DG / TRANSMISSION / SHIPMENT */}
        <div style={{ width: "40%", display: "flex", flexDirection: "column", gap: 16 }}>

          {/* DG RUNNING */}
          <div style={{ background: "#fff", padding: 16, borderRadius: 6 }}>
            <h3>DG Running</h3>
            <table width="100%" border={1} cellPadding={8}>
              <tbody>
                {dgRunning.map(dg => (
                  <tr key={dg.name}>
                    <td>{dg.name}</td>
                    <td>{dg.hours}</td>
                    <td>{dg.reading}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* TRANSMISSION */}
          <div style={{ background: "#fff", padding: 16, borderRadius: 6 }}>
            <h3>Transmission</h3>
            <table width="100%" border={1} cellPadding={8}>
              <tbody>
                {transmission.map(t => (
                  <tr key={t.antenna}>
                    <td>{t.antenna}</td>
                    <td>{t.running}</td>
                    <td>{t.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* SHIPMENT */}
          <div style={{ background: "#fff", padding: 16, borderRadius: 6 }}>
            <h3>Shipment / Inventory</h3>
            <table width="100%" border={1} cellPadding={8}>
              <tbody>
                {data.shipment.map(s => (
                  <tr key={s.type}>
                    <td>{s.type}</td>
                    <td>{s.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* ================================================= */}
      {/* SECTION C — DAILY ACTIVITY REPORT (Screenshot 3) */}
      {/* ================================================= */}
      <div style={{ marginTop: 32, background: "#fff", padding: 16, borderRadius: 6 }}>
        <h3>Daily Activity Report</h3>

        <table width="100%" border={1} cellPadding={8} style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Sub System</th>
              <th>Plan of Action</th>
              <th>Actual Execution</th>
              <th>Site</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {dailyActivity.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: "center" }}>
                  No activity reported
                </td>
              </tr>
            ) : (
              dailyActivity.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.subSystem}</td>
                  <td>{row.plan}</td>
                  <td>{row.execution}</td>
                  <td>{row.site}</td>
                  <td>{row.remarks}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
