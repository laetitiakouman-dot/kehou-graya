import { cn } from "@/lib/utils";
import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-foreground", className)}>
      <Image src="/images/logo.jpeg" alt="Kehou Graya Logo" width="32" height="32" />
      <span className="font-headline text-lg font-bold tracking-tight">
        Kehou Graya
      </span>
    </div>
  );
}
