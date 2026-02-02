import { Button } from "antd";
import React, { useRef } from "react";

export default function EscapeButton() {
  const btnRef = useRef(null);

  const escape = () => {
    const btn = btnRef.current;
    if (!btn) return;
    const padding = 20;
    const maxX = window.innerWidth - btn.offsetWidth - padding;

    const maxY = window.innerHeight - btn.offsetHeight - padding;
    const randomX = Math.random() * maxX + padding;
    const randomY = Math.random() * maxY + padding;
    btn.style.left = `${randomX}px`;
    btn.style.top = `${randomY}px`;
  };
  return (
    <Button
      ref={btnRef}
      color="red"
      type="primary"
      variant="solid"
      onMouseOver={escape}
      style={{
        position: "fixed",
        fontWeight: "600",
        transition: "left 0.2s ease-out, top 0.12s ease-out",
      }}
    >
      No
    </Button>
  );
}
