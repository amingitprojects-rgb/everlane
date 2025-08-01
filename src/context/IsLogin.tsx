"use client";
import React, { createContext, useContext, useState } from "react";

interface IIsloginContext {
  loginOpen: boolean;
  handleOpenLogin: () => void;
  handleCloseLogin: () => void;
}

const IsLoginContext = createContext({} as IIsloginContext);

export const useIsLoginContext = () => {
    return useContext(IsLoginContext);
}

export function IsLoginContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loginOpen, setLoginOpen] = useState(false);

  const handleOpenLogin = () => {
    setLoginOpen(true);
  };

  const handleCloseLogin = () => {
    setLoginOpen(false);
  };

  return (
    <IsLoginContext.Provider
      value={{ loginOpen, handleOpenLogin, handleCloseLogin }}
    >
      {children}
    </IsLoginContext.Provider>
  );
}
