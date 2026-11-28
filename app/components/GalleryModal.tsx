"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaDownload } from "react-icons/fa";
import Modal from "./Modal";
import styles from "./Catalog.module.css";

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  posters?: { file_path: string }[];
}

export default function GalleryModal({ isOpen, onClose, children, posters }: GalleryModalProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [posters]);

  const count = posters?.length ?? 0;
  const poster = posters?.[index];

  function move(offset: number) {
    setIndex((previous) => (previous + offset + count) % count);
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="পোস্টার গ্যালারি" className={styles.gallery}>
      {poster ? (
        <>
          <Image
            src={`https://image.tmdb.org/t/p/w500${poster.file_path}`}
            alt={`পোস্টার ${index + 1}`}
            width={330}
            height={500}
            className={styles.galleryImage}
          />
          <div className={styles.galleryActions}>
            {count > 1 && (
              <button type="button" className={styles.iconButton} onClick={() => move(-1)} aria-label="আগের পোস্টার">
                <FaChevronLeft aria-hidden="true" />
              </button>
            )}
            <span aria-live="polite">{index + 1} / {count}</span>
            {count > 1 && (
              <button type="button" className={styles.iconButton} onClick={() => move(1)} aria-label="পরের পোস্টার">
                <FaChevronRight aria-hidden="true" />
              </button>
            )}
            <a
              className={styles.iconButton}
              href={`https://image.tmdb.org/t/p/original${poster.file_path}`}
              download
              target="_blank"
              rel="noopener noreferrer"
              aria-label="মূল পোস্টার খুলুন"
            >
              <FaDownload aria-hidden="true" />
            </a>
          </div>
        </>
      ) : children}
    </Modal>
  );
}
