import { WordOfTheDay } from "@/components/word-of-the-day"

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 animate-gradient"
        style={{
          background: "linear-gradient(135deg, #1e3a8a 0%, #7c3aed 25%, #1e3a8a 50%, #3b82f6 75%, #1e3a8a 100%)",
        }}
      />

      <div className="relative z-10">
        <WordOfTheDay />
      </div>
    </main>
  )
}
