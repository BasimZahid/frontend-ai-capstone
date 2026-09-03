import { useEffect, useRef, type ReactNode, type KeyboardEvent } from "react";

/**
 * Modal Dialog
 * Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
 *
 * Requirements implemented:
 * - role="dialog" + aria-modal="true" + aria-labelledby
 * - Focus moves into the dialog when it opens (to the first focusable
 *   element, or the dialog container itself if nothing is focusable)
 * - Tab / Shift+Tab is trapped inside the dialog (focus never leaks
 *   to the page behind it)
 * - Escape closes the dialog
 * - Focus returns to the element that triggered the dialog when it closes
 * - Background content is marked inert so it can't be reached by
 *   screen reader virtual cursor or accidental pointer interaction
 */

interface ModalProps {
  open: boolean;
  titleId: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

// Selector for elements that can meaningfully receive focus.
const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export function Modal({ open, titleId, title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  // Element that had focus before the dialog opened, so we can restore it.
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    triggerRef.current = document.activeElement as HTMLElement | null;

    // Mark everything outside the dialog as inert while it's open.
    const root = document.getElementById("app-root");
    root?.setAttribute("inert", "");

    const node = dialogRef.current;
    const focusables = node?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    if (focusables && focusables.length > 0) {
      focusables[0].focus();
    } else {
      node?.focus();
    }

    return () => {
      root?.removeAttribute("inert");
      // Return focus to whatever opened the dialog.
      triggerRef.current?.focus();
    };
  }, [open]);

  if (!open) return null;

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }

    if (event.key !== "Tab") return;

    const node = dialogRef.current;
    if (!node) return;
    const focusables = Array.from(
      node.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    );
    if (focusables.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="modal"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <h2 id={titleId} className="modal-title">
          {title}
        </h2>
        {children}
        <button type="button" className="modal-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
