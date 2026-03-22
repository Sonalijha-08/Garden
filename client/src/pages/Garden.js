import React, { useState, useEffect } from "react";
import axios from "axios";
import GardenScene from "../components/Gardenscene";

function GardenPage() {
  const [memories, setMemories] = useState([]);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    fetchMemories();
  }, []);

  const fetchMemories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/memories");
      setMemories(res.data);
    } catch (error) {
      console.error("Failed to fetch memories:", error);
    }
  };

  const addMemory = async () => {
    if (!title || !description || !category) return;
    setIsAdding(true);
    try {
      await axios.post("http://localhost:5000/api/memories/add", { title, description, category });
      await fetchMemories();
      setTitle(""); setDescription(""); setCategory("");
    } catch (error) {
      console.error("Failed to add memory:", error);
    } finally {
      setIsAdding(false);
    }
  };

  const getPlant = (cat) => ({
    Travel: "🌴", Family: "🌳", Achievement: "🌸", Friends: "🌿", Self: "🌻"
  }[cat] || "🌱");

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* NAVBAR */}
      <div className="bg-gradient-to-r from-emerald-700 via-green-600 to-teal-600 text-white p-5 flex items-center justify-between shadow-2xl">
        <div className="text-2xl font-black tracking-tight flex items-center gap-2">
          <span className="text-3xl">🌿</span> Memory Garden
        </div>
        <div className="text-sm opacity-80">{memories.length} memories growing</div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 p-6 max-w-7xl mx-auto">
        {/* FORM */}
        <div className="lg:w-80 shrink-0 bg-white/80 backdrop-blur-sm p-7 shadow-2xl rounded-3xl border border-green-100">
          <h2 className="text-2xl font-black mb-6 text-gray-800 flex items-center gap-2">
            <span>🌱</span> Plant a Memory
          </h2>

          <div className="space-y-4">
            <input
              className="border-2 border-green-100 p-3.5 w-full rounded-xl focus:ring-4 focus:ring-green-100 focus:border-green-400 transition-all text-sm font-medium outline-none"
              placeholder="Memory title *"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
            <textarea
              className="border-2 border-green-100 p-3.5 w-full rounded-xl h-28 focus:ring-4 focus:ring-green-100 focus:border-green-400 transition-all resize-none text-sm outline-none"
              placeholder="Describe this precious moment..."
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
            <select
              className="border-2 border-green-100 p-3.5 w-full rounded-xl focus:ring-4 focus:ring-green-100 focus:border-green-400 transition-all text-sm font-medium outline-none"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option value="">🌿 Choose plant type</option>
              <option value="Travel">🌴 Travel Adventures</option>
              <option value="Family">🌳 Family Moments</option>
              <option value="Achievement">🌸 Achievements</option>
              <option value="Friends">🌿 Friendships</option>
              <option value="Self">🌻 Personal Growth</option>
            </select>

            <button
              className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-4 rounded-2xl w-full font-bold text-sm hover:from-emerald-600 hover:to-green-700 active:scale-95 transition-all duration-150 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={addMemory}
              disabled={!title || !description || !category || isAdding}
            >
              {isAdding ? "🌱 Planting..." : "🌱 Plant This Memory"}
            </button>
          </div>

          {/* Memory list */}
          {memories.length > 0 && (
            <div className="mt-6 pt-6 border-t border-green-100">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Your Memories</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {memories.map(m => (
                  <button
                    key={m._id}
                    onClick={() => setSelectedMemory(m)}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-green-50 transition-all flex items-center gap-2.5 group"
                  >
                    <span className="text-xl">{getPlant(m.category)}</span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-gray-800 truncate">{m.title}</div>
                      <div className="text-xs text-green-600">{m.category}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 3D GARDEN */}
        <div className="flex-1 min-w-0">
          <h2 className="text-3xl font-black mb-4 text-gray-800">
            Your Growing Garden <span className="text-2xl">🌍</span>
          </h2>
<GardenScene
            memories={memories}
            selectedMemory={selectedMemory}
            onSelectMemory={setSelectedMemory}
          />
        </div>
      </div>

      {/* MEMORY POPUP */}
      {selectedMemory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-8 z-50">
          <div className="bg-white/97 backdrop-blur-xl p-10 rounded-3xl max-w-md w-full shadow-3xl border-4 border-white/50">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="text-5xl">{getPlant(selectedMemory.category)}</div>
                <div>
                  <h2 className="text-2xl font-black text-gray-900">{selectedMemory.title}</h2>
                  <span className="mt-1 inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wide">
                    {selectedMemory.category}
                  </span>
                </div>
              </div>
              <button
                className="text-2xl font-bold text-gray-400 hover:text-gray-700 transition-colors w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100"
                onClick={() => setSelectedMemory(null)}
              >×</button>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">{selectedMemory.description}</p>
            <div className="pt-4 border-t border-gray-100 text-xs text-gray-400">
📅 Planted {new Date(selectedMemory.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GardenPage;