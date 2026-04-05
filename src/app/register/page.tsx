"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        setError(data.message);
        return;
      }
      
      // Auto-login after successful registration
      await signIn("credentials", { email, password, callbackUrl: "/" });
    } catch (err: any) {
      setError("An unexpected error occurred");
    }
  };

  return (
    <div className="relative h-screen w-full bg-black md:bg-transparent">
      <img src="https://assets.nflxext.com/ffe/siteui/vlv3/ca6a7616-0acb-4bc5-be25-c4deef0419a7/c5af601a-6657-4531-8f82-22e629a37b14/US-en-20231211-popsignuptwoweeks-perspective_alpha_website_large.jpg" 
           alt="background"
           className="hidden md:flex absolute top-0 left-0 w-full h-full object-cover opacity-50 z-0" 
      />
      <div className="absolute inset-0 bg-black/50 hidden md:flex z-0" />

      <header className="absolute top-0 z-20 w-full p-4 md:px-12 pt-6">
         <h1 className="text-red-600 font-bold text-4xl">NETFLIX</h1>
      </header>

      <div className="relative z-10 flex flex-col justify-center items-center h-full">
        <div className="bg-black/75 p-12 md:p-16 rounded-md w-full max-w-[450px]">
          <h2 className="text-white text-3xl font-bold mb-8">Sign Up</h2>
          {error && <p className="p-3 bg-[#e87c03] text-white rounded mb-4 text-sm">{error}</p>}
          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <input 
              type="text" 
              placeholder="Your Name" 
              className="bg-[#333] text-white px-4 py-3 rounded outline-none focus:bg-[#444]"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-[#333] text-white px-4 py-3 rounded outline-none focus:bg-[#444]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input 
              type="password" 
              placeholder="Add a password" 
              className="bg-[#333] text-white px-4 py-3 rounded outline-none focus:bg-[#444]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="bg-red-600 text-white font-bold py-3 pt-4 rounded mt-4 hover:bg-red-700 transition">
              Sign Up
            </button>
          </form>
          <div className="mt-10 text-gray-400">
            Already have an account? <Link href="/login" className="text-white hover:underline">Sign in.</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
