export const previousModelAnnouncementTitle = "【智享AI直通｜模型与使用公告 · 2026-11-23】";

export function refreshModelAnnouncement(html: string): string {
  if (!html.includes(previousModelAnnouncementTitle)) return html;

  return html
    .replace(previousModelAnnouncementTitle, "【智享AI直通｜模型与使用公告 · 2026-12-27】")
    .replace(
      "模型菜单已整理 GPT 6.2 Sol、Claude Sonnet 5.5、Gemini 4 Argon、Grok 4.7、DeepSeek V4 Pro 等主流系列。",
      "精选菜单新增 Claude Opus 5.6、Claude Sonnet 5.6 和 Gemini Helium，默认仍为 GPT 6.2 Sol（标准）。线路来自公开目录，实际可用性以您的 Key 权限和调用结果为准。"
    );
}
