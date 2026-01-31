import { Smartphone } from "lucide-react";
import Link from 'next/link';

export default function MobileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-primary/10 via-background to-accent/10 flex flex-col items-center justify-center p-4 font-body">
      <Link href="/" className="absolute top-4 left-4 text-sm text-muted-foreground hover:text-foreground transition-colors">
        &larr; Back to Home
      </Link>
      <div className="relative w-full max-w-sm h-[750px] max-h-[90vh] bg-neutral-800 dark:bg-neutral-900 rounded-[48px] shadow-2xl shadow-primary/20 border-4 border-neutral-600 dark:border-neutral-800">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-neutral-800 dark:bg-neutral-900 rounded-b-lg flex justify-center items-center gap-2">
            <div className="w-8 h-2 bg-neutral-900/80 dark:bg-black/80 rounded-full"></div>
            <div className="w-2 h-2 bg-neutral-900/80 dark:bg-black/80 rounded-full"></div>
        </div>
        
        <div className="w-full h-full bg-background overflow-hidden rounded-[44px]">
          <div className="h-full overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
      <div className="mt-4 text-center text-muted-foreground">
        <p className="flex items-center gap-2">
          <Smartphone className="w-4 h-4" />
          <span>Mobile App Preview</span>
        </p>
      </div>
    </div>
  );
}
