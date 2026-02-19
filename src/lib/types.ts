export type ContentType = 'teks' | 'gambar';

export interface ArticleContentItem {
  tipe: ContentType;
  tag?: string;
  isi: string;
}

export interface ArticleData {
  judul: string;
  konten: ArticleContentItem[];
}

export interface ReadingSegment {
  teks: string;
  id: string;
}
