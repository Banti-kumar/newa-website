import Container from "@/components/ui/Container";
import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <Container>
      <div className="py-10">
        <Skeleton className="h-16 w-full rounded-3xl" />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item}>
              <Skeleton className="aspect-[16/10] w-full" />

              <Skeleton className="mt-4 h-6 w-3/4" />

              <Skeleton className="mt-2 h-4 w-full" />
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
