import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
import { toast } from 'sonner';
import JSZip from 'jszip';

// 模拟的源代码文件内容
const SOURCE_FILES = {
  'src/App.tsx': `import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/other" element={<div className="text-center text-xl">Other Page - Coming Soon</div>} />
      </Routes>
    </AuthContext.Provider>
  );
}`,
  
  'src/pages/Home.tsx': `import { useState } from 'react';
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
}`,
  
  'src/components/Sidebar.tsx': `import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

type Space = 'agent' | 'chat';

interface SidebarProps {
  activeSpace: Space;
  onSpaceChange: (space: Space) => void;
}

export function Sidebar({ activeSpace, onSpaceChange }: SidebarProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      // On mobile, collapse sidebar by default
      if (mobile) {
        setIsCollapsed(true);
      } else {
        setIsCollapsed(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Toggle sidebar on mobile
  const toggleSidebar = () => {
    if (isMobile) {
      setIsCollapsed(!isCollapsed);
    }
  };

  return (
    <div className="flex h-full">
      {/* Mobile toggle button */}
      {isMobile && (
        <button
          onClick={toggleSidebar}
          className="fixed left-4 top-4 z-30 p-2 rounded-full bg-white shadow-lg"
          aria-label="Toggle menu"
        >
          <i className=\`fa-solid \${isCollapsed ? 'fa-bars' : 'fa-times'}\`></i>
        </button>
      )}

      {/* Sidebar */}
      <div 
        className={cn(
          "fixed h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 ease-in-out z-20",
          isCollapsed 
            ? "w-0 -translate-x-full" 
            : isMobile 
              ? "w-64 translate-x-0" 
              : "w-64 translate-x-0"
        )}
      >
        <div className="h-full flex flex-col p-4">
          {/* Logo/Brand */}
          <div className="flex items-center gap-3 mb-8 pt-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center text-white">
              <i className="fa-solid fa-robot text-xl"></i>
            </div>
            {!isCollapsed && (
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                AI Agent Studio
              </h1>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1">
            <button
              onClick={() => {
                onSpaceChange('agent');
                if (isMobile) toggleSidebar();
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                activeSpace === 'agent'
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              )}
            >
              <i className="fa-solid fa-robot text-lg w-5 text-center"></i>
              {!isCollapsed && <span>工作空间</span>}
            </button>

            <button
              onClick={() => {
                onSpaceChange('chat');
                if (isMobile) toggleSidebar();
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                activeSpace === 'chat'
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              )}
            >
              <i className="fa-solid fa-comments text-lg w-5 text-center"></i>
              {!isCollapsed && <span>聊天空间</span>}
            </button>

            <div className="my-4 border-t border-gray-200 dark:border-gray-700"></div>

            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
              <i className="fa-solid fa-cog text-lg w-5 text-center"></i>
              {!isCollapsed && <span>设置</span>}
            </button>
          </nav>

          {/* User profile */}
          {!isCollapsed && (
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <i className="fa-solid fa-user text-gray-600 dark:text-gray-300"></i>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">用户</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">免费账户</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Overlay for mobile when sidebar is open */}
      {isMobile && !isCollapsed && (
        <div 
          className="fixed inset-0 bg-black/50 z-10"
          onClick={toggleSidebar}
        ></div>
      )}
    </div>
  );
}`
};

export async function downloadSourceCodeZip() {
  try {
    const zip = new JSZip();
    
    // 添加文件到zip
    Object.entries(SOURCE_FILES).forEach(([path, content]) => {
      zip.file(path, content);
    });
    
    // 创建zip文件并下载
    const content = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(content);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qwen-app-source-code.zip';
    document.body.appendChild(a);
    a.click();
    
    // 短暂延迟后清理
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
    
    toast.success('源代码下载成功！');
  } catch (error) {
    console.error('下载源代码时出错:', error);
    toast.error('下载失败，请稍后重试');
  }
}