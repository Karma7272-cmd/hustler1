import { forwardRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Rocket, Users, User, PlusCircle, Building2, LogIn, Menu, FileText, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { to: "/startups", label: "Startups", icon: Rocket },
  { to: "/investors", label: "Investors", icon: Users },
  { to: "/posts", label: "Posts", icon: FileText },
  { to: "/pricing", label: "Pricing", icon: DollarSign },
  { to: "/register-startup", label: "Register", icon: PlusCircle },
];

export const Navbar = forwardRef<HTMLElement>((_, ref) => {
  const location = useLocation();
  const { user, loading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav ref={ref} className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <span className="font-display text-xl font-bold">
              Venture<span className="text-primary">Hub</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link key={link.to} to={link.to}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "gap-2 transition-all",
                      isActive && "bg-secondary text-foreground"
                    )}
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </Button>
                </Link>
              );
            })}
            {user && (
              <Link to="/profile">
                <Button
                  variant="ghost"
                  className={cn(
                    "gap-2 transition-all",
                    location.pathname === "/profile" && "bg-secondary text-foreground"
                  )}
                >
                  <User className="h-4 w-4" />
                  Profile
                </Button>
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Desktop Auth Button */}
            {!loading && (
              user ? (
                <Link to="/profile">
                  <Button variant="default" className="hidden md:flex gap-2">
                    <User className="h-4 w-4" />
                    My Account
                  </Button>
                </Link>
              ) : (
                <Link to="/auth">
                  <Button variant="default" className="hidden md:flex gap-2">
                    <LogIn className="h-4 w-4" />
                    Sign In
                  </Button>
                </Link>
              )
            )}

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <div className="flex flex-col gap-4 mt-8">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                      <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-display text-xl font-bold">
                      Venture<span className="text-primary">Hub</span>
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    {navLinks.map((link) => {
                      const isActive = location.pathname === link.to;
                      return (
                        <Link 
                          key={link.to} 
                          to={link.to}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <Button
                            variant="ghost"
                            className={cn(
                              "w-full justify-start gap-3 h-12",
                              isActive && "bg-secondary text-foreground"
                            )}
                          >
                            <link.icon className="h-5 w-5" />
                            {link.label}
                          </Button>
                        </Link>
                      );
                    })}
                    {user && (
                      <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>
                        <Button
                          variant="ghost"
                          className={cn(
                            "w-full justify-start gap-3 h-12",
                            location.pathname === "/profile" && "bg-secondary text-foreground"
                          )}
                        >
                          <User className="h-5 w-5" />
                          Profile
                        </Button>
                      </Link>
                    )}
                  </div>

                  <div className="border-t border-border pt-4 mt-4">
                    {!loading && (
                      user ? (
                        <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>
                          <Button variant="default" className="w-full gap-2">
                            <User className="h-4 w-4" />
                            My Account
                          </Button>
                        </Link>
                      ) : (
                        <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                          <Button variant="default" className="w-full gap-2">
                            <LogIn className="h-4 w-4" />
                            Sign In
                          </Button>
                        </Link>
                      )
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
});

Navbar.displayName = "Navbar";
