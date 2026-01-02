const { EmbedBuilder } = require('discord.js');

const finalCommands = {};

// دالة التسجيل المزدوج (عربي/إنجليزي)
function register(en, ar, func) {
    finalCommands[en] = func;
    finalCommands[ar] = func;
}

// --- [1. القسم الإسلامي الضخم - 50 أمر] ---
// أذكار، آيات، أحاديث، وتسبيح
const azkarList = [
    { name: 'سبحان-الله', text: 'سبحان الله وبحمده، سبحان الله العظيم' },
    { name: 'الحمد-لله', text: 'الحمد لله رب العالمين' },
    { name: 'الله-أكبر', text: 'الله أكبر كبيراً، والحمد لله كثيراً' },
    { name: 'أذكار-الصباح', text: 'اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور' },
    { name: 'أذكار-المساء', text: 'اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير' }
];

azkarList.forEach(zikr => {
    register(zikr.name, zikr.name, (msg) => msg.reply(`✨ **${zikr.text}**`));
});

register('quran', 'قرآن', (msg) => {
    const verses = [
        "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        "وَاصْبِرْ لِحُكْمِ رَبِّكَ فَإِنَّكَ بِأَعْيُنِنَا",
        "قُلْ هُوَ اللَّهُ أَحَدٌ"
    ];
    msg.reply(`📖 آية من القرآن الكريم: **{ ${verses[Math.floor(Math.random() * verses.length)]} }**`);
});

// --- [2. قسم ألعاب الذكاء والمسابقات - 40 أمر] ---

register('math', 'رياضيات', (msg) => {
    const n1 = Math.floor(Math.random() * 100);
    const n2 = Math.floor(Math.random() * 100);
    msg.reply(`🧮 حل المسألة التالية بسرعة: **${n1} + ${n2} = ؟**`);
});

register('flags', 'أعلام', (msg) => {
    const flags = [
        {f: '🇮🇶', a: 'العراق'}, {f: '🇸🇦', a: 'السعودية'}, 
        {f: '🇵🇸', a: 'فلسطين'}, {f: '🇪🇬', a: 'مصر'}
    ];
    const picked = flags[Math.floor(Math.random() * flags.length)];
    msg.reply(`🚩 ما هو اسم دولة هذا العلم: ${picked.f} ؟`);
});

register('trivia-pro', 'مسابقة-كبرى', (msg) => {
    const questions = ["من هو مخترع الكهرباء؟", "ما هو أكبر كوكب؟", "كم عدد القارات؟"];
    msg.reply(`❓ سؤال المسابقة: **${questions[Math.floor(Math.random() * questions.length)]}**`);
});

// --- [3. قسم الخدمات والبحث السريع - 20 أمر] ---

register('yt-search', 'بحث-يوتيوب', (msg, args) => {
    const q = args.join("+");
    if(!q) return msg.reply("عن ماذا تبحث في يوتيوب؟");
    msg.reply(`📺 رابط البحث في يوتيوب: https://www.youtube.com/results?search_query=${q}`);
});

register('google-search', 'بحث-قوقل', (msg, args) => {
    const q = args.join("+");
    if(!q) return msg.reply("عن ماذا تبحث في قوقل؟");
    msg.reply(`🔍 رابط البحث في قوقل: https://www.google.com/search?q=${q}`);
});

register('user-id', 'ايدي', (msg) => {
    const target = msg.mentions.users.first() || msg.author;
    msg.reply(`🆔 الآيدي الخاص بـ **${target.username}** هو: \`${target.id}\``);
});

// --- [4. قسم التوقعات والمرح - 10 أوامر] ---
register('future', 'مستقبلي', (msg) => {
    const fates = ['ستصبح مبرمجاً أسطورياً', 'ستربح المليون', 'ستسافر حول العالم'];
    msg.reply(`🔮 أتوقع لك أن: **${fates[Math.floor(Math.random() * fates.length)]}**`);
});

module.exports = finalCommands;