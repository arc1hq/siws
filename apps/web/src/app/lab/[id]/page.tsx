import { notFound } from "next/navigation"
import Home from "@/app/page"
import { V1 } from "@/components/lab/v1"
import { V2 } from "@/components/lab/v2"
import { V3 } from "@/components/lab/v3"
import { V4 } from "@/components/lab/v4"
import { V5 } from "@/components/lab/v5"
import { V6 } from "@/components/lab/v6"
import { V7 } from "@/components/lab/v7"

const variants = { v0: Home, v1: V1, v2: V2, v3: V3, v4: V4, v5: V5, v6: V6, v7: V7 } as const

export function generateStaticParams() {
  return Object.keys(variants).map((id) => ({ id }))
}

export default async function LabVariant({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const Variant = variants[id as keyof typeof variants]
  if (!Variant) notFound()
  return <Variant />
}
