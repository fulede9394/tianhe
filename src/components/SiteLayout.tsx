// Neo-brutalist civic tech layout
// - Heavy borders + crisp shadows
// - Paper background + neon civic accent
// - Asymmetric headline blocks

import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Newspaper, Search, Users2, Boxes, Home, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "首页", icon: Home },
  { href: "/about", label: "联盟介绍", icon: Info },
  { href: "/members", label: "联盟成员", icon: Users2 },
  { href: "/products", label: "数据产品", icon: Boxes },
  { href: "/news", label: "联盟动态", icon: Newspaper },
];

function NavLinks({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const [loc] = useLocation();
  return (
    <nav className={cn("flex items-center gap-1", className)}>
      {nav.map((item) => {
        const active = loc === item.href || (item.href !== "/" && loc.startsWith(item.href));
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition",
              "border border-transparent hover:border-border hover:bg-card",
              active && "border-border bg-card shadow-[3px_3px_0_0_oklch(0.16_0.02_255/25%)]"
            )}
          >
            <Icon className={cn("h-4 w-4", active ? "text-foreground" : "text-muted-foreground")} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" aria-label="打开菜单">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-[86vw] sm:w-[420px]">
          <SheetHeader>
            <SheetTitle className="font-display">导航</SheetTitle>
          </SheetHeader>
          <div className="mt-4">
            <NavLinks className="flex-col items-stretch" onNavigate={() => setOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

const CURRENT_YEAR = new Date().getFullYear();

export default function SiteLayout({
  title,
  subtitle,
  children,
}: {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_18%_18%,oklch(0.78_0.23_145/18%),transparent_35%),radial-gradient(circle_at_80%_30%,oklch(0.68_0.2_35/12%),transparent_40%),linear-gradient(to_bottom,oklch(0.985_0.01_95),oklch(0.97_0.01_95))]">
      <header className="sticky top-0 z-30 border-b border-border/60 backdrop-blur supports-[backdrop-filter]:bg-background/70 bg-background/80">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl border border-border bg-primary text-primary-foreground grid place-items-center shadow-[4px_4px_0_0_oklch(0.16_0.02_255/35%)]">
                <Search className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <div className="font-display text-lg">天河区数据资源产业联盟</div>
                <div className="text-xs text-muted-foreground hidden sm:block">数据要素 × 场景协同 × 可信流通</div>
              </div>
          </Link>

          <div className="hidden md:block">
            <NavLinks />
          </div>

          <MobileNav />
        </div>
      </header>

      {(title || subtitle) && (
        <section className="mx-auto max-w-6xl px-4 pt-8">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
            <div className="absolute inset-0 opacity-60 bg-[linear-gradient(135deg,oklch(0.78_0.23_145/15%),transparent_45%),repeating-linear-gradient(90deg,transparent,transparent_14px,oklch(0.16_0.02_255/8%)_14px,oklch(0.16_0.02_255/8%)_15px)]" />
            <div className="relative p-6 sm:p-8">
              {title && <h1 className="font-display text-3xl sm:text-4xl">{title}</h1>}
              {subtitle && <p className="mt-2 text-muted-foreground max-w-3xl">{subtitle}</p>}
            </div>
          </div>
        </section>
      )}

      <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>

      <footer className="border-t border-border/60 bg-background/70">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <div className="text-sm">
            <div className="font-display">天河区数据资源产业联盟</div>
            <div className="text-muted-foreground">© {CURRENT_YEAR} · 本站为原型示例，可替换为正式备案信息</div>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Users2 className="h-4 w-4" />成员</span>
            <span className="inline-flex items-center gap-1"><Boxes className="h-4 w-4" />产品</span>
            <span className="inline-flex items-center gap-1"><Newspaper className="h-4 w-4" />资讯</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
