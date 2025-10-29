import React, { useState, useEffect, useRef } from 'react';
import MessageBubble from '../support/MessageBubble';

// --- Helper UI Components ---
const Card: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`glass-card border-none shadow-xl ${className}`}>{children}</div>
);
const CardHeader: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`p-4 border-b border-gray-200 ${className}`}>{children}</div>
);
const CardTitle: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <h3 className={`font-bold text-gray-800 ${className}`}>{children}</h3>
);
const CardContent: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <div className={`p-0 ${className}`}>{children}</div>
);
const Button: React.FC<{ children: React.ReactNode; className?: string; size?: string; onClick: () => void; disabled?: boolean; }> = ({ children, className, size, onClick, disabled }) => (
  <button onClick={onClick} disabled={disabled} className={`inline-flex items-center justify-center rounded-lg font-semibold transition-colors disabled:opacity-50 ${size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2'} bg-blue-600 text-white hover:bg-blue-700 ${className}`}>{children}</button>
);
const Badge: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => (
  <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${className}`}>{children}</span>
);

// --- Icon Components ---
const Icon: React.FC<{d: string; className?: string;}> = ({ d, className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d={d}></path>
    </svg>
);
const MessageSquare: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />;
const Plus: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 5v14m-7-7h14" />;
const Send: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />;
const Bot: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M16 8.9V7a4 4 0 00-4-4H7a4 4 0 00-4 4v2.9M12 18h.01M8 12h.01M16 12h.01M21 12c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8c1.45 0 2.8.39 4 .98" />;
const Sparkles: React.FC<{className?: string}> = ({className}) => <Icon className={className} d="M12 3L9.9 7.8 5 9.9 9.9 12 12 16.8 14.1 12 19 9.9 14.1 7.8 12 3z" />;

const initialConversations = [
    { id: 1, title: 'سوال در مورد گیفت کارت', last_message: 'حتما، بفرمایید سوالتون رو.', status: 'open', last_message_time: '10:32' },
    { id: 2, title: 'مشکل در فعال‌سازی eSIM', last_message: 'ممنون، مشکلم حل شد.', status: 'resolved', last_message_time: 'دیروز' },
];

const SupportPage = () => {
    const [conversations, setConversations] = useState(initialConversations);
    const [activeConversationId, setActiveConversationId] = useState<number | null>(1);
    const [messages, setMessages] = useState([
        { id: 1, text: 'سلام! چطور میتونم کمکتون کنم؟', sender: 'support' as 'support', time: '10:30' },
        { id: 2, text: 'سلام، من در مورد خرید گیفت کارت سوال داشتم.', sender: 'user' as 'user', time: '10:31' },
        { id: 3, text: 'حتما، بفرمایید سوالتون رو.', sender: 'support' as 'support', time: '10:32' },
    ]);
    const [newMessage, setNewMessage] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = () => {
        if (!newMessage.trim()) return;

        const userMessage = {
            id: messages.length + 1,
            text: newMessage,
            sender: 'user' as 'user',
            time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, userMessage]);
        setNewMessage("");

        // Simulate AI response
        setTimeout(() => {
            const aiResponse = {
                id: messages.length + 2,
                text: `ممنون از پیام شما. در حال بررسی درخواست شما در مورد "${newMessage}" هستیم. لطفا چند لحظه صبر کنید.`,
                sender: 'support' as 'support',
                time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, aiResponse]);
        }, 1500);
    };

    const createNewChat = () => {
        const newId = conversations.length + 2;
        const newConv = {
            id: newId,
            title: `گفتگو جدید ${newId}`,
            last_message: "سلام! چطور میتونم کمکتون کنم؟",
            status: 'open',
            last_message_time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
        }
        setConversations(prev => [newConv, ...prev]);
        setActiveConversationId(newId);
        setMessages([{ id: 1, text: 'سلام! چطور میتونم کمکتون کنم؟', sender: 'support' as 'support', time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) }]);
    }
  
  return (
    <div className="space-y-8">
        <div>
            <h1 className="text-4xl font-bold mb-2 gradient-text">پشتیبانی</h1>
            <p className="text-gray-600">چت آنلاین با تیم پشتیبانی</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2"><MessageSquare />گفتگوها</CardTitle>
                <Button size="sm" onClick={createNewChat}><Plus className="w-4 h-4 ml-1" />جدید</Button>
              </CardHeader>
              <CardContent>
                {conversations.map(conv => (
                    <div key={conv.id} onClick={() => setActiveConversationId(conv.id)} className={`p-4 cursor-pointer hover:bg-blue-50 transition-colors border-r-4 ${activeConversationId === conv.id ? 'bg-blue-50 border-blue-500' : 'border-transparent'}`}>
                        <div className="flex justify-between items-start mb-1">
                            <h4 className="font-medium text-gray-800 text-sm">{conv.title}</h4>
                            <Badge className={conv.status === 'open' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}>{conv.status === 'open' ? 'باز' : 'حل شده'}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 truncate mb-1">{conv.last_message}</p>
                        <p className="text-xs text-gray-400 text-left">{conv.last_message_time}</p>
                    </div>
                ))}
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 h-[70vh] flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-lg">پشتیبانی دیاکو پی</p>
                    <p className="text-xs text-gray-500 font-normal flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> آنلاین
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>

              {!activeConversationId ? (
                 <div className="flex-1 flex items-center justify-center p-6 text-center">
                    <div>
                        <Sparkles className="w-16 h-16 mx-auto mb-4 text-blue-400" />
                        <h3 className="text-xl font-bold text-gray-700 mb-2">به پشتیبانی خوش آمدید</h3>
                        <p className="text-gray-500">یک گفتگو را انتخاب کنید یا یک چت جدید شروع کنید.</p>
                    </div>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-white/30">
                    {messages.map((msg) => <MessageBubble key={msg.id} text={msg.text} sender={msg.sender} time={msg.time} />)}
                    <div ref={messagesEndRef} />
                  </div>

                  <div className="border-t p-4 bg-white/50">
                    <div className="flex gap-2">
                      <input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="پیام خود را بنویسید..."
                        className="flex-1 w-full bg-gray-100 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </Card>
        </div>
    </div>
  );
};

export default SupportPage;