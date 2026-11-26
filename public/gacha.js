const prizes = [
    { emoji: '🪨', type: 'そこらへんの自然', name: 'よく見る石', mission: '道ばたで気になる石をひとつ見つけて、心の中で「本日の地質大臣」に任命する。持ち帰らなくてOK。' },
    { emoji: '🧦', type: '片方だけの相棒', name: '迷子のくつ下', mission: 'くつ下に今日の予定をひとつ相談する。返事がなくても、相談に乗ってくれた顔をしている。' },
    { emoji: '🥄', type: '台所の名脇役', name: '銀色のスプーン', mission: 'スプーンを窓辺に置き、宇宙船の操縦士として3秒だけ敬礼する。' },
    { emoji: '☁️', type: '空のふわふわ', name: 'ちぎれ雲', mission: '空を見上げて雲に勝手な名前をつける。「課長」でも「第七形態」でもよい。' },
    { emoji: '🪑', type: '無言の理解者', name: 'いつもの椅子', mission: '座る前に椅子へ「今日も頼むね」と言う。椅子の耐荷重は確認しておく。' },
    { emoji: '🍋', type: 'すっぱい希望', name: 'レモンの気配', mission: '黄色いものをひとつ探して、見つけたら「太陽の親戚だ」と小声で報告する。' },
    { emoji: '🧊', type: '冷静な四角', name: '氷ひとかけ', mission: '飲み物の氷が溶けるまで、壮大な冒険のエンディングを脳内上映する。' },
    { emoji: '🪞', type: 'もうひとりの自分', name: '鏡の中の会議', mission: '鏡の自分に今日の議題をひとつ発表し、拍手一回で閉会する。' },
    { emoji: '📎', type: '小さなまとめ役', name: 'クリップ一族', mission: '紙をひとつまとめて「本日のチーム編成完了」と宣言する。紙がなくても心の中で可。' },
    { emoji: '🪴', type: '緑の先輩', name: '観葉植物の気配', mission: '植物を見かけたら、葉っぱの数を数えずに「今日もいい葉ですね」と心で伝える。' },
    { emoji: '🌙', type: '昼にもいる天体', name: '昼の月', mission: '月を見つけたら、見えなくなるまで目で追わずに「また夜に」と挨拶する。' },
    { emoji: '🍞', type: '朝の四角い味方', name: 'トーストの王', mission: 'パンを食べるなら、最初のひと口に「王よ」と心の中で呼びかける。' },
    { emoji: '🧃', type: '持ち運べる元気', name: 'パックジュース', mission: '飲み物をひと口飲んで、飲み物に今日の気温を実況してあげる。' },
    { emoji: '🐌', type: '急がない達人', name: '見えないカタツムリ', mission: '歩くときの最初の一歩だけ、カタツムリの速度を想像して踏み出す。' },
    { emoji: '🔑', type: '扉の相談役', name: '鍵の束', mission: '鍵を使うとき、心の中で「今日も開門ありがとう」と言う。鍵穴にはやさしく。' },
    { emoji: '🫧', type: 'つかめない夢', name: 'しゃぼん玉の記憶', mission: '手を洗うとき泡をひとつ見つけて、泡が旅立つ方向に心の中で手を振る。' },
    { emoji: '📦', type: '中身は可能性', name: '空き箱', mission: '箱を見つけたら、中に入っていそうな架空の生き物に名前をつける。' },
    { emoji: '🧠', type: '脳内の住人', name: '考えすぎる小人', mission: '頭の中で悩みが始まったら、その小人に小さなヘルメットをかぶせて休憩を命じる。' },
    { emoji: '🪐', type: '遠くのご近所', name: '土星の輪っか', mission: '丸いものをひとつ見つけて、土星の輪っかに見立てた架空ニュースを一文つくる。' },
    { emoji: '🦖', type: '太古の同僚', name: 'ちいさな恐竜', mission: '今日の「よくできたこと」を恐竜に報告する。恐竜はうなずいている設定。' },
    { emoji: '🧤', type: '冬の守護者', name: '片方の手袋', mission: '手袋を使うなら、左右にそれぞれ別の役職を与える。例：左が社長、右が経理。' },
    { emoji: '🛸', type: '未確認の予定', name: '空飛ぶ円盤', mission: '窓の外を一度見て、空に「地球の本日の見どころ」を心の中で案内する。' },
    { emoji: '🍄', type: '森の小さな建築', name: 'きのこの家', mission: 'きのこを見かけたら、その家の表札に書いてありそうな名字を考える。' },
    { emoji: '🧻', type: '暮らしの名脇役', name: 'トイレットペーパー', mission: '日用品をひとつ補充して、「文明を一段階維持した」と自分をねぎらう。' },
    { emoji: '🐟', type: '水中の哲学者', name: 'さかなの夢', mission: '水を飲むとき、魚が水を飲むのかどうかを3秒だけ真剣に考える。答えは出さなくてよい。' },
    { emoji: '🎈', type: 'ふくらむ期待', name: '見えない風船', mission: '息を吐くとき、今日の小さな疲れが風船になって空へ飛んでいく様子を想像する。' },
    { emoji: '🕰️', type: '時間の番人', name: '時計の針', mission: '次に時計を見るとき、針に「見張りご苦労」と心の中で声をかける。' },
    { emoji: '🥔', type: '大地のスター', name: 'じゃがいもの可能性', mission: '食べ物をひと口味わい、料理名を映画のタイトルっぽく脳内改題する。' },
    { emoji: '📮', type: 'まだ届かない手紙', name: '未来の郵便屋さん', mission: '未来の自分に一言だけメモを書く。「水を飲んで」でも立派な手紙。' },
    { emoji: '🦆', type: '歩く哲学', name: 'アヒルの行進', mission: '安全な場所で、アヒルの歩き方を足元だけで3歩まねしてみる。周囲に人がいたら脳内再生で。' },
    { emoji: '🌶️', type: '刺激の予感', name: '唐辛子の気合', mission: '何かを始める前に「辛くない、いける」と一度だけ唱える。辛いものを食べる必要はない。' },
    { emoji: '🧹', type: '空間のリセット係', name: 'ほうきの一振り', mission: '机の上をひと区画だけ整えて、そこを「本日の聖域」と呼ぶ。' },
    { emoji: '🧸', type: 'ふわふわの相談役', name: 'ぬいぐるみ議長', mission: 'ぬいぐるみがいたら、今日の小さな決断をひとつ相談して、最初に浮かんだ案を採用する。' },
    { emoji: '🧅', type: '層を重ねる存在', name: 'たまねぎの謎', mission: '何かを一枚だけ重ねる。服でも紙でもよい。「層を得た」と心の中でつぶやく。' },
    { emoji: '🧭', type: '方角の気分屋', name: '北を向くコンパス', mission: '地図を見ずに北がどちらか予想する。正解は調べなくていい。予想した時点で冒険。' },
    { emoji: '🪿', type: '堂々とした鳥', name: 'ガチョウの気迫', mission: '背筋を伸ばして10秒だけ、湖畔を支配する鳥の気持ちで過ごす。' },
    { emoji: '🍙', type: '手のひらサイズの宇宙', name: 'おにぎり銀河', mission: '三角形を見つけて、そこに住む架空の宇宙人の名前をつける。' },
    { emoji: '🛁', type: '水面のひらめき', name: 'お風呂の名案', mission: '今日ひとつだけ「まあ、なんとかなるか」と言ってみる。お風呂に入る必要はない。' },
    { emoji: '🪄', type: 'ありそうでない魔法', name: '魔法のしゃもじ', mission: 'しゃもじかスプーンを持ったら、見えないカレーに「おいしくなあれ」と魔法をかける。' },
    { emoji: '🦋', type: '気分を変える羽', name: '蝶の寄り道', mission: 'いつもの道で、視線だけ少し違う場所へ寄り道する。新しい発見がなくてもミッション達成。' },
    { emoji: '🪙', type: '小さな選択の番人', name: 'コインの表裏', mission: '迷ったら、コインを投げずに表と裏のどちらが出たら嬉しいか想像してみる。' },
    { emoji: '🌈', type: '雨あがりのうわさ', name: '七色の予感', mission: '色をひとつ選んで、今日その色を見つけるたびに心の中でポイントを加算する。' },
    { emoji: '🪼', type: 'ゆらゆらの達人', name: 'クラゲの休日', mission: '肩の力を一度抜いて、クラゲのように「今日は流れに任せる」と3秒だけ思う。' },
    { emoji: '🧃', type: '架空の新商品', name: '火星産メロンソーダ', mission: '飲み物をひとつ、宇宙船の燃料っぽい名前に改名する。例：「第3推進液」。' },
    { emoji: '🗿', type: '動かざる大先輩', name: 'モアイの横顔', mission: '顔を洗うか鏡を見るとき、3秒だけ石像のように威厳ある表情をしてみる。' },
    { emoji: '🦀', type: '横歩きの先駆者', name: 'カニの会議', mission: '進め方に迷ったら、紙に選択肢を二つ書いて並べる。カニ会議はそれで満場一致。' },
    { emoji: '🌱', type: '明日の芽', name: 'まだ芽の出ない種', mission: '小さなことをひとつ始めて、終わったら「発芽を確認」と心の中で記録する。' },
];

const rarities = [
    { label: 'N', name: 'ふつうの奇跡', stars: 1, weight: 48 },
    { label: 'R', name: 'ちょっとレア', stars: 3, weight: 30 },
    { label: 'SR', name: 'かなりレア', stars: 6, weight: 16 },
    { label: 'SSR', name: '伝説級', stars: 10, weight: 6 },
];

const fortuneGrades = ['末吉', '末吉', '小吉', '小吉', '中吉', '中吉', '吉', '吉', '大吉', '大吉'];
const fortunes = {
    '末吉': [
        '後半にじわじわ調子が出る。まずは水を一杯。',
        '休憩も立派な作戦。タイミングを逃さないで。',
    ],
    '小吉': [
        '小さな発見が、今日の主役になる予感。',
        '今日は「まあいいか」が幸運を連れてくる。',
    ],
    '中吉': [
        '急がず進めば、ちょうどいい場所に着きそう。',
        'ひとつ片づけると、頭の中にも風が通る。',
    ],
    '吉': [
        '人の話を聞くと、思いがけないヒントが見つかる日。',
        '完璧じゃなくて大丈夫。着手した時点で半分成功。',
        'いつものものを少し丁寧に扱うと気分が上向く。',
    ],
    '大吉': [
        'いつもより少しだけ、世界があなたの味方。',
        '予定外の寄り道に、いい景色が待っているかも。',
        'あなたの謎のひらめきが、意外と役に立つ日。',
    ],
};

const today = document.getElementById('today');
const date = new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
}).format(new Date());
today.textContent = date;

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function pickFortune(stars) {
    const grade = fortuneGrades[stars - 1];
    return `${grade}。${pickRandom(fortunes[grade])}`;
}

function pickRarity() {
    const total = rarities.reduce((sum, rarity) => sum + rarity.weight, 0);
    let roll = Math.random() * total;
    for (const rarity of rarities) {
        roll -= rarity.weight;
        if (roll < 0) return rarity;
    }
    return rarities[0];
}

const button = document.getElementById('drawButton');
const machine = document.getElementById('machine');
const machineArea = document.getElementById('machineArea');
const result = document.getElementById('result');
const windowLabel = document.getElementById('windowLabel');
const drawNote = document.getElementById('drawNote');
const revealOverlay = document.getElementById('revealOverlay');
const revealClose = document.getElementById('revealClose');
const prizeEmoji = document.getElementById('prizeEmoji');
let revealTimer;
let revealReturnFocus;

function setRevealContent(prize, rarity) {
    revealOverlay.dataset.rarity = rarity.label;
    document.getElementById('revealRarity').textContent = `${rarity.label} — ${rarity.name}`;
    document.getElementById('revealStarsFilled').textContent = '★'.repeat(rarity.stars);
    document.getElementById('revealStarsEmpty').textContent = '☆'.repeat(10 - rarity.stars);
    document.getElementById('revealStars').setAttribute('aria-label', `レア度 ${rarity.stars} / 10`);
    document.getElementById('revealEmoji').textContent = prize.emoji;
    document.getElementById('revealType').textContent = prize.type;
    document.getElementById('revealName').textContent = prize.name;
}

function openReveal({ autoDismiss = false, returnFocus = null } = {}) {
    window.clearTimeout(revealTimer);
    revealReturnFocus = returnFocus || document.activeElement;
    revealOverlay.hidden = false;
    revealOverlay.setAttribute('aria-hidden', 'false');
    revealOverlay.classList.remove('is-open', 'is-active', 'is-persistent');
    void revealOverlay.offsetWidth;
    revealOverlay.classList.add('is-open', autoDismiss ? 'is-active' : 'is-persistent');
    revealClose.focus();

    if (autoDismiss) {
        revealTimer = window.setTimeout(closeReveal, 2000);
    }
}

function closeReveal() {
    window.clearTimeout(revealTimer);
    revealOverlay.classList.remove('is-open', 'is-active', 'is-persistent');
    revealOverlay.hidden = true;
    revealOverlay.setAttribute('aria-hidden', 'true');
    button.disabled = false;

    if (revealReturnFocus) {
        revealReturnFocus.focus();
        revealReturnFocus = null;
    }
}

prizeEmoji.addEventListener('click', () => {
    if (!result.hidden) openReveal({ returnFocus: prizeEmoji });
});

revealClose.addEventListener('click', closeReveal);

document.addEventListener('keydown', (event) => {
    if (revealOverlay.hidden) return;
    if (event.key === 'Escape') closeReveal();
    if (event.key === 'Tab') {
        event.preventDefault();
        revealClose.focus();
    }
});

button.addEventListener('click', () => {
    if (button.disabled) return;
    button.disabled = true;
    machine.classList.remove('spinning', 'revealing');
    machineArea.classList.remove('spinning');
    void machine.offsetWidth;
    machine.classList.add('spinning');
    machineArea.classList.add('spinning');
    button.querySelector('.button-icon').textContent = '⟳';
    button.querySelector('span:nth-child(2)').textContent = '抽選中…';
    windowLabel.textContent = 'ガラガラ…';
    drawNote.textContent = '運命のカプセルを選んでいます';
    result.classList.remove('is-revealing');

    window.setTimeout(() => {
        const prize = pickRandom(prizes);
        const rarity = pickRarity();

        document.querySelector('.capsule-face').textContent = prize.emoji;
        prizeEmoji.textContent = prize.emoji;
        prizeEmoji.setAttribute('aria-label', `${prize.name}の登場演出を見る`);
        document.getElementById('prizeType').textContent = prize.type;
        document.getElementById('prizeName').textContent = prize.name;
        document.getElementById('fortune').textContent = pickFortune(rarity.stars);
        document.getElementById('mission').textContent = prize.mission;

        const badge = document.getElementById('rarityBadge');
        badge.dataset.rarity = rarity.label;
        badge.setAttribute('aria-label', `レア度 ${rarity.stars} / 10：${rarity.label}、${rarity.name}`);
        document.getElementById('ratingFilled').textContent = '★'.repeat(rarity.stars);
        document.getElementById('ratingEmpty').textContent = '☆'.repeat(10 - rarity.stars);
        document.getElementById('rarityText').textContent = `${rarity.label} — ${rarity.name}`;

        result.hidden = false;
        result.dataset.rarity = rarity.label;
        void result.offsetWidth;
        result.classList.add('is-revealing');
        machineArea.classList.remove('spinning');
        machine.classList.remove('spinning');
        machine.classList.add('revealing');
        setRevealContent(prize, rarity);
        openReveal({ autoDismiss: true });
        windowLabel.textContent = 'カプセルが到着！';
        button.querySelector('.button-icon').textContent = '↻';
        button.querySelector('span:nth-child(2)').textContent = 'もう一度まわす';
        drawNote.textContent = '運命は何度でも変わる。気が済むまでどうぞ。';
        window.setTimeout(() => machine.classList.remove('revealing'), 500);
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 1550);
});
