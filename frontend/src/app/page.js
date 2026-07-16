"use client";

import useTelemetry from "../../hooks/useTelemetry";

export default function Home() {

  useTelemetry();

  return (
    <div style={{ padding: "40px" }}>
      <h1>AuraGen Project 🚀</h1>
      <p>Move your mouse.</p>
    </div>
  );
}