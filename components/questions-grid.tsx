"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface QuestionsGridProps {
  set: 1 | 2
}

export default function QuestionsGrid({ set }: QuestionsGridProps) {
  const router = useRouter()

  useEffect(() => {
    // Check authentication
    const auth = sessionStorage.getItem("auth")
    if (auth !== "true") {
      router.push("/")
    }
  }, [router])

  const numbers =
    set === 1
      ? Array.from({ length: 25 }, (_, i) => i + 1) // 1-25 للأسئلة
      : Array.from({ length: 25 }, (_, i) => i + 26) // 26-50 للأجوبة

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Oryn Event&apos;s</h1>
          <p className="text-xl text-white/90">{set === 1 ? "الأسئلة" : "الأجوبة"}</p>
        </div>

        <div className="grid grid-cols-5 gap-3 md:gap-4" dir="ltr">
          {numbers.map((num) => (
            <Link key={num} href={`/image/${set}/${num}`} className="aspect-square">
              <Button className="w-full h-full bg-primary hover:bg-primary/80 text-primary-foreground text-2xl md:text-3xl font-bold rounded-xl shadow-lg transition-all duration-200 hover:scale-105">
                {num}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
