"use client";

import { useEffect } from "react";

export default function useTelemetry() {
  let timer;
  let lastX = 0;
  let lastY = 0;
  let lastTime = Date.now();

  useEffect(() => {
    // WebSocket Connection
    const socket = new WebSocket("ws://localhost:5000");

    socket.onopen = () => {
      console.log("Connected to Backend ✅");
    };

    // Mouse Move
    function handleMouseMove(event) {
      console.log("Mouse X:", event.clientX);
      console.log("Mouse Y:", event.clientY);

      // Calculate Mouse Velocity
      const currentTime = Date.now();

      const distance = Math.sqrt(
        Math.pow(event.clientX - lastX, 2) +
        Math.pow(event.clientY - lastY, 2)
      );

      const timeElapsed = currentTime - lastTime;

      const velocity = timeElapsed > 0 ? distance / timeElapsed : 0;

      console.log("Mouse Velocity:", velocity.toFixed(2));

      lastX = event.clientX;
      lastY = event.clientY;
      lastTime = currentTime;

      // Send Mouse Move Data
      socket.send(
        JSON.stringify({
          action: "move",
          x: event.clientX,
          y: event.clientY,
          velocity: velocity.toFixed(2),
        })
      );

      // Hesitation Detection
      clearTimeout(timer);

      timer = setTimeout(() => {
        console.log("User is Hesitating 😕");

        socket.send(
          JSON.stringify({
            action: "hesitation",
          })
        );
      }, 3000);
    }

    // Mouse Click
    function handleClick(event) {
      console.log("Button Clicked");
      console.log("Click X:", event.clientX);
      console.log("Click Y:", event.clientY);

      socket.send(
        JSON.stringify({
          action: "click",
          x: event.clientX,
          y: event.clientY,
        })
      );
    }

    // Add Events
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);

      clearTimeout(timer);
      socket.close();
    };
  }, []);
}