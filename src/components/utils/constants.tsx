/**
 * A utility file containing various constants and helper classes/functions used in Writer.AI
 */

/**
 * ---------------- GENERAL ----------------
 */
export enum LinkType {
    INTERNAL,
    EXTERNAL,
}


/*
* ---------------- SAVED NOTES PANEL ----------------
*/
export enum SavedNotesAction {
    DELETE,
    UPDATE,
    SAVE,
    MERGE,
    CREATE,
    CLOSE,
    SELECT,
}

export interface SavedNote {
    id: string;
    title: string;
    content: string;
    lastEdited: Date;
    className?: string;
    onClick?: () => void;
}

export const SAVED_NOTES_PANEL_CONTAINER_CLASSNAME = "saved-notes-panel-container";
export const SAVED_NOTE_CONTAINER_CLASSNAME = "saved-note-container";
export const SAVED_NOTE_CLASSNAME = "saved-note";
export const SAVED_NOTES_TOGGLE_BUTTON_CLASSNAME = "saved-notes-toggle-button";
export const SAVED_NOTES_CLOSE_BUTTON_CLASSNAME = 'saved-notes-close-button';


/**
 * ---------------- SIDEBAR ----------------
 */
export interface SidebarButton {
    id: string;
    label: string;
    iconHref?: string;
    classNames?: Array<string>;
    containerClassName?: string,
    routerLink?: string;
    ariaLabel: string;
    linkType: LinkType;
    onClick?: () => void;
}

/**
 * SIDEBAR: Classnames for the sidebar component and buttons
 */
export const SIDEBAR_CONTAINER_CLASSNAME = "sidebar-container";
export const SIDEBAR_BUTTON_CONTAINER_CLASSNAME = "sidebar-button-container";
export const SIDEBAR_TOGGLE_BUTTON_CLASSNAME = "sidebar-toggle-button";
export const SIDEBAR_BUTTON_CLASSNAME = "sidebar-button";
export const HIDE_SIDEBAR_TOGGLE_CONTAINER_CLASSNAME = "hide-sidebar-toggle-container";
export const HIDE_SIDEBAR_TOGGLE_CLASSNAME = "hide-sidebar-toggle"

/**
 * SIDEBAR: BUTTONS
 */
export const sidebarButtons: SidebarButton[] = [
    {
        id: 'home-button',
        label: "Home",
        ariaLabel: "A button for toggling the Home page panel",
        routerLink: "https://www.askjeeves.com",
        linkType: LinkType.INTERNAL,
        onClick: () => { console.log('Home button clicked'); },
    },
    {
        id: 'research-panel-toggle',
        label: 'Research',
        ariaLabel: 'A button for toggling the integrated research resources panel',
        routerLink: 'https://www.opera.com',
        linkType: LinkType.INTERNAL,
        onClick: () => { console.log('Research button clicked'); },
    },
    {
        id: 'story-bible-panel-toggle',
        label: 'Story Bible',
        ariaLabel: 'A button for toggling the integrated story bible panel',
        routerLink: 'https://www.yahoo.com',
        linkType: LinkType.INTERNAL,
        onClick: () => { console.log('Story bible button clicked'); },
    },
    {
        id: 'saved-notes-panel-toggle',
        label: 'Saved Notes',
        ariaLabel: 'A button for toggling the saved notes panel',
        routerLink: 'https://www.bing.com',
        linkType: LinkType.INTERNAL,
        onClick: () => { console.log('Saved notes button clicked'); },
    },
];

/**
 * ---------------- MAIN TEXT AREA ----------------
 */
export const MAIN_TEXT_EDITOR_CONTAINER_ID = 'main-text-editor-container';
export const MAIN_TEXT_EDITOR_ID = 'main-text-editor';