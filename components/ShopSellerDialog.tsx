"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";

const dialogId = "seller-dialog";

export function ShopSellerLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      className={className}
      href="#seller-info"
      aria-haspopup="dialog"
      aria-controls={dialogId}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const dialog = document.getElementById(dialogId);
        if (!(dialog instanceof HTMLDialogElement) || !dialog.showModal) return;
        event.preventDefault();
        dialog.showModal();
      }}
    >
      {children}
    </a>
  );
}

export function ShopSellerDialog({ title, closeLabel, children }: {
  title: string;
  closeLabel: string;
  children: ReactNode;
}) {
  return (
    <dialog
      id={dialogId}
      className="shop-seller-dialog"
      aria-labelledby="seller-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div>
        <div className="shop-seller-heading">
          <h2 id="seller-title">{title}</h2>
          <form method="dialog">
            <button type="submit" title={closeLabel} aria-label={closeLabel}><X size={21} /></button>
          </form>
        </div>
        {children}
      </div>
    </dialog>
  );
}
