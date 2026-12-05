import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import NavBar from "@/components/global/navbar";
import Link from "next/link";
export default function projet() {
  return (
    <div className=" bg-[#2E2733] min-h-screen">
       < NavBar />
      <div className="border-b border-carte pb-4 text-center">
        <img
          src="/burgershop.png"
          alt="Capture du projet Burger Shop" width="600" height="400" className="mx-auto  py-10 " 
         
        />
         <h3 className="text-xl font-bold text-creme text-2xl">Burger Shop</h3>
  <p className="text-creme">Site vitrine pour un projet personnel.</p>
  <a
    href="https://nextjs-demo-lake-zeta.vercel.app"
    target="_blank"
    className="inline-block mt-2 text-rose underline"
  >
    Voir le projet
        </a>
      </div>
    </div>
  );
}
