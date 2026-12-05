import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import NavBar from "@/components/global/navbar";
import Link from "next/link";
export default function menu() {
  return (
    <div className=" bg-[#2E2733] min-h-screen pb-10">
      <NavBar />
      <h1 className="text-8xl text-center font-bold font-serif pt-28 py-10 px-6 text-creme">
        My Portfolio
      </h1>
      <p className=" text-center text-lg text-creme  px-10 pb-2 font-semibold font-sans">
        Je suis Marianne, etudiante en informatique(Génie Logiciel et
        Intelligence Artificielle). <br />
        Passionnée par le développement d'applications.Ici, vous pouvez
        découvrir mes projets et réalisations.
      </p>
      <div className="flex justify-center gap-4 py-10 px-10">
        <a
          href="/CV.pdf"
          download
          className="inline-block bg-rose text-fond mx-6 px-4 py-3 rounded-full"
        >
          Télécharger mon CV
        </a>
        <Link
          href="/contact"
          className="bg-carte text-creme font-bold py-2 px-4 mx-10 rounded-3xl hover:bg-rose "
        >
          Contactez-moi
        </Link>
      </div>
      
        <footer className="bg-carte text-white text-center py-5 pt-10" id="contact">
          <h2 className="text-2xl font-bold mb-4">Contact</h2>

          <div className="space-y-2">
            <p>
              <a href="mailto:alayelemari@gmail.com" className="underline">
                Mon email: alayelemari@gmail.com
              </a>
            </p>
            <p>+228 79 19 35 17</p>
            <p>Lomé, Togo</p>
          </div>

          <p className="mt-6 text-sm text-creme">© 2026 Marianne</p>
        </footer>
      
    </div>
  );
}
