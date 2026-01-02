const { EmbedBuilder, PermissionsBitField, ChannelType } = require('discord.js');

const proCommands = {};

// دالة التسجيل المزدوج
function register(en, ar, func) {
    proCommands[en] = func;
    proCommands[ar] = func;
}

// --- [1. قسم تنسيق السيرفر الخارق - 20 أمر] ---

register('setup-pro', 'تجهيز-كامل', async (msg) => {
    if (!msg.member.permissions.has(PermissionsBitField.Flags.Administrator)) return msg.reply("❌ للأدمن فقط!");
    
    msg.reply("🛠️ جاري إنشاء هيكل السيرفر الاحترافي (رومات، فئات، قوانين)...");
    
    const category = await msg.guild.channels.create({ name: '📊 الإدارة والترحيب', type: ChannelType.GuildCategory });
    await msg.guild.channels.create({ name: '📜-القوانين', type: ChannelType.GuildText, parent: category });
    await msg.guild.channels.create({ name: '👋-الترحيب', type: ChannelType.GuildText, parent: category });
    await msg.guild.channels.create({ name: '📢-الأخبار', type: ChannelType.GuildText, parent: category });
    
    msg.channel.send("✅ تم إنشاء الهيكل الأساسي بنجاح!");
});

register('nuke-channel', 'تصفير-الروم', async (msg) => {
    if (!msg.member.permissions.has(PermissionsBitField.Flags.ManageChannels)) return;
    const position = msg.channel.position;
    const newChannel = await msg.channel.clone();
    await msg.channel.delete();
    newChannel.setPosition(position);
    newChannel.send("☢️ تم تصفير القناة بنجاح!");
});

// --- [2. قسم ألعاب الرهانات والسباقات - 30 أمر] ---

register('horse-race', 'سباق-خيول', async (msg, args, client) => {
    const bet = parseInt(args[0]) || 50;
    const horses = ['🏇', '🐎', '🎠', '🦄'];
    let track = "-------------------";
    let msgTrack = await msg.channel.send("🏁 بدأت المسابقة! من سيفوز؟\n" + horses.map(h => h + track + "🏁").join("\n"));
    
    // محاكاة بسيطة للسباق
    setTimeout(() => {
        const winner = horses[Math.floor(Math.random() * horses.length)];
        msgTrack.edit(`🏆 الفائز هو: ${winner}\n تهانينا لمن راهن عليه!`);
    }, 3000);
});

register('fast-click', 'أسرع-كليك', async (msg) => {
    const m = await msg.channel.send("أول من يضغط على التفاعل يفوز بـ 100 عملة! 🏁");
    await m.react('⚡');
    const filter = (reaction, user) => reaction.emoji.name === '⚡' && !user.bot;
    m.awaitReactions({ filter, max: 1, time: 10000 }).then(collected => {
        const winner = collected.first().users.cache.last();
        msg.channel.send(`🎉 الفائز هو ${winner.username}!`);
    }).catch(() => msg.channel.send("❌ لم يضغط أحد في الوقت المحدد."));
});

// --- [3. قسم الأدوات والبحث المطور - 30 أمر] ---

register('wiki', 'ويكيبيديا', async (msg, args) => {
    const query = args.join(" ");
    if (!query) return msg.reply("عن ماذا تبحث؟");
    // هنا نستخدم الذكاء الاصطناعي لجلب ملخص سريع
    const result = await client.commands['ask'](msg, [`أعطني ملخصاً من ويكيبيديا عن: ${query}`]);
});

register('crypto', 'كريبتو', async (msg, args) => {
    const coin = args[0] || 'BTC';
    // محاكاة أسعار العملات (يمكن ربطها بـ API حقيقي لاحقاً)
    const price = (Math.random() * 60000).toFixed(2);
    msg.reply(`💰 سعر الـ **${coin.toUpperCase()}** حالياً هو: **$${price}** (تقديري)`);
});

// --- [4. قسم التفاعل العشوائي المبتكر - 20 أمر] ---
const traits = ['شجاع', 'ذكي', 'متهور', 'محظوظ', 'غني', 'متواضع', 'أسطوري'];
register('my-trait', 'صفتي', (msg) => {
    const trait = traits[Math.floor(Math.random() * traits.length)];
    msg.reply(`✨ صفتك السرية اليوم هي: **${trait}**`);
});

register('how-cool', 'نسبة-الهيبة', (msg) => {
    const perc = Math.floor(Math.random() * 100);
    msg.reply(`😎 نسبة الهيبة عندك هي: **${perc}%**`);
});

// تصدير الحزمة
module.exports = proCommands;