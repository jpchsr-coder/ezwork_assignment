import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Card, KanbanState } from '../types/kanban';

const initialState: KanbanState = {
  cards: {
    'card-1': { id: 'card-1', title: 'Create initial project plan', columnId: 'column-1' },
    'card-2': { id: 'card-2', title: 'Design landing page', columnId: 'column-1' },
    'card-3': { id: 'card-3', title: 'Review codebase structure', columnId: 'column-1' },
    'card-4': { id: 'card-4', title: 'Implement authentication', columnId: 'column-2' },
    'card-5': { id: 'card-5', title: 'Set up database schema', columnId: 'column-2' },
    'card-6': { id: 'card-6', title: 'Fix navbar bugs', columnId: 'column-2' },
    'card-7': { id: 'card-7', title: 'Organize project repository', columnId: 'column-3' },
    'card-8': { id: 'card-8', title: 'Write API documentation', columnId: 'column-3' },
  },
  columns: {
    'column-1': { id: 'column-1', title: 'Todo', cardIds: ['card-1', 'card-2', 'card-3'] },
    'column-2': { id: 'column-2', title: 'In Progress', cardIds: ['card-4', 'card-5', 'card-6'] },
    'column-3': { id: 'column-3', title: 'Done', cardIds: ['card-7', 'card-8'] },
  },
  columnOrder: ['column-1', 'column-2', 'column-3'],
};

const kanbanSlice = createSlice({
  name: 'kanban',
  initialState,
  reducers: {
    addCard: (state, action: PayloadAction<{ columnId: string; title: string }>) => {
      const { columnId, title } = action.payload;
      const newCardId = `card-${Date.now()}`;
      const newCard: Card = { id: newCardId, title, columnId };
      
      state.cards[newCardId] = newCard;
      state.columns[columnId].cardIds.push(newCardId);
    },
    
    deleteCard: (state, action: PayloadAction<{ cardId: string; columnId: string }>) => {
      const { cardId, columnId } = action.payload;
      
      delete state.cards[cardId];
      state.columns[columnId].cardIds = state.columns[columnId].cardIds.filter(id => id !== cardId);
    },
    
    updateCardTitle: (state, action: PayloadAction<{ cardId: string; title: string }>) => {
      const { cardId, title } = action.payload;
      if (state.cards[cardId]) {
        state.cards[cardId].title = title;
      }
    },
    
    moveCard: (state, action: PayloadAction<{
      cardId: string;
      sourceColumnId: string;
      destinationColumnId: string;
      destinationIndex: number;
    }>) => {
      const { cardId, sourceColumnId, destinationColumnId, destinationIndex } = action.payload;
      
      // Remove card from source column
      state.columns[sourceColumnId].cardIds = state.columns[sourceColumnId].cardIds.filter(id => id !== cardId);
      
      // Add card to destination column at the specified index
      state.columns[destinationColumnId].cardIds.splice(destinationIndex, 0, cardId);
      
      // Update card's columnId
      state.cards[cardId].columnId = destinationColumnId;
    },
  },
});

export const { addCard, deleteCard, updateCardTitle, moveCard } = kanbanSlice.actions;
export default kanbanSlice.reducer;
