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
 * SIDEBAR: The className of the sidebar button container
 */
export const SIDEBAR_CONTAINER_CLASSNAME = "sidebar-container";

export const SIDEBAR_BUTTON_CONTAINER_CLASSNAME = "sidebar-button-container";

export const SIDEBAR_TOGGLE_BUTTON_CLASSNAME = "sidebar-toggle-button";

/**
 * The className of all sidebar buttons
 */
export const SIDEBAR_BUTTON_CLASSNAME = "sidebar-button";

/**
 * The className of the hide sidebar button container
 */
export const HIDE_SIDEBAR_TOGGLE_CONTAINER_CLASSNAME = "hide-sidebar-toggle-container";

/**
 * The className of the hide sidebar button
 */
export const HIDE_SIDEBAR_TOGGLE_CLASSNAME = "hide-sidebar-toggle"

/**
 * Collection of buttons that appear in the sidebar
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