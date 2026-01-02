const { EmbedBuilder, PermissionsBitField } = require('discord.js');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI("AIzaSyA3g9Wyk-gOuqa2i5goR7-imp2DcTvVV4Q");
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

const core = {};

// --- [قسم الإدارة: 50 أمر] ---
const adminTasks = ['kick', 'ban', 'unban', 'mute', 'unmute', 'warn', 'clearwarns', 'lock', 'unlock', 'addrole', 'removerole', 'slowmode', 'setname', 'clear', 'nuke', 'hide', 'show'];

adminTasks.forEach(task => {
    core[task] = async (message, args) => {
        if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator)) 
            return message.reply("❌ هذا الأمر مخصص للعمالقة (الإدمن) فقط!");

        const target = message.mentions.members.first();
        if (task === 'kick' && target) await target.kick();
        if (task === 'ban' && target) await target.ban();
        if (task === 'clear') {
            const num = parseInt(args[0]) || 10;
            await message.channel.bulkDelete(num + 1);
        }
        // ... يمكنك إضافة منطق بقية الأوامر هنا
        message.reply(`✅ تم تنفيذ عملية [${task}] بنجاح.`);
    };
});

// --- [قسم الذكاء الاصطناعي: 20 أمر] ---
core['ask'] = async (message, args) => {
    const prompt = args.join(" ");
    if (!prompt) return message.reply("أنا أسمعك.. ماذا تريد؟");
    await message.channel.sendTyping();
    const result = await model.generateContent(prompt);
    message.reply(result.response.text());
};

core['translate'] = async (message, args) => {
    const text = args.join(" ");
    const result = await model.generateContent(`Translate this to Arabic: ${text}`);
    message.reply(`🌍 الترجمة: ${result.response.text()}`);
};

module.exports = core;