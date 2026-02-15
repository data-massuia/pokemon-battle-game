function BattleLog({ messages }) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 h-32 overflow-y-auto">
      {messages.length === 0 ? (
        <p className="text-slate-500 text-sm text-center">
          Choose a move to attack!
        </p>
      ) : (
        <div className="space-y-1">
          {messages.map((msg, index) => (
            <p key={index} className="text-sm text-slate-300">
              {msg}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default BattleLog;
