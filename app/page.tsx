import { Button } from "@/components/ui/button";
import { ArrowUpIcon } from "lucide-react";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">
        Open Recruitment PKL
      </h1>
      <p>Daftar sekarang untuk bergabung!</p>

      <a href="/register">
        <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <Button>Button</Button>
    </div>
      </a>
    </main>
  );
}