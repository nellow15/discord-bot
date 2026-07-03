# Discord Bot

Template bot Discord open source berbasis discord.js v14 dengan ESM. Slash commands didaftarkan otomatis setiap kali bot dijalankan.
Open source Discord bot template based on discord.js v14 with ESM. Slash commands are registered automatically every time the bot starts.

---

## Struktur File / File Structure
```
discord-bot/
├── index.js                  # Entry point, deploy otomatis, semua handler / Entry point, auto deploy, all handlers
├── package.json
├── README.md
│
├── settings/
│   └── settings.js           # Semua konfigurasi bot / All bot configuration
│
├── commands/
│   └── ping.js               # Contoh command / Example command
│
├── utils/
│   └── embed.js              # CustomEmbedBuilder
│
└── database/
    ├── database.js           # Helper baca/tulis JSON / JSON read/write helper
    └── data.json
```

---

## Cara Pakai / Usage

### 1. Install
```bash
npm install
```

### 2. Isi konfigurasi / Fill in the configuration
Buka `settings/settings.js` dan isi:
Open `settings/settings.js` and fill in:
```js
token: "TOKEN_BOT_KAMU_DISINI",
clientId: "CLIENT_ID_KAMU_DISINI",
guildId: "GUILD_ID_KAMU_DISINI",
```
- **token** - Dari [Discord Developer Portal](https://discord.com/developers/applications), tab Bot / From the Discord Developer Portal, Bot tab
- **clientId** - Application ID dari halaman aplikasi / Application ID from the application page
- **guildId** - Klik kanan server Discord, Copy Server ID (aktifkan Developer Mode dulu) / Right-click your Discord server, Copy Server ID (enable Developer Mode first)

### 3. Jalankan / Run
```bash
npm start
```
Slash commands akan didaftarkan otomatis setiap kali bot nyala. Tidak perlu jalankan script deploy terpisah.
Slash commands will be registered automatically every time the bot starts. No need to run a separate deploy script.

Development dengan auto-restart / Development with auto-restart:
```bash
npm run dev
```

---

## Menambah Command / Adding a Command

Buat file baru di `commands/`. Command bisa sekaligus mendefinisikan events, button handler, select handler, dan modal handler dalam satu file.
Create a new file in `commands/`. A command can define events, button handlers, select handlers, and modal handlers all in a single file.

```js
import { SlashCommandBuilder, Events } from 'discord.js';
import Embed from '../utils/embed.js';

export default {
  data: new SlashCommandBuilder()
    .setName('nama')
    .setDescription('Deskripsi'),
  async execute(interaction, client) {
    const embed = Embed.success('Berhasil.');
    await interaction.reply({ embeds: [embed] });
  },
  async handleButton(interaction, client) { ... },
  async handleSelect(interaction, client) { ... },
  async handleModal(interaction, client) { ... },
  events: [
    {
      name: Events.GuildMemberAdd,
      execute(member, client) { ... },
    },
  ],
};
```

Simpan file, restart bot, slash commands langsung terdaftar.
Save the file, restart the bot, and the slash command is registered immediately.

---

## CustomEmbedBuilder
```js
import Embed from '../utils/embed.js';

Embed.create({ title: 'Judul', description: 'Isi' });
Embed.success('Operasi berhasil.');
Embed.error('Terjadi kesalahan.');
Embed.warning('Perhatian.');
Embed.info('Judul', 'Deskripsi');
```
Warna dan footer mengikuti nilai di `settings/settings.js` bagian `embed`.
Color and footer follow the values in the `embed` section of `settings/settings.js`.

---

## Database
```js
import db from '../database/database.js';

db.set('kunci', { nilai: 1 });
db.get('kunci');
db.del('kunci');
```
Data tersimpan di `database/data.json`.
Data is stored in `database/data.json`.

---

## Handler Routing
`customId` untuk button, select menu, dan modal harus mengikuti format:
The `customId` for buttons, select menus, and modals must follow this format:
```
namaCommand:aksi:data
```
Contoh: `konfirmasi:setuju:456` akan diarahkan ke command `konfirmasi`, fungsi `handleButton`.
Example: `confirm:agree:456` will be routed to the `confirm` command, `handleButton` function.

---

## Persyaratan / Requirements
- Node.js 18 ke atas / Node.js 18 or above
- discord.js v14
