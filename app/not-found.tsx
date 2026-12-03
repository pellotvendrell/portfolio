import Link from "next/link";
import { Frame } from "@/components/frame";

export default function NotFound() {
  return (
    <Frame>
      <div className="px-6 py-20 sm:px-10 lg:px-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">404</p>
        <h1 className="mt-4 font-serif text-5xl tracking-[-0.03em]">This page is not in the index.</h1>
        <Link href="/" className="mt-8 inline-block underline-offset-4 hover:underline">
          Back to the portfolio
        </Link>
      </div>
    </Frame>
  );
}
