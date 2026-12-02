import { site } from '@/lib/site';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-4 px-6">
      <h1 className="text-sage text-4xl font-bold">{site.name}</h1>
      <p className="text-ink/70 text-lg">
        Started from the Data X You web template. Edit src/app/page.tsx to begin.
      </p>
    </main>
  );
}
