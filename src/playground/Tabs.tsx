import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/**
 * Tabs
 * Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
 * Using the "automatic activation" variant: moving focus with the
 * arrow keys also selects the tab and shows its panel.
 *
 * Requirements implemented:
 * - role="tablist" on the container, role="tab" on each tab,
 *   role="tabpanel" on each panel
 * - aria-selected on the active tab, aria-controls / id linking
 *   tab <-> panel, aria-labelledby linking panel <-> tab
 * - Roving tabindex: only the active tab is in the Tab order
 *   (tabIndex 0); the rest are -1 and reached via arrow keys
 * - ArrowLeft / ArrowRight move + activate (wrapping at the ends)
 * - Home / End jump to the first / last tab
 */

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  items: TabItem[];
  label: string; // accessible name for the tablist
}

export function Tabs({ items, label }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function activate(index: number) {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const lastIndex = items.length - 1;

    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        activate(activeIndex === lastIndex ? 0 : activeIndex + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        activate(activeIndex === 0 ? lastIndex : activeIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        activate(0);
        break;
      case "End":
        event.preventDefault();
        activate(lastIndex);
        break;
      default:
        break;
    }
  }

  return (
    <div className="tabs">
      <div role="tablist" aria-label={label} className="tablist">
        {items.map((item, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={`tab${selected ? " tab--selected" : ""}`}
              onClick={() => activate(index)}
              onKeyDown={handleKeyDown}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`panel-${item.id}`}
          aria-labelledby={`tab-${item.id}`}
          hidden={index !== activeIndex}
          tabIndex={0}
          className="tabpanel"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
