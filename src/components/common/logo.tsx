import { UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";

const Logo = ({ className, eyeCatching = false }: { className?: string; eyeCatching?: boolean }) => {
  const baseClasses = "font-headline font-black";

  if (eyeCatching) {
    return (
        <div className={cn("flex items-center justify-center gap-3", className)}>
             <UtensilsCrossed className="h-[0.8em] w-[0.8em] text-primary" />
            <div className={cn(
                baseClasses, 
                "text-foreground", 
            )}>
                รสเลิศ <span className="text-primary">Delivery</span>
            </div>
        </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", baseClasses, "text-primary", className)}>
      <UtensilsCrossed className="h-[0.9em] w-[0.9em]" />
      <span>รสเลิศ <span className="font-semibold text-foreground/80">Delivery</span></span>
    </div>
  );
};

export default Logo;
