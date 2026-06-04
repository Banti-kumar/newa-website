import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section
      className="py-16 md:py-24"
      style={{
        background: "var(--gradient-hero)",
      }}
    >
      <Container>
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider">
            Top Stories
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">
            Stay Updated With The Latest News
          </h1>

          <p className="mt-6 text-lg opacity-80">
            Breaking news, business, technology and sports stories from around
            the world.
          </p>
        </div>
      </Container>
    </section>
  );
}
