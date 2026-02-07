"use client";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";

export default function Home() {
  const { setTheme } = useTheme();

  return (
    <div>
      <h2>
        Subscribe The Hulkoo Force
      </h2>
      <div className="mt-4 space-x-2">
        <Button>Subscribe</Button>
        <Button onClick={() => setTheme('dark')}>Dark Mode</Button>
        <Button onClick={() => setTheme('light')}>Light Mode</Button>
      </div>
    </div>
  );
}
