import type { NextApiRequest, NextApiResponse } from 'next';
import { DATABASE_ID, TOKEN } from '@/config';

const normalizeId = (id?: string) => (id ?? '').replace(/-/g, '').toLowerCase();

// Notion 에 올린 이미지 주소는 1시간 뒤 만료된다.
// 요청이 올 때마다 페이지를 조회해 유효한 이미지 주소로 보낸다.
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const id = normalizeId(String(req.query.id));
  if (!/^[0-9a-f]{32}$/.test(id)) {
    return res.status(400).end();
  }

  const response = await fetch(`https://api.notion.com/v1/pages/${id}`, {
    headers: {
      'Notion-Version': '2022-06-28',
      Authorization: `Bearer ${TOKEN}`,
    },
  });
  if (!response.ok) {
    console.error(`Notion API ${response.status} (cover ${id})`);
    return res.status(response.status === 404 ? 404 : 502).end();
  }

  const page = await response.json();
  // 포트폴리오 데이터베이스에 있는 글의 커버만 공개한다.
  if (
    !DATABASE_ID ||
    normalizeId(page.parent?.database_id) !== normalizeId(DATABASE_ID)
  ) {
    return res.status(404).end();
  }

  const url = page.cover?.file?.url ?? page.cover?.external?.url;
  if (!url) {
    return res.status(404).end();
  }

  // 만료(1시간)보다 짧게 캐시한다.
  res.setHeader('Cache-Control', 'public, max-age=600, s-maxage=1800');
  return res.redirect(302, url);
}
