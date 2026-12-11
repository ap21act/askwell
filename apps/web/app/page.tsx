import { APP_NAME } from "@askwell/shared";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-black px-6 text-white">
      <div className="rounded-3xl border border-white/10 bg-white/5 px-10 py-8 text-center shadow-2xl backdrop-blur-xl">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{APP_NAME}</h1>
        <p className="mt-3 text-sm text-white/60">Coming soon.</p>
      </div>
    </main>
  );
}
