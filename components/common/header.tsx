"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useMemo } from "react";
import { getCookie, deleteCookie } from "cookies-next";
import { usePathname, useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  // useState & useEffect method
  // const userCookie = getCookie("note_app_user");
  // const [user, setUser] = useState(userCookie);

  // useEffect(() => {
  //   setUser(getCookie("note_app_user"));
  // }, [pathname]);

  // useMemo method
  const user = useMemo(() => {
    return getCookie("note_app_user");
  }, [pathname]);

  const handleLogout = () => {
    // 1. delete cookie
    deleteCookie("note_app_user");

    // 2. redirect
    router.push("/login");
  };

  return (
    <header className="w-full flex items-center justify-between px-20 py-4 border">
      <Link href="/">
        <h1 className="text-2xl font-bold">My Note Taker</h1>
      </Link>
      <div className="flex gap-4">
        {user ? (
          <>
            <Link href="/">
              <Button variant="outline">Home</Button>
            </Link>
            <Link href="/new">
              <Button variant="outline">Add new Note</Button>
            </Link>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </>
        ) : (
          <>
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/signup">
              <Button variant="default">Signup</Button>
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
