// app/data-master/page.tsx
"use client";

import { useState } from "react";

// Define type for Asset
type Asset = {
  id: string;
  kodeAset: string;
  nama: string;
  kategori: string;
  lokasi: string;
  kondisi: "Baik" | "Rusak" | "Hilang";
  tahunPerolehan: number;
  status: "Tersedia" | "Dipinjam" | "Diperbaiki";
};

const mockAssets: Asset[] = [
  {
    id: "1",
    kodeAset: "AST001",
    nama: "Laptop Dell",
    kategori: "Elektronik",
    lokasi: "Lab Komputer",
    kondisi: "Baik",
    tahunPerolehan: 2020,
    status: "Tersedia",
  },
  // ... more mock data
];

export default function DataMaster() {
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [form, setForm] = useState<Omit<Asset, "id">>({
    kodeAset: "",
    nama: "",
    kategori: "",
    lokasi: "",
    kondisi: "Baik",
    tahunPerolehan: new Date().getFullYear(),
    status: "Tersedia",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAsset: Asset = {
      ...form,
      id: Date.now().toString(), // simple id generation
    };
    setAssets((prev) => [...prev, newAsset]);
    // reset form
    setForm({
      kodeAset: "",
      nama: "",
      kategori: "",
      lokasi: "",
      kondisi: "Baik",
      tahunPerolehan: new Date().getFullYear(),
      status: "Tersedia",
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Data Master Aset</h1>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="kodeAset"
            value={form.kodeAset}
            onChange={handleChange}
            placeholder="Kode Aset"
            className="border p-2"
            required
          />
          <input
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Nama Aset"
            className="border p-2"
            required
          />
          <input
            type="text"
            name="kategori"
            value={form.kategori}
            onChange={handleChange}
            placeholder="Kategori"
            className="border p-2"
            required
          />
          <input
            type="text"
            name="lokasi"
            value={form.lokasi}
            onChange={handleChange}
            placeholder="Lokasi"
            className="border p-2"
            required
          />
          <select
            name="kondisi"
            value={form.kondisi}
            onChange={handleChange}
            className="border p-2"
          >
            <option value="Baik">Baik</option>
            <option value="Rusak">Rusak</option>
            <option value="Hilang">Hilang</option>
          </select>
          <input
            type="number"
            name="tahunPerolehan"
            value={form.tahunPerolehan}
            onChange={handleChange}
            placeholder="Tahun Perolehan"
            className="border p-2"
            required
          />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border p-2"
          >
            <option value="Tersedia">Tersedia</option>
            <option value="Dipinjam">Dipinjam</option>
            <option value="Diperbaiki">Diperbaiki</option>
          </select>
        </div>
        <button
          type="submit"
          className="mt-2 bg-blue-500 text-white p-2 rounded"
        >
          Tambah Aset
        </button>
      </form>

      <table className="min-w-full table-auto mt-4">
        <thead>
          <tr>
            <th className="px-4 py-2">Kode Aset</th>
            <th className="px-4 py-2">Nama</th>
            <th className="px-4 py-2">Kategori</th>
            <th className="px-4 py-2">Lokasi</th>
            <th className="px-4 py-2">Kondisi</th>
            <th className="px-4 py-2">Tahun Perolehan</th>
            <th className="px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr key={asset.id}>
              <td className="border px-4 py-2">{asset.kodeAset}</td>
              <td className="border px-4 py-2">{asset.nama}</td>
              <td className="border px-4 py-2">{asset.kategori}</td>
              <td className="border px-4 py-2">{asset.lokasi}</td>
              <td className="border px-4 py-2">{asset.kondisi}</td>
              <td className="border px-4 py-2">{asset.tahunPerolehan}</td>
              <td className="border px-4 py-2">{asset.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
