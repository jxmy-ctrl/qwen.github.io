import { Message } from '@/lib/qwenApi';
import { cn } from '@/lib/utils';
 
interface ChatMessageProps {
  message: Message & { timestamp?: string };
}
 
export function ChatMessage({ message }: ChatMessageProps) {
  const isUserMessage = message.role === 'user';
  
  return (
    <div className={cn(
      'flex items-start gap-3 mb-4',
      isUserMessage ? 'justify-end' : 'justify-start'
    )}>
      <div className={cn(
        'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
        isUserMessage ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'
      )}>
        <i className={isUserMessage ? 'fa-solid fa-user' : 'fa-solid fa-robot'}></i>
      </div>
      
      <div className={cn(
        'max-w-[75%] px-4 py-3 rounded-2xl',
        isUserMessage 
          ? 'bg-blue-500 text-white rounded-tr-none' 
          : 'bg-gray-100 text-gray-800 rounded-tl-none'
      )}>
        <p className="whitespace-pre-wrap">{message.content}</p>
        
        {message.timestamp && (
          <p className="text-xs mt-1 opacity-70">
            {new Date(message.timestamp).toLocaleTimeString()}
          </p>
        )}
      </div>
    </div>
  );
}