import type { ReactNode } from "react";

import "../src/styles/global.css";

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>;
}
