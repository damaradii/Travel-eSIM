"use client";

import { useSyncExternalStore } from "react";

export function SessionValue({ storageKey }: { storageKey: string }) {
  return useSyncExternalStore(
    () => () => {},
    () => sessionStorage.getItem(storageKey) ?? "",
  );
}
