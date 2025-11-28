// src/components/layout/Header.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, LogOut, Zap, Award } from "lucide-react";
import { NAV_LINKS, APP_NAME } from "@/lib/constants";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { useIsClient } from "@/hooks/use-is-client";

export default function Header() {
  const router = useRouter();
  const { logout, user, score } = useAuth(); // Use the provider's auth hook
  const isMobile = useIsMobile();
  const isClient = useIsClient();
  const { toast } = useToast();

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
    // AuthGate will handle redirecting to the login page
    router.push("/");
  };

  const NavLinks = ({ inSheet = false }: { inSheet?: boolean }) => (
    <>
      {NAV_LINKS.map((link) => (
        <Button
          key={link.href}
          variant={inSheet ? "ghost" : "ghost"}
          asChild
          className={`justify-start ${inSheet ? "w-full text-lg py-3" : "text-sm"}`}
        >
          <Link href={link.href}>
            <link.icon className="mr-2 h-5 w-5" />
            {link.label}
          </Link>
        </Button>
      ))}
       <Button
          variant={inSheet ? "ghost" : "ghost"}
          onClick={handleLogout}
          className={`justify-start ${inSheet ? "w-full text-lg py-3" : "text-sm"}`}
        >
          <LogOut className="mr-2 h-5 w-5" />
          Logout
        </Button>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/modules" className="flex items-center gap-2">
          <Zap className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold tracking-tight text-foreground">
            {APP_NAME}
          </span>
        </Link>
        
        {isClient && (
          isMobile ? (
            <div className="flex items-center gap-2">
              {user && (
                <div className="flex items-center gap-2 text-sm font-semibold bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1">
                  <Award className="h-4 w-4" />
                  <span>{score}</span>
                </div>
              )}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] p-6">
                  <nav className="flex flex-col gap-4 mt-8">
                    <NavLinks inSheet={true} />
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              {user && (
                <div className="flex items-center gap-2 text-sm font-semibold bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1">
                  <Award className="h-4 w-4" />
                  <span>{score}</span>
                </div>
              )}
              <nav className="flex items-center gap-2">
                <NavLinks />
              </nav>
            </div>
          )
        )}
      </div>
    </header>
  );
}
