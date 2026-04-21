import { create } from 'zustand';
import { TarotCard, getRandomCards, spreadPositions } from './tarot-data';

export interface DrawnCard {
  card: TarotCard;
  isReversed: boolean;
  isFlipped: boolean;
  positionName: string;
  positionDesc: string;
}

export interface CardReading {
  cardId: number;
  cardName: string;
  isReversed: boolean;
  positionName: string;
  positionDesc: string;
  reading: string;
}

export interface Reading {
  id: string;
  date: string;
  question: string;
  spreadType: number;
  drawnCards: DrawnCard[];
  readings: CardReading[];
  summary: string;
}

type AppView = 'home' | 'spread-select' | 'question-input' | 'card-drawing' | 'reading-result' | 'encyclopedia' | 'history' | 'card-detail';

interface AppState {
  currentView: AppView;
  selectedSpread: number;
  question: string;
  drawnCards: DrawnCard[];
  isDrawing: boolean;
  currentReading: Reading | null;
  history: Reading[];
  selectedCard: TarotCard | null;
  isLoading: boolean;
  previousView: AppView | null;

  setView: (view: AppView) => void;
  goBack: () => void;
  selectSpread: (n: number) => void;
  setQuestion: (q: string) => void;
  startDrawing: () => void;
  flipCard: (index: number) => void;
  saveReading: (readings: CardReading[], summary: string) => void;
  loadHistory: () => void;
  deleteHistoryItem: (id: string) => void;
  setSelectedCard: (card: TarotCard | null) => void;
  resetReading: () => void;
  setIsLoading: (loading: boolean) => void;
  setCurrentReading: (reading: Reading | null) => void;
}

const HISTORY_KEY = 'tarot-history';

function loadHistoryFromStorage(): Reading[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveHistoryToStorage(history: Reading[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // ignore storage errors
  }
}

export const useAppStore = create<AppState>((set, get) => ({
  currentView: 'home',
  selectedSpread: 3,
  question: '',
  drawnCards: [],
  isDrawing: false,
  currentReading: null,
  history: [],
  selectedCard: null,
  isLoading: false,
  previousView: null,

  setView: (view) => {
    const currentView = get().currentView;
    set({
      previousView: currentView,
      currentView: view
    });
  },

  goBack: () => {
    const prev = get().previousView || 'home';
    set({ currentView: prev, previousView: 'home' });
  },

  selectSpread: (n) => {
    set({ selectedSpread: n });
  },

  setQuestion: (q) => {
    set({ question: q });
  },

  startDrawing: () => {
    const { selectedSpread } = get();
    const positions = spreadPositions[selectedSpread];
    const randomCards = getRandomCards(selectedSpread);
    const drawnCards: DrawnCard[] = randomCards.map((card, index) => ({
      card,
      isReversed: Math.random() > 0.5,
      isFlipped: false,
      positionName: positions[index].name,
      positionDesc: positions[index].description
    }));
    set({ drawnCards, isDrawing: true });
  },

  flipCard: (index) => {
    const { drawnCards } = get();
    const newCards = [...drawnCards];
    newCards[index] = { ...newCards[index], isFlipped: true };
    set({ drawnCards: newCards });
  },

  saveReading: (readings, summary) => {
    const { drawnCards, question, selectedSpread, history } = get();
    const reading: Reading = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
      date: new Date().toISOString(),
      question,
      spreadType: selectedSpread,
      drawnCards: [...drawnCards],
      readings,
      summary
    };
    const newHistory = [reading, ...history].slice(0, 50);
    saveHistoryToStorage(newHistory);
    set({ currentReading: reading, history: newHistory });
  },

  loadHistory: () => {
    const history = loadHistoryFromStorage();
    set({ history });
  },

  deleteHistoryItem: (id) => {
    const { history } = get();
    const newHistory = history.filter(r => r.id !== id);
    saveHistoryToStorage(newHistory);
    set({ history: newHistory });
  },

  setSelectedCard: (card) => {
    set({ selectedCard: card });
  },

  resetReading: () => {
    set({
      drawnCards: [],
      isDrawing: false,
      currentReading: null,
      question: '',
      selectedSpread: 3
    });
  },

  setIsLoading: (loading) => {
    set({ isLoading: loading });
  },

  setCurrentReading: (reading) => {
    set({ currentReading: reading });
  }
}));
