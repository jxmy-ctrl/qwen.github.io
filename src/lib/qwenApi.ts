// QwenAI API client
import axios from 'axios';
 
// API configuration
const QWEN_API_URL = 'https://api.siliconflow.cn/v1/chat/completions';
const API_KEY = 'sk-wnuajourncadlmtdyuhxapknhvzowqxwpwslwrjfbbpcpqua';
 
export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}
 
export async function getQwenAiResponse(messages: Message[]): Promise<string> {
  try {
    const response = await axios.post(QWEN_API_URL, {
      model: "Qwen/QwQ-32B",
      messages
    }, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      }
    });
    
    return response.data.choices[0]?.message?.content || 'No response';
  } catch (error) {
    console.error('QwenAI API error:', error);
    throw new Error('Failed to get AI response');
  }
}