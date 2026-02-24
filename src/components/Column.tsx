import React, { useState } from 'react';
import { useDrop } from 'react-dnd';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addCard, moveCard } from '../store/kanbanSlice';
import Card from './Card';
import type { Column as ColumnType } from '../types/kanban';

interface ColumnProps {
  column: ColumnType;
}

const Column: React.FC<ColumnProps> = ({ column }) => {
  const dispatch = useAppDispatch();
  const cards = useAppSelector((state) => state.kanban.cards);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');

  const columnCards = column.cardIds.map((cardId) => cards[cardId]).filter(Boolean);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'card',
    drop: (item: { id: string; columnId: string }) => {
      if (item.columnId !== column.id) {
        dispatch(moveCard({
          cardId: item.id,
          sourceColumnId: item.columnId,
          destinationColumnId: column.id,
          destinationIndex: column.cardIds.length,
        }));
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  const handleAddCard = () => {
    setIsAddingCard(true);
  };

  const handleSaveCard = () => {
    if (newCardTitle.trim()) {
      dispatch(addCard({
        columnId: column.id,
        title: newCardTitle.trim(),
      }));
      setNewCardTitle('');
      setIsAddingCard(false);
    }
  };

  const handleCancelAdd = () => {
    setNewCardTitle('');
    setIsAddingCard(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveCard();
    } else if (e.key === 'Escape') {
      handleCancelAdd();
    }
  };

  const getColumnColor = (columnTitle: string) => {
    switch (columnTitle) {
      case 'Todo':
        return '#3b82f6'; // blue
      case 'In Progress':
        return '#f97316'; // orange
      case 'Done':
        return '#22c55e'; // green
      default:
        return '#6b7280'; // gray
    }
  };

  return (
    <div
      ref={drop as unknown as React.Ref<HTMLDivElement>}
      className={`column ${isOver ? 'drag-over' : ''}`}
    >
      <div
        className="column-header"
        style={{ backgroundColor: getColumnColor(column.title) }}
      >
        <h3 className="column-title">{column.title}</h3>
        <span className="column-count">{columnCards.length}</span>
      </div>
      
      <div className="column-cards">
        {columnCards.map((card) => (
          <Card key={card.id} card={card} />
        ))}
      </div>

      <div className="column-footer">
        {isAddingCard ? (
          <div className="add-card-form">
            <input
              type="text"
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleSaveCard}
              placeholder="Enter card title..."
              className="add-card-input"
              autoFocus
            />
            <div className="add-card-buttons">
              <button onClick={handleSaveCard} className="btn-save">
                Add
              </button>
              <button onClick={handleCancelAdd} className="btn-cancel">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button onClick={handleAddCard} className="btn-add-card">
            + Add Card
          </button>
        )}
      </div>
    </div>
  );
};

export default Column;
