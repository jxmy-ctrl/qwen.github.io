import { useState } from 'react';
import { cn } from '@/lib/utils';
  import { toast } from 'sonner';
  import { downloadSourceCodeZip } from '@/lib/utils';

// Agent interface
interface Agent {
  id: string;
  name: string;
  description: string;
  avatar: string;
  status: 'active' | 'inactive';
  type: string;
  lastActive: string;
}

// Mock agent data
const MOCK_AGENTS: Agent[] = [
  {
    id: '1',
    name: '代码助手',
    description: '帮助编写、调试和优化代码',
    avatar: 'code',
    status: 'active',
    type: '开发工具',
    lastActive: '刚刚'
  },
  {
    id: '2',
    name: '内容创作',
    description: '生成文章、故事和创意内容',
    avatar: 'pen',
    status: 'active',
    type: '创意工具',
    lastActive: '5分钟前'
  },
  {
    id: '3',
    name: '数据分析',
    description: '分析数据并生成可视化报告',
    avatar: 'chart-bar',
    status: 'inactive',
    type: '数据工具',
    lastActive: '昨天'
  }
];

export function AgentWorkspace() {
  const [agents, setAgents] = useState<Agent[]>(MOCK_AGENTS);
  const [isCreatingAgent, setIsCreatingAgent] = useState(false);
  const [newAgentName, setNewAgentName] = useState('');
  const [newAgentDescription, setNewAgentDescription] = useState('');

  // Handle create new agent
  const handleCreateAgent = () => {
    if (!newAgentName.trim()) {
      toast.error('请输入代理名称');
      return;
    }

    const newAgent: Agent = {
      id: Date.now().toString(),
      name: newAgentName,
      description: newAgentDescription || '未设置描述',
      avatar: 'robot',
      status: 'active',
      type: '自定义',
      lastActive: '刚刚'
    };

    setAgents([newAgent, ...agents]);
    setIsCreatingAgent(false);
    setNewAgentName('');
    setNewAgentDescription('');
    toast.success(`已创建新代理: ${newAgent.name}`);
  };

  // Get icon based on avatar type
  const getAgentIcon = (avatar: string) => {
    switch (avatar) {
      case 'code':
        return 'fa-code';
      case 'pen':
        return 'fa-pen-to-square';
      case 'chart-bar':
        return 'fa-chart-bar';
      default:
        return 'fa-robot';
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          工作空间
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          管理您的AI代理和工作流
        </p>
      </div>

      {/* Action buttons */}
      <div className="mb-6 flex justify-between items-center">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          显示 <span className="font-medium">{agents.length}</span> 个代理
        </div>
        
         <div className="flex gap-3">
          <button
            onClick={() => setIsCreatingAgent(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-all shadow-sm hover:shadow"
          >
            <i className="fa-solid fa-plus"></i>
            <span>创建新代理</span>
          </button>
          
          <button
            onClick={downloadSourceCodeZip}
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-xl transition-all shadow-sm hover:shadow"
          >
            <i className="fa-solid fa-download"></i>
            <span>下载源代码</span>
          </button>
        </div>
      </div>

      {/* Create agent modal */}
      {isCreatingAgent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl w-full max-w-md p-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">创建新代理</h2>
              <button
                onClick={() => setIsCreatingAgent(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  代理名称
                </label>
                <input
                  type="text"
                  value={newAgentName}
                  onChange={(e) => setNewAgentName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="输入代理名称"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  描述
                </label>
                <textarea
                  value={newAgentDescription}
                  onChange={(e) => setNewAgentDescription(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px]"
                  placeholder="描述这个代理的功能和用途"
                ></textarea>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setIsCreatingAgent(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleCreateAgent}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors"
                >
                  创建
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Agent grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-y-auto flex-1 pb-6">
        {agents.map((agent) => (
          <div 
            key={agent.id}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
          >
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                    agent.status === 'active' 
                      ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400' 
                      : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                  }`}>
                    <i className={`fa-solid ${getAgentIcon(agent.avatar)}`}></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{agent.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{agent.type}</p>
                  </div>
                </div>
                <span className={cn(
                  "text-xs px-2 py-1 rounded-full",
                  agent.status === 'active'
                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400"
                )}>
                  {agent.status === 'active' ? '活跃' : '未活跃'}
                </span>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                {agent.description}
              </p>

              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>最后活动: {agent.lastActive}</span>
                <button className="hover:text-blue-600 dark:hover:text-blue-400">
                  <i className="fa-solid fa-ellipsis-vertical"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}