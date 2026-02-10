import { useState } from 'react';

const ZodiacIcon = ({ rank }) => {
    // Simple rank badge
    const colors = {
        1: "bg-yellow-400 text-yellow-900",
        2: "bg-gray-300 text-gray-800",
        3: "bg-amber-700 text-amber-100",
        default: "bg-slate-700 text-slate-300"
    };
    const bgClass = colors[rank] || colors.default;

    return (
        <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${bgClass} shadow-md`}>
            {rank}
        </div>
    );
};

export default function RankingList({ rankings }) {
    const [expandedId, setExpandedId] = useState(null);

    const toggleExpand = (slug) => {
        setExpandedId(expandedId === slug ? null : slug);
    };

    if (!rankings || rankings.length === 0) return null;

    return (
        <div className="space-y-4">
            {rankings.map((item) => (
                <div
                    key={item.slug}
                    onClick={() => toggleExpand(item.slug)}
                    className={`
            relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer border border-white/5
            ${item.rank === 1 ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/30 shadow-yellow-500/10 shadow-lg' : 'bg-white/5 hover:bg-white/10'}
            ${expandedId === item.slug ? 'ring-2 ring-purple-500/50 scale-[1.02]' : ''}
          `}
                >
                    {/* Main Row */}
                    <div className="flex items-center p-4">
                        <div className="mr-4 text-2xl">
                            <ZodiacIcon rank={item.rank} />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-baseline justify-between">
                                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                    {item.name}
                                    <span className="text-xs font-normal text-gray-400">({item.date_range})</span>
                                </h3>
                            </div>
                        </div>
                        <div className="text-gray-400 text-sm">
                            {expandedId === item.slug ? '▲' : '▼'}
                        </div>
                    </div>

                    {/* Expanded Detail */}
                    <div
                        className={`
              overflow-hidden transition-all duration-500 ease-in-out
              ${expandedId === item.slug ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
            `}
                    >
                        <div className="p-4 pt-0 border-t border-white/5 bg-black/20">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                <div className="col-span-full bg-white/5 p-3 rounded-lg">
                                    <span className="text-xs text-purple-300 uppercase tracking-wider block mb-1">Today's Quote</span>
                                    <p className="text-white italic">"{item.quote}"</p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-300">
                                        👜
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400">ラッキーアイテム</p>
                                        <p className="font-semibold text-blue-100">{item.lucky_item}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-300">
                                        🎨
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400">ラッキーカラー</p>
                                        <p className="font-semibold text-pink-100">{item.lucky_color}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-300">
                                        📍
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400">ラッキースポット</p>
                                        <p className="font-semibold text-green-100">{item.lucky_spot}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
