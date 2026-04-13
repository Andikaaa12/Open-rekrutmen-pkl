"use client";

import { FormEvent } from "react";

export default function Register() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Data terkirim!");
  };

  return (
    <form onSubmit={handleSubmit} className="p-10 space-y-4">
      <input name="nama" placeholder="Nama" className="border p-2 w-full"/>
      <input name="email" placeholder="Email" className="border p-2 w-full"/>
      <input type="file" name="cv" className="border p-2 w-full"/>

      <button className="bg-green-500 text-white px-4 py-2">
        Kirim
      </button>
    </form>
  );
}