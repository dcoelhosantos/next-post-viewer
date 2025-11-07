"use client";

import { useState } from "react";

export function Button() {
  const [nome, setNome] = useState("Sujeito Programador");

  function handleChangeName() {
    setNome("Daniel Coelho");
  }

  return (
    <div>
      <button
        onClick={handleChangeName}
        className="bg-slate-400 p-2 rounded-md font-bold text-white mb-5 ml-2"
      >
        Alterar nome
      </button>
      <br />
      <h3 className="font-bold ml-2">Nome: {nome}</h3>
    </div>
  );
}
