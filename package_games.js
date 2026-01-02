const games = {};

// --- [قسم الألعاب: 80 أمر] ---
const simpleGames = ['roll', 'dice', 'coinflip', 'luck', 'rate', 'love', 'iq', 'death', 'job', 'ship'];

simpleGames.forEach(game => {
    games[game] = (message) => {
        const rand = Math.floor(Math.random() * 100) + 1;
        if (game === 'iq') message.reply(`🧠 نسبة ذكائك هي: **${rand}%**`);
        if (game === 'love') message.reply(`❤️ نسبة الحب بينكما: **${rand}%**`);
        if (game === 'roll') message.reply(`🎲 النتيجة هي: **${Math.floor(Math.random()*6)+1}**`);
    };
});

// ألعاب متطورة
games['xo'] = (message) => message.reply("🎮 بدأت لعبة XO! (هنا تضع منطق اللعبة البرمجي)");
games['trivia'] = (message) => {
    const questions = [{q: "ما هي عاصمة العراق؟", a: "بغداد"}];
    const q = questions[0];
    message.reply(`❓ سؤال: ${q.q}`);
};

module.exports = games;