import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seo title",
  description: "Seo description",
  keywords: ["About Page", "Carlos", "Informacion"],
};

export default function AboutPage() {
  return (
    <>
      <span className="text-7xl">About Page</span>
    </>
  );
}
