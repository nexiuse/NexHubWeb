// ============================================================
//  NxHBot — NexHub Community Discord Bot
//  discord.js v14
//  Fitur: Embed + 1 Tombol → Ephemeral Message (loadstring)
// ============================================================
//
//  CARA SETUP:
//  1. npm install
//  2. Salin .env.example → .env, isi BOT_TOKEN
//  3. node index.js
//
// ============================================================

require('dotenv').config();

const {
  Client,
  GatewayIntentBits,
  Partials,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Events,
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Channel, Partials.Message],
});

// ─── ISI SCRIPT KAMU DI SINI ─────────────────────────────────
const SCRIPT = {
  name: '📜 Get Script',
  color: 0x5865f2,
  description: 'Klik tombol untuk mendapatkan script.',   // ganti deskripsi
  game: 'Nama Game',                                       // ganti nama game
  loadstring: `loadstring(game:HttpGet("LINK_SCRIPT_KAMU_DISINI"))()`, // ganti link
};
// ─────────────────────────────────────────────────────────────

// ─── Bot Ready ──────────────────────────────────────────────
client.once(Events.ClientReady, (c) => {
  console.log(`✅ NxHBot aktif sebagai: ${c.user.tag}`);
  c.user.setPresence({
    activities: [{ name: '🎮 NexHub Community | !script', type: 0 }],
    status: 'online',
  });
});

// ─── Prefix Commands ─────────────────────────────────────────
client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;
  const prefix = '!';
  if (!message.content.startsWith(prefix)) return;

  const args = message.content.slice(prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  // !script → kirim embed + 1 tombol
  if (command === 'script' || command === 'scripts') {
    const embed = new EmbedBuilder()
      .setColor(SCRIPT.color)
      .setAuthor({ name: 'Nex Hub Community' })
      .setDescription(
        `// Official Nex Hub Community Server\n` +
        `// Join us to get the latest updates, scripts, and features\n\n` +
        `// How to get started\n` +
        `Follow the instructions below to access Nex Hub:\n\n` +
        `// Mobile User\n` +
        `Click the "Get Script" button\n` +
        `Then hold the script to copy it\n` +
        `Make sure to remove unnecessary symbols before using it in your loader\n\n` +
        `// Windows / PC / MacOS User\n` +
        `Click the "Copy Script" button\n` +
        `Or manually copy the script from the panel provided\n\n` +
        `Stay connected with Nex Hub Community for more updates.`
      );

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('get_script')
        .setLabel('Get Script')
        .setStyle(ButtonStyle.Primary)
    );

    await message.channel.send({ embeds: [embed], components: [row] });
    return;
  }

  // !help
  if (command === 'help') {
    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setAuthor({ name: 'NxHBot • NexHub Community' })
      .setTitle('📋 Daftar Perintah NxHBot')
      .addFields(
        { name: '!script', value: 'Tampilkan embed script + tombol', inline: true },
        { name: '!help', value: 'Tampilkan pesan ini', inline: true },
      )
      .setFooter({ text: 'NexHub Community • NxHBot' });
    await message.reply({ embeds: [embed] });
  }
});

// ─── Button → Ephemeral Loadstring ───────────────────────────
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isButton()) return;
  
  if (interaction.customId === 'get_script' || interaction.customId === 'copy_script') {
    const loadstringContent = 
`**Mobile Copy:**
\`loadstring(game:HttpGet("https://raw.githubusercontent.com/nexiuse/NexHubMain/refs/heads/main/Loader.lua"))()\`

**Windows Copy:**
\`\`\`lua
loadstring(game:HttpGet("https://raw.githubusercontent.com/nexiuse/NexHubMain/refs/heads/main/Loader.lua"))()
\`\`\``;

    // ephemeral: true → HANYA user yang klik yang bisa lihat
    // Menggunakan content biasa agar lebih mudah di-copy di Mobile
    await interaction.reply({ content: loadstringContent, flags: [64] }); // 64 is Ephemeral flag
  }
});

// ─── Login ────────────────────────────────────────────────────
client.login(process.env.BOT_TOKEN);

// ─── Express Server untuk Render & UptimeRobot ────────────────
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Bot is running!');
});

app.listen(PORT, () => {
  console.log(`🌍 Server berjalan di port ${PORT} (Siap untuk UptimeRobot)`);
});
