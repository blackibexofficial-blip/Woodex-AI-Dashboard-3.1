
import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Paperclip, 
  Send, 
  MoreVertical, 
  Phone, 
  Video,
  User,
  Clock,
  CheckCircle2,
  Bot,
  FileText,
  X,
  Copy,
  Forward,
  Trash2,
  Loader2,
  Sparkles,
  BrainCircuit,
  Tag,
  MapPin,
  Mail,
  Briefcase,
  Zap,
  MessageCircle,
  Plus,
  CornerUpRight,
  LayoutDashboard,
  Users,
  Headphones,
  Settings,
  MessageSquare,
  Filter,
  MoreHorizontal,
  PenSquare,
  ChevronRight,
  Play,
  Pause,
  Edit,
  UserPlus,
  Trophy,
  Target,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Shield
} from 'lucide-react';
import { MOCK_CONVERSATIONS, MOCK_TEMPLATES, MOCK_LEADS, MOCK_AGENTS, MOCK_RULES, MOCK_SUPPORT_QUEUE } from '../constants';
import { Conversation, Message, Template } from '../types';
import { generateDraftReply, analyzeConversation } from '../services/geminiService';

const WhatsAppCRM: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'contacts' | 'messages' | 'live-support' | 'templates' | 'settings' | 'agents' | 'automation'>('dashboard');
  
  // Chat State
  const [activeChat, setActiveChat] = useState<Conversation>(MOCK_CONVERSATIONS[0]);
  const [inputText, setInputText] = useState('');
  const [isDrafting, setIsDrafting] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isUserTyping, setIsUserTyping] = useState(false);
  const [rightPanelTab, setRightPanelTab] = useState<'profile' | 'ai'>('profile');
  const [aiAnalysis, setAiAnalysis] = useState<{ summary: string; suggestions: string[] } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isAutoPilot, setIsAutoPilot] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Template State
  const [templates, setTemplates] = useState<Template[]>(MOCK_TEMPLATES);

  // Live Support State
  const [activeTicket, setActiveTicket] = useState<any>(null);
  const [supportInput, setSupportInput] = useState('');
  const [supportQueue, setSupportQueue] = useState(MOCK_SUPPORT_QUEUE);

  // CRM Settings State
  const [crmSettings, setCrmSettings] = useState({
    autoReply: true,
    workingHoursStart: '09:00',
    workingHoursEnd: '18:00',
    desktopNotifications: true,
    soundAlerts: false
  });

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (activeTab === 'messages') {
      scrollToBottom();
    }
  }, [activeChat?.messages, isUserTyping, activeTab]);

  // Trigger Analysis on Chat Change, New Message, or Tab Switch
  useEffect(() => {
    if (activeTab === 'messages') {
      handleRunAnalysis();
    }
  }, [activeChat?.messages.length, activeChat?.id, rightPanelTab, activeTab]);

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const msgs = activeChat?.messages || [];
      if (msgs.length === 0) {
        setAiAnalysis(null);
        return;
      }
      const result = await analyzeConversation(msgs);
      setAiAnalysis(result);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setTimeout(() => setIsAnalyzing(false), 500);
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isSending) return;
    
    setIsSending(true);
    const textToSend = inputText;
    
    await new Promise(resolve => setTimeout(resolve, 800));

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'agent',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setActiveChat(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage],
      lastMessage: "You: " + textToSend,
      timestamp: "Just now"
    }));

    setInputText('');
    setIsSending(false);
  };

  const handleSimulateIncoming = async () => {
    setIsUserTyping(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsUserTyping(false);

    const responses = [
      "That sounds good. Can you send the official invoice?",
      "What are the payment terms for this?",
      "I need to check with my manager first.",
      "Is delivery included in this price?",
      "Thanks for the update!",
      "Can we schedule a call to discuss the layout?"
    ];
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    const incomingMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: randomResponse,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setActiveChat(prev => ({
      ...prev,
      messages: [...prev.messages, incomingMsg],
      unreadCount: prev.unreadCount + 1,
      lastMessage: randomResponse,
      timestamp: "Just now"
    }));

    if (isAutoPilot) {
      triggerAutoPilotResponse([...activeChat.messages, incomingMsg]);
    }
  };

  const triggerAutoPilotResponse = async (history: Message[]) => {
    setIsDrafting(true);
    const context = history.map(m => `${m.sender}: ${m.text}`).join('\n');
    const botReplyText = await generateDraftReply(context);
    await new Promise(resolve => setTimeout(resolve, 1500)); 

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      sender: 'bot',
      text: botReplyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setActiveChat(prev => ({
      ...prev,
      messages: [...prev.messages, botMsg],
      lastMessage: "Bot: " + botReplyText
    }));
    
    setIsDrafting(false);
  };

  const handleAIDraft = async () => {
    setIsDrafting(true);
    const context = activeChat.messages.map(m => `${m.sender}: ${m.text}`).join('\n');
    const draft = await generateDraftReply(context);
    setInputText(draft);
    setIsDrafting(false);
  };

  const selectTemplate = (text: string) => {
    setInputText(text);
    setShowTemplates(false);
  };

  const handleCopy = (text: string) => navigator.clipboard.writeText(text);
  const handleForward = (text: string) => setInputText(`Fwd: ${text}`);
  const handleDeleteMessage = (messageId: string) => {
    setActiveChat(prev => ({
      ...prev,
      messages: prev.messages.filter(m => m.id !== messageId)
    }));
  };

  const handleSmartAction = (action: string) => {
    const systemMsg: Message = {
      id: Date.now().toString(),
      sender: 'system',
      text: `Action Logged: ${action}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setActiveChat(prev => ({ ...prev, messages: [...prev.messages, systemMsg] }));
    if (action === 'Create Order') setInputText("I've started the order process. Could you confirm your billing address?");
    else if (action === 'Send Invoice') setInputText("I've generated the invoice. Sending it over now.");
  };

  const handleResolveTicket = () => {
    if (!activeTicket) return;
    const updatedTicket = { ...activeTicket, status: 'Resolved' };
    setActiveTicket(updatedTicket);
    setSupportQueue(prevQueue => prevQueue.map(t => t.id === updatedTicket.id ? updatedTicket : t));
  };

  const handleSendSupportMessage = () => {
    if (!supportInput.trim() || !activeTicket) return;
    const newMsg = {
        id: Date.now().toString(),
        sender: 'agent',
        text: supportInput,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    const updatedTicket = { ...activeTicket, history: [...activeTicket.history, newMsg] };
    setActiveTicket(updatedTicket);
    setSupportQueue(prevQueue => prevQueue.map(t => t.id === updatedTicket.id ? updatedTicket : t));
    setSupportInput('');
  };

  const renderMessage = (msg: Message) => {
    if (msg.sender === 'system') {
      return (
        <div key={msg.id} className="flex justify-center my-4 animate-in fade-in zoom-in duration-300">
          <span className="bg-[#252525] text-gray-500 text-[10px] uppercase font-medium px-3 py-1 rounded-full border border-woodex-600 flex items-center gap-2">
            <Zap size={10} /> {msg.text}
          </span>
        </div>
      );
    }

    const isUser = msg.sender === 'user';
    const isBot = msg.sender === 'bot';
    
    return (
      <div key={msg.id} className={`flex items-center gap-2 group mb-4 ${isUser ? 'justify-start' : 'justify-end'}`}>
        {!isUser && (
          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 items-center px-2">
            <button onClick={() => handleCopy(msg.text)} title="Copy" className="p-1.5 text-gray-500 hover:text-white hover:bg-[#252525] rounded-full"><Copy size={14} /></button>
            <button onClick={() => handleForward(msg.text)} title="Forward" className="p-1.5 text-gray-500 hover:text-white hover:bg-[#252525] rounded-full"><Forward size={14} /></button>
            <button onClick={() => handleDeleteMessage(msg.id)} title="Delete" className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-[#252525] rounded-full"><Trash2 size={14} /></button>
          </div>
        )}

        <div className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm shadow-sm relative ${
          isUser ? 'bg-[#252525] text-gray-200 rounded-tl-none border border-gray-700' : 
          isBot ? 'bg-[#78be20]/20 border border-[#78be20]/50 text-white rounded-tr-none' :
          'bg-[#78be20] text-black rounded-tr-none shadow-lg shadow-[#78be20]/10'
        }`}>
          {isBot && (
            <div className="text-[10px] text-[#78be20] font-bold mb-1 uppercase flex items-center gap-1">
              <div className="w-4 h-4 bg-[#78be20] rounded-full flex items-center justify-center">
                <Bot size={10} className="text-black" />
              </div>
              AI Copilot
            </div>
          )}
          <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
          <div className={`flex items-center justify-end gap-1 mt-1`}>
            <span className={`text-[10px] ${isUser ? 'text-gray-500' : isBot ? 'text-gray-400' : 'text-black/60'}`}>
              {msg.timestamp}
            </span>
            {!isUser && !isBot && <CheckCircle2 size={10} className="text-black/60" />}
          </div>
        </div>

        {isUser && (
          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 items-center px-2">
            <button onClick={() => handleCopy(msg.text)} title="Copy" className="p-1.5 text-gray-500 hover:text-white hover:bg-[#252525] rounded-full"><Copy size={14} /></button>
            <button onClick={() => handleForward(msg.text)} title="Forward" className="p-1.5 text-gray-500 hover:text-white hover:bg-[#252525] rounded-full"><Forward size={14} /></button>
            <button onClick={() => handleDeleteMessage(msg.id)} title="Delete" className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-[#252525] rounded-full"><Trash2 size={14} /></button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex border-b border-woodex-600 mb-6 space-x-1 overflow-x-auto custom-scrollbar">
        {[
          { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
          { id: 'contacts', label: 'Contacts', icon: Users },
          { id: 'messages', label: 'Inbox', icon: MessageSquare },
          { id: 'live-support', label: 'Live Support', icon: Headphones },
          { id: 'templates', label: 'Templates', icon: FileText },
          { id: 'automation', label: 'Automation', icon: Zap },
          { id: 'agents', label: 'Agents', icon: Users },
          { id: 'settings', label: 'Configuration', icon: Settings },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
              activeTab === tab.id 
                ? 'border-[#78be20] text-white bg-[#252525]' 
                : 'border-transparent text-gray-400 hover:text-white hover:bg-[#1E1E1E]'
            } rounded-t-lg`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-hidden">
        {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-y-auto h-full p-2">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-[#1E1E1E] p-6 rounded-xl border border-woodex-600">
                        <div className="flex justify-between items-start mb-4">
                            <div><div className="text-sm text-gray-400 font-medium">Total Conversations</div><div className="text-2xl font-bold text-white mt-1">1,284</div></div>
                            <div className="p-2 bg-[#78be20]/10 text-[#78be20] rounded-lg"><MessageSquare size={20} /></div>
                        </div>
                        <div className="text-xs text-green-400 flex items-center gap-1"><span className="text-green-400 font-bold">↑ 12%</span> from last week</div>
                    </div>
                    {/* ... other stats cards ... */}
                </div>
            </div>
        )}
        
        {activeTab === 'messages' && (
            <div className="h-full flex gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {/* Chat UI Logic from previous version maintained but with Green colors */}
                <div className="w-80 flex-shrink-0 bg-[#1E1E1E] rounded-xl border border-woodex-600 flex flex-col overflow-hidden">
                    <div className="p-4 border-b border-woodex-600 bg-[#1E1E1E]">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                            <input type="text" placeholder="Search chats..." className="w-full bg-[#252525] border border-woodex-600 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-300 focus:outline-none focus:border-[#78be20] transition-colors" />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                        {MOCK_CONVERSATIONS.map((chat) => (
                            <div key={chat.id} onClick={() => setActiveChat(chat)} className={`p-4 flex items-start gap-3 cursor-pointer hover:bg-[#252525] transition-colors border-b border-woodex-600 last:border-0 ${activeChat.id === chat.id ? 'bg-[#252525] border-l-2 border-l-[#78be20]' : ''}`}>
                                <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold">{chat.contactName.substring(0, 2)}</div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-center mb-1"><h4 className="text-sm font-medium text-white truncate">{chat.contactName}</h4><span className="text-xs text-gray-500">{chat.timestamp}</span></div>
                                    <p className="text-xs text-gray-400 truncate">{chat.lastMessage}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex-1 bg-[#1E1E1E] rounded-xl border border-woodex-600 flex flex-col overflow-hidden relative">
                    <div className="p-4 border-b border-woodex-600 flex justify-between items-center bg-[#1E1E1E] z-10 shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#78be20] flex items-center justify-center text-black font-bold">{activeChat.contactName.substring(0, 2)}</div>
                            <div>
                                <h3 className="text-sm font-semibold text-white flex items-center gap-2">{activeChat.contactName}</h3>
                                <p className="text-xs text-[#78be20] flex items-center gap-1"><span className="w-1.5 h-1.5 bg-[#78be20] rounded-full animate-pulse"></span> Online via WhatsApp</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 bg-[#121212] custom-scrollbar flex flex-col">
                        {activeChat.messages.map(renderMessage)}
                        <div ref={chatEndRef} />
                    </div>

                    <div className="p-4 bg-[#1E1E1E] border-t border-woodex-600 relative">
                        {isDrafting && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 bg-[#78be20] text-black text-xs px-4 py-2 rounded-full flex items-center gap-2 backdrop-blur-md animate-pulse shadow-xl z-20">
                                <Sparkles size={12} /> AI Copilot is thinking...
                            </div>
                        )}
                        <div className="flex items-center gap-3">
                            <button onClick={handleAIDraft} className="p-2 text-[#78be20] hover:bg-[#78be20]/10 rounded-full transition-colors tooltip" title="Generate AI Draft"><Sparkles size={20} /></button>
                            <div className="flex-1 relative group">
                                <input 
                                    type="text" 
                                    value={inputText} 
                                    onChange={(e) => setInputText(e.target.value)} 
                                    onKeyPress={(e) => e.key === 'Enter' && !isSending && handleSendMessage()} 
                                    placeholder="Type a message..." 
                                    disabled={isSending} 
                                    className="w-full bg-[#252525] border border-woodex-600 rounded-full pl-4 pr-10 py-2.5 text-sm text-white focus:outline-none focus:border-[#78be20] placeholder-gray-500" 
                                />
                                {isSending && <div className="absolute right-3 top-1/2 -translate-y-1/2"><Loader2 size={16} className="animate-spin text-[#78be20]" /></div>}
                            </div>
                            <button onClick={handleSendMessage} disabled={isSending || !inputText.trim()} className={`p-2.5 bg-[#78be20] hover:bg-[#68a61b] text-black rounded-full transition-colors shadow-lg flex items-center justify-center min-w-[40px] min-h-[40px] ${(isSending || !inputText.trim()) ? 'opacity-70 cursor-not-allowed' : ''}`}><Send size={18} /></button>
                        </div>
                    </div>
                </div>
            </div>
        )}
        
        {/* Placeholder for other tabs (implementation assumed from previous steps) */}
        {activeTab !== 'dashboard' && activeTab !== 'messages' && (
            <div className="flex items-center justify-center h-full text-gray-500">
                Tab Content: {activeTab}
            </div>
        )}
      </div>
    </div>
  );
};

export default WhatsAppCRM;
