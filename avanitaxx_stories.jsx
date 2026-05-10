export default function AvanitaxxReadingPlatform() {
  const books = [1,2,3,4,5,6,7,8,9,10]

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-serif">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-violet-700 flex items-center justify-center text-xl font-bold">
              A
            </div>

            <div>
              <h1 className="text-2xl tracking-wide font-bold">
                AVANITAXX STORIES
              </h1>
              <p className="text-sm text-zinc-400">
                Romantic • Fantasy • Tragedy • Vengeance
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="bg-zinc-800 px-4 py-2 rounded-xl hover:bg-zinc-700 transition">
              Search
            </button>

            <div className="w-11 h-11 rounded-full bg-violet-500 flex items-center justify-center font-bold">
              P
            </div>
          </div>
        </div>
      </header>

      {/* Banner */}
      <section className="max-w-7xl mx-auto px-4 pt-6">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 h-[260px] bg-gradient-to-r from-black via-violet-950 to-red-950 shadow-2xl">
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 p-10 flex flex-col justify-center h-full">
            <p className="uppercase tracking-[0.4em] text-zinc-400 text-sm">
              Featured Story
            </p>

            <h2 className="text-5xl font-bold mt-4 leading-tight">
              Bound by Curse
            </h2>

            <p className="max-w-xl mt-4 text-zinc-300 text-lg leading-relaxed">
              A tragic fantasy romance between a mortal woman and the feared God of Snake.
            </p>

            <div className="flex gap-4 mt-6">
              <button className="bg-violet-600 hover:bg-violet-500 px-6 py-3 rounded-2xl text-lg font-semibold transition">
                Read Now
              </button>

              <button className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl text-lg transition">
                Add to Library
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Top Reading List */}
      <section className="max-w-7xl mx-auto px-4 mt-10">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-2xl font-bold">Top 10 Reading List</h3>
          <button className="text-violet-400">View All</button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {books.map((book) => (
            <div
              key={book}
              className="min-w-[160px] bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:scale-105 transition"
            >
              <div className="h-[230px] bg-gradient-to-b from-violet-700 to-black flex items-center justify-center text-4xl font-bold">
                {book}
              </div>

              <div className="p-4">
                <h4 className="font-bold text-lg">Story Title</h4>
                <p className="text-sm text-zinc-400 mt-1">
                  Fantasy Romance
                </p>

                <div className="mt-4">
                  <div className="flex justify-between text-xs mb-1 text-zinc-400">
                    <span>Reading Progress</span>
                    <span>67%</span>
                  </div>

                  <div className="h-2 rounded-full bg-zinc-700 overflow-hidden">
                    <div className="w-[67%] h-full bg-violet-500" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Picks */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <h3 className="text-2xl font-bold mb-6">Top Picks For You</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1,2,3,4].map((item) => (
            <div
              key={item}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-violet-600 transition"
            >
              <div className="h-[240px] bg-gradient-to-b from-red-700 to-black" />

              <div className="p-4">
                <h4 className="font-bold text-lg">Romantic Vengeance</h4>
                <p className="text-zinc-400 text-sm mt-2">
                  Ongoing • 23 Chapters
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section className="max-w-7xl mx-auto px-4 mt-12 pb-32">
        <h3 className="text-2xl font-bold mb-6">Recommended For You</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1,2,3,4].map((item) => (
            <div
              key={item}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-red-500 transition"
            >
              <div className="h-[240px] bg-gradient-to-b from-violet-700 to-black" />

              <div className="p-4">
                <h4 className="font-bold text-lg">Dark Fantasy</h4>
                <p className="text-zinc-400 text-sm mt-2">
                  Completed • 48 Chapters
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reading Panel Example */}
      <section className="max-w-5xl mx-auto px-4 pb-32">
        <div className="bg-[#f4f0e8] text-black rounded-3xl p-8 shadow-2xl border border-zinc-700">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold" style={{fontFamily:'Times New Roman'}}>
                Chapter One
              </h2>
              <p className="text-zinc-700 mt-2">
                Reading Progress Saved Automatically
              </p>
            </div>

            <div className="flex gap-3 flex-wrap">
              <button className="bg-black text-white px-4 py-2 rounded-xl">
                A-
              </button>

              <button className="bg-black text-white px-4 py-2 rounded-xl">
                A+
              </button>

              <button className="bg-black text-white px-4 py-2 rounded-xl">
                Dark Mode
              </button>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Chapter Progress</span>
              <span>42%</span>
            </div>

            <div className="w-full h-3 bg-zinc-300 rounded-full overflow-hidden">
              <div className="w-[42%] h-full bg-violet-700" />
            </div>
          </div>

          <div
            className="leading-[2.3] text-[20px]"
            style={{ fontFamily: 'Times New Roman' }}
          >
            <p>
              The cave echoed with whispers from another world. Behind the darkness stood Revo, feared by mortals and worshipped by ancient gods.
            </p>

            <p className="mt-6">
              Half of his face slowly transformed into serpent scales while his golden eyes stared directly into hers.
            </p>

            <p className="mt-6">
              Beyond the cave was a portal — the entrance to the world of gods.
            </p>
          </div>

          <div className="flex justify-between mt-10">
            <button className="bg-zinc-900 text-white px-6 py-3 rounded-2xl hover:bg-black transition">
              Previous Chapter
            </button>

            <button className="bg-violet-700 text-white px-6 py-3 rounded-2xl hover:bg-violet-600 transition">
              Next Chapter
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-zinc-800 backdrop-blur-lg">
        <div className="max-w-4xl mx-auto flex justify-around py-4 text-sm">
          <button className="flex flex-col items-center gap-1 text-violet-400">
            <span>🏠</span>
            <span>Home</span>
          </button>

          <button className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white">
            <span>🔍</span>
            <span>Search</span>
          </button>

          <button className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white">
            <span>📚</span>
            <span>Library</span>
          </button>

          <button className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white">
            <span>✍️</span>
            <span>Write</span>
          </button>

          <button className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white">
            <span>🔔</span>
            <span>Notifications</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
