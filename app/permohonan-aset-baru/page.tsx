// app/permohonan-aset-baru/page.tsx
"use client";

import { useState } from "react";

type PermohonanAset = {
  id: string;
  pengaju: string;
  namaAset: string;
  jumlah: number;
  estimasiHarga: number;
  alasan: string;
  status: "Diajukan" | "Disetujui" | "Ditolak" | "Dipesan" | "Diterima";
};

const mockPermohonan: PermohonanAset[] = [
  {
    id: "1",
    pengaju: "Guru A",
    namaAset: "Proyektor",
    jumlah: 2,
    estimasiHarga: 5000000,
    alasan: "Untuk kebutuhan pembelajaran",
    status: "Diajukan",
  },
];

export default function PermohonanAsetBaru() {
  const [permohonan, setPermohonan] =
    useState<PermohonanAset[]>(mockPermohonan);

  return (
    <div>
      <h1 className="text-2xl font-bold">Permohonan Aset Baru</h1>
      <table className="min-w-full table-auto mt-4">
        <thead>
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Pengaju</th>
            <th className="px-4 py-2">Nama Aset</th>
            <th className="px-4 py-2">Jumlah</th>
            <th className="px-4 py-2">Estimasi Harga</th>
            <th className="px-4 py-2">Alasan</th>
            <th className="px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {permohonan.map((p) => (
            <tr key={p.id}>
              <td className="border px-4 py-2">{p.id}</td>
              <td className="border px-4 py-2">{p.pengaju}</td>
              <td className="border px-4 py-2">{p.namaAset}</td>
              <td className="border px-4 py-2">{p.jumlah}</td>
              <td className="border px-4 py-2">{p.estimasiHarga}</td>
              <td className="border px-4 py-2">{p.alasan}</td>
              <td className="border px-4 py-2">{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
