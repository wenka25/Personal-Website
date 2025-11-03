import Image from "next/image";

export default function Projects() {
  return (
    <section id="projects" className="space-y-8">
      <h3 className="text-sm uppercase tracking-wide font-medium text-zinc-500 dark:text-zinc-300">
        projects
      </h3>

      {/* === Project 1: Doremigo Music === */}
      <div className="flex flex-col md:flex-row gap-x-6 gap-y-3">
        <Image
          alt="Doremigo Music"
          src="/Doremigo.png"
          className="w-full md:w-3xs aspect-video rounded-3xl object-cover shadow-md"
          width={800}
          height={500}
        />
        <div className="w-full">
          <h4 className="font-semibold text-lg text-zinc-800 dark:text-zinc-100 mb-2">
            Doremigo Music
          </h4>
          <p className="text-sm text-zinc-500 dark:text-zinc-300 leading-relaxed text-justify">
            Doremigo Music adalah website toko alat musik online yang
            menyediakan berbagai alat musik berkualitas seperti gitar, drum,
            keyboard, dan perlengkapan studio. Website ini memiliki tampilan
            modern dan responsif untuk memudahkan pengguna mencari dan membeli
            alat musik sesuai kebutuhan.
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded text-zinc-600 dark:text-zinc-300 text-xs">
              Web Development
            </span>
            <span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded text-zinc-600 dark:text-zinc-300 text-xs">
              E-Commerce
            </span>
            <span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded text-zinc-600 dark:text-zinc-300 text-xs">
              Music Store
            </span>
          </div>
        </div>
      </div>

      {/* === Project 2: Form Pendaftaran Pemain Futsal === */}
      <div className="flex flex-col md:flex-row gap-x-6 gap-y-3">
        <Image
          alt="Form Pendaftaran Pemain Futsal"
          src="/pendaftaran.png"
          className="w-full md:w-3xs aspect-video rounded-3xl object-cover shadow-md"
          width={800}
          height={500}
        />
        <div className="w-full">
          <h4 className="font-semibold text-lg text-zinc-800 dark:text-zinc-100 mb-2">
            Form Pendaftaran Pemain Futsal
          </h4>
          <p className="text-sm text-zinc-500 dark:text-zinc-300 leading-relaxed text-justify">
            Form Pendaftaran Pemain Futsal adalah aplikasi web sederhana yang
            memungkinkan pengguna untuk mendaftar sebagai pemain futsal dengan
            mengisi data diri seperti nama lengkap, tempat dan tanggal lahir,
            alamat, nomor handphone, email, dan usia. Seluruh data tersimpan di
            database MySQL dan ditampilkan secara dinamis menggunakan PHP dan
            Bootstrap, dengan tampilan yang menarik dan mudah digunakan.
          </p>
          
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded text-zinc-600 dark:text-zinc-300 text-xs">
              Web Development
            </span>
            <span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded text-zinc-600 dark:text-zinc-300 text-xs">
              CRUD
            </span>
            <span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded text-zinc-600 dark:text-zinc-300 text-xs">
              PHP & MySQL
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
