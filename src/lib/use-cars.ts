"use client";

import { useEffect, useState, type RefObject } from "react";
import type { CarModel } from "@/data/car-classes";

// One download per page view, shared by every component that needs the list.
let request: Promise<CarModel[]> | null = null;

function loadCars() {
  request ??= fetch("/api/cars")
    .then((response) => (response.ok ? (response.json() as Promise<CarModel[]>) : Promise.reject(new Error(String(response.status)))))
    .catch((error) => {
      console.error("Car list could not be loaded", error);
      // The next component that asks tries again.
      request = null;
      return [];
    });
  return request;
}

/**
 * The car list, or null while it loads. It is not part of the page, which keeps the HTML small.
 * With `near`, the download waits until that element is close to the screen or the visitor interacts with it.
 */
export function useCars(near?: RefObject<HTMLElement | null>): CarModel[] | null {
  const [cars, setCars] = useState<CarModel[] | null>(null);

  useEffect(() => {
    let live = true;
    const start = () => loadCars().then((list) => live && setCars(list));
    const element = near?.current;
    if (!element || !("IntersectionObserver" in window)) {
      start();
      return () => {
        live = false;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        start();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(element);
    element.addEventListener("focusin", start, { once: true });
    return () => {
      live = false;
      observer.disconnect();
      element.removeEventListener("focusin", start);
    };
  }, [near]);

  return cars;
}
