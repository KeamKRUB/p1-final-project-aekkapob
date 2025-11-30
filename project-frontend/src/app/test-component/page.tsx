"use client";
import Button  from '@/components/button';
import Card from '@/components/card/card';
import HeroSection from '@/components/hero/hero-section';
import ProjectCard from '@/components/card/project-card';
import TextBox from '@/components/textbox';
import Checkbox from '@/components/checkbox';
import { useState } from 'react';

export default function TestComponent() {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Test Button Component</h1>
      <div className="">
        <Button
          isBackgroundWhite={false}
          onClick={() => alert('Primary Button Clicked')}
          onHover={() => console.log('Primary Button Hovered')}
        >
          Primary Button
        </Button>
        <Button
          isBackgroundWhite={true}
          onClick={() => alert('Secondary Button Clicked')}
          onHover={() => console.log('Secondary Button Hovered')}
        >
          Secondary Button
        </Button>
        <Card variant="cta" ctaText="ทำเลทั้งหมด" onClick={() => {}} />
            <Card
                variant="label"
                title="เกษตรศาสตร์"
                backgroundImage="/images/kaset.jpg"
            />

<HeroSection img="/images/big_image.jpg" image_on_left={true}>
  <h1 style={{ fontSize: 40, margin: 0 }}>ซื้อบ้าน</h1>
  <p style={{ marginTop: 12 }}>
    ตามหาบ้านในฝันได้อย่างง่ายดาย เพราะเรามีโครงการให้เลือกมากกว่า 100+ โครงการ
  </p>
  <div style={{ marginTop: 24 }}>
    <Button isBackgroundWhite onClick={() => {}}>ซื้อเลย</Button>
  </div>
</HeroSection>

        {/* Demo ProjectCard */}
        <div className="mt-10">
          <ProjectCard
            imageSrc="/images/sample.jpg"
            title="บ้านแสนดี"
            priceRange="3.5 - 4 ล้านบาท"
            onClick={() => console.log('Project clicked')}
          />
        </div>

        {/* Demo TextBox */}
        <div className="mt-10 w-full max-w-xl space-y-4">
          <TextBox hintText="hint" />
          <TextBox hintText="password" isPassword />
        </div>

        {/* Demo Checkbox */}
        <div className="mt-6 w-full max-w-xl">
          <Checkbox
            checked={accepted}
            onChange={(e) => setAccepted(e.currentTarget.checked)}
            label={<span>ยอมรับข้อกำหนดและเงื่อนไข</span>}
          />
          <div className="mt-2 text-sm text-gray-600">Checked: {accepted ? 'Yes' : 'No'}</div>
        </div>
      </div>
    </div>
  );
}