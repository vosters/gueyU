import Link from "next/link"
import { Shell } from "@/components/tutor/Shell"
import { Button } from "@/components/ui/button"
import { Headline, Paragraph } from "@/components/ui/typography"

export default function NotFound() {
  return (
    <Shell>
      <Headline level={1} className="mb-2">
        Page not found
      </Headline>
      <Paragraph>
        The page you are looking for does not exist.
      </Paragraph>
      <Button asChild>
        <Link href="/">Back to today</Link>
      </Button>
    </Shell>
  )
}
