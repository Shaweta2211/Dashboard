import { redirect } from "next/navigation";

export default function Home() {
  redirect("/login"); // no return, no "use client"
}
