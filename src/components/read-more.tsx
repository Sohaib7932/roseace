"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "./icons";

export function ReadMore({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="more">
      <div id="company-details" hidden={!expanded}>
        {children}
      </div>
      <button
        aria-expanded={expanded}
        aria-controls="company-details"
        onClick={(event) => {
          const button = event.currentTarget;
          setExpanded(!expanded);
          if (expanded) {
            requestAnimationFrame(() => button.scrollIntoView({ block: "nearest" }));
          }
        }}
      >
        {expanded ? "Show less" : "View more"}
        <Icon name="down" size={18} />
      </button>
    </div>
  );
}
