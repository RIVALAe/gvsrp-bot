const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('announce')
    .setDescription('Make an official server announcement')
    .addStringOption(option =>
      option.setName('message')
        .setDescription('Announcement message')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  async execute(interaction) {
    const message = interaction.options.getString('message');

    const embed = new EmbedBuilder()
      .setTitle('📢 Server Announcement')
      .setDescription(message)
      .setColor(0xF5C542)
      .setFooter({ text: 'Golden Valley State Roleplay' })
      .setTimestamp();

    await interaction.channel.send({ embeds: [embed] });
    await interaction.reply({ content: '✅ Announcement sent.', ephemeral: true });
  }
};
