import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/40 py-8 backdrop-blur-sm mt-20">
      <div className="container mx-auto px-4 text-center">
        <p className="flex items-center justify-center gap-2 text-sm text-gray-500 font-mono">
          Made with <Heart className="h-4 w-4 text-red-500 animate-pulse" /> by Moonkk's Community
        </p>
        <p className="mt-2 text-xs text-gray-700">
          © {new Date().getFullYear()} Moonkk. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
