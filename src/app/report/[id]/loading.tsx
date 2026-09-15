import { Skeleton, Card } from "@heroui/react";

export default function ReportLoading() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Fake Navbar Skeleton */}
      <div className="h-16 w-full bg-white border-b border-slate-200 flex items-center px-6 justify-between shrink-0">
        <Skeleton className="w-32 h-6 rounded-lg" />
        <Skeleton className="w-10 h-10 rounded-full" />
      </div>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 animate-fade-in-up">
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center gap-4">
             <Skeleton className="w-10 h-10 rounded-full" />
             <div>
                <Skeleton className="w-48 h-8 rounded-lg mb-2" />
                <Skeleton className="w-32 h-4 rounded-md" />
             </div>
           </div>

           <Card className="p-6 bg-white border border-slate-200 shadow-sm space-y-6">
              <Skeleton className="w-1/3 h-6 rounded-lg" />
              <div className="flex gap-4">
                <Skeleton className="w-full h-32 rounded-xl" />
                <Skeleton className="w-full h-32 rounded-xl" />
              </div>
           </Card>

           <Card className="p-6 bg-white border border-slate-200 shadow-sm space-y-4">
              <Skeleton className="w-1/4 h-6 rounded-lg mb-4" />
              <Skeleton className="w-full h-24 rounded-lg" />
              <Skeleton className="w-full h-24 rounded-lg" />
              <Skeleton className="w-full h-24 rounded-lg" />
           </Card>
        </div>

        <div className="space-y-6">
           <Card className="p-6 bg-white border border-slate-200 shadow-sm flex flex-col items-center justify-center py-10">
              <Skeleton className="w-32 h-32 rounded-full mb-6" />
              <Skeleton className="w-48 h-8 rounded-lg mb-2" />
              <Skeleton className="w-32 h-4 rounded-md" />
           </Card>

           <Card className="p-6 bg-white border border-slate-200 shadow-sm space-y-4">
              <Skeleton className="w-1/2 h-6 rounded-lg mb-2" />
              <Skeleton className="w-full h-10 rounded-lg" />
              <Skeleton className="w-full h-10 rounded-lg" />
              <Skeleton className="w-full h-10 rounded-lg" />
           </Card>
        </div>
      </main>
      
      {/* Fake Footer */}
      <div className="h-16 w-full bg-white border-t border-slate-200 flex items-center justify-center shrink-0">
         <Skeleton className="w-48 h-4 rounded-md" />
      </div>
    </div>
  );
}
