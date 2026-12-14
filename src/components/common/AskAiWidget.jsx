import { useState } from 'react';

function AskAiWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;

    console.log(trimmed);
    setMessage('');
  };

  return (
    <>
      {isOpen ? (
        <div
          role="dialog"
          aria-label="Founder Code Assistant"
          className="fixed top-5 right-5 bottom-10 z-50 flex w-[calc(100vw-2.5rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Founder Code Assistant
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Ask me about our services
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="cursor-pointer rounded-md p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            >
              <svg
                className="h-4.5 w-4.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#065279] text-white">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
                </svg>
              </div>

              <div className="rounded-2xl border border-slate-200/70 bg-slate-50 px-4 py-3">
                <p className="text-[10.5px] font-bold tracking-wider text-emerald-600 uppercase">
                  FOUNDER CODE
                </p>
                <p className="mt-1 text-sm text-slate-800">
                  Hi there! How can I help you today?
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Input Bar */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2.5 border-t border-slate-100 bg-white px-4 py-3"
          >
            <a
              href="tel:+917705015444"
              aria-label="Call Founder Code"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#065279] transition hover:bg-slate-200"
            >
              <span className="text-lg leading-none" aria-hidden="true">
                ☎
              </span>
            </a>

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="h-10 flex-1 rounded-xl bg-slate-100 px-4 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />

            <button
              type="submit"
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#065279] text-white transition hover:bg-[#054261]"
            >
              <svg
                className="h-4.5 w-4.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 19.5v-15m0 0-6.75 6.75M12 4.5l6.75 6.75"
                />
              </svg>
            </button>
          </form>
        </div>
      ) : null}

      {/* Floating Ask AI Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Ask AI"
        aria-expanded={isOpen}
        className="fixed right-5 bottom-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
      >
        <svg
          className="h-4.5 w-4.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z"
          />
        </svg>
        Ask AI
      </button>
    </>
  );
}

export default AskAiWidget;
