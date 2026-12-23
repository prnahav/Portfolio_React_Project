"use client";

import { useEffect, useState } from "react";

const ThemeControls = () => {
  const [textScale, setTextScale] = useState(100);

  useEffect(() => {
    const savedScale = Number(localStorage.getItem("portfolio-text-scale"));
    const scale =
      savedScale === 112 || savedScale === 125 ? savedScale : 100;
    setTextScale(scale);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.textScale = String(textScale);
    localStorage.setItem("portfolio-text-scale", String(textScale));
  }, [textScale]);

  const textScaleOptions = [100, 112, 125] as const;

  const changeTextScale = (direction: "decrease" | "increase") => {
    const currentIndex = textScaleOptions.indexOf(
      textScale as (typeof textScaleOptions)[number],
    );
    const nextIndex =
      direction === "increase"
        ? Math.min(textScaleOptions.length - 1, currentIndex + 1)
        : Math.max(0, currentIndex - 1);
    setTextScale(textScaleOptions[nextIndex]);
  };

  return (
    <div className="flex items-center gap-1" aria-label="Display preferences">
      <button
        type="button"
        onClick={() => changeTextScale("decrease")}
        disabled={textScale <= 100}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-current/20 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Decrease text size"
        title="Decrease text size"
      >
        A-
      </button>
      <button
        type="button"
        onClick={() => changeTextScale("increase")}
        disabled={textScale >= 125}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-current/20 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Increase text size"
        title="Increase text size"
      >
        A+
      </button>
    </div>
  );
};

export default ThemeControls;
