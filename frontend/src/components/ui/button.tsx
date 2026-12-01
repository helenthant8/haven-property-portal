import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import type { ButtonHTMLAttributes } from "react";

const styles = cva("button", { variants: { variant: { default: "button-primary", outline: "button-outline", ghost: "button-ghost", soft: "button-soft" }, size: { default: "", sm: "button-sm", lg: "button-lg", icon: "button-icon" } }, defaultVariants: { variant: "default", size: "default" } });
type Props = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof styles> & { asChild?: boolean };
export function Button({ className, variant, size, asChild = false, ...props }: Props) { const Component = asChild ? Slot : "button"; return <Component className={cn(styles({ variant, size }), className)} {...props} />; }
