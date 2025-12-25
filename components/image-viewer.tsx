"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight, Grid3x3 } from "lucide-react"
import Image from "next/image"

interface ImageViewerProps {
  set: number
  number: number
}

export default function ImageViewer({ set, number }: ImageViewerProps) {
  const router = useRouter()

  useEffect(() => {
    // Check authentication
    const auth = sessionStorage.getItem("auth")
    if (auth !== "true") {
      router.push("/")
    }
  }, [router])

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Oryn Event&apos;s</h1>
          <p className="text-xl text-primary">
            {set === 1 ? "السؤال" : "الجواب"} {number}
          </p>
        </div>

        <div className="backdrop-blur-sm bg-white/10 rounded-2xl p-6 shadow-2xl border border-white/20 mb-6">
          <div className="aspect-video bg-white/5 rounded-xl flex items-center justify-center overflow-hidden">
            <Image
              src={`/images/set${set}/${number}.jpg`}
              alt={`صورة ${number}`}
              width={1200}
              height={675}
              className="w-full h-full object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = "none"
              }}
            />
            <div className="text-white/50 text-lg">
              ضع الصورة هنا: /public/images/set{set}/{number}.jpg
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            onClick={() => router.push("/questions-1")}
            className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 py-6 text-lg"
          >
            <ArrowRight className="ml-2 w-5 h-5" />
            العودة للأسئلة
          </Button>

          <Button
            onClick={() => router.push("/answers")}
            className="w-full bg-primary hover:bg-primary/80 text-primary-foreground py-6 text-lg font-semibold"
          >
            <Grid3x3 className="ml-2 w-5 h-5" />
            الانتقال للأجوبة
          </Button>
        </div>
      </div>
    </div>
  )
}
