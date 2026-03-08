"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/data/categories";

export function EventFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";

  function handleFilter(category: string) {
    if (category === "all") {
      router.push("/events");
    } else {
      router.push(`/events?category=${category}`);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => handleFilter("all")}
        className={`px-4 py-2 rounded-md text-sm font-medium uppercase tracking-wider transition-colors ${
          activeCategory === "all"
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground hover:text-foreground"
        }`}
      >
        All
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          onClick={() => handleFilter(cat.id)}
          className={`px-4 py-2 rounded-md text-sm font-medium uppercase tracking-wider transition-colors ${
            activeCategory === cat.id
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
