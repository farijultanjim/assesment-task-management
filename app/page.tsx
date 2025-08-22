import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      
      <div className="min-h-screen w-full bg-white relative">
        {/* Noise Texture (Darker Dots) Background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "#ffffff",
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(0, 0, 0, 0.35) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen space-y-3">
          <h2 className="text-4xl font-bold">Welcome to the Task Management App</h2>
          <p className="text-center text-xl text-gray-600">
            Manage your tasks efficiently and effectively.
          </p>

          <Link href="/auth/register">
            <Button className="bg-blue-500 text-white px-8 py-4 mt-2">Get Started</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
