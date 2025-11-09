import React from 'react';
import { Toaster } from 'sonner';
import type { CSSProperties } from 'react';
import '../../styles/toast.css';

const ToastProvider: React.FC = () => {
  const baseStyle: CSSProperties = {
    width: "clamp(300px, max-content, 400px)",
    maxWidth: "90vw",
    padding: "0.9rem 1rem",
    borderRadius: "14px",
    background: "rgba(0,0,0,0)",
    color: "#111",
    fontSize: "16px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.18)",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
  };

  return (
    <Toaster
      position="top-center"
      closeButton
      toastOptions={{
        style: baseStyle
      }}
    />
  );
};

export default ToastProvider;
