import React, { useState } from 'react';
import { useDrag } from 'react-dnd';
import { useAppDispatch } from '../store/hooks';
import { deleteCard, updateCardTitle } from '../store/kanbanSlice';
import type { Card as CardType } from '../types/kanban';

interface CardProps {
  card: CardType;
}

const Card: React.FC<CardProps> = ({ card }) => {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(card.title);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'card',
    item: { id: card.id, columnId: card.columnId },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const handleDelete = () => {
    dispatch(deleteCard({ cardId: card.id, columnId: card.columnId }));
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (title.trim()) {
      dispatch(updateCardTitle({ cardId: card.id, title: title.trim() }));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setTitle(card.title);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div
      ref={drag as unknown as React.Ref<HTMLDivElement>}
      className={`card ${isDragging ? 'dragging' : ''}`}
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      {isEditing ? (
        <div className="card-edit">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            className="card-input"
            autoFocus
          />
        </div>
      ) : (
        <div className="card-content" onDoubleClick={handleEdit}>
          <div className="card-title">{card.title}</div>
          <button className="card-delete" onClick={handleDelete}>
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default Card;
