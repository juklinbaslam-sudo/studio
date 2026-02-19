import React from 'react';
import { ArticleData } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ArticleDisplayProps {
  data: ArticleData;
  currentSegmentId: string | null;
}

export const ArticleDisplay: React.FC<ArticleDisplayProps> = ({ data, currentSegmentId }) => {
  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-8 sm:p-12 mb-32">
      <header className="mb-10">
        <h1 
          id="teks-0"
          className={cn(
            "font-headline text-4xl sm:text-5xl font-bold text-slate-900 leading-tight transition-colors duration-500 rounded-md px-1",
            currentSegmentId === 'teks-0' ? "bg-yellow-200" : ""
          )}
        >
          {data.judul}
        </h1>
      </header>

      <div className="space-y-8">
        {data.konten.map((item, index) => {
          const segmentId = `teks-${index + 1}`;
          const isReading = currentSegmentId === segmentId;

          if (item.tipe === 'gambar') {
            return (
              <div key={index} className="my-10 rounded-xl overflow-hidden shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={item.isi} 
                  alt="Article visual" 
                  className="w-full h-auto object-cover max-h-[500px]"
                />
              </div>
            );
          }

          const Tag = (item.tag as any) || 'p';
          
          return (
            <Tag
              key={index}
              id={segmentId}
              className={cn(
                "transition-all duration-500 rounded-md py-1 px-2 leading-relaxed text-slate-800",
                item.tag === 'h2' ? "text-2xl font-headline font-bold mt-12 mb-4" : "",
                item.tag === 'h3' ? "text-xl font-headline font-semibold mt-8 mb-3" : "",
                item.tag === 'p' ? "text-lg text-justify font-body mb-4" : "",
                isReading ? "bg-yellow-100 ring-2 ring-yellow-200 scale-[1.01]" : ""
              )}
            >
              {item.isi}
            </Tag>
          );
        })}
      </div>
    </div>
  );
};
