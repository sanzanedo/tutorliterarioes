import React, { useState, useEffect } from 'react';
import ChatInterface from './components/ChatInterface';
import WritingEditor from './components/WritingEditor';
import { sendMessageToGemini } from './services/geminiService';
import { Message, Role } from './types';
import { generatePDF } from './utils/pdfUtils';
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Function to process messages. 
  // isFromEditor: true implies it's a student text needing correction.
  const processMessage = async (text: string, isFromEditor: boolean = false) => {
      const userMsg: Message = {
        id: uuidv4(),
        role: Role.USER,
        text: text,
        timestamp: new Date()
      };
  
      setMessages(prev => [...prev, userMsg]);
      setIsLoading(true);
      
      // If message came from editor, clear the input to simulate "sending" the page
      // unless it's very short, but generally we clear for the feeling of submission.
      if (isFromEditor) {
          setInputText("");
      }
  
      try {
        let apiPrompt = text;
        
        // Inject specific instruction for text analysis if coming from Editor
        if (isFromEditor) {
            apiPrompt = `[MODO CORRECCIÓN] El alumno ha enviado el siguiente texto desde su Cuaderno de Trabajo. Por favor, actúa como corrector riguroso y analiza Gramática, Léxico y Cohesión según tus instrucciones:\n\n${text}`;
        }

        const responseText = await sendMessageToGemini(apiPrompt);
        
        const botMsg: Message = {
          id: uuidv4(),
          role: Role.MODEL,
          text: responseText,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMsg]);
      } catch (error) {
        const errorMsg: Message = {
          id: uuidv4(),
          role: Role.MODEL,
          text: "Lo siento, ha ocurrido un error al procesar tu solicitud. Por favor, verifica tu conexión o inténtalo de nuevo.",
          timestamp: new Date()
        };
        setMessages(prev => [...prev, errorMsg]);
      } finally {
        setIsLoading(false);
      }
  }

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;
    await processMessage(inputText, true);
  };

  const handleSuggestionClick = async (text: string) => {
    await processMessage(text, false);
  };

  const handleGeneratePdfRequest = async () => {
     setIsLoading(true);
     const requestText = "Genera el PDF final";
     
     const userMsg: Message = {
        id: uuidv4(),
        role: Role.USER,
        text: requestText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, userMsg]);

     try {
        const responseText = await sendMessageToGemini(requestText);
        
        const botMsg: Message = {
            id: uuidv4(),
            role: Role.MODEL,
            text: responseText,
            timestamp: new Date(),
            isPdfContent: true
        };
        setMessages(prev => [...prev, botMsg]);

        generatePDF(responseText);

     } catch (error) {
        console.error(error);
     } finally {
        setIsLoading(false);
     }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-stone-100">
      {/* Left Panel: Writing Area */}
      <div className="w-full md:w-3/5 lg:w-2/3 h-full z-0">
        <WritingEditor 
          value={inputText} 
          onChange={setInputText} 
          onSubmit={handleSendMessage}
          isLoading={isLoading}
        />
      </div>

      {/* Right Panel: Chat/Tutor Area */}
      <div className="hidden md:block md:w-2/5 lg:w-1/3 h-full z-10 shadow-xl">
        <ChatInterface 
          messages={messages} 
          isLoading={isLoading} 
          onGeneratePdf={handleGeneratePdfRequest}
          onSuggestionClick={handleSuggestionClick}
        />
      </div>
    </div>
  );
}

export default App;