import { useState } from 'react';
import { Chatbot} from 'supersimpledev';
import LoadingImage from '../assets/loading-spinner.gif';
import './ChatInput.css'
        
        export function ChatInput({chatMessages, setChatMessages}){
          const[inputText, setInputText]= useState('')
          function saveInputText(event){
            setInputText(event.target.value)

          }

          async function sendMessage(){
            setInputText('');

            const newChatMessage=[...chatMessages,
            {
              message: inputText,
              sender: 'user',
              id: crypto.randomUUID()
           }]
          setChatMessages([
            ...newChatMessage,
            // This creates a temporary Loading... message.
            // Because we don't save this message in newChatMessages,
            // it will be remove later, when we add the response.
            {
              message: <img src={LoadingImage} className="loading-spinner" />,
              sender: 'robot',
              id: crypto.randomUUID()
            }
          ]);

           const response= await Chatbot.getResponseAsync(inputText);
            setChatMessages([
            ...newChatMessage,
            {
              message: response,
              sender: 'robot',
              id: crypto.randomUUID()
           }
           ]);

          }
            return(
                <div className="chat-input-container">
                    <input placeholder="Send a message to ChatBot" size="30 "
                    onChange={saveInputText}
                    value={inputText}
                    className="chat-input"
                    />
                  <button onClick={sendMessage}
                  className="send-button"
                  >
                    Send
                  </button>
                </div>
            )
        }