import React from 'react';

interface MessageBubbleProps {
  text: string;
  sender: 'user' | 'support';
  time: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ text, sender, time }) => {
  const isUser = sender === 'user';
  
  return (
    <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs md:max-w-md p-4 rounded-2xl ${
        isUser 
          ? 'bg-blue-600 text-white rounded-br-none' 
          : 'bg-gray-200 text-gray-800 rounded-bl-none'
      }`}>
        <p>{text}</p>
      </div>
      <span className="text-xs text-gray-400">{time}</span>
    </div>
  );
};

export default MessageBubble;
