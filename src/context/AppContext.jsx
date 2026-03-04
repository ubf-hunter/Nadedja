import { createContext, useContext, useReducer, useCallback } from 'react';

const AppContext = createContext(null);

const initialState = {
  // Progression
  currentSlide: 0,
  totalSlides: 16,
  hasStarted: false,
  isComplete: false,

  // Audio
  isMusicPlaying: false,

  // Scores des mini-jeux
  games: {
    quiz: { score: 0, total: 5, completed: false },
    memory: { moves: 0, completed: false },
    trueFalse: { score: 0, total: 6, completed: false },
  },

  // Bloquer le swipe pendant un jeu
  isSlideBlocked: false,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'START':
      return { ...state, hasStarted: true };
    case 'SET_SLIDE':
      return { ...state, currentSlide: action.payload };
    case 'TOGGLE_MUSIC':
      return { ...state, isMusicPlaying: !state.isMusicPlaying };
    case 'BLOCK_SLIDE':
      return { ...state, isSlideBlocked: action.payload };
    case 'UPDATE_GAME':
      return {
        ...state,
        games: {
          ...state.games,
          [action.payload.game]: {
            ...state.games[action.payload.game],
            ...action.payload.data,
          },
        },
      };
    case 'COMPLETE':
      return { ...state, isComplete: true };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const start = useCallback(() => dispatch({ type: 'START' }), []);
  const setSlide = useCallback((index) => dispatch({ type: 'SET_SLIDE', payload: index }), []);
  const toggleMusic = useCallback(() => dispatch({ type: 'TOGGLE_MUSIC' }), []);
  const blockSlide = useCallback((blocked) => dispatch({ type: 'BLOCK_SLIDE', payload: blocked }), []);
  const updateGame = useCallback((game, data) => dispatch({ type: 'UPDATE_GAME', payload: { game, data } }), []);
  const complete = useCallback(() => dispatch({ type: 'COMPLETE' }), []);

  const value = {
    ...state,
    start,
    setSlide,
    toggleMusic,
    blockSlide,
    updateGame,
    complete,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
