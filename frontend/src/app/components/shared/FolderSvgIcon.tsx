import { Folder, FolderOpen } from "lucide-react";
import type { LucideProps } from "lucide-react";

/**
 * Folder and project marks, drawn like every other UI icon: one line weight in
 * the current colour. Names are kept from the icon assets they replace so file
 * trees, pickers and empty states do not change their imports.
 */
type FolderSvgIconProps = LucideProps;

const defaultClass = "shrink-0";

function closed(props: FolderSvgIconProps) {
    const { className = "h-4 w-4", ...rest } = props;
    return (
        <Folder
            aria-hidden="true"
            focusable="false"
            strokeWidth={1.75}
            className={`${className} ${defaultClass}`}
            {...rest}
        />
    );
}

function open(props: FolderSvgIconProps) {
    const { className = "h-4 w-4", ...rest } = props;
    return (
        <FolderOpen
            aria-hidden="true"
            focusable="false"
            strokeWidth={1.75}
            className={`${className} ${defaultClass}`}
            {...rest}
        />
    );
}

export function SubfolderSvgIcon({ open: isOpen = false, ...props }: FolderSvgIconProps & { open?: boolean }) {
    return isOpen ? open(props) : closed(props);
}

export function ClosedProjectSvgIcon(props: FolderSvgIconProps) {
    return closed(props);
}

export function OpenProjectSvgIcon(props: FolderSvgIconProps) {
    return open(props);
}

export function ProjectSvgIcon({ open: isOpen = false, ...props }: FolderSvgIconProps & { open?: boolean }) {
    return isOpen ? open(props) : closed(props);
}

export function ClosedFolderSvgIcon(props: FolderSvgIconProps) {
    return closed(props);
}
