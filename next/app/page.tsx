import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="text-lg w-screen h-screen flex flex-col items-center justify-center gap-8">
      <h1 className="text-3xl font-bold">Todo Application</h1>
      
      <div className="flex  gap-4">
        <div>
          <Link href="/signin" className="text-blue-600 hover:underline">
            Sign in to the todo app
          </Link>
        </div>
        <div>
          <Link href="/signup" className="text-blue-600 hover:underline">
            Sign up to the todo app
          </Link>
        </div>
      </div>
    </div>
  );
}
