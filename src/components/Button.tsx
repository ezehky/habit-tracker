import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type Variant = "primary" | "secondary" | "danger" | "success" | "warning" | "info";
type Size = "xs" | "sm" | "md" | "lg";

type ButtonProps = {
    variant?: Variant;
    size?: Size;
} & ComponentProps<"button">;




export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
    return <button {...props} className={twMerge(...[getVariantClasses(variant), getSizeClasses(size), "cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed", className])} />;
}

function getVariantClasses(variant: Variant) {
    switch (variant) {
        case "primary":
            return "bg-zinc-800 text-zinc-100 hover:bg-zinc-700";
        case "secondary":
            return "bg-zinc-700 text-zinc-200 hover:bg-zinc-600";
        case "danger":
            return "bg-red-600 text-white hover:bg-red-500";
        case "success":
            return "bg-green-600 text-white hover:bg-green-500";
        case "warning":
            return "bg-yellow-600 text-white hover:bg-yellow-500";
        case "info":
            return "bg-blue-600 text-white hover:bg-blue-500";
        default:
            return "";
    }
}

function getSizeClasses(size: Size) {
    switch (size) {
        case "xs":
            return "px-1 py-0.5 text-xs";
        case "sm":
            return "px-2 py-1 text-sm";
        case "md":
            return "px-4 py-2 text-base";
        case "lg":
            return "px-6 py-3 text-lg";
        default:
            return "";
    }
}