import { useState, useEffect, useRef } from 'react';
import { getQwenAiResponse, Message } from '@/lib/qwenApi';
import { saveChatHistory } from '@/lib/supabase';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { toast } from 'sonner';
 
export function ChatInterface() {
  const [messages, setMessages] = useState<(Message & { timestamp: string })[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Auto-scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: Message & { timestamp: string } = {
      role: 'user',
      content,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    
    try {
      // Get AI response
      const aiResponse = await getQwenAiResponse([
        ...messages.map(({ role, content }) => ({ role, content })),
        { role: 'user', content }
      ]);
      
      // Add AI message
      const aiMessage: Message & { timestamp: string } = {
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      
      // Save to Supabase
      await saveChatHistory({
        messages: [...messages, userMessage, aiMessage],
        user_id: 'anonymous' // Would use actual user ID in production
      });
      
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-4rem)]">
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-xl font-bold">QwenAI Agent</h1>
        <p className="text-sm text-gray-500">Chat with AI assistant</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
            <div className="w-20 h-20 mb-4 rounded-full bg-blue-100 flex items-center justify-center">
              <i className="fa-solid fa-robot text-3xl text-blue-500"></i>
            </div>
            <h3 className="text-xl font-semibold mb-2">Welcome to QwenAI Agent</h3>
            <p className="max-w-md">Start typing your message to begin the conversation</p>
          </div>
        ) : (
          <>
            {messages.map((message, index) => (
              <ChatMessage key={index} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>
      
      <div className="p-4 border-t border-gray-200">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}