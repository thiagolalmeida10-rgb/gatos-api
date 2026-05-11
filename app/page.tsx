"use client"
import { useState } from "react";

export default function Home() {

  const [cat, setCat] = useState("")
  const [loading, setLoading] = useState(false)

  async function buscarGatos() {

    setLoading(true)

    const response = await fetch("https://api.thecatapi.com/v1/images/search")

    const data = await response.json()
    console.log(data)
    setCat(data[0].url)
    setLoading(false)
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-800">
      <h1 className="text-3xl font-bold mb-6">Api Gatos</h1>
      <button onClick={buscarGatos} disabled={loading} className="bg-blue-600 text-white px-6 py-2 rounded-lg">
        {loading? "Carregando...": "Buscar Gatos"}
      </button>
      <br />

      {cat && <img src={cat} width={400} className="mt-6 w-100 rounded-xl shadow-lg"/>}
    </main>
  );
}
