import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import NavBar from "@/components/global/navbar";
import Link from "next/link";
export default function competences() {
  return (
    <div className=" bg-[#2E2733] min-h-screen">
      <NavBar />

      <div className="grid grid-cols-3 min-h-screen gap-10 p-24 ">
        <Card className="bg-carte text-creme p-6">
          <h1 className="text-2xl text-center font-bold">
            Compétences Techniques
          </h1>
          <div className="mt-4 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-lg">
              <img src="/nextjs.png" alt="Next.js" width="30" />
              <span>Next.js</span>
            </div>
            <div className="flex items-center gap-3 text-lg">
              <img src="/html5.png" alt="HTML5" width="30" />
              <span>HTML5</span>
            </div>
            <div className="flex items-center gap-3 text-lg">
              <img src="/css.png" alt="CSS" width="30" />
              <span>CSS</span>
            </div>
            <div className="flex items-center gap-3 text-lg">
              <img src="/uml.png" alt="UML" width="30" />
              <span>UML</span>
            </div>
            <div className="flex items-center gap-3 text-lg">
              <img src="/vscode.png" alt="VS Code" width="30" />
              <span>VSCode</span>
            </div>
          </div>
        </Card>
        <Card className="bg-carte text-creme p-6">
          <h1 className="text-2xl text-center font-bold">
            Compétences Professionnelles
          </h1>
          <ul className="mt-4 list-disc pl-6 space-y-2 text-lg">
            <li>Création de contenu pour les réseaux sociaux</li>
            <li>Maintenance de site WordPress</li>
            <li>Travail en équipe</li>
            <li>Gestion de projet </li>
          </ul>
        </Card>
        <Card className="bg-carte text-creme p-6">
          <h1 className="text-2xl text-center font-bold">
            Qualités personnelles
          </h1>

          <ul className="mt-4 list-disc pl-6 space-y-2 text-lg">
            <li>Curieuse</li>
            <li>Motivée</li>
            <li>Autonome</li>
            <li>Créative</li>
            <li>Sens de l'écoute</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
