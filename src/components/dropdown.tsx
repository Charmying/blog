"use client";

import { useCallback, useEffect, useState } from "react";
import { useClickOutside } from "@/lib/hooks";

interface DropdownProps<T> {
  label: string;
  options: { value: T; label: string; icon?: string }[];
  value: T;
  onChange: (value: T) => void;
}

export function Dropdown<T>({ label, options, value, onChange }: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  const dropdownRef = useClickOutside<HTMLDivElement>(close);
  const selectedLabel = options.find((option) => option.value === value)?.label;

  useEffect(() => {
    const onEscape = (e: KeyboardEvent) => e.key === "Escape" && isOpen && close();
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [isOpen, close]);

  const handleSelect = (selected: T) => {
    onChange(selected);
    close();
  };

  return (
    <div className="sort-dropdown" ref={dropdownRef}>
      <button type="button" onClick={() => setIsOpen(!isOpen)} aria-haspopup="listbox" aria-expanded={isOpen} aria-label={`${label}: ${selectedLabel}`} className="sort-dropdown__trigger">
        <span className="sort-dropdown__label">{selectedLabel}</span>
        <svg className={`sort-dropdown__arrow ${isOpen ? "sort-dropdown__arrow--open" : ""}`} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {isOpen && (
        <div className="sort-dropdown__menu" role="listbox" aria-label={label}>
          {options.map((option) => (
            <button key={option.label} type="button" role="option" aria-selected={option.value === value} onClick={() => handleSelect(option.value)} className={`sort-dropdown__item ${option.value === value ? "sort-dropdown__item--active" : ""}`}>
              {option.icon && <span className="sort-dropdown__icon" aria-hidden="true">{option.icon}</span>}
              <span className="sort-dropdown__text">{option.label}</span>
              {option.value === value && (
                <svg className="sort-dropdown__check" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8L6.5 11.5L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
