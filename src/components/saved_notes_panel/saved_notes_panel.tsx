'use client'
import { useEffect, useState } from 'react';
import {
    SAVED_NOTES_PANEL_CONTAINER_CLASSNAME,
    SAVED_NOTE_CONTAINER_CLASSNAME,
    SAVED_NOTE_CLASSNAME,
    SAVED_NOTES_TOGGLE_BUTTON_CLASSNAME,
    SavedNote,
    SAVED_NOTES_CLOSE_BUTTON_CLASSNAME,
} from '../utils/constants';
import './saved_notes_panel.css';
import { savedNotesData } from '../utils/test_data';

/*
* Type for properties of Sidebar component
*/
type SavedNotesPanelProps = {
    isOpen: boolean;
    onToggleExpanded?: () => void;
}

/**
 * This side bar fills the div container is it placed in.
 * @returns The Sidebar component for Writer AI
 */
export default function SavedNotesPanel ({ 
    isOpen = false, 
} : SavedNotesPanelProps) {
    // Each sidebar button acts as a collapsible tab.
    // User can click and drag any one sidebar component to turn it into either
    // a standalone window or an element in the existing HTML grid.
    const [ savedNotes, setSavedNotes ] = useState([]);
    const [ openNoteWindows, setOpenNoteWindows ] = useState(new Set<string>());

    useEffect( () => {
        // TODO: Load notes from PostgresQL asynchronously and set state.
        // For now, I will use dummy data
        if (!savedNotes.length) {
            setSavedNotes(savedNotesData);
        }
    }, [savedNotes]);

    function getSavedNotesPanelClass() {
        const classArray = [SAVED_NOTES_PANEL_CONTAINER_CLASSNAME];
        if (isOpen) {
            classArray.push('saved-notes-panel-container-expanded');
        } else {
            classArray.push('saved-notes-panel-container-collapsed');
        }
        return classArray.join(' ');
    }

    function getSavedNoteContainerClass(note: SavedNote) {
        const classArray = [SAVED_NOTE_CONTAINER_CLASSNAME];
        if (isOpen) { 
            classArray.push('saved-note-container-expanded'); 
        } else {
            classArray.push('saved-note-container-collapsed');
        }
        if (note.className) { classArray.push(note.className); }
        return classArray.join(' ');
    }

    function getSavedNoteClass(note: SavedNote) {
        const classArray = [SAVED_NOTE_CLASSNAME];
        if (isOpen) { 
            classArray.push('saved-note-container-expanded'); 
        } else {
            classArray.push('saved-note-container-collapsed');
        }
        if (note.className) { classArray.push(note.className); }
        return classArray.join(' ');
    }

    function openNote(note: SavedNote) {
        // TODO: Open note in another screen, using ID as a router link
        setOpenNoteWindows(prev => new Set(prev).add(note.id));
    }

    function closeNote(note: SavedNote) {
        // TODO: Close the note
        setOpenNoteWindows(prev => {
            const newSet = new Set(prev);
            newSet.delete(note.id);
            return newSet;
        });
    }

    return (
        <div className={getSavedNotesPanelClass()}>
            {savedNotes.map((note) => (
                <div className={getSavedNoteContainerClass(note)} key={note.id}>
                    <button id={note.id} 
                        className={getSavedNoteClass(note)}
                        onClick={() => openNote(note)}
                    >
                        <h3>{ note.label }</h3>
                        <p>{ note.content }</p>
                    </button>
                                    <div className={SAVED_NOTES_TOGGLE_BUTTON_CLASSNAME}>
                    <button className={SAVED_NOTES_CLOSE_BUTTON_CLASSNAME}
                        onClick={() => closeNote(note)}
                    >
                        { isOpen ? 'Close' : 'Open' } Saved Notes panel
                    </button>
                </div>
            </div>))}
        </div>
    );
}