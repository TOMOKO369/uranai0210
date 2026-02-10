import { useState } from 'react';

export default function PraiseSection() {
    const [checkedItems, setCheckedItems] = useState([]);
    const [praiseMessage, setPraiseMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Pre-defined list based on user request + extras
    const checklist = [
        "今日起きれた",
        "子供が生きてる",
        "顔を洗った",
        "ご飯を食べた",
        "誰かに挨拶した",
        "外の空気を吸った",
        "ゴミを捨てた",
        "スマホを見た",
        "お風呂に入った",
        "歯を磨いた"
    ];

    const handleCheck = (item) => {
        setCheckedItems(prev =>
            prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
        );
    };

    const getPraise = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8000/api/praise', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ items: checkedItems }),
            });
            const data = await response.json();
            setPraiseMessage(data.message);
        } catch (error) {
            console.error("Error fetching praise:", error);
            setPraiseMessage("褒めるサーバーがダウンしちゃったけど、あなたは最高だよ！");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20 mt-8">
            <h2 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
                今日のえらいチェック
            </h2>
            <p className="text-center text-gray-300 mb-6 text-sm">できたことをチェックして、自分を褒めよう！</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {checklist.map((item) => (
                    <label key={item} className="flex items-center space-x-3 cursor-pointer group p-2 hover:bg-white/5 rounded-lg transition-colors">
                        <div className="relative">
                            <input
                                type="checkbox"
                                className="peer sr-only"
                                checked={checkedItems.includes(item)}
                                onChange={() => handleCheck(item)}
                            />
                            <div className="w-5 h-5 border-2 border-purple-400 rounded peer-checked:bg-purple-500 peer-checked:border-purple-500 transition-all"></div>
                            <svg className="absolute w-3 h-3 text-white left-1 top-1 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" viewBox="0 0 12 12" fill="none">
                                <path d="M2.5 6L4.5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <span className="text-gray-200 group-hover:text-white transition-colors select-none">{item}</span>
                    </label>
                ))}
            </div>

            <div className="text-center">
                <button
                    onClick={getPraise}
                    disabled={loading}
                    className="bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {loading ? "褒め言葉を準備中..." : "褒めてもらう！"}
                </button>
            </div>

            {praiseMessage && (
                <div className="mt-8 p-6 bg-gradient-to-br from-indigo-900/80 to-purple-900/80 rounded-xl border border-purple-500/30 animate-fade-in text-center">
                    <p className="text-lg text-purple-100 whitespace-pre-line leading-relaxed font-serif italic">
                        {praiseMessage}
                    </p>
                </div>
            )}
        </div>
    );
}
