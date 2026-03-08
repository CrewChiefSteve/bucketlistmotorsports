import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-6">
        <h1 className="text-8xl font-black text-primary">404</h1>
        <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
          Looks Like You Missed the Turn
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get
          you back on track.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            render={<Link href="/" />}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider"
          >
            Back to Home
          </Button>
          <Button
            render={<Link href="/events" />}
            variant="outline"
            className="border-primary/50 text-foreground hover:bg-primary/10 font-bold uppercase tracking-wider"
          >
            Browse Events
          </Button>
        </div>
      </div>
    </div>
  );
}
