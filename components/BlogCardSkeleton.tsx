import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function BlogCardSkeleton() {
  return (
    <Card className="overflow-hidden bg-card border border-border/50 h-full flex flex-col">
      <Skeleton className="aspect-video w-full" />
      
      <CardContent className="p-5 flex-1 flex flex-col space-y-3">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-4 w-20" />
        </div>

        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-3/4" />

        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        
        <div className="flex items-center gap-4 pt-3 mt-auto">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-24" />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border/50">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
        </div>
      </CardContent>
    </Card>
  );
}
