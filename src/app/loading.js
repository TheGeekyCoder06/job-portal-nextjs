import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col space-y-6 p-6 max-w-4xl mx-auto">
      {/* Image / Cover placeholder */}
      <Skeleton className="w-full h-[350px] rounded-2xl shadow-sm" />

      <div className="flex flex-col space-y-4">
        {/* Title */}
        <Skeleton className="h-8 w-3/4 rounded-md" />

        {/* Subtitle */}
        <Skeleton className="h-6 w-1/2 rounded-md" />

        {/* Content paragraph */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-5/6 rounded" />
          <Skeleton className="h-4 w-2/3 rounded" />
        </div>

        {/* Buttons or actions */}
        <div className="flex space-x-4 pt-2">
          <Skeleton className="h-10 w-24 rounded-xl" />
          <Skeleton className="h-10 w-24 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
