from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import random
import datetime
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Constellation Data
ZODIACS = [
    {"name": "おひつじ座", "date_range": "3/21 - 4/19", "slug": "aries"},
    {"name": "おうし座", "date_range": "4/20 - 5/20", "slug": "taurus"},
    {"name": "ふたご座", "date_range": "5/21 - 6/21", "slug": "gemini"},
    {"name": "かに座", "date_range": "6/22 - 7/22", "slug": "cancer"},
    {"name": "しし座", "date_range": "7/23 - 8/22", "slug": "leo"},
    {"name": "おとめ座", "date_range": "8/23 - 9/22", "slug": "virgo"},
    {"name": "てんびん座", "date_range": "9/23 - 10/23", "slug": "libra"},
    {"name": "さそり座", "date_range": "10/24 - 11/22", "slug": "scorpio"},
    {"name": "いて座", "date_range": "11/23 - 12/21", "slug": "sagittarius"},
    {"name": "やぎ座", "date_range": "12/22 - 1/19", "slug": "capricorn"},
    {"name": "みずがめ座", "date_range": "1/20 - 2/18", "slug": "aquarius"},
    {"name": "うお座", "date_range": "2/19 - 3/20", "slug": "pisces"},
]

LUCKY_ITEMS = ["ハンカチ", "腕時計", "スニーカー", "本", "観葉植物", "香水", "メガネ", "帽子", "マグカップ", "手帳", "イヤホン", "お菓子"]
LUCKY_COLORS = ["レッド", "ブルー", "グリーン", "イエロー", "ピンク", "オレンジ", "ホワイト", "ブラック", "パープル", "ゴールド", "シルバー", "ベージュ"]
LUCKY_SPOTS = ["カフェ", "公園", "書店", "美術館", "映画館", "海辺", "山", "デパート", "駅", "図書館", "カラオケ", "ジム"]
QUOTES = [
    "今日は新しいことに挑戦するチャンス！",
    "笑顔が幸運を呼び込みます。",
    "焦らずマイペースに進めばOK。",
    "周りの人への感謝を忘れずに。",
    "直感を信じて行動してみよう。",
    "少しの休憩が大きな成果を生みます。",
    "自分を信じれば道は開けます。",
    "小さな幸せを見逃さないで。",
    "今日は自分にご褒美をあげよう。",
    "困ったときは誰かに相談してみて。",
    "過去の失敗は未来の糧になります。",
    "深呼吸して、リラックスしよう。"
]

class PraiseRequest(BaseModel):
    items: List[str]

@app.get("/api/fortune")
def get_fortune():
    today = datetime.date.today().isoformat()
    # Seed random with today's date so strictly "daily" update
    # Use a string sum of date characters for seed
    seed_val = sum(ord(c) for c in today)
    rng = random.Random(seed_val)
    
    # Shuffle lists for today's assignment
    shuffled_zodiacs = list(ZODIACS)
    rng.shuffle(shuffled_zodiacs)
    
    rankings = []
    
    # Assign attributes
    # We assign luck based on shuffled order (index 0 is rank 1)
    for index, zodiac in enumerate(shuffled_zodiacs):
        rank = index + 1
        
        # Determine items based on zodiac + date seed to ensure they are fixed for the day for that zodiac
        # We need a secondary seed based on zodiac name + date to pick specific items
        z_seed = seed_val + sum(ord(c) for c in zodiac["slug"])
        z_rng = random.Random(z_seed)
        
        lucky_item = z_rng.choice(LUCKY_ITEMS)
        lucky_color = z_rng.choice(LUCKY_COLORS)
        lucky_spot = z_rng.choice(LUCKY_SPOTS)
        quote = z_rng.choice(QUOTES)
        
        rankings.append({
            "rank": rank,
            **zodiac,
            "lucky_item": lucky_item,
            "lucky_color": lucky_color,
            "lucky_spot": lucky_spot,
            "quote": quote
        })
        
    # Sort by rank just to be safe, though shuffling zodiacks effectively did this
    rankings.sort(key=lambda x: x["rank"])
    
    return {"date": today, "rankings": rankings}

@app.get("/api/zodiacs")
def get_zodiacs():
    return ZODIACS

@app.post("/api/praise")
def praise_user(request: PraiseRequest):
    checked_count = len(request.items)
    
    if checked_count == 0:
        return {"message": "今日も一日生きててえらい！何もできなくても、そこにいるだけで100点満点です。"}
    
    praise_msg = "素晴らしい！\n"
    if "今日起きれた" in request.items:
        praise_msg += "朝起きるなんて偉業です！一日が始まっただけで勝利！\n"
    if "子供が生きてる" in request.items:
        praise_msg += "お子さんが元気なのが何よりの平和！最高の守護神ですね。\n"
        
    # Generic praise based on count
    if checked_count >= 5:
        praise_msg += f"なんと{checked_count}個も！スーパーハードワーカーですね！自分をたっぷり甘やかしてください！"
    elif checked_count >= 3:
        praise_msg += f"{checked_count}個も達成！充実した一日でしたね。ゆっくり休んでください。"
    else:
        praise_msg += "できたことに目を向けるのが素敵です。明日もきっと良い日になりますよ！"
        
    return {"message": praise_msg}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
