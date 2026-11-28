import { Globe } from "lucide-react";
import type { LucideProps } from "lucide-react";

/** The globe beside the assistant's web searches and page reads. */
export function WebSkeuoIcon({
    className,
    strokeWidth = 1.75,
    ...props
}: LucideProps) {
    return (
        <Globe
            aria-hidden="true"
            focusable="false"
            data-icon="globe"
            strokeWidth={strokeWidth}
            className={className ? `shrink-0 ${className}` : "shrink-0"}
            {...props}
        />
    );
}
