export const previousModelAnnouncementTitle = "【智享AI直通｜模型与使用公告 · 2026-11-23】";

export function refreshModelAnnouncement(html: string): string {
  if (!html.includes(previousModelAnnouncementTitle)) return html;

  return html
    .replace(previousModelAnnouncementTitle, "【智享AI直通｜模型与使用公告 · 2026-12-14】")
    .replace(
      "模型菜单已整理 GPT 6.2 Sol、Claude Sonnet 5.5、Gemini 4 Argon、Grok 4.7、DeepSeek V4 Pro 等主流系列。",
      "模型菜单已更新 GPT 6.3 Astra、Claude Opus 5.5、Gemini 4 Neon、DeepSeek V4.1 Flash 等主流系列。"
    );
}
