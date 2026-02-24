'use client'
import {
    sidebarButtons,
    SIDEBAR_BUTTON_CLASSNAME,
    SIDEBAR_BUTTON_CONTAINER_CLASSNAME,
    SIDEBAR_CONTAINER_CLASSNAME,
    SIDEBAR_TOGGLE_BUTTON_CLASSNAME,
} from '../utils/constants';
import './sidebar.css';

type SidebarProps = {
    isExpanded: boolean;
    onToggleExpanded: () => void;
}

/**
 * This side bar fills the div container is it placed in.
 * @returns The Sidebar component for Writer AI
 */
export default function Sidebar({ 
    isExpanded = true, 
    onToggleExpanded 
} : SidebarProps) {
    // Each sidebar button acts as a collapsible tab.
    // User can click and drag any one sidebar component to turn it into either
    // a standalone window or an element in the existing HTML grid.

    function getSidebarClass() {
        const classArray = [SIDEBAR_CONTAINER_CLASSNAME];
        if (isExpanded) {
            classArray.push('sidebar-container-expanded');
        } else {
            classArray.push('sidebar-container-collapsed');
        }
        return classArray.join(' ');
    }

    function getSidebarButtonContainerClass(button) {
        const classArray = [SIDEBAR_BUTTON_CONTAINER_CLASSNAME];
        if (isExpanded) { 
            classArray.push('sidebar-button-container-expanded'); 
        } else {
            classArray.push('sidebar-button-container-collapsed');
        }
        if (button.className) { classArray.push(button.className); }
        return classArray.join(' ');
    }

    function getSidebarButtonClass(button) {
        const classArray = [SIDEBAR_BUTTON_CLASSNAME];
        if (isExpanded) { 
            classArray.push('sidebar-button-expanded'); 
        } else {
            classArray.push('sidebar-button-collapsed');
        }
        if (button.className) { classArray.push(button.className); }
        return classArray.join(' ');
    }

    function getSidebarToggleClass() {
        const classArray = [SIDEBAR_BUTTON_CLASSNAME];
        if (isExpanded) { 
            classArray.push('sidebar-toggle-button-expanded'); 
        } else {
            classArray.push('sidebar-toggle-button-collapsed');
        }
        return classArray.join(' ');
    }

    return (
        // When hidden, it is a small expand button.
        <div className={getSidebarClass()}>
            {sidebarButtons.map((button) => (
                <div className={getSidebarButtonContainerClass(button)} key={button.id}>
                    <button id={button.id} 
                        className={getSidebarButtonClass(button)}
                        onClick={button.onClick}
                    >
                        {button.label}
                    </button>
                </div>
            ))}
            <div className={SIDEBAR_TOGGLE_BUTTON_CLASSNAME}>
                <button className={getSidebarToggleClass()}
                    onClick={onToggleExpanded}
                >
                    { isExpanded ? 'Collapse' : 'Expand' } Sidebar
                </button>
            </div>
        </div>
    );
}