import React from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useAppSelector } from '../store/hooks';
import Column from './Column';

const KanbanBoard: React.FC = () => {
  const columns = useAppSelector((state) => state.kanban.columns);
  const columnOrder = useAppSelector((state) => state.kanban.columnOrder);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="kanban-board">
        <h1 className="board-title">Kanban Board</h1>
        <div className="board-columns">
          {columnOrder.map((columnId) => {
            const column = columns[columnId];
            return <Column key={column.id} column={column} />;
          })}
        </div>
      </div>
    </DndProvider>
  );
};

export default KanbanBoard;
