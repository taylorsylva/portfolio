import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Boutons conformes à REGLES_DESIGN.md §5 :
// rectangulaires, coins 2 px, hauteur 48 px, padding 24 px, Inter Tight 500 16 px.
const buttonVariants = cva(
  "focus-ring inline-flex items-center justify-center gap-2 font-sans font-medium text-base whitespace-nowrap transition-colors duration-200 ease-soft disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "h-12 rounded-sm px-6 bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground motion-safe:active:scale-[0.98]",
        secondary:
          "h-12 rounded-sm px-6 border border-foreground text-foreground hover:bg-foreground hover:text-background motion-safe:active:scale-[0.98]",
        text: "h-auto px-0 text-foreground underline decoration-accent decoration-1 underline-offset-4 hover:decoration-2",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonVariants = VariantProps<typeof buttonVariants>;

type ButtonAsButton = React.ComponentProps<"button"> &
  ButtonVariants & { href?: undefined };

type ButtonAsLink = Omit<React.ComponentProps<typeof Link>, "href"> &
  ButtonVariants & { href: string; disabled?: boolean };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/** Bouton ou lien stylé en bouton : passer `href` pour obtenir un lien. */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, className, disabled, href, ...rest } = props;
    const isExternal = /^https?:\/\//.test(href);
    return (
      <Link
        href={href}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        className={cn(buttonVariants({ variant }), className)}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      />
    );
  }

  const { variant, className, type = "button", ...rest } = props;
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant }), className)}
      {...rest}
    />
  );
}
