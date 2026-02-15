// Type colors — mapping Pokemon types to Tailwind-friendly colors
const typeColors = {
  normal: "bg-gray-400",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  grass: "bg-green-500",
  electric: "bg-yellow-400",
  ice: "bg-cyan-300",
  fighting: "bg-red-700",
  poison: "bg-purple-500",
  ground: "bg-amber-600",
  flying: "bg-indigo-300",
  psychic: "bg-pink-500",
  bug: "bg-lime-500",
  rock: "bg-amber-800",
  ghost: "bg-purple-700",
  dragon: "bg-indigo-600",
  dark: "bg-gray-700",
  steel: "bg-gray-400",
  fairy: "bg-pink-300",
};

function PokemonCard({ pokemon, currentHp, maxHp, isPlayer }) {
  const hpPercent = Math.max(0, (currentHp / maxHp) * 100);

  // Health bar color changes as HP drops
  let hpColor = "bg-emerald-500";
  if (hpPercent < 25) hpColor = "bg-red-500";
  else if (hpPercent < 50) hpColor = "bg-yellow-500";

  return (
    <div className={`flex flex-col items-center ${isPlayer ? "" : "opacity-90"}`}>
      {/* Pokemon sprite */}
      <img
        src={pokemon.sprite}
        alt={pokemon.name}
        className={`w-36 h-36 object-contain drop-shadow-lg ${
          isPlayer ? "" : "scale-x-[-1]"
        }`}
      />

      {/* Name and types */}
      <h3 className="text-lg font-bold capitalize mt-2">{pokemon.name}</h3>
      <div className="flex gap-1 mt-1">
        {pokemon.types.map((type) => (
          <span
            key={type}
            className={`${typeColors[type] || "bg-gray-500"} text-white text-xs px-2 py-0.5 rounded-full capitalize`}
          >
            {type}
          </span>
        ))}
      </div>

      {/* Health bar */}
      <div className="w-full mt-3">
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>HP</span>
          <span>{currentHp} / {maxHp}</span>
        </div>
        <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full ${hpColor} rounded-full transition-all duration-500`}
            style={{ width: `${hpPercent}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mt-3 text-center w-full">
        <div>
          <p className="text-xs text-slate-500">ATK</p>
          <p className="text-sm font-bold text-orange-400">{pokemon.stats.attack}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">DEF</p>
          <p className="text-sm font-bold text-blue-400">{pokemon.stats.defense}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">SPD</p>
          <p className="text-sm font-bold text-green-400">{pokemon.stats.speed}</p>
        </div>
      </div>
    </div>
  );
}

export default PokemonCard;
