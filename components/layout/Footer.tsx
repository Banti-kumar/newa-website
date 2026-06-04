import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer
      className="mt-20 border-t py-12"
      style={{
        borderColor: "var(--border)",
      }}
    >
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <h2 className="text-2xl font-black">THE HERALD</h2>

            <p className="mt-3 max-w-md opacity-70">
              Delivering trusted news, insights, and stories from around the
              world.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Sections</h3>

            <ul className="mt-3 space-y-2 opacity-70">
              <li>World</li>
              <li>Technology</li>
              <li>Business</li>
              <li>Sports</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Company</h3>

            <ul className="mt-3 space-y-2 opacity-70">
              <li>About</li>
              <li>Contact</li>
              <li>Privacy</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 opacity-60">
          © 2025 The Herald. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
