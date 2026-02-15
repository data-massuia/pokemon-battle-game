import { useState, useEffect } from "react";
import { fetchBattlePair } from "./api/pokeapi";
import PokemonCard from "./components/PokemonCard";
import MoveButtons from "./components/MoveButtons";
import BattleLog from "./components/BattleLog";

function App() {
  // ---- STATE ----
  const [player, setPlayer] = useState(null);
  const [enemy, setEnemy] = useState(null);
  const [playerHp, setPlayerHp] = useState(0);
  const [enemyHp, setEnemyHp] = useState(0);
  const [log, setLog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [battleOver, setBattleOver] = useState(false);
  const [playerTurn, setPlayerTurn] = useState(true);

  // ---- LOAD POKEMON ON MOUNT ----
  useEffect(() => {
    loadBattle();
  }, []);

  async function loadBattle() {
    setLoading(true);
    setError(null);

    try {
      // fetch two random Pokemon from the API
      const { pokemon1, pokemon2 } = await fetchBattlePair();

      setPlayer(pokemon1);
      setEnemy(pokemon2);
      setPlayerHp(pokemon1.stats.hp);
      setEnemyHp(pokemon2.stats.hp);
      setLog([]);
      setBattleOver(false);
      setPlayerTurn(true);
      setLoading(false);
    } catch (err) {
      // If the API call fails, show an error message
      setError("Failed to load Pokemon. Check your internet and try again.");
      setLoading(false);
    }
  }

  // ---- DAMAGE CALCULATION ----
  // Simplified Pokemon damage formula using real stats
  function calculateDamage(attacker, defender, move) {
    const baseDamage = ((2 * 10 / 5 + 2) * move.power * (attacker.stats.attack / defender.stats.defense)) / 50 + 2;
    // Add randomness (85-100% of calculated damage)
    const randomFactor = (Math.random() * 0.15 + 0.85);
    return Math.max(1, Math.floor(baseDamage * randomFactor));
  }

  // ---- PLAYER ATTACK ----
  function handlePlayerMove(move) {
    if (!playerTurn || battleOver) return;

    const damage = calculateDamage(player, enemy, move);
    const newEnemyHp = Math.max(0, enemyHp - damage);

    setEnemyHp(newEnemyHp);
    setLog((prev) => [
      ...prev,
      `Your ${player.name} used ${move.name}! Dealt ${damage} damage.`,
    ]);

    // Check if enemy fainted
    if (newEnemyHp <= 0) {
      setLog((prev) => [...prev, `Enemy ${enemy.name} fainted! You win!`]);
      setBattleOver(true);
      return;
    }

    // Enemy's turn after a short delay
    setPlayerTurn(false);
    setTimeout(() => enemyAttack(newEnemyHp), 1000);
  }

  // ---- ENEMY ATTACK (AI) ----
  function enemyAttack() {
    // AI picks a random move
    const move = enemy.moves[Math.floor(Math.random() * enemy.moves.length)];
    const damage = calculateDamage(enemy, player, move);
    const newPlayerHp = Math.max(0, playerHp - damage);

    setPlayerHp(newPlayerHp);
    setLog((prev) => [
      ...prev,
      `Enemy ${enemy.name} used ${move.name}! Dealt ${damage} damage.`,
    ]);

    // Check if player fainted
    if (newPlayerHp <= 0) {
      setLog((prev) => [...prev, `Your ${player.name} fainted! You lose!`]);
      setBattleOver(true);
      return;
    }

    setPlayerTurn(true);
  }

  // ---- LOADING STATE ----
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-200 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce">⚡</div>
          <p className="text-xl text-slate-400">Loading Pokemon...</p>
        </div>
      </div>
    );
  }

  // ---- ERROR STATE ----
  if (error) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-200 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-red-400 mb-4">{error}</p>
          <button
            onClick={loadBattle}
            className="px-6 py-3 border-2 border-amber-500 text-amber-400 rounded-lg font-bold
                       hover:bg-amber-500 hover:text-slate-900 transition-all cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // ---- RENDER ----
  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-amber-400 to-red-500 bg-clip-text text-transparent">
          Pokemon Battle
        </h1>

        {/* Battle field — two Pokemon side by side */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4">
            <p className="text-xs text-emerald-400 uppercase tracking-widest mb-2 text-center">Your Pokemon</p>
            <PokemonCard
              pokemon={player}
              currentHp={playerHp}
              maxHp={player.stats.hp}
              isPlayer={true}
            />
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-4">
            <p className="text-xs text-red-400 uppercase tracking-widest mb-2 text-center">Enemy</p>
            <PokemonCard
              pokemon={enemy}
              currentHp={enemyHp}
              maxHp={enemy.stats.hp}
              isPlayer={false}
            />
          </div>
        </div>

        {/* Battle log */}
        <div className="mb-4">
          <BattleLog messages={log} />
        </div>

        {/* Move buttons or game over */}
        {battleOver ? (
          <div className="text-center">
            <p className="text-2xl font-bold mb-4">
              {enemyHp <= 0 ? (
                <span className="text-emerald-400">Victory!</span>
              ) : (
                <span className="text-red-400">Defeat!</span>
              )}
            </p>
            <button
              onClick={loadBattle}
              className="px-8 py-3 border-2 border-amber-500 text-amber-400 rounded-lg font-bold
                         hover:bg-amber-500 hover:text-slate-900 transition-all cursor-pointer"
            >
              New Battle
            </button>
          </div>
        ) : (
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-2 text-center">
              {playerTurn ? "Choose your move" : "Enemy is attacking..."}
            </p>
            <MoveButtons
              moves={player.moves}
              onMove={handlePlayerMove}
              disabled={!playerTurn}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
