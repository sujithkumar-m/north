import React from "react";
import { CommandCenterProvider } from "@/contexts/CommandCenterContext";
import WorldMapWrapper from "@/components/layout/WorldMapWrapper";

export default function Home() {
  return (
    <CommandCenterProvider>
      <main className="flex min-h-screen flex-col items-center justify-between">
        <WorldMapWrapper />
      </main>
    </CommandCenterProvider>
  );
}
