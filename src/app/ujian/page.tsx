"use client";
import React from 'react'
import Ujian from './Ujian/ujian_544241124';

export default function Card() {

  return (
    <div>
        <Ujian />
      <div className="flex min-h-screen bg-[#282828]">
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col gap-6">
            <div className="flex flex-row gap-6 justify-center">
              <div className="bg-[#353535] h-60 w-52 flex items-center justify-center rounded-lg" />
              <div className="bg-[#353535] h-60 w-52 flex items-center justify-center rounded-lg" />
            </div>
            <div className="flex flex-row gap-6 justify-center">
              <div className="bg-[#353535] h-60 w-52 flex items-center justify-center rounded-lg" />
              <div className="bg-[#353535] h-60 w-52 flex items-center justify-center rounded-lg" />
              <div className="bg-[#353535] h-60 w-52 flex items-center justify-center rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}