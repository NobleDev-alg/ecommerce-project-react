import { ChatMessage } from "./ChatMessage";
import { useAutoscroll } from "./AutoScroll";
import './Messages.css'

export function ChatMessages({ chatMessages }) {
  const chatMessagesRef = useAutoscroll([chatMessages]);
  return (
    <div className="messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            time={chatMessage.time}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
}