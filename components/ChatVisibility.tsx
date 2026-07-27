"use client";

import { useEffect, useState } from "react";
import ChatWidget from "@/components/chat/ChatWidget";

export default function ChatVisibility() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const adminId = localStorage.getItem("adminId");

    if (adminId) {
      setIsAdmin(true);
    }
  }, []);

  if (isAdmin) {
    return null;
  }

  return <ChatWidget />;
}