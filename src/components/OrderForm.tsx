"use client";

import { useSearchParams } from "next/navigation";
import { serviceSlugs } from "@/lib/forms";
import { PublicForm } from "./PublicForm";

export function OrderForm() {
  const params = useSearchParams();
  const slug = params.get("sluzba") ?? "";
  return <PublicForm kind="order" initialService={serviceSlugs[slug] ?? ""} />;
}
