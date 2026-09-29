import { Skeleton, Card } from "@heroui/react";

export default function JobsLoading() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <div className="h-16 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center px-6 justify-between">
        <Skeleton className="w-32 h-6 rounded-lg" />
        <Skeleton className="w-10 h-10 rounded-full" />
      </div>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 animate-fade-in-up">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <Skeleton className="w-64 h-8 rounded-lg mb-2" />
            <Skeleton className="w-full max-w-lg h-4 rounded-lg" />
          </div>

          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card
                key={i}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/60 p-5 space-y-3 shadow-sm w-full overflow-hidden rounded-3xl"
              >
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <Skeleton className="w-1/3 h-6 rounded-lg bg-slate-200 dark:bg-slate-700" />
                  <Skeleton className="w-16 h-6 rounded-full bg-slate-200 dark:bg-slate-700" />
                </div>
                <Skeleton className="w-full h-12 rounded-lg bg-slate-200 dark:bg-slate-700" />
                <hr className="border-t border-slate-100 dark:border-slate-800 my-2" />
                <Skeleton className="w-full h-8 rounded-lg bg-slate-200 dark:bg-slate-700" />
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6 sticky top-24 self-start">
          <Card className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/60 shadow-sm p-4 h-64 rounded-3xl">
            <Skeleton className="w-1/2 h-4 rounded-md mb-6" />
            <Skeleton className="w-full h-10 rounded-lg mb-4" />
            <Skeleton className="w-full h-10 rounded-lg mb-4" />
            <Skeleton className="w-full h-12 rounded-lg" />
          </Card>

          <Card className="bg-primary-50/50 dark:bg-slate-800/50 border border-primary-100 dark:border-slate-700 p-4 shadow-sm h-64 rounded-3xl">
            <Skeleton className="w-1/2 h-5 rounded-md mb-4" />
            <Skeleton className="w-full h-4 rounded-md mb-2" />
            <Skeleton className="w-full h-4 rounded-md mb-2" />
            <Skeleton className="w-3/4 h-4 rounded-md" />
          </Card>
        </div>
      </main>

      {/* Fake Footer */}
      <div className="h-16 w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-center">
        <Skeleton className="w-48 h-4 rounded-md" />
      </div>
    </div>
  );
}
