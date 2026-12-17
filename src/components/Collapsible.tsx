import { useState, type ReactNode, type SyntheticEvent } from "react";

function getStoredOpenState(storageKey: string) {
  try {
    const savedState = window.localStorage.getItem(storageKey);
    switch (savedState) {
      case null:
        // No saved state; keep the default.
        return undefined;
      case "open":
        return true;
      case "closed":
        return false;
      default:
        console.warn(`Unexpected saved state for key "${storageKey}": ${savedState}`);
        return undefined;
    }
  } catch (error) {
    console.warn(`Unable to read the saved details open state for key "${storageKey}": ${error}`);
    return undefined;
  }
}

function saveStoredOpenState(storageKey: string, state: boolean) {
  try {
    window.localStorage.setItem(storageKey, state ? "open" : "closed");
  } catch (error) {
    console.warn(`Unable to save details open state for key "${storageKey}": ${error}`);
  }
}

export interface CollapsibleProps {
  id: string;
  summary: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  persist?: boolean;
  className?: string;
}

export function Collapsible({
  id,
  summary,
  children,
  className,
  defaultOpen = false,
  persist = false,
}: CollapsibleProps) {
  const storageKey = `details-${id}-open`;

  const [open, setOpen] = useState(() => {
    if (!persist) return defaultOpen;
    return getStoredOpenState(storageKey) ?? defaultOpen;
  });

  const handleToggle = (event: SyntheticEvent<HTMLDetailsElement>) => {
    const newState = event.currentTarget.open;
    setOpen(newState);
    if (persist) {
      saveStoredOpenState(storageKey, newState);
    }
  };

  return (
    <details id={id} className={className} open={open} onToggle={handleToggle}>
      <summary>{summary}</summary>
      {children}
    </details>
  );
}

export default Collapsible;
