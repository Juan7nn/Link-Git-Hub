"use client";
import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[rgb(20,20,20)] text-white flex flex-col">
      {/* Navbar */}
      <nav className="w-full flex justify-between items-center py-4 px-10 fixed top-0 bg-[rgb(10,10,10)] shadow-lg z-10">
        <h2 className="text-2xl font-bold">Latihan Landing Page atau apakah</h2>
        <ul className="flex gap-8 text-lg">
          <li className="hover:text-cyan-400 cursor-pointer">Home</li>
          <li className="hover:text-cyan-400 cursor-pointer">About</li>
          <li className="hover:text-cyan-400 cursor-pointer">Skills</li>
          <li className="hover:text-cyan-400 cursor-pointer">Portfolio</li>
          <li className="hover:text-cyan-400 cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Hero Section 1 */}
      <section className="flex flex-1 items-center justify-start px-16 mt-24 min-h-screen">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="relative w-80 h-80 rounded-full flex items-center justify-center border-4 border-cyan-500 shadow-[0_0_50px_#22d3ee] overflow-hidden">
            <img
              src="/Peach.png"
              alt="Avatar"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <div className="text-left">
            <h1 className="text-5xl font-bold mb-4 leading-snug">
              Hai, saya menggunakan Whatsapp. <br />
              <span className="text-cyan-400">Juan Valerie</span>
            </h1>
            <h2 className="text-2xl font-medium mb-6">gwa belajar</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-xl">
              bla bla bla blebl ebl eblub blu blu
            </p>

            <button className="py-4 px-8 bg-cyan-500 rounded-full font-semibold text-white text-lg shadow-[0_0_25px_#22d3ee] hover:shadow-[0_0_50px_#22d3ee] transition">
              More About Me
            </button>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="flex flex-1 items-center justify-end px-16 min-h-screen">
        <div className="flex flex-col md:flex-row-reverse items-center gap-16">
          <div className="relative w-80 h-80 rounded-full flex items-center justify-center border-4 border-cyan-500 shadow-[0_0_50px_#22d3ee] overflow-hidden">
            <img
              src="/Peach.png"
              alt="Avatar"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <div className="text-right max-w-xl ml-auto">
            <h1 className="text-5xl font-bold mb-6 leading-snug text-cyan-400">
              About Me
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu
            </p>
          </div>
        </div>
      </section>

{/* Services Section */}
<section className="flex flex-col items-center justify-center px-16 py-24 bg-[rgb(20,20,20)]">
  {/* Judul */}
  <h1 className="text-5xl font-bold mb-16">
    servis gwa
  </h1>

  {/* Grid cards */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl w-full">
    {/* Card 1 */}
    <div className="bg-[rgb(25,25,25)] rounded-2xl p-8 shadow-[0_0_25px_#22d3ee] h-96 flex flex-col justify-between">
      <div>
        <div className="text-cyan-400 text-3xl mb-4">{"</>"}</div>
        <h2 className="text-xl font-semibold mb-4">UI/UX Design</h2>
        <p className="text-gray-400 text-base leading-relaxed">
          bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu
        </p>
      </div>
      <button className="mt-6 py-3 px-6 bg-cyan-500 rounded-full font-semibold text-white text-base shadow-[0_0_25px_#22d3ee] transition">
        Contact Me
      </button>
    </div>

    {/* Card 2 */}
    <div className="bg-[rgb(25,25,25)] rounded-2xl p-8 shadow-[0_0_25px_#22d3ee] h-96 flex flex-col justify-between">
      <div>
        <div className="text-cyan-400 text-3xl mb-4">🖼️</div>
        <h2 className="text-xl font-semibold mb-4">Graphic Design</h2>
        <p className="text-gray-400 text-base leading-relaxed">
          bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu
        </p>
      </div>
      <button className="mt-6 py-3 px-6 bg-cyan-500 rounded-full font-semibold text-white text-base shadow-[0_0_25px_#22d3ee] transition">
        Contact Me
      </button>
    </div>

    {/* Card 3 */}
    <div className="bg-[rgb(25,25,25)] rounded-2xl p-8 shadow-[0_0_25px_#22d3ee] h-96 flex flex-col justify-between">
      <div>
        <div className="text-cyan-400 text-3xl mb-4">💻</div>
        <h2 className="text-xl font-semibold mb-4">Frontend Dev</h2>
        <p className="text-gray-400 text-base leading-relaxed">
          bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu bla bla bla ble ble ble blu blu blu
        </p>
      </div>
      <button className="mt-6 py-3 px-6 bg-cyan-500 rounded-full font-semibold text-white text-base shadow-[0_0_25px_#22d3ee] transition">
        Contact Me
      </button>
    </div>
  </div>
</section>

{/* My Skill Section */}
<section className="flex flex-col items-center justify-center px-16 py-24 bg-[rgb(20,20,20)]">
  {/* Judul Utama */}
  <h1 className="text-5xl font-bold mb-20">
    My <span className="text-cyan-400">Skill</span>
  </h1>

  {/* Grid 2 Kolom */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-7xl w-full">
    {/* Technical Skill */}
    <div className="flex flex-col items-center">
      <h2 className="text-3xl font-semibold mb-8 text-cyan-400 text-center">
        Technical Skills
      </h2>
      <div className="bg-[rgb(25,25,25)] rounded-2xl p-8 shadow-[0_0_25px_#22d3ee] 
                      min-w-[32rem] flex flex-col items-center justify-between">
        <img
          src="/Bar.png"
          alt="Technical Skill"
          className="w-full h-72 object-contain mb-6"
        />
        <h3 className="text-xl font-semibold">Technical Skill</h3>
        <p className="text-gray-400 text-base leading-relaxed text-center mt-4">
          bla bla bla ble ble ble blu blu blu
        </p>
      </div>
    </div>

    {/* Professional Skill */}
    <div className="flex flex-col items-center">
      <h2 className="text-3xl font-semibold mb-8 text-cyan-400 text-center">
        Professional Skills
      </h2>
      <div className="bg-[rgb(25,25,25)] rounded-2xl p-8 shadow-[0_0_25px_#22d3ee] 
                      min-w-[32rem] flex flex-col items-center justify-between">
        <img
          src="/Persen.png"
          alt="Professional Skill"
          className="w-full h-72 object-contain mb-6"
        />
        <h3 className="text-xl font-semibold">Professional Skill</h3>
        <p className="text-gray-400 text-base leading-relaxed text-center mt-4">
          bla bla bla ble ble ble blu blu blu
        </p>
      </div>
    </div>
  </div>
</section>
    </div>
  );
}
