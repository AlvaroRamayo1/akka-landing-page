import { cn } from "@/lib/utils"

export function Logo({
  className,
  variant = "default",
}: {
  className?: string
  variant?: "default" | "light"
}) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-sans text-xl font-extrabold tracking-tight",
        variant === "light" ? "text-background" : "text-foreground",
        className,
      )}
    >
      akka
      <span className="ml-0.5 text-primary">.</span>
    </span>
  )
}
