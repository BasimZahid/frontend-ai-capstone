import { useId, useState, type ReactNode } from "react";

/**
 * Disclosure (Show/Hide)
 * Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
 *
 * Requirements implemented:
 * - A native <button> as the trigger, so Enter/Space activation
 *   and focusability come for free from the platform
 * - aria-expanded reflects open/closed state
 * - aria-controls points at the controlled content region
 * - The content region is removed from the accessibility tree
 *   (and the tab order) via the `hidden` attribute when collapsed
 */

interface DisclosureProps {
  summary: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function Disclosure({ summary, children, defaultOpen = false }: DisclosureProps) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <div className="disclosure">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        className="disclosure-trigger"
        onClick={() => setOpen((o) => !o)}
      >
        <span aria-hidden="true" className={`disclosure-icon${open ? " disclosure-icon--open" : ""}`}>
          ▸
        </span>
        {summary}
      </button>
      <div id={contentId} role="region" hidden={!open} className="disclosure-content">
        {children}
      </div>
    </div>
  );
}
