import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ChatInterface } from '@/components/ChatInterface';
import { AgentWorkspace } from './AgentWorkspace';

type Space = 'agent' | 'chat';

export default function Home() {
  const [activeSpace, setActiveSpace] = useState<Space>('chat');

  return (
    <div className="h-screen flex overflow-hidden bg-gray-50 dark:bg-gray-950">
      {/* Sidebar navigation */}
      <Sidebar 
        activeSpace={activeSpace} 
        onSpaceChange={setActiveSpace} 
      />

      {/* Main content area */}
      <main className="flex-1 flex flex-col overflow-hidden transition-all duration-300">
        {activeSpace === 'chat' ? (
          <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-gray-900 rounded-tl-3xl shadow-lg">
            <ChatInterface />
          </div>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-gray-900 rounded-tl-3xl shadow-lg p-6">
            <AgentWorkspace />
          </div>
        )}
      </main>
    </div>
  );
}