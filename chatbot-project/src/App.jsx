import { useState,useEffect } from "react";

import { Chatbot } from "supersimpledev";
import { ChatInput } from "./Components/ChatInput";
import { ChatMessages } from "./Components/ChatMessages";

import "./App.css";

function App() {
  const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || []);
  
  useEffect(() => {
    Chatbot.addResponses({
      'hey' : "hey, how're you doing?"
    });
  },[]);

  useEffect(() => {
     localStorage.setItem('messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  return (
    <div className="app-container">
      <p className="chat-welcome-message">
        {chatMessages.length === 0 &&
          "Welcome to the chatbot project send a message using the textbox below."}
      </p>
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
