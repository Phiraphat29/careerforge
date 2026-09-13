import { Skeleton } from "@heroui/react";

export default function Loading() {
  return (
    <div className="flex-1 w-full flex flex-col pt-24 pb-12 px-4 max-w-7xl mx-auto gap-8 animate-fade-in">
      <div className="w-full flex flex-col gap-4">
        <Skeleton className="h-12 w-3/4 md:w-1/2 rounded-lg" />
        <Skeleton className="h-6 w-full md:w-2/3 rounded-lg" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <Skeleton className="h-64 w-full rounded-xl" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Skeleton className="h-48 w-full rounded-xl" />
            <Skeleton className="h-48 w-full rounded-xl" />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <Skeleton className="h-96 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
