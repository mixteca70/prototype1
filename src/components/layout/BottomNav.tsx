"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "발굴", icon: "🔍" },
  { href: "/market", label: "시황", icon: "📊" },
  { href: "/analysis", label: "분석", icon: "📋" },
  { href: "/chart", label: "차트", icon: "📈" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur border-t border-slate-700/50 safe-area-pb"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom), 0.5rem)" }}
    >
      <div className="flex justify-around items-center h-14 max-w-lg mx-auto">
        {navItems.map(({ href, label, icon }) => {
          const isActive =
            pathname === href ||
            (href !== "/" && pathname != null && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center min-h-touch min-w-touch flex-1 py-2 transition-colors ${
                isActive ? "text-point-blue" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className="text-lg">{icon}</span>
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
