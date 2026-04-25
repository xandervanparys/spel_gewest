import Image from "next/image";
import { redirect } from "next/navigation";
import { LoginForm } from "@/app/admin/login/login-form";
import { isAuthenticated } from "@/lib/auth";

type SearchParams = Promise<{ next?: string }>;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { next } = await searchParams;
  if (await isAuthenticated()) redirect(next ?? "/admin");

  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-gradient-to-br from-foefel-cream via-background to-foefel-cream/40 p-4">
      <div className="w-full max-w-sm rounded-3xl border-2 border-foefel-red/15 bg-card p-8 shadow-xl">
        <div className="mb-6 flex flex-col items-center text-center">
          <Image
            src="/foefel-logo.png"
            alt="Gewest Foefel"
            width={80}
            height={80}
          />
          <h1 className="mt-4 font-display text-2xl font-black">
            Beheerderspaneel
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Vul het wachtwoord in om verder te gaan.
          </p>
        </div>
        <LoginForm next={next ?? "/admin"} />
      </div>
    </main>
  );
}
