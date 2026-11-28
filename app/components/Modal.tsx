"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { MdClose } from "react-icons/md";
import styles from "./Catalog.module.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title: string;
  className?: string;
}

export default function Modal({ isOpen, onClose, children, title, className }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current;
    if (isOpen && element && !element.open) element.showModal();
    if (!isOpen && element?.open) element.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      className={className ? `${styles.modal} ${className}` : styles.modal}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) {
          onClose();
        }
      }}
    >
      <header className={styles.modalHeader}>
        <h2 id={titleId}>{title}</h2>
        <button className={styles.iconButton} type="button" onClick={onClose} aria-label="বন্ধ করুন">
          <MdClose size={23} aria-hidden="true" />
        </button>
      </header>
      {isOpen && children}
    </dialog>
  );
}
