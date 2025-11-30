// ที่ตั้งไฟล์: app/about/page.tsx

import React from 'react';
// แนะนำให้ใช้ icon pack เช่น lucide-react (ต้องติดตั้ง: npm install lucide-react)
import { Building, Home, TrendingUp, Handshake, Heart, ShieldCheck, Star } from 'lucide-react';

// Metadata สำหรับ SEO (Next.js 14)
export const metadata = {
  title: 'เกี่ยวกับเรา | Aekkapob Real Estate',
  description: 'Aekkapob Real Estate จักรวาลแห่งการบริการเรื่องบ้านครบวงจร ที่เดียวจบทุกความต้องการอสังหาริมทรัพย์ของคุณ',
};

export default function AboutPage() {
  const services = [
    { name: 'ฝากขาย-เช่า', description: 'ทำการตลาดอย่างมืออาชีพ ปิดการขายรวดเร็ว', icon: Home },
    { name: 'การลงทุน', description: 'วิเคราะห์ทำเลและผลตอบแทน เพื่อการลงทุนที่คุ้มค่า', icon: TrendingUp },
    { name: 'รีโนเวท', description: 'เปลี่ยนบ้านเก่าให้เป็นบ้านใหม่ ด้วยทีมงานมากประสบการณ์', icon: Building },
    { name: 'ที่ปรึกษา', description: 'ให้คำแนะนำทุกเรื่องบ้าน สินเชื่อ และกฎหมาย', icon: Handshake },
  ];

  const coreValues = [
    { name: 'Integrity (ความซื่อสัตย์)', description: 'เรายึดมั่นในความโปร่งใสและจรรยาบรรณวิชาชีพ', icon: ShieldCheck },
    { name: 'Customer-Centric (ลูกค้าคือศูนย์กลาง)', description: 'ความพึงพอใจของคุณคือเป้าหมายสูงสุดของเรา', icon: Heart },
    { name: 'Excellence (ความเป็นเลิศ)', description: 'เรามุ่งมั่นพัฒนารบริการให้ดีที่สุดในทุกรายละเอียด', icon: Star },
  ];

  return (
    <div className="bg-white text-gray-900">
      {/* Section: Hero */}
      <section className="relative bg-gradient-to-r from-red-800 to-orange-600 text-white py-32">
        <div className="absolute inset-0">
          {/* คุณสามารถใส่รูปภาพอสังหาฯ สวยๆ เป็นพื้นหลังได้ที่นี่ */}
          {/* <Image src="/path/to/hero-image.jpg" layout="fill" objectFit="cover" alt="Aekkapob Hero" className="opacity-20" /> */}
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-5xl font-extrabold tracking-tight mb-4">
            จักรวาลแห่งการบริการเรื่องบ้าน
          </h1>
          <p className="text-2xl font-light text-red-100">
            Aekkapob Real Estate: ที่เดียวจบ ครบทุก Solution
          </p>
        </div>
      </section>

      {/* Section: Our Story */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-red-700 font-semibold uppercase">Who We Are</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">
              เราไม่ใช่แค่ 'นายหน้า' แต่เราคือ 'คู่คิด' เรื่องบ้าน
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              ที่ Aekkapob Real Estate เราก่อตั้งขึ้นจากความเข้าใจที่ลึกซึ้งว่า 'บ้าน' เป็นมากกว่าแค่ที่อยู่อาศัย แต่คือการลงทุน คือความฝัน และคือจุดเริ่มต้นของชีวิต
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              เราจึงมุ่งมั่นที่จะทลายความยุ่งยากซับซ้อนในทุกกระบวนการ ด้วยการสร้างสรรค์บริการแบบ **One Stop Service** ที่รวบรวมทุกความเชี่ยวชาญไว้ในที่เดียว เพื่อเปลี่ยนทุกเรื่องบ้านให้เป็นเรื่องง่ายสำหรับคุณ
            </p>
          </div>
          <div className="bg-gray-100 p-8 rounded-lg shadow-lg">
            {/* คุณสามารถใส่รูปภาพทีมงาน หรือ ออฟฟิศ ที่นี่ */}
            {/* <img src="/images/office.jpg" alt="Our Office" className="rounded-lg object-cover w-full h-full" /> */}
            {/* ตัวอย่างภาพ placeholder */}
            <img src="https://via.placeholder.com/500x350/FDF2F8/881600?text=Our+Story" alt="Our Office" className="rounded-lg object-cover w-full h-full" />
          </div>
        </div>
      </section>

      {/* Section: Vision & Mission */}
      <section className="bg-red-50 py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-3xl font-semibold text-red-800 mb-4">Our Vision (วิสัยทัศน์)</h3>
              <p className="text-gray-700 text-lg">
                "เป็นผู้นำอันดับหนึ่งในใจ เมื่อลูกค้านึกถึงการบริการเรื่องบ้านที่ 'ครบวงจร' และ 'ไว้วางใจได้' ที่สุดในประเทศไทย"
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-3xl font-semibold text-red-800 mb-4">Our Mission (พันธกิจ)</h3>
              <p className="text-gray-700 text-lg">
                "ส่งมอบ Solution ที่ดีที่สุด ด้วยความเชี่ยวชาญที่หลากหลาย ผสานเทคโนโลยีและหัวใจบริการ เพื่อสร้างประสบการณ์ที่ไร้รอยต่อและยกระดับคุณภาพชีวิตของลูกค้า"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Our Core Values */}
      <section className="container mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">ค่านิยมหลักของเรา</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {coreValues.map((value) => (
            <div key={value.name} className="flex flex-col items-center">
              <div className="bg-red-100 p-5 rounded-full mb-4">
                <value.icon className="w-10 h-10 text-red-700" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">{value.name}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </section>
      
      {/* Section: Our Services (One Stop Service) */}
      <section className="bg-orange-50 py-20"> {/* ใช้ orange-50 เพื่อให้เป็นโทนครีมอ่อนๆ */}
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">One Stop Service ของเรา</h2>
            <p className="text-xl text-gray-700 mt-4">รวบรวมทุกบริการเพื่อตอบโจทย์ทุกความต้องการ</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.name} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <service.icon className="w-12 h-12 text-red-700 mb-4" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}