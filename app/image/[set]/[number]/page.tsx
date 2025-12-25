import ImageViewer from "@/components/image-viewer"

interface PageProps {
  params: Promise<{
    set: string
    number: string
  }>
}

export default async function ImagePage({ params }: PageProps) {
  const { set, number } = await params

  return <ImageViewer set={Number.parseInt(set)} number={Number.parseInt(number)} />
}
