import Link from "next/link";
import React from "react";


export default function NavBar() {
  return (
   <nav className="bg-carte p-2 flex items-center justify-center inset-0 z-10 relative">
        <ul className="flex justify-center gap-10 text-creme font-medium text-lg text-center p-1">
          <li className="p-2">
            <Link href="/">Accueil</Link>
          </li>
          <li className="p-2">
            <Link href="/competences">Compétences</Link>
          </li>
          <li className="p-2">
            <Link href="/projet">Projets</Link>
          </li>
          <li className="p-2">
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
  );
}
