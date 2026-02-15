function MoveButtons({ moves, onMove, disabled }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {moves.map((move, index) => (
        <button
          key={index}
          onClick={() => onMove(move)}
          disabled={disabled}
          className="px-4 py-3 bg-slate-700 border-2 border-slate-600 rounded-xl
                     text-left hover:border-amber-500 hover:bg-slate-600
                     disabled:opacity-40 disabled:cursor-not-allowed
                     transition-all duration-200 cursor-pointer"
        >
          <span className="capitalize font-semibold text-sm">{move.name}</span>
          <span className="text-xs text-slate-400 ml-2">PWR {move.power}</span>
        </button>
      ))}
    </div>
  );
}

export default MoveButtons;
