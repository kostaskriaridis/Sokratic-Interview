import CreatePresentation from "@/components/CreatePresentation";

export default function Home() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Sokratic Interview — Web</h1>
      <p>Next.js app is running.</p>

      <CreatePresentation />
    </main>
  );
}
