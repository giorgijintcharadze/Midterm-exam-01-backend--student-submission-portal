"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  return (
    <div className="bg-black h-15 flex items-center justify-end">
      <header className="space-x-1.5 mr-20">
        <Link
          href="/admin"
          className={pathname === "/admin" ? "text-green-300" : "text-amber-50"}
        >
          Admin
        </Link>
        <Link
          href="/"
          className={pathname === "/" ? "text-green-300" : "text-amber-50"}
        >
          Home
        </Link>
      </header>
    </div>
  );
};

export default Header;
