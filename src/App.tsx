import 'react';
import './App.css';
import MainTextEditor from './components/main_text_editor/main_text_editor';
import Sidebar from './components/sidebar/sidebar';
import { useState } from 'react';

export default function App() {
  const [ isSidebarExpanded, setIsSidebarExpanded ] = useState(true);

  function toggleSidebarExpanded() {
    setIsSidebarExpanded(!isSidebarExpanded);
  }
  
  return (
    <div className="app-container">
      <div className="sidebar-area">
        <Sidebar 
          isExpanded={isSidebarExpanded}
          onToggleExpanded={toggleSidebarExpanded}
        ></Sidebar>
      </div>
      <div className="main-text-editor-area">
        <MainTextEditor/>
      </div>
    </div>
  );
}
