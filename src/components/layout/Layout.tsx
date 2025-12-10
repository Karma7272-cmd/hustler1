import { forwardRef, ReactNode } from "react";
import { Navbar } from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = forwardRef<HTMLDivElement, LayoutProps>(
  ({ children }, ref) => {
    return (
      <div ref={ref} className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-16">{children}</main>
      </div>
    );
  }
);

Layout.displayName = "Layout";
