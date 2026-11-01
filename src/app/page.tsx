import { company } from "@/content/company";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-20">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-700">{company.name}</p>
      <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">A new home for quality AI data.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">{company.description}</p>
      <a className="mt-10 w-fit rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700" href={`mailto:${company.email}`}>Contact Teanbris Studio</a>
    </main>
  );
}
