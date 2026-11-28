import { History } from "lucide-react";
import type { LucideProps } from "lucide-react";

/** History mark, drawn like every other UI icon: one line weight, current colour. */
export function HistorySkeuoIcon({
    className,
    strokeWidth = 1.75,
    ...props
}: LucideProps) {
    return (
        <History
            aria-hidden="true"
            focusable="false"
            data-icon="history"
            strokeWidth={strokeWidth}
            className={className ? `shrink-0 ${className}` : "shrink-0"}
            {...props}
        />
    );
}
