import { ReaderContainer } from '@/components/ReaderContainer';

export default function Home() {
  return (
    <main className="min-h-screen pb-20 px-4 pt-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-5xl font-bold tracking-tight text-slate-900 mb-4">
            Vo <span className="text-primary">ArticleReader</span>
          </h1>
          <p className="font-body text-xl text-slate-600">
            Listen to the web with natural AI voices.
          </p>
        </div>

        <ReaderContainer />
      </div>
    </main>
  );
}
