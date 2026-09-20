/**
 * Narinig Mo Ba? — Sources（方案 §24）。
 * source_type: Official(itch.io 页面) / Developer(devlog/开发者回复) / Guide(第三方攻略) / Community(Wiki/社区)。
 * 第三方一致 ≠ 官方确认（§25）——Guide/Community 来源的事实最高只能到 E3。
 */

export interface NmbSource {
  id: string;
  title: string;
  url: string;
  publisher: string;
  sourceType: 'Official' | 'Developer' | 'Guide' | 'Community';
  publishedAt: string;
  lastChecked: string;
}

export const NMB_SOURCES: NmbSource[] = [
  {
    id: 'S1', title: 'Narinig Mo Ba? — official itch.io page',
    url: 'https://doppie.itch.io/narinig-mo-ba',
    publisher: 'doppie / Sealog Studios', sourceType: 'Official',
    publishedAt: '2026-07', lastChecked: '2026-09-17',
  },
  {
    id: 'S2', title: 'Devlog: Phone users rejoice! (touchscreen update, v1.1.1 softlock fix note)',
    url: 'https://doppie.itch.io/narinig-mo-ba/devlog/1666861/phone-users-rejoice',
    publisher: 'doppie (Sealog Studios)', sourceType: 'Developer',
    publishedAt: '2026-09-17', lastChecked: '2026-09-17',
  },
  {
    id: 'S3', title: 'Devlog: A message from the developers… (rebrand to Sealog Studios)',
    url: 'https://doppie.itch.io/narinig-mo-ba/devlog/1662374/a-message-from-the-developers',
    publisher: 'doppie (Sealog Studios)', sourceType: 'Developer',
    publishedAt: '2026-09-13', lastChecked: '2026-09-17',
  },
  {
    id: 'S4', title: 'Devlog: Post game jam version released!',
    url: 'https://doppie.itch.io/narinig-mo-ba/devlog',
    publisher: 'doppie (Sealog Studios)', sourceType: 'Developer',
    publishedAt: '2026-07-25', lastChecked: '2026-09-17',
  },
  {
    id: 'S5', title: 'Devlog: Thank you for your support! Mobile playable soon!',
    url: 'https://doppie.itch.io/narinig-mo-ba/devlog/1651740/thank-you-for-your-support-mobile-playable-soon',
    publisher: 'karinasaurus (Sealog Studios)', sourceType: 'Developer',
    publishedAt: '2026-09-04', lastChecked: '2026-09-17',
  },
  {
    id: 'S6', title: 'Narinig Mo Ba Walkthrough: Spoiler-Light Store & Story Guide',
    url: 'https://narinigmoba.site/narinig-mo-ba-walkthrough',
    publisher: 'narinigmoba.site', sourceType: 'Guide',
    publishedAt: '2026-09-10', lastChecked: '2026-09-17',
  },
  {
    id: 'S7', title: 'Narinig Mo Ba? Wiki (beginner guide / store routine)',
    url: 'https://www.narinigmobagame.online/',
    publisher: 'narinigmobagame.online', sourceType: 'Community',
    publishedAt: '2026-09', lastChecked: '2026-09-17',
  },
  {
    id: 'S8', title: 'Narinig Mo Ba? — Wiki, Walkthrough & Ending Guide (mobile status page)',
    url: 'https://narinigmoba.pro/',
    publisher: 'narinigmoba.pro', sourceType: 'Guide',
    publishedAt: '2026-09-17', lastChecked: '2026-09-17',
  },
];
