import './App.css'
import { useEffect, useState } from 'react'
import { GoogleGenAI } from "@google/genai";

function App() {

  const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY,
  });

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [showQuestion, setShowQuestion] = useState('');
  const [openSidebar, setOpenSidebar] = useState(false);

  const [showAllQuestions, setShowAllQuestions] = useState(() => {
    const savedQuestions = localStorage.getItem('showAllQuestions');
    return savedQuestions ? JSON.parse(savedQuestions) : [];
  });

  const [showAllpreviousAns, setShowAllpreviousAns] = useState(() => {
    const savedAnswers = localStorage.getItem('showAllpreviousAns');
    return savedAnswers ? JSON.parse(savedAnswers) : [];
  });

  // CHAT HISTORY
  const [chatHistory, setChatHistory] = useState(() => {
    const savedChats = localStorage.getItem('chatHistory');
    return savedChats ? JSON.parse(savedChats) : [];
  });

  // SAVE QUESTIONS
  useEffect(() => {
    localStorage.setItem(
      'showAllQuestions',
      JSON.stringify(showAllQuestions)
    );
  }, [showAllQuestions]);

  // SAVE ANSWERS
  useEffect(() => {
    localStorage.setItem(
      'showAllpreviousAns',
      JSON.stringify(showAllpreviousAns)
    );
  }, [showAllpreviousAns]);

  // SAVE CHAT HISTORY
  useEffect(() => {
    localStorage.setItem(
      'chatHistory',
      JSON.stringify(chatHistory)
    );
  }, [chatHistory]);

  async function main() {

    if (!question.trim()) return;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents:
        "Answer the following question in maximum two lines: " + question,
    });

    setAnswer(response.text);
    setShowQuestion(question);

    // LEFT SIDEBAR
    setShowAllQuestions((prev) => [
      question,
      ...prev,
    ]);

    setShowAllpreviousAns((prev) => [
      response.text,
      ...prev,
    ]);

    // CHAT SECTION
    setChatHistory((prev) => [
      {
        question: question,
        answer: response.text,
      },
      ...prev,
    ]);

    setQuestion('');
  }
return (
  <div className="h-screen bg-[#070A12] text-white overflow-hidden flex">

    {/* MOBILE OVERLAY */}
    {openSidebar && (
      <div
        onClick={() => setOpenSidebar(false)}
        className="fixed inset-0 bg-black/60 z-30 lg:hidden"
      ></div>
    )}

    {/* SIDEBAR */}
    <aside
      className={`
        fixed lg:static z-40 top-0 left-0 h-full w-80 bg-[#0F172A]
        border-r border-white/10 p-5 flex flex-col transition-transform duration-300
        ${openSidebar ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
    >
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center font-bold shadow-lg">
            Z
          </div>
          <div>
            <h1 className="text-xl font-bold">Zorex AI</h1>
            <p className="text-xs text-zinc-400">AI Search Assistant</p>
          </div>
        </div>

        <button
          onClick={() => setOpenSidebar(false)}
          className="lg:hidden text-zinc-400 text-2xl"
        >
          ×
        </button>
      </div>

      <div className="text-xs uppercase tracking-[4px] text-zinc-400 mb-4">
        Recent Searches
      </div>

      <div className="space-y-3 overflow-y-auto pr-1">
        {showAllQuestions.map((element, index) => (
          <div
            key={index}
            title={element}
            className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl px-4 py-3 cursor-pointer transition"
          >
            <p className="text-sm text-zinc-300 leading-relaxed break-words">
              {element.length > 65 ? element.slice(0, 65) + "......" : element}
            </p>
          </div>
        ))}
      </div>
    </aside>

    {/* MAIN */}
    <main className="flex-1 h-screen flex flex-col overflow-hidden">

      {/* HEADER */}
      <header className="shrink-0 px-4 md:px-8 py-4 border-b border-white/10 bg-[#070A12]/95 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">

          <button
            onClick={() => setOpenSidebar(true)}
            className="lg:hidden w-11 h-11 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-xl"
          >
            ☰
          </button>

          <div className="flex-1">
            <h2 className="text-xl md:text-3xl font-bold">
              Zorex AI Assistant
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm mt-1">
              Fast answers. Clean conversations. Smarter search.
            </p>
          </div>

          <div className="hidden sm:flex px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
            Online
          </div>
        </div>
      </header>

      {/* CHAT AREA */}
      <section className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
        <div className="max-w-5xl mx-auto space-y-8 pb-4">

          {chatHistory.length === 0 ? (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 rounded-[32px] bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 border border-white/10 flex items-center justify-center text-5xl mb-6 shadow-2xl">
                ✨
              </div>

              <h3 className="text-3xl md:text-5xl font-bold mb-4">
                Ask Zorex anything
              </h3>

              <p className="text-zinc-400 max-w-md">
                Your modern AI workspace for quick answers.
              </p>
            </div>
          ) : (
            chatHistory.map((chat, index) => (
              <div key={index} className="space-y-5">

                {/* QUESTION RIGHT */}
                <div className="flex justify-end">
                  <div className="max-w-[90%] md:max-w-[70%] bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-3xl rounded-tr-md px-5 py-4 shadow-xl">
                    <div className="text-[10px] uppercase tracking-[3px] text-blue-100/70 mb-2">
                      Question
                    </div>
                    <p className="text-sm md:text-lg leading-relaxed break-words">
                      {chat.question}
                    </p>
                  </div>
                </div>

                {/* ANSWER LEFT */}
                <div className="flex justify-start">
                  <div className="max-w-[90%] md:max-w-[70%] bg-[#111827] border border-white/10 rounded-3xl rounded-tl-md px-5 py-4 shadow-xl">
                    <div className="text-[10px] uppercase tracking-[3px] text-purple-400 mb-2">
                      Answer
                    </div>
                    <p className="text-sm md:text-lg text-zinc-300 leading-relaxed break-words">
                      {chat.answer}
                    </p>
                  </div>
                </div>

              </div>
            ))
          )}

        </div>
      </section>

      {/* INPUT BAR */}
      <footer className="shrink-0 px-4 md:px-8 py-4 border-t border-white/10 bg-[#070A12]/95 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#111827] border border-white/10 rounded-3xl p-2 flex items-center gap-2 shadow-2xl">

            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  main();
                }
              }}
              className="flex-1 bg-transparent outline-none px-4 py-4 text-white placeholder:text-zinc-500 text-sm md:text-base min-w-0"
              placeholder="Message Zorex AI..."
            />

            <button
              className="px-5 md:px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:scale-[1.02] active:scale-[0.98] transition text-white font-semibold rounded-2xl cursor-pointer"
              onClick={main}
            >
              Search
            </button>

          </div>
        </div>
      </footer>

    </main>
  </div>
)
}

export default App