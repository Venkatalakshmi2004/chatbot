import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ChatMessage, ChatHistory } from '../types';

interface ChatContextType {
  currentChat: ChatHistory | null;
  chatHistory: ChatHistory[];
  messages: ChatMessage[];
  isLoading: boolean;
  sendMessage: (content: string) => void;
  createNewChat: () => void;
  selectChat: (chatId: string) => void;
  clearHistory: () => void;
  deleteChat: (chatId: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

interface ChatProviderProps {
  children: ReactNode;
}

export const ChatProvider: React.FC<ChatProviderProps> = ({ children }) => {
  const [currentChat, setCurrentChat] = useState<ChatHistory | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatHistory[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Load chat history from localStorage
    const savedHistory = localStorage.getItem('chatHistory');
    if (savedHistory) {
      const parsedHistory = JSON.parse(savedHistory).map((chat: any) => ({
        ...chat,
        createdAt: new Date(chat.createdAt),
        updatedAt: new Date(chat.updatedAt),
        messages: chat.messages.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        })),
      }));
      setChatHistory(parsedHistory);
    }
  }, []);

  useEffect(() => {
    // Save chat history to localStorage whenever it changes
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
  }, [chatHistory]);

  useEffect(() => {
    // Update messages when current chat changes
    if (currentChat) {
      setMessages(currentChat.messages);
    } else {
      setMessages([]);
    }
  }, [currentChat]);

  const createNewChat = () => {
    const newChat: ChatHistory = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setChatHistory(prev => [newChat, ...prev]);
    setCurrentChat(newChat);
  };

  const selectChat = (chatId: string) => {
    const chat = chatHistory.find(c => c.id === chatId);
    if (chat) {
      setCurrentChat(chat);
    }
  };

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: content.trim(),
      role: 'user',
      timestamp: new Date(),
    };

    let updatedChat = currentChat;
    if (!updatedChat) {
      // Create new chat if none exists
      updatedChat = {
        id: Date.now().toString(),
        title: content.slice(0, 30) + (content.length > 30 ? '...' : ''),
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setChatHistory(prev => [updatedChat!, ...prev]);
      setCurrentChat(updatedChat);
    }

    // Add user message
    const updatedMessages = [...updatedChat.messages, userMessage];
    updatedChat.messages = updatedMessages;
    updatedChat.updatedAt = new Date();

    setMessages(updatedMessages);
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      if (!updatedChat) return; // Safety check
      
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: `I received your message: "${content}". This is a simulated AI response. In a real application, this would connect to an AI service like OpenAI's API.`,
        role: 'assistant',
        timestamp: new Date(),
      };

      const finalMessages = [...updatedMessages, aiMessage];
      const updatedChatFinal = { ...updatedChat };
      updatedChatFinal.messages = finalMessages;
      updatedChatFinal.updatedAt = new Date();

      setMessages(finalMessages);
      setChatHistory(prev => 
        prev.map(chat => chat.id === updatedChatFinal.id ? updatedChatFinal : chat)
      );
      setIsLoading(false);
    }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
  };

  const clearHistory = () => {
    setChatHistory([]);
    setCurrentChat(null);
    setMessages([]);
    localStorage.removeItem('chatHistory');
  };

  const deleteChat = (chatId: string) => {
    setChatHistory(prev => prev.filter(chat => chat.id !== chatId));
    if (currentChat?.id === chatId) {
      setCurrentChat(null);
      setMessages([]);
    }
  };

  const value: ChatContextType = {
    currentChat,
    chatHistory,
    messages,
    isLoading,
    sendMessage,
    createNewChat,
    selectChat,
    clearHistory,
    deleteChat,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
