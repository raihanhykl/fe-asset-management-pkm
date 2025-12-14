// app/components/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Dashboard", href: "/" },
  { name: "Data Master", href: "/data-master" },
  { name: "Permohonan Aset Baru", href: "/permohonan-aset-baru" },
  { name: "Permohonan Anggaran", href: "/permohonan-anggaran" },
  { name: "Penerimaan Aset", href: "/penerimaan-aset" },
  { name: "Peminjaman Aset", href: "/peminjaman-aset" },
  { name: "Perawatan", href: "/perawatan" },
  { name: "Laporan", href: "/laporan" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-gray-800 text-white h-screen">
      <div className="p-4 text-xl font-bold">Manajemen Aset</div>
      <nav className="mt-8">
        <ul>
          {navigation.map((item) => (
            <li key={item.name} className="mb-2">
              <Link
                href={item.href}
                className={`block p-2 rounded-lg ${
                  pathname === item.href ? "bg-gray-700" : "hover:bg-gray-700"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
