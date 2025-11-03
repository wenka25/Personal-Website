export default function Contact() {
  return (
    <section id="contact" className="space-y-6">
      <h3 className="text-sm uppercase tracking-wider font-medium text-zinc-500 dark:text-zinc-300">
        Contact
      </h3>
      <p className="text-zinc-800 dark:text-zinc-200">
        Saya suka belajar hal baru dan senang bisa terhubung dengan orang-orang
        yang memiliki minat serupa di bidang teknologi.
      </p>
      <div className="flex gap-x-6 mt-6 flex-col md:flex-row gap-y-2">
        <span className="text-zinc-500 dark:text-zinc-300">
          wenkasalinding04@gmail.com
        </span>
        <a
          href="https://github.com/wenka25"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-500 dark:text-zinc-300 flex items-center gap-x-2.5 hover:text-zinc-700 dark:hover:text-zinc-100 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 .297a12 12 0 0 0-3.79 23.406c.6.113.82-.26.82-.577v-2.027c-3.338.727-4.042-1.415-4.042-1.415a3.187 3.187 0 0 0-1.334-1.75c-1.089-.745.083-.729.083-.729a2.52 2.52 0 0 1 1.84 1.237 2.55 2.55 0 0 0 3.487.995 2.538 2.538 0 0 1 .76-1.6c-2.665-.305-5.466-1.332-5.466-5.93a4.64 4.64 0 0 1 1.234-3.217 4.315 4.315 0 0 1 .116-3.176s1.006-.322 3.3 1.23a11.38 11.38 0 0 1 6.006 0c2.293-1.552 3.298-1.23 3.298-1.23a4.313 4.313 0 0 1 .118 3.176 4.636 4.636 0 0 1 1.233 3.217c0 4.61-2.804 5.623-5.476 5.922a2.848 2.848 0 0 1 .815 2.213v3.285c0 .319.218.694.825.576A12.004 12.004 0 0 0 12 .297" />
          </svg>
          GitHub
        </a>
      </div>
    </section>
  );
}
