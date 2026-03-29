import { EmbedBuilder } from 'discord.js';
import settings from '../settings/settings.js';

class CustomEmbedBuilder {
  static create(data = {}) {
    const embed = new EmbedBuilder()
      .setColor(data.color || settings.embed.color);

    if (data.title) embed.setTitle(data.title);
    if (data.description) embed.setDescription(data.description);
    if (data.fields) embed.addFields(data.fields);
    if (data.thumbnail) embed.setThumbnail(data.thumbnail);
    if (data.image) embed.setImage(data.image);
    if (data.author) embed.setAuthor(data.author);

    if (data.footer || settings.embed.footer) {
      embed.setFooter({ text: data.footer || settings.embed.footer });
    }

    if (data.timestamp !== false && settings.embed.timestamp) {
      embed.setTimestamp();
    }

    return embed;
  }

  static success(description) {
    return this.create({
      description,
      color: settings.colors.success,
    });
  }

  static error(description) {
    return this.create({
      description,
      color: settings.colors.danger,
    });
  }

  static warning(description) {
    return this.create({
      description,
      color: settings.colors.warning,
    });
  }

  static info(title, description) {
    return this.create({
      title,
      description,
      color: settings.colors.primary,
    });
  }
}

export default CustomEmbedBuilder;
