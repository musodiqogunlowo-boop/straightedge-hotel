import { MDXRemote } from "next-mdx-remote/rsc";
import { readPage } from "@/lib/content";
import Hero from "@/components/Hero";

export default function Home() {
  const mdx = readPage("home");
  return (
    <div className="mx-auto max-w-6xl">
      <MDXRemote
        source={mdx}
        components={{
          Hero, // now <Hero .../> works inside MDX
        }}
      />
    </div>
  );
}