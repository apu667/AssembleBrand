"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { X } from "lucide-react";

type ContentDialogProps = {
  id: string;
  label?: string;
  title: string;
  trigger: ReactNode;
  triggerClassName?: string;
  children: ReactNode;
};

export default function ContentDialog({
  id,
  label,
  title,
  trigger,
  triggerClassName,
  children,
}: ContentDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `${id}-title`;

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) dialog.close();
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, []);

  function openDialog() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    document.documentElement.classList.add("overflow-hidden");
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleClose() {
    document.documentElement.classList.remove("overflow-hidden");
  }

  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) closeDialog();
  }

  function handleContentClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest("a")) closeDialog();
  }

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-controls={id}
        className={triggerClassName}
      >
        {trigger}
      </button>
      <dialog
        id={id}
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={handleClose}
        onClick={handleDialogClick}
        className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-3xl border border-neutral-200 bg-white p-0 text-neutral-950 shadow-2xl backdrop:bg-neutral-950/60 backdrop:backdrop-blur-sm"
      >
        <div onClick={handleContentClick} className="max-h-[85vh] overflow-y-auto p-6 sm:p-9">
          <div className="flex items-start justify-between gap-6">
            <div>
              {label ? (
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#659D22]">{label}</p>
              ) : null}
              <h2 id={titleId} className="subheading mt-2 text-2xl sm:text-3xl">
                {title}
              </h2>
            </div>
            <button
              type="button"
              onClick={closeDialog}
              aria-label="Close dialog"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition hover:border-neutral-950 hover:text-neutral-950"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6">{children}</div>
        </div>
      </dialog>
    </>
  );
}
