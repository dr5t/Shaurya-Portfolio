"use client";

import { useEffect } from "react";

export function DisableDevTools() {
  useEffect(() => {
    // Disable right-click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // Disable common dev tools shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent F12
      if (e.key === "F12" || e.keyCode === 123) {
        e.preventDefault();
      }

      // Prevent Ctrl+Shift+I / Cmd+Option+I (Inspect)
      if (
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "i")) ||
        (e.metaKey && e.altKey && (e.key === "I" || e.key === "i"))
      ) {
        e.preventDefault();
      }

      // Prevent Ctrl+Shift+J / Cmd+Option+J (Console)
      if (
        (e.ctrlKey && e.shiftKey && (e.key === "J" || e.key === "j")) ||
        (e.metaKey && e.altKey && (e.key === "J" || e.key === "j"))
      ) {
        e.preventDefault();
      }

      // Prevent Ctrl+Shift+C / Cmd+Option+C (Inspect Element)
      if (
        (e.ctrlKey && e.shiftKey && (e.key === "C" || e.key === "c")) ||
        (e.metaKey && e.altKey && (e.key === "C" || e.key === "c"))
      ) {
        e.preventDefault();
      }

      // Prevent Ctrl+U / Cmd+U / Cmd+Option+U (View Source)
      if (
        (e.ctrlKey && (e.key === "U" || e.key === "u")) ||
        (e.metaKey && (e.key === "U" || e.key === "u")) ||
        (e.metaKey && e.altKey && (e.key === "U" || e.key === "u"))
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}
