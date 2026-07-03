const settings = {
  token: "TOKEN_BOT_KAMU_DISINI",
  clientId: "CLIENT_ID_KAMU_DISINI",
  guildId: "GUILD_ID_KAMU_DISINI",
  prefix: "!",
  cooldowns: {
    default: 3000,
    commands: {},
  },
  embed: {
    color: 0x5865f2,
    footer: "Bot Name",
    timestamp: true,
  },
  colors: {
    primary: 0x5865f2,
    success: 0x57f287,
    warning: 0xfee75c,
    danger: 0xed4245,
    default: 0x2b2d31,
  },
  activity: {
    name: "nama activity",
    type: "Playing", // Playing, Watching, Listening, Competing, Streaming
    status: "online", // online, idle, dnd, invisible
  },
};
export default settings;
