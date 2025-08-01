import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { darcula } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function GeminiAI() {
  const [question, setQuestion] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isImageMode, setIsImageMode] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);
  const abortTypingRef = useRef(false);
  const chatEndRef = useRef(null);
  const chatTopRef = useRef(null);

  const scrollToBottom = () => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  const scrollToTop = () => chatTopRef.current?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    if (!loading) scrollToBottom();
  }, [chat, loading]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setImageFile(file);
  };

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result.replace(/^data:.+;base64,/, ''));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const parseAndRenderText = (text) => {
    const codeRegex = /```([\s\S]*?)```/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = codeRegex.exec(text)) !== null) {
      const index = match.index;
      const code = match[1];

      if (index > lastIndex) {
        parts.push({ type: 'text', content: text.slice(lastIndex, index) });
      }

      parts.push({ type: 'code', content: code });
      lastIndex = codeRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push({ type: 'text', content: text.slice(lastIndex) });
    }

    return parts.map((part, i) =>
      part.type === 'code' ? (
        <SyntaxHighlighter key={i} language="javascript" style={darcula} wrapLongLines>
          {part.content.trim()}
        </SyntaxHighlighter>
      ) : (
        <p key={i} className="text-gray-800 whitespace-pre-wrap">{part.content}</p>
      )
    );
  };

  const typeWriterEffect = async (text, callback) => {
    let displayedText = '';
    for (let i = 0; i < text.length; i++) {
      if (abortTypingRef.current) {
        callback('⛔ Generation stopped.');
        return;
      }
      displayedText += text[i];
      callback(displayedText);
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  };

  const stopGenerating = () => {
    abortTypingRef.current = true;
    setLoading(false);
  };

  const geminiai = async () => {
    try {
      setLoading(true);
      abortTypingRef.current = false;
      scrollToTop();

      const promptText = question;
      setChat((prev) => [...prev, { type: 'user', text: promptText }]);
      setQuestion('');
      setGeneratedImage(null); // reset image
      setChat((prev) => [...prev, { type: 'ai', text: '' }]);

      const handleResponse = async (text) => {
        let currentText = '';
        await typeWriterEffect(text, (val) => {
          currentText = val;
          setChat((prev) => [...prev.slice(0, -1), { type: 'ai', text: currentText }]);
        });
        setLoading(false);
      };

      // Image generation mode
      if (isImageMode) {
        const res = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent?key=AIzaSyBMBmIUqt8FRnWsa0vavEkYsexD0awwAEE`,
          {
            contents: [{ parts: [{ text: `Generate an image for this prompt: ${promptText}` }] }],
          }
        );

        // NOTE: Gemini does not directly return image base64. This is mock/demo.
        const fakeImageURL = `https://via.placeholder.com/500x300.png?text=Image+for:+${encodeURIComponent(
          promptText
        )}`;
        setGeneratedImage(fakeImageURL);
        setChat((prev) => [...prev.slice(0, -1), { type: 'ai', text: `🖼️ Here's an image for: ${promptText}` }]);
        setLoading(false);
        return;
      }

      const payload = imageFile
        ? {
            contents: [
              {
                parts: [
                  { text: 'Extract text from this image:' },
                  {
                    inlineData: {
                      mimeType: imageFile.type,
                      data: await toBase64(imageFile),
                    },
                  },
                ],
              },
            ],
          }
        : {
            contents: [{ parts: [{ text: promptText }] }],
          };

      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBMBmIUqt8FRnWsa0vavEkYsexD0awwAEE`,
        payload
      );

      const result = response.data.candidates[0].content.parts[0].text;
      await handleResponse(result);
    } catch (error) {
      console.error('❌ Error:', error);
      setChat((prev) => [...prev.slice(0, -1), { type: 'ai', text: 'Error generating answer. Please try again.' }]);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl bg-white shadow-md rounded-lg p-6 space-y-6">
        <h1 className="text-3xl font-bold text-center text-indigo-700">🤖 Chat Bot AI with Gemini</h1>

        <div ref={chatTopRef} />
        <div className="h-96 overflow-y-auto space-y-4 p-2 border rounded-md bg-gray-50">
          {chat.map((msg, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg shadow-sm text-sm ${
                msg.type === 'user'
                  ? 'bg-indigo-100 text-indigo-900 text-right'
                  : 'bg-gray-200 text-gray-800 text-left'
              }`}
            >
              {parseAndRenderText(msg.text)}
            </div>
          ))}
          {generatedImage && (
            <div className="bg-gray-200 p-3 rounded-md text-center">
              <img src={generatedImage} alt="Generated" className="w-full rounded-md" />
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows="3"
          placeholder="Ask a question..."
          className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-700"
        />

        <div className="flex justify-between items-center">
          <label className="text-sm text-gray-700">
            <input
              type="checkbox"
              checked={isImageMode}
              onChange={(e) => setIsImageMode(e.target.checked)}
              className="mr-2"
            />
            Generate Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div className="text-center space-x-3">
          <button
            onClick={geminiai}
            className="bg-amber-400 hover:bg-amber-500 text-white font-semibold py-2 px-6 rounded-md shadow transition duration-200 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? (
              <span className="flex justify-center items-center space-x-2">
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                  <path
                    className="opacity-75"
                    fill="white"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a10 10 0 00-10 10h4z"
                  />
                </svg>
                <span>Generating...</span>
              </span>
            ) : (
              'Generate Answer'
            )}
          </button>

          {loading && (
            <button
              onClick={stopGenerating}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-md shadow"
            >
              Stop Generating
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
