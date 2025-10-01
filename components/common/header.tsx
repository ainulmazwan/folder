import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="w-full flex items-center justify-between px-20 py-4 border">
      <Link href="/">
        <h1 className="text-2xl font-bold">My Note Taker</h1>
      </Link>
      <div className="flex gap-4">
        <Link href="/">
          <Button variant="outline">Home</Button>
        </Link>
        <Link href="/new">
          <Button variant="outline">Add new Note</Button>
        </Link>
        <Link href="/logout">
          <Button variant="outline">Logout</Button>
        </Link>
        <Link href="/login">
          <Button variant="outline">Login</Button>
        </Link>
        <Link href="/signup">
          <Button variant="default">Signup</Button>
        </Link>
      </div>
    </header>
  );
}
