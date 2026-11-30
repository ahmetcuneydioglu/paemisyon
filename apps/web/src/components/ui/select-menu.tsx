"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

/**
 * Kompakt açılır seçim (dönem, sıralama ölçütü): tek değer, 2–8 seçenek. Bölmeli seçicinin
 * sığmadığı yerde kullanılır. Liste kutusu semantiği; ok tuşları, Home/End, Enter/Boşluk seçer,
 * Esc kapatır ve odağı tetikleyiciye döndürür. Tetikleyici ≥44 px.
 */
export function SelectMenu<T extends string | number>({
  options,
  value,
  onChange,
  label,
  align = "start",
  className,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** Erişilebilir ad ("Dönem"); görünen metin seçili seçenektir. */
  label: string;
  align?: "start" | "end";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const selected = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  const [active, setActive] = useState(selected);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    list.current?.focus();
    const onDoc = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const show = () => {
    setActive(selected);
    setOpen(true);
  };
  const close = (refocus: boolean) => {
    setOpen(false);
    if (refocus) trigger.current?.focus();
  };
  const pick = (index: number) => {
    onChange(options[index].value);
    close(true);
  };
  const onListKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const last = options.length - 1;
    if (e.key === "ArrowDown") setActive((i) => Math.min(last, i + 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(last);
    else if (e.key === "Enter" || e.key === " ") pick(active);
    else if (e.key === "Escape") close(true);
    else if (e.key === "Tab") {
      close(false);
      return;
    } else return;
    e.preventDefault();
  };

  return (
    <div ref={root} className={cn("relative inline-block", className)}>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={`${label}: ${options[selected]?.label ?? ""}`}
        onClick={() => (open ? close(false) : show())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            show();
          }
        }}
        className="tk-interactive flex min-h-11 cursor-pointer items-center gap-2 rounded-control border border-line bg-surface pr-3 pl-4 text-[14px] font-semibold text-ink hover:border-ink-soft"
      >
        <span>{options[selected]?.label}</span>
        <ChevronDown
          size={18}
          aria-hidden
          className={cn(
            "text-ink-soft transition-transform duration-150 motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      {open ? (
        <ul
          ref={list}
          id={id}
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={`${id}-${active}`}
          onKeyDown={onListKey}
          className={cn(
            "absolute top-full z-30 mt-2 min-w-44 rounded-card border border-line bg-surface p-1 outline-none",
            align === "end" ? "right-0" : "left-0",
          )}
        >
          {options.map((o, i) => (
            <li
              key={String(o.value)}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === selected}
              onMouseEnter={() => setActive(i)}
              onClick={() => pick(i)}
              className={cn(
                "flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-control px-3 text-[14px]",
                i === active ? "bg-surface-alt text-ink" : "text-ink-soft",
                i === selected && "font-semibold text-accent-ink",
              )}
            >
              <span>{o.label}</span>
              {i === selected ? <Check size={16} aria-hidden /> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
