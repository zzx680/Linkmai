import { BookMarked, Scale } from "lucide-react";
import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";
import type { LegalSourceIconKind } from "./documentCapabilities";

const ICONS: Record<LegalSourceIconKind, ComponentType<LucideProps>> = {
    case: Scale,
    legislation: BookMarked,
};

/** The decorative icon of a legal source, in tabs, title rows and citations. */
export function LegalSourceIcon({
    kind,
    className = "h-3.5 w-3.5 shrink-0",
}: {
    kind: LegalSourceIconKind;
    className?: string;
}) {
    const Icon = ICONS[kind];
    return (
        <Icon
            aria-hidden="true"
            focusable="false"
            data-icon={kind}
            strokeWidth={1.75}
            className={className}
        />
    );
}
