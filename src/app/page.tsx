import SettingsForm from "@/components/SettingsForm";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-10 dark:bg-black">
      <section
        aria-labelledby="settings-title"
        className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 sm:p-10 dark:bg-zinc-950 dark:ring-zinc-800"
      >
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Account
          </p>

          <h1
            id="settings-title"
            className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white"
          >
            Settings
          </h1>

          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Update your personal information below.
          </p>
        </div>

        <SettingsForm />
      </section>
    </main>
  );
}