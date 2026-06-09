import { useState} from 'react'
import { ChatInput } from './components/ChatInput';
import  ChatMessages  from './components/ChatMessages';
import './App.css'

 function App() {

      // updater function 
      // const chatMessages = array[0];
      // const setChatMessages = array[1];
      // Array destructuring of the above 2 line in one line 
      // or another way short way of those 2 lines
      // const[chatMessages, setChatMessages] = array
      const [chatMessages, setChatMessages] = useState([{
        message: "hello chatbot",
        sender: "user",
        id: "id1"
      }, {
        message: "Hello! How can I help you?",
        sender: "robot",
        id: "id2"
      }, {
        message: "Can you get me todays date?",
        sender: "user",
        id: "id3"
      }, {
        message: "Today is september 27",
        sender: "robot",
        id: "id4"
      }]);

      return (
        <div className="app-container">
          <ChatMessages
            chatMessages={chatMessages}
          />
          <ChatInput
            chatMessages={chatMessages}
            setChatMessages={setChatMessages}
          />
        </div>
      );
    }

export default App
