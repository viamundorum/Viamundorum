
"use client";

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./EnergyPark.module.css";
import EnergyModal from "./EnergyModal";
import { energyData } from "./energyData";

export type EnergyType =
  | "bioenergia"
  | "geotermikus"
  | "napenergia"
  | "szelenergia"
  | "vizenergia";

const energySources: {
  id: EnergyType;
  label: string;
  className: string;
}[] = [
  {
    id: "bioenergia",
    label: "Bioenergia",
    className: "bioenergia",
  },
  {
    id: "geotermikus",
    label: "Geotermikus energia",
    className: "geotermikus",
  },
  {
    id: "napenergia",
    label: "Napenergia",
    className: "napenergia",
  },
  {
    id: "szelenergia",
    label: "Szélenergia",
    className: "szelenergia",
  },
  {
    id: "vizenergia",
    label: "Vízenergia",
    className: "vizenergia",
  },
];

type UtilityPanel = "settings" | "help" | null;

export default function EnergyPark() {
  const [selectedEnergy, setSelectedEnergy] =
    useState<EnergyType | null>(null);

  const [activePanel, setActivePanel] =
    useState<UtilityPanel>(null);

  function handleEnergyClick(energy: EnergyType) {
    setSelectedEnergy(energy);
    setActivePanel(null);

    // A következő lépésben itt nyitjuk meg
    // a kiválasztott energiaforrás információs ablakát.
  }

  function togglePanel(panel: Exclude<UtilityPanel, null>) {
    setActivePanel((current) =>
      current === panel ? null : panel
    );
  }

  const router = useRouter();

  function handleBack() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/worlds/via-renovabilorum");
    }
  }

  return (
    <section
      className={styles.energyPark}
      aria-label="A megújuló energiaforrások világa"
    >

{/* Energiaforrások láthatatlan kattintható zónái */}
      <div className={styles.energyLabels}>
        {energySources.map((energy) => (
          <button
            key={energy.id}
            type="button"
            className={`${styles.hotspot} ${
              styles[energy.className as keyof typeof styles]
            } ${
              selectedEnergy === energy.id
                ? styles.selected
                : ""
            }`}
            onClick={() => handleEnergyClick(energy.id)}
            aria-label={energy.label}
            aria-pressed={selectedEnergy === energy.id}
          />
        ))}
      </div>

      {selectedEnergy && (
  <EnergyModal
    title={energyData[selectedEnergy].title}
    content={energyData[selectedEnergy].content}
    onClose={() => setSelectedEnergy(null)}
  />
)}

{/* Jobb felső sarok: láthatatlan kattintható zónák a fogaskerék és a kérdőjel fölött */}
      <div className={styles.utilityButtons}>
        <button
          type="button"
          className={`${styles.utilityButton} ${styles.settingsButton} ${
            activePanel === "settings" ? styles.activeUtility : ""
          }`}
          onClick={() => togglePanel("settings")}
          aria-label="Beállítások"
          aria-expanded={activePanel === "settings"}
          title="Beállítások"
        />

        <button
          type="button"
          className={`${styles.utilityButton} ${styles.helpButton} ${
            activePanel === "help" ? styles.activeUtility : ""
          }`}
          onClick={() => togglePanel("help")}
          aria-label="Súgó"
          aria-expanded={activePanel === "help"}
          title="Súgó"
        />
      </div>

      {/* Ideiglenes súgó- és beállításpanel */}
      {activePanel && (
        <div className={styles.utilityPanel}>
          <button
            type="button"
            className={styles.utilityPanelClose}
            onClick={() => setActivePanel(null)}
            aria-label="Panel bezárása"
          >
            ×
          </button>

          {activePanel === "settings" ? (
            <>
              <h3>Beállítások</h3>
              <p>
                A játék beállításai még fejlesztés alatt vannak.
              </p>
            </>
          ) : (
            <>
              <h3>Súgó</h3>
              <p>
                Válassz ki egy energiaforrást a térképen
                a hozzá tartozó információk megnyitásához.
              </p>
            </>
          )}
        </div>
      )}

      {/* Jobb alsó sarok: Vissza gomb */}
      <button
        type="button"
        className={styles.backButton}
        onClick={handleBack}
        aria-label="Vissza"
      >
        Vissza
      </button>

    </section>
  );
};
