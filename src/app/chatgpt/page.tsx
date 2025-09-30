"use client";
import React, { useState } from "react";

const buttons = [
  ["Rad", "Deg", "x!", "(", ")", "%", "AC"],
  ["Inv", "sin", "ln", "7", "8", "9", "÷"],
  ["π", "cos", "log", "4", "5", "6", "×"],
  ["e", "tan", "√", "1", "2", "3", "-"],
  ["Ans", "EXP", "xʸ", "0", ".", "=", "+"],
];

const isOperator = (val: string) =>
  ["+", "-", "×", "÷", "%", "=", "x!", "ln", "log", "sin", "cos", "tan", "√", "EXP", "xʸ"].includes(val);

export default function Calculator() {
  const [input, setInput] = useState<string>("0");

  const handleClick = (val: string) => {
    if (val === "AC") {
      setInput("0");
      return;
    }
    if (val === "=") {
      try {
        let exp = input
          .replace(/÷/g, "/")
          .replace(/×/g, "*")
          .replace(/π/g, Math.PI.toString())
          .replace(/e/g, Math.E.toString());
        setInput(eval(exp).toString());
      } catch {
        setInput("Error");
      }
      return;
    }
    if (input === "0" && !isOperator(val) && val !== ".") {
      setInput(val);
    } else {
      setInput((prev) => prev + val);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#232323]">
      <div className="w-[1000px] rounded-2xl bg-[#181818] shadow-lg p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex-1">
            <input
              className="w-full bg-transparent text-right text-4xl text-white outline-none"
              value={input}
              readOnly
            />
          </div>
        </div>
        <div className="grid grid-cols-7 gap-3">
          {buttons.flat().map((btn, idx) => (
            <button
              key={idx}
className={`py-3 border border-[#232b3b] rounded-xl text-lg font-medium transition
  ${btn === "=" ? "bg-blue-200 text-black border-blue-200" : "bg-[#232b3b] text-white"}
  ${btn === "AC" ? "bg-[#232b3b] text-red-400" : ""}
                ${btn === "=" ? "bg-blue-200 text-black" : "bg-[#232b3b] text-white"}
                ${btn === "AC" ? "bg-[#232b3b] text-red-400" : ""}
                hover:brightness-125`}
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
        <div>
        </div>
      </div>
    </div>
  );
}