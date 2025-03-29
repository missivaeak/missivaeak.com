"use client";
import { useModalStore } from "@/store/store";
import { PropsWithChildren } from "react";

export default function Modal({ children }: PropsWithChildren) {
  const content = useModalStore((state) => state.content);
  const closeModal = useModalStore((state) => state.closeModal);

  if (!content) return null;

  return (
    <div id="modal" className="modal-overlay" onClick={closeModal}>
      <div className="modal">{content}</div>
    </div>
  );
}
