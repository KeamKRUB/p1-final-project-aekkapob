// ที่ตั้งไฟล์: app/careers/page.tsx
'use client';

import React from 'react';
import { Award, Users, BookOpen, Heart } from 'lucide-react';

// ตัวอย่างตำแหน่งงาน
const jobOpenings = [
  {
    title: 'Senior Real Estate Agent (ตัวแทนอสังหาฯ อาวุโส)',
    location: 'กรุงเทพมหานคร',
    type: 'Full-time',
  },
  {
    title: 'Interior Designer (นักออกแบบภายใน)',
    location: 'กรุงเทพมหานคร',
    type: 'Contract',
  },
  {
    title: 'Digital Marketing Specialist',
    location: 'Work From Home (Hybrid)',
    type: 'Full-time',
  },
];

const benefits = [
  { name: 'การฝึกอบรมครบวงจร', description: 'เรียนรู้ทุกมิติของอสังหาฯ จากผู้เชี่ยวชาญตัวจริง', icon: BookOpen },
  { name: 'ผลตอบแทนที่ท้าทาย', description: 'ค่าตอบแทน, ค่าคอมมิชชั่น, และโบนัสที่คุ้มค่า', icon: Award },
  { name: 'สุขภาพและสวัสดิการ', description: 'ประกันสุขภาพกลุ่มและวันหยุดพักผ่อน', icon: Heart },
  { name: 'สภาพแวดล้อมที่ส่งเสริม', description: 'ทำงานเป็นทีม เปิดกว้าง พร้อมสนับสนุนกัน', icon: Users },
];

export default function CareersPage() {
  return (
    <div className="bg-white text-gray-900">
      {/* Section: Hero */}
      <section className="bg-gradient-to-r from-red-700 to-orange-500 text-white py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight mb-4">
            สร้างอนาคตของคุณที่ Aekkapob
          </h1>
          <p className="text-2xl font-light">
            เราไม่ได้แค่สร้าง 'บ้าน' แต่เราสร้าง 'โอกาส' ให้ผู้คนได้เติบโต
          </p>
        </div>
      </section>

      {/* Section: Why Join Us */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            ทำไมต้องร่วมงานกับ Aekkapob?
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.name} className="bg-gray-50 p-6 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-red-100 p-4 rounded-full">
                  <benefit.icon className="w-8 h-8 text-red-700" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{benefit.name}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section: Our Culture */}
      <section className="bg-red-50 py-20"> {/* ใช้ red-50 เพื่อให้เป็นโทนครีมอ่อนๆ */}
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img src="https://via.placeholder.com/500x400/FDF2F8/881600?text=Our+Culture" alt="Our Culture" className="rounded-lg shadow-xl" />
            </div>
            <div>
              <span className="text-red-700 font-semibold uppercase">Our Culture</span>
              <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">
                วัฒนธรรมองค์กรของเรา
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                ที่ Aekkapob เราเชื่อในพลังของ 'ทีม' เราทำงานแบบเปิดกว้าง (Open) กล้าคิด (Innovative) และมุ่งเน้นผลลัพธ์เพื่อลูกค้า (Customer-Centric)
              </p>
              <ul className="list-disc list-inside text-lg text-gray-700 space-y-2">
                <li>**Collaboration:** ทำงานร่วมกันเพื่อเป้าหมายเดียว</li>
                <li>**Ownership:** ทุกคนมีส่วนร่วมและเป็นเจ้าของในความสำเร็จ</li>
                <li>**Growth Mindset:** พร้อมเรียนรู้และพัฒนาตัวเองอยู่เสมอ</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Current Openings */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          ตำแหน่งงานที่เปิดรับ
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-white shadow-xl rounded-lg overflow-hidden">
            <div className="space-y-4 p-6">
              {jobOpenings.map((job) => (
                <div key={job.title} className="border p-6 rounded-lg flex flex-col md:flex-row justify-between items-center gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-red-800">{job.title}</h3>
                    <div className="flex gap-4 text-gray-600 mt-2">
                      <span>ประเภท: {job.type}</span>
                      <span>|</span>
                      <span>สถานที่: {job.location}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      // TODO: Navigate to job details page or open application form
                      console.log(`View details for: ${job.title}`);
                    }}
                    className="bg-red-700 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-800 whitespace-nowrap cursor-pointer"
                  >
                    ดูรายละเอียด
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section: General Application */}
      <section className="bg-orange-50 py-20 text-center"> {/* ใช้ orange-50 เพื่อให้เป็นโทนครีมอ่อนๆ */}
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          ไม่พบตำแหน่งที่ใช่?
        </h2>
        <p className="text-xl text-gray-700 mb-8">
          เรามองหาคนเก่งอยู่เสมอ ส่ง Resume ของคุณมาให้เราพิจารณาได้ที่
        </p>
        <a
          href="mailto:careers@aekkapob.co.th"
          className="text-2xl font-semibold text-red-700 hover:underline"
        >
          careers@aekkapob.co.th
        </a>
      </section>
    </div>
  );
}