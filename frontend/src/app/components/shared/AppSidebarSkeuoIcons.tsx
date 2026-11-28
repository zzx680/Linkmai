"use client";

import type { ComponentType } from "react";
import {
    BookOpenText,
    Building2,
    FileText,
    Folder,
    History,
    ListChecks,
    LogOut,
    MessageCircle,
    Plug,
    Settings,
    Sparkles,
    Table2,
    Workflow,
    type LucideProps,
} from "lucide-react";

/**
 * The app's small UI marks, drawn as rounded line icons in the current text
 * colour so every surface (sidebar, chips, empty states, tables) reads the
 * same black-on-light mark and inverts with the theme. They are decorative,
 * so they stay `aria-hidden` and take one stroke weight at any size.
 */
const STROKE = 1.75;

/** Kept as a no-op: the marks are inlined, so there is nothing to preload. */
export function preloadSidebarIcons() {}

function mark(Icon: ComponentType<LucideProps>, iconName: string) {
    return function Mark({
        className,
        strokeWidth = STROKE,
        ...props
    }: LucideProps) {
        return (
            <Icon
                aria-hidden="true"
                focusable="false"
                data-icon={iconName}
                strokeWidth={strokeWidth}
                className={className ? `shrink-0 ${className}` : "shrink-0"}
                {...props}
            />
        );
    };
}

/** `tone` is accepted for compatibility; the mark itself stays monochrome. */
export function ChatSkeuoIcon({
    tone: _tone,
    ...props
}: LucideProps & { tone?: "blue" | "green" }) {
    return (
        <MessageCircle
            aria-hidden="true"
            focusable="false"
            strokeWidth={STROKE}
            data-icon={_tone === "green" ? "chat-complete" : "chat"}
            {...props}
            className={props.className ? `shrink-0 ${props.className}` : "shrink-0"}
        />
    );
}
export const IdeSkeuoIcon = mark(FileText, "ide");
export const FolderSkeuoIcon = mark(Folder, "folder");
export const LibrarySkeuoIcon = mark(BookOpenText, "library");
export const TabularReviewSkeuoIcon = mark(Table2, "tabular-review");
export const TabularReviewCompleteIcon = mark(Table2, "tabular-review-complete");
/** A finished playbook run reads like a finished review. */
export const PlaybookRunCompleteIcon = mark(Table2, "tabular-review-complete");
export const WorkflowSkeuoIcon = mark(Workflow, "workflow");
export const PlaybookSkeuoIcon = mark(ListChecks, "playbook");
export const ConnectorSkeuoIcon = mark(Plug, "connector");
export const OrganizationSkeuoIcon = mark(Building2, "organization");
export const SettingsSkeuoIcon = mark(Settings, "settings");
export const SignOutSkeuoIcon = mark(LogOut, "sign-out");
export const HistorySkeuoIcon = mark(History, "history");
export const SparklesSkeuoIcon = mark(Sparkles, "sparkles");
