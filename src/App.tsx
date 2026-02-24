import { useState } from 'react'
import TreeView from './components/TreeView'
import './styles/TreeView.css'
import './App.css'
import './styles/KanbanBoard.css';
import { Provider } from 'react-redux';
import { store } from './store/store';
import KanbanBoard from './components/KanbanBoard';

function App() {
  const [activeTab, setActiveTab] = useState<'tree' | 'kanban'>('tree');

  return (
    <Provider store={store}>
      <div className="App">
        <header className="App-header">
          <h1>React Components Demo</h1>
          <p>Tree View and Kanban Board with modern features</p>
          
          
        </header>
        
        <main className="App-main">
          <div className="tab-navigation">
            <button 
              className={`tab-button ${activeTab === 'tree' ? 'active' : ''}`}
              onClick={() => setActiveTab('tree')}
            >
              Tree View
            </button>
            <button 
              className={`tab-button ${activeTab === 'kanban' ? 'active' : ''}`}
              onClick={() => setActiveTab('kanban')}
            >
              Kanban Board
            </button>
          </div>
          {activeTab === 'tree' && <TreeView />}
          {activeTab === 'kanban' && <KanbanBoard />}
        </main>
      </div>
    </Provider>
  )
}

export default App
