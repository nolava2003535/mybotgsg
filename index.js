const { Client, GatewayIntentBits, EmbedBuilder, Collection } = require('discord.js');
const Database = require('better-sqlite3');

// 1. إعداد البوت بصلاحيات كاملة
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessageReactions
    ]
});

// 2. إعداد قاعدة البيانات
client.db = new Database('database.db');
client.db.prepare(`CREATE TABLE IF NOT EXISTS users (
    user_id TEXT PRIMARY KEY, 
    balance INTEGER DEFAULT 1000, 
    xp INTEGER DEFAULT 0, 
    level INTEGER DEFAULT 1, 
    warns INTEGER DEFAULT 0
)`).run();

// 3. تحميل ودمج الحزم (Packages)
// تأكد أن جميع هذه الملفات موجودة في نفس مجلد index.js
const allCommands = {
    ...require('./package1.js'),    // اقتصاد وتفاعل
    ...require('./package_core.js'), // إدارة وذكاء اصطناعي
    ...require('./package_mega.js'), // أوامر مبتكرة ونظام
    ...require('./package_pro.js'),  // تنسيق سيرفر ورهانات
    ...require('./package_final.js') // سنضيفها في الخطوة القادمة
};

const prefix = "!";

// 4. نظام التشغيل الذكي
client.on('messageCreate', async (message) => {
    if (message.author.bot || !message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    // --- [ أمر المساعدة المطور ] ---
    if (commandName === 'help' || commandName === 'مساعدة') {
        const totalCommands = Object.keys(allCommands).length;
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('📚 دليل أوامر البوت العملاق')
            .setDescription(`لديك حالياً **${totalCommands}** أمراً مفعلًا في البوت.`)
            .addFields(
                { name: '🤖 أوامر الذكاء الاصطناعي', value: '`ask`, `translate`...', inline: true },
                { name: '💰 الاقتصاد', value: '`bal`, `work`, `daily`, `give`...', inline: true },
                { name: '🎮 الألعاب', value: '`horse-race`, `roll`, `fast-click`...', inline: true },
                { name: '🛠️ الإدارة', value: '`clear`, `kick`, `lock`, `setup-pro`...', inline: true },
                { name: '✨ أوامر مبتكرة', value: '`bot-os`, `random-color`, `password`...', inline: true }
            )
            .setFooter({ text: `استخدم ${prefix} قبل أي أمر | برمجة خبير البرمجة` });
        
        return message.reply({ embeds: [embed] });
    }

    // --- [ البحث عن الأمر في كافة الحزم ] ---
    const command = allCommands[commandName];
    if (command) {
        try {
            // التأكد من وجود العضو في قاعدة البيانات قبل تنفيذ أي أمر
            const user = client.db.prepare('SELECT * FROM users WHERE user_id = ?').get(message.author.id);
            if (!user) client.db.prepare('INSERT INTO users (user_id) VALUES (?)').run(message.author.id);

            await command(message, args, client);
        } catch (error) {
            console.error(error);
            message.reply('⚠️ حدث خطأ تقني في هذا الأمر، جاري إبلاغ المطور.');
        }
    }
});

client.once('ready', () => {
    console.log(`
    =========================================
    ✅ تم تشغيل البوت: ${client.user.tag}
    🚀 عدد الأوامر المحملة: ${Object.keys(allCommands).length}
    📂 قاعدة البيانات متصلة وجاهزة
    =========================================
    `);
});

client.login('ضع_توكن_البوت_هنا');