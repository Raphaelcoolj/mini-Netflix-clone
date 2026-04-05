"use client";
import { createContext, useContext, useState, ReactNode } from "react";

interface ModalContextType {
  isModalOpen: boolean;
  setIsModalOpen: (val: boolean) => void;
  currentMovie: any | null;
  setCurrentMovie: (movie: any) => void;
}

export const ModalContext = createContext<ModalContextType>({
  isModalOpen: false,
  setIsModalOpen: () => {},
  currentMovie: null,
  setCurrentMovie: () => {},
});

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentMovie, setCurrentMovie] = useState<any | null>(null);

  return (
    <ModalContext.Provider value={{ isModalOpen, setIsModalOpen, currentMovie, setCurrentMovie }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);
