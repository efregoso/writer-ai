import 'react';
import './App.css';
import MainTextEditor from './components/main_text_editor/main_text_editor';
import Sidebar from './components/sidebar/sidebar';

export default function App() {
  return (
    <div className="app-container">
      <div className="sidebar-area">
        <Sidebar></Sidebar>
      </div>
      <div className="main-text-editor-area">
        <MainTextEditor/>
      </div>
    </div>
  );
}
