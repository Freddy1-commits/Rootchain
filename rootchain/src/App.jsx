function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-10">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-slate-700 bg-slate-900/80 p-10 shadow-2xl shadow-slate-950/40">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">ROOTCHAIN is ready</h1>
        <p className="mt-4 text-slate-300 text-lg leading-8">
          Tailwind is configured and the libraries are installed.
          Paste your `rootchain.jsx` code into `src/App.jsx` and save the file.
        </p>
        <div className="mt-8 rounded-3xl bg-slate-800/90 p-6 ring-1 ring-slate-700">
          <p className="text-slate-400">Then run:</p>
          <pre className="mt-3 rounded-2xl bg-slate-950 p-4 text-slate-100">
            npm run dev
          </pre>
        </div>
      </div>
    </main>
  )
}

export default App
