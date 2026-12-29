"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import dynamic from "next/dynamic";
import type { ModalType } from "./Modals";

// The registration form is downloaded the first time someone opens it.
const ActionModal = dynamic(() => import("./Modals").then((module) => module.ActionModal), { ssr: false });

const OpenModalContext = createContext<(type: ModalType) => void>(() => {});

export function ActionModalProvider({ children }: { children: React.ReactNode }) {
  const [type, setType] = useState<ModalType | null>(null);
  const close = useCallback(() => setType(null), []);

  return (
    <OpenModalContext.Provider value={setType}>
      {children}
      {type && <ActionModal type={type} onClose={close} />}
    </OpenModalContext.Provider>
  );
}

export const useActionModal = () => useContext(OpenModalContext);
