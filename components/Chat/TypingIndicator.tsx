export default function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-4">
      <div className="w-8 h-8 rounded-full bg-teal-600/40 flex items-center justify-center text-sm flex-shrink-0">
        🫂
      </div>
      <div className="bg-[#2d6a6a]/60 border border-teal-500/20 rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex gap-1 items-center h-5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-teal-300/70 inline-block"
              style={{
                animation: 'bounceDot 1.4s infinite ease-in-out',
                animationDelay: `${i * 0.16}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
