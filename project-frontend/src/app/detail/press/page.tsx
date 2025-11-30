// ที่ตั้งไฟล์: app/press/page.tsx

import React from 'react';
import { Download, Mail, Book } from 'lucide-react';

export const metadata = {
  title: 'ข่าวสารและสื่อ | Aekkapob Real Estate',
  description: 'ติดตามข่าวสาร ความเคลื่อนไหว และบทวิเคราะห์เชิงลึกจาก Aekkapob Real Estate ผู้นำด้าน One Stop Service',
};

// ตัวอย่างข่าว
const pressReleases = [
  {
    date: '1 พฤศจิกายน 2025',
    title: 'Aekkapob Real Estate เปิดตัวบริการ "One Stop Renovation" ปฏิวัติการรีโนเวทบ้านเก่า',
    excerpt: 'มุ่งตอบโจทย์คนยุคใหม่ที่ต้องการความสะดวกสบาย ด้วยบริการออกแบบ ประเมินราคา และคุมงานก่อสร้าง จบในที่เดียว...',
    link: '#', // ลิงก์ไปหน้ารายละเอียดข่าว
  },
  {
    date: '15 ตุลาคม 2025',
    title: 'Aekkapob เผยเทรนด์การลงทุนอสังหาฯ ปี 2026 ชี้ทำเล "ชานเมือง" ยังคงมาแรง',
    excerpt: 'บทวิเคราะห์จากฝ่ายกลยุทธ์การลงทุน ชี้ให้เห็นถึงปัจจัยบวกและลบที่นักลงทุนต้องจับตามอง...',
    link: '#',
  },
];

const inTheMedia = [
  {
    source: 'หนังสือพิมพ์ The Standard',
    title: 'บทสัมภาษณ์ CEO เอกภพ: "อนาคตของอสังหาฯ คือการบริการที่ไร้รอยต่อ"',
    link: '#',
  },
  {
    source: 'นิตยสาร Room',
    title: 'Case Study: การรีโนเวททาวน์โฮม 30 ปี ให้กลายเป็นโฮมออฟฟิศสุดชิค โดย Aekkapob',
    link: '#',
  },
];

export default function PressPage() {
  return (
    <div className="bg-white text-gray-900">
      {/* Section: Hero */}
      <section className="bg-gray-100 py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Aekkapob in the News
          </h1>
          <p className="text-2xl text-gray-700">
            ติดตามทุกความเคลื่อนไหวและมุมมองจากผู้นำด้านอสังหาริมทรัพย์
          </p>
        </div>
      </section>

      {/* Section: Press Releases */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">ข่าวประชาสัมพันธ์ (Press Releases)</h2>
        <div className="max-w-4xl mx-auto space-y-8">
          {pressReleases.map((pr) => (
            <article key={pr.title} className="border-b border-gray-200 pb-8">
              <p className="text-sm text-gray-500 mb-2">{pr.date}</p>
              <h3 className="text-2xl font-semibold text-red-800 hover:text-red-600">
                <a href={pr.link}>{pr.title}</a>
              </h3>
              <p className="text-gray-700 mt-3 leading-relaxed">{pr.excerpt}</p>
              <a href={pr.link} className="text-red-700 font-semibold mt-4 inline-block hover:underline">
                อ่านต่อ &rarr;
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Section: In the Media */}
      <section className="bg-orange-50 py-20"> {/* ใช้ orange-50 เพื่อให้เป็นโทนครีมอ่อนๆ */}
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">สื่อที่กล่าวถึงเรา (In the Media)</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {inTheMedia.map((media) => (
              <a key={media.title} href={media.link} target="_blank" rel="noopener noreferrer" className="block bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-3">
                  <Book className="w-5 h-5 text-gray-500 mr-2" />
                  <span className="font-semibold text-gray-600">{media.source}</span>
                </div>
                <h4 className="text-xl font-semibold text-gray-900">{media.title}</h4>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Media Contact & Kit */}
      <section className="bg-red-50 py-20"> {/* ใช้ red-50 เพื่อให้เป็นโทนครีมอ่อนๆ */}
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">สำหรับสื่อมวลชน</h2>
          <p className="text-xl text-gray-700 mb-10">
            เรายินดีแบ่งปันข้อมูลเชิงลึก (Insight) เกี่ยวกับภาพรวมตลาดอสังหาริมทรัพย์, แนวโน้มการลงทุน, และทุกประเด็นที่เกี่ยวข้องกับ 'บ้าน'
          </p>
          <div className="bg-white p-8 rounded-lg shadow-lg md:flex justify-between items-center text-left">
            <div className="mb-6 md:mb-0">
              <h4 className="text-lg font-semibold">ติดต่อฝ่ายสื่อสารองค์กร:</h4>
              <p className="text-gray-700">คุณ [ชื่อ-นามสกุล] (ผู้รับผิดชอบ)</p>
              <a href="mailto:press@aekkapob.co.th" className="text-red-700 hover:underline flex items-center mt-1">
                <Mail className="w-5 h-5 mr-2" />
                press@aekkapob.co.th
              </a>
            </div>
            <a
              href="/path/to/Aekkapob-Media-Kit.zip" // สร้างไฟล์ .zip ไว้
              download
              className="bg-red-700 text-white text-lg font-semibold px-8 py-3 rounded-lg hover:bg-red-800 transition-colors duration-300 flex items-center justify-center"
            >
              <Download className="w-6 h-6 mr-2" />
              ดาวน์โหลด Media Kit
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}