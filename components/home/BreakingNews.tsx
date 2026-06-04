import Container from "@/components/ui/Container";

export default function BreakingNews() {
  return (
    <section className="py-4">
      <Container>
        <div
          className="
            flex
            items-center
            gap-4
            overflow-hidden
            rounded-xl
            px-4
            py-3
          "
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
          }}
        >
          <span
            className="
              rounded-full
              bg-red-500
              px-3
              py-1
              text-xs
              font-bold
              text-white
              shrink-0
            "
          >
            BREAKING
          </span>

          <div className="overflow-hidden whitespace-nowrap">
            <div className="animate-pulse">
              Global markets rally as investors react positively to economic
              data • AI startups continue attracting record investments • World
              leaders gather for climate summit
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
