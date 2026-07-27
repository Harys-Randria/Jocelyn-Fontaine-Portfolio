import type { ReactNode } from "react";

// Le vrai shell HTML est dans `app/[locale]/layout.tsx`, pour que `<html lang>`
// suive la locale active. Ce layout racine ne fait que transmettre children.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
