import type { Metadata } from "next";
import { Frame } from "@/components/frame";
import { Home } from "@/components/home";

export const metadata: Metadata = {
  title: "Saul Pellot Vendrell · Senior Software Engineer",
  description:
    "Senior software engineer in New Haven. Full-stack web apps, e-commerce, and custom platforms. Previously Amazon, Accenture, and D'Vinci Group.",
};

export default function Page() {
  return (
    <Frame home>
      <Home />
    </Frame>
  );
}
