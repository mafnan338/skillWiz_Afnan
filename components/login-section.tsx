"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginSection() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!emailPattern.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (!password.trim()) {
      setError("Password is required.");
      return;
    }
    router.push("/services");
  };

  return (
    <section className="scroll-mt-[var(--site-header-height,8.5rem)] bg-[#000c2a] py-8">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-xl md:flex-row">
          <div className="flex w-full items-center justify-center bg-[#f7f8fb] p-6 md:w-1/2">
            <Image
              src="/images/homepage/Carousel/Skill Library.jpg"
              alt="Light illustration of a tested skill library"
              width={640}
              height={420}
              className="h-auto max-h-[340px] w-full object-contain"
            />
          </div>

          <div className="flex w-full items-center bg-[#00418d] p-8 md:w-1/2">
            <div className="w-full">
              <h2 className="mb-6 text-xl font-bold text-white">Sign in to Skill Kwiz</h2>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-label="Email"
                  className="w-full rounded-md bg-gray-200 p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-label="Password"
                  className="w-full rounded-md bg-gray-200 p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />

                {error && <p className="text-sm text-red-200">{error}</p>}

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center text-white">
                    <input type="checkbox" className="mr-2 h-4 w-4" />
                    Remember me
                  </label>
                  <a
                    href="/downloads/SkillKwiz-Password-Help.txt"
                    download="SkillKwiz-Password-Help.txt"
                    className="font-medium text-sky-300 underline hover:text-sky-200"
                  >
                    Forget Password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-[#f73e5d] p-3 font-medium text-white transition hover:bg-opacity-90"
                >
                  Sign In
                </button>

                <p className="text-center text-white">
                  New here?{" "}
                  <a href="/services?mode=signup" className="font-semibold text-[#f6c648] hover:underline">
                    Sign Up
                  </a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
