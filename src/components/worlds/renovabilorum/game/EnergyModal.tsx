
"use client";

import { useEffect, useState } from "react";
import styles from "./EnergyModal.module.css";

export type EnergyTabId =
  | "fogalma"
  | "tipusai"
  | "elonyei"
  | "hatranyai";

export type EnergyContent = Record<
  EnergyTabId,
  React.ReactNode
>;

type EnergyModalProps = {
  title: string;
  content: EnergyContent;
  onClose: () => void;
};

const tabs: {
  id: EnergyTabId;
  label: string;
}[] = [
  {
    id: "fogalma",
    label: "Fogalma",
  },
  {
    id: "tipusai",
    label: "Típusai",
  },
  {
    id: "elonyei",
    label: "Előnyei",
  },
  {
    id: "hatranyai",
    label: "Hátrányai",
  },
];

export default function EnergyModal({
  title,
  content,
  onClose,
}: EnergyModalProps) {
  const [activeTab, setActiveTab] =
    useState<EnergyTabId>("fogalma");

  // Bezárás az Escape billentyűvel
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onClose]);

  // Fókusz visszaállítása és az ablak görgetésének
  // megakadályozása a modal megnyitásakor
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="energy-modal-title"
      >
        {/* Bezáró X */}
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Vissza az energiaparkhoz"
          title="Bezárás"
        >
          ×
        </button>

        {/* Ablak címe */}
        <h2
          id="energy-modal-title"
          className={styles.title}
        >
          {title}
        </h2>

        {/* Fülek */}
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Energiaforrás témakörei"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              className={`${styles.tab} ${
                activeTab === tab.id
                  ? styles.activeTab
                  : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tartalmi panel */}
        <div
          id={`panel-${activeTab}`}
          className={styles.content}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          tabIndex={0}
        >
          {content[activeTab]}
        </div>
      </section>
    </div>
  );
}
