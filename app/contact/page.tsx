import React from "react";
import NavBar from "@/components/global/navbar";
export default function contact() {
  return (
    <div className=" bg-[#2E2733] min-h-screen">
      <NavBar />
      <footer
        className="bg-carte text-white text-center py-8 mt-auto"
      >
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
