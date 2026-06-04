import Container from "@/components/ui/Container";
import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <>
      <div className="py-16">
        <Container>
          <Skeleton className="h-10 w-1/2" />

          <Skeleton className="mt-4 h-20 w-full" />

          <Skeleton className="mt-4 h-6 w-1/3" />
        </Container>
      </div>

      <Container>
        <Skeleton className="aspect-[16/9] w-full rounded-3xl" />

        <div className="mt-10 space-y-4">
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-4/5" />
          <Skeleton className="h-6 w-full" />
        </div>
      </Container>
    </>
  );
}
