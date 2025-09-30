"use client";
import React from "react";

export default function TextboxPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <input
        type="text"
        placeholder="textbox"
        className="w-80 px-4 py-2 rounded-xl"
      />
    </div>
  );
}
