# Discord Bot

**[Bahasa Indonesia](#bahasa-indonesia) | [English](#english)**

---

## Bahasa Indonesia

Template bot Discord open source berbasis discord.js v14 dengan ESM. Slash commands didaftarkan otomatis setiap kali bot dijalankan.

---

### Struktur File
```
discord-bot/
├── index.js                  # Entry point, deploy otomatis, semua handler
├── package.json
├── README.md
│
├── settings/
│   └── settings.js           # Semua konfigurasi bot
│
├── commands/
│   └── ping.js               # Contoh command
│
├── utils/
│   └── embed.js              # CustomEmbedBuilder
│
└── database/
    ├── database.js           # Helper baca/tulis JSON
    └── data.json
```

---

### Cara Pakai

#### 1. Install
```bash
npm install
```

#### 2. Isi konfigurasi
Buka `settings/settings.js` dan isi:
```js
token: "TOKEN_BOT_KAMU_DISINI",
clientId: "CLIENT_ID_KAMU_DISINI",
guildId: "GUILD_ID_KAMU_DISINI",
```
- **token** - Dari [Discord Developer Portal](https://discord.com/developers/applications), tab Bot
- **clientId** - Application ID dari halaman aplikasi
- **guildId** - Klik kanan server Discord, Copy Server ID (aktifkan Developer Mode dulu)

#### 3. Jalankan
```bash
npm start
```
Slash commands akan didaftarkan otomatis setiap kali bot nyala. Tidak perlu jalankan script deploy terpisah.

Development dengan auto-restart:
```bash
npm run dev
```

---

### Menambah Command

Buat file baru di `commands/`. Command bisa sekaligus mendefinisikan events, button handler, select handler, dan modal handler dalam satu file.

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

---

### CustomEmbedBuilder
```js
import Embed from '../utils/embed.js';

Embed.create({ title: 'Judul', description: 'Isi' });
Embed.success('Operasi berhasil.');
Embed.error('Terjadi kesalahan.');
Embed.warning('Perhatian.');
Embed.info('Judul', 'Deskripsi');
```
Warna dan footer mengikuti nilai di `settings/settings.js` bagian `embed`.

---

### Database
```js
import db from '../database/database.js';

db.set('kunci', { nilai: 1 });
db.get('kunci');
db.del('kunci');
```
Data tersimpan di `database/data.json`.

---

### Handler Routing
`customId` untuk button, select menu, dan modal harus mengikuti format:
```
namaCommand:aksi:data
```
Contoh: `konfirmasi:setuju:456` akan diarahkan ke command `konfirmasi`, fungsi `handleButton`.

---

### Persyaratan
- Node.js 18 ke atas
- discord.js v14

---
---

## English

Open source Discord bot template based on discord.js v14 with ESM. Slash commands are registered automatically every time the bot starts.

---

### File Structure
```
discord-bot/
├── index.js                  # Entry point, auto deploy, all handlers
├── package.json
├── README.md
│
├── settings/
│   └── settings.js           # All bot configuration
│
├── commands/
│   └── ping.js               # Example command
│
├── utils/
│   └── embed.js              # CustomEmbedBuilder
│
└── database/
    ├── database.js           # JSON read/write helper
    └── data.json
```

---

### Usage

#### 1. Install
```bash
npm install
```

#### 2. Fill in the configuration
Open `settings/settings.js` and fill in:
```js
token: "YOUR_BOT_TOKEN_HERE",
clientId: "YOUR_CLIENT_ID_HERE",
guildId: "YOUR_GUILD_ID_HERE",
```
- **token** - From the [Discord Developer Portal](https://discord.com/developers/applications), Bot tab
- **clientId** - Application ID from the application page
- **guildId** - Right-click your Discord server, Copy Server ID (enable Developer Mode first)

#### 3. Run
```bash
npm start
```
Slash commands will be registered automatically every time the bot starts. No need to run a separate deploy script.

Development with auto-restart:
```bash
npm run dev
```

---

### Adding a Command

Create a new file in `commands/`. A command can define events, button handlers, select handlers, and modal handlers all in a single file.

```js
import { SlashCommandBuilder, Events } from 'discord.js';
import Embed from '../utils/embed.js';

export default {
  data: new SlashCommandBuilder()
    .setName('name')
    .setDescription('Description'),
  async execute(interaction, client) {
    const embed = Embed.success('Success.');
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

Save the file, restart the bot, and the slash command is registered immediately.

---

### CustomEmbedBuilder
```js
import Embed from '../utils/embed.js';

Embed.create({ title: 'Title', description: 'Content' });
Embed.success('Operation successful.');
Embed.error('An error occurred.');
Embed.warning('Warning.');
Embed.info('Title', 'Description');
```
Color and footer follow the values in the `embed` section of `settings/settings.js`.

---

### Database
```js
import db from '../database/database.js';

db.set('key', { value: 1 });
db.get('key');
db.del('key');
```
Data is stored in `database/data.json`.

---

### Handler Routing
The `customId` for buttons, select menus, and modals must follow this format:
```
commandName:action:data
```
Example: `confirm:agree:456` will be routed to the `confirm` command, `handleButton` function.

---

### Requirements
- Node.js 18 or above
- discord.js v14
