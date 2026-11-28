import { cn } from "@/lib/utils";

// Conteneur centré : 1200 px max, marges 20 / 32 / 48 px (REGLES_DESIGN.md §4)
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1200px] px-5 md:px-8 lg:px-12", className)}
      {...props}
    />
  );
}
