import { NextRequest, NextResponse } from 'next/server';
import * as cheerio from 'cheerio';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json({ error: 'URL is required' }, { status: 400 });
  }

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch the URL: ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);
    const kontenArray: any[] = [];

    // Extract title
    let judul = $('h1').first().text().trim();
    if (!judul) judul = $('title').text().trim();

    // Logic to find main content area
    let areaKonten = $('article');
    if (areaKonten.length === 0) {
      areaKonten = $('.content, .post, .entry-content, .article-body, #content, main').first();
    }
    if (areaKonten.length === 0) {
      areaKonten = $('body');
    }

    // Process paragraphs, images, and headers
    areaKonten.find('p, img, h2, h3').each((_, el) => {
      const tag = $(el).prop('tagName').toLowerCase();

      if (tag === 'img') {
        let src = $(el).attr('src') || $(el).attr('data-src');
        if (src) {
          try {
            const absoluteUrl = new URL(src, url).href;
            kontenArray.push({
              tipe: 'gambar',
              isi: absoluteUrl,
            });
          } catch (e) {
            // Ignore malformed image URLs
          }
        }
      } else {
        const teks = $(el).text().trim();
        // Filter out short or navigation-like text
        if (teks.length > 5) {
          kontenArray.push({
            tipe: 'teks',
            tag: tag,
            isi: teks,
          });
        }
      }
    });

    return NextResponse.json({
      judul,
      konten: kontenArray,
    });
  } catch (error: any) {
    console.error('Scraping error:', error);
    return NextResponse.json(
      { error: 'Failed to scrape article. The website might be blocking bots or the URL is invalid.' },
      { status: 500 }
    );
  }
}
