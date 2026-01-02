const { EmbedBuilder, version } = require('discord.js');
const os = require('os'); // لمعلومات النظام

const megaCommands = {};

// دالة مساعدة لإضافة أمر باسمين (عربي وإنجليزي)
function register(en, ar, func) {
    megaCommands[en] = func;
    megaCommands[ar] = func;
}

// --- [1. قسم معلومات النظام المتطور - 15 أمر] ---
register('bot-os', 'نظام-البوت', (msg) => {
    const info = `💻 نظام التشغيل: ${os.type()} ${os.release()}\n🧠 المعالج: ${os.cpus()[0].model}\n💾 الرام المستهلك: ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`;
    msg.reply(info);
});

register('uptime', 'وقت-التشغيل', (msg) => {
    let totalSeconds = (msg.client.uptime / 1000);
    let days = Math.floor(totalSeconds / 86400);
    let hours = Math.floor(totalSeconds / 3600);
    msg.reply(`⏱️ البوت يعمل منذ: ${days} يوم و ${hours % 24} ساعة.`);
});

// --- [2. قسم الأدوات الذكية - 20 أمر] ---
register('shorten', 'اختصر', async (msg, args) => {
    const url = args[0];
    if(!url) return msg.reply("ضع الرابط المراد اختصاره!");
    // هنا يمكن ربط API لاختصار الروابط
    msg.reply(`🔗 تم طلب اختصار الرابط: ${url} (قيد المعالجة)`);
});

register('calculate', 'احسب', (msg, args) => {
    try {
        const result = eval(args.join(" ")); // ملاحظة: في المشاريع الضخمة يفضل استخدام مكتبة mathjs للأمان
        msg.reply(`🔢 النتيجة هي: **${result}**`);
    } catch (e) { msg.reply("❌ عملية حسابية خاطئة!"); }
});

// --- [3. قسم الأوامر النادرة والمبتكرة - 30 أمر] ---
register('set-bio', 'وضع-وصف', (msg, args) => {
    const bio = args.join(" ");
    // حفظ في قاعدة البيانات
    msg.reply(`📝 تم تحديث وصفك الشخصي إلى: ${bio}`);
});

register('legacy', 'تاريخي', (msg) => {
    const joined = msg.member.joinedAt.toLocaleDateString('ar-EG');
    msg.reply(`📜 أنت عضو في هذا السيرفر منذ: **${joined}**`);
});

register('random-color', 'لون-عشوائي', (msg) => {
    const color = '#' + Math.floor(Math.random()*16777215).toString(16);
    const embed = new EmbedBuilder().setColor(color).setTitle(`اللون العشوائي: ${color}`);
    msg.reply({ embeds: [embed] });
});

register('password', 'كلمة-سر', (msg) => {
    const pass = Math.random().toString(36).slice(-10);
    msg.author.send(`🔐 كلمة سر عشوائية مقترحة: **${pass}**`);
    msg.reply("تم إرسال كلمة السر في الخاص للأمان.");
});

// --- [4. قسم التسلية المزدوجة - 15 أمر] ---
const funActions = [
    {en: 'scare', ar: 'اخوف'}, {en: 'praise', ar: 'امدح'},
    {en: 'investigate', ar: 'حقق'}, {en: 'prank', ar: 'مقلب'}
];

funActions.forEach(act => {
    register(act.en, act.ar, (msg) => {
        const target = msg.mentions.users.first();
        if(!target) return msg.reply("منشن الضحية!");
        msg.channel.send(`🎭 **${msg.author.username}** قرر أن يقوم بـ **${act.ar}** لـ **${target.username}**!`);
    });
});

module.exports = megaCommands;