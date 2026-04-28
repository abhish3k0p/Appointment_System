"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import ChatBot from "@/components/ChatBot";

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={["patient"]}>
      <div className="p-6">
        {children}
      </div>
      <ChatBot />
    </ProtectedRoute>
  );
}