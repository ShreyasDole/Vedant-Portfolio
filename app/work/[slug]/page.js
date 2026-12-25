import { notFound } from "next/navigation";
import { Projects, Cta } from "../../../components/Sections.jsx";
import { work } from "../../../content/profile.js";

export const dynamicParams = false;
export const generateStaticParams = () => work.map((w) => ({ slug: w.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: work.find((w) => w.slug === slug)?.title };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const item = work.find((w) => w.slug === slug);
  if (!item) notFound();
  return <><Projects item={item} /><Cta /></>;
}
