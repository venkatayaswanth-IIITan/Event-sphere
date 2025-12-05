export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 text-sm text-slate-600">
        <p>© {new Date().getFullYear()} EventSphere. All rights reserved.</p>
        <p className="text-slate-500">Crafted for workshops and campus events.</p>
      </div>
    </footer>
  )
}

