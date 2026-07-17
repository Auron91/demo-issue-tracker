import Board from "@/components/Board";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-zinc-100 sm:mb-8">
        Issues
      </h1>
      <Board />
    </main>
  );
}
