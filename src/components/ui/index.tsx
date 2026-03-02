import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function Card({ className, children }: { className?: string, children: React.ReactNode }) {
    return (
        <div className={cn("bg-white rounded-2xl border border-slate-100 shadow-sm", className)}>
            {children}
        </div>
    );
}

export function CardContent({ className, children }: { className?: string, children: React.ReactNode }) {
    return (
        <div className={cn("p-6", className)}>
            {children}
        </div>
    );
}

export function Badge({ className, children }: { className?: string, children: React.ReactNode }) {
    return (
        <div className={cn("inline-flex items-center px-3 py-1 bg-blue-50 text-blue-800 rounded-full text-xs font-semibold", className)}>
            {children}
        </div>
    );
}

export function Separator({ className }: { className?: string }) {
    return <div className={cn("h-px bg-slate-200 w-full", className)} />;
}
