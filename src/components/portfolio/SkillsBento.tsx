const SKILL_CARDS = [
  {
    title: "systems & low-level",
    badge: "CORE",
    description:
      "C (C99/C11), Embedded C, memory management, Linux system calls, POSIX threads, Makefiles, GCC/Clang, GDB, Valgrind, and hardware interfacing.",
    colSpan: "lg:col-span-2",
    hoverBorder: "hover:border-emerald-500/40",
    badgeClass: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    title: "machine learning",
    badge: "PYTORCH",
    description:
      "Python, PyTorch, policy models, attention mechanisms, tokenizers, NumPy, and lightweight CPU inference for small models.",
    colSpan: "",
    hoverBorder: "hover:border-cyan-500/40",
    badgeClass: "text-cyan-600 bg-cyan-500/10 border-cyan-500/20",
  },
  {
    title: "security & verification",
    badge: "HEMLOCK",
    description:
      "Cryptographic signatures, perceptual image hashing, tamper detection algorithms, and content verification systems.",
    colSpan: "",
    hoverBorder: "hover:border-amber-500/40",
    badgeClass: "text-amber-600 bg-amber-500/10 border-amber-500/20",
  },
  {
    title: "tools & workflow",
    badge: "STACK",
    description:
      "Linux, Git & GitHub, Bash, Neovim, Docker, FastAPI, TypeScript, Next.js, and leading open-source student sprints.",
    colSpan: "lg:col-span-2",
    hoverBorder: "hover:border-purple-500/40",
    badgeClass: "text-purple-600 bg-purple-500/10 border-purple-500/20",
  },
];

export default function SkillsBento() {
  return (
    <section id="skills" className="py-8 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
      <h2 className="py-3 sm:py-4 text-3xl sm:text-4xl mb-4 sm:mb-8 lowercase font-medium">
        skills
      </h2>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILL_CARDS.map((card) => (
          <div
            key={card.title}
            className={`border border-[var(--border)] p-6 bg-[var(--card)] ${card.colSpan} rounded-lg ${card.hoverBorder} transition-colors`}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold lowercase text-[var(--foreground)]">
                {card.title}
              </h3>
              <span
                className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border ${card.badgeClass}`}
              >
                {card.badge}
              </span>
            </div>
            <p className="leading-relaxed text-sm text-[var(--muted)]">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
