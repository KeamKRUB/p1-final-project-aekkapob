import { DashboardBlock } from '../composite-dashboard';
import { VarianceChart } from '../graph-variance';
import { BarChart } from '../graph-bar';
import { PieChart } from '../graph-pie';
import { fetchCounterLogs } from './data-loader';

export async function HouseViewBlock(): Promise<DashboardBlock> {
  const now = new Date();
  const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
  const currentYear = now.getFullYear();
  
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonth = String(prevDate.getMonth() + 1).padStart(2, '0');
  const prevYear = prevDate.getFullYear();
  
  const currentLogName = `house_view_${currentMonth}_${currentYear}`;
  const prevLogName = `house_view_${prevMonth}_${prevYear}`;
  
  const data = await fetchCounterLogs([currentLogName, prevLogName]);
  
  const current = data[currentLogName] || 0;
  const previous = data[prevLogName] || 0;
  const percentage = previous > 0 ? Math.round(((current - previous) / previous) * 100) : 0;
  
  let trend: 'up' | 'down' | 'neutral' = 'neutral';
  if (current > previous && previous > 0) {
    trend = 'up';
  } else if (current < previous && previous > 0) {
    trend = 'down';
  }
  
  const houseClickBlock = new DashboardBlock({ title: 'House Views'});
  const houseClickChart = new VarianceChart({
    className: 'mb-4',
    data: {
      current,
      previous,
      percentage: Math.abs(percentage),
      trend
    },
    metric: 'Monthly Views'
  });
  const houseViewChartBlock = await HouseViewChartBlock();
  houseClickBlock.add(houseClickChart);
  houseClickBlock.add(houseViewChartBlock);
  return houseClickBlock;
}

export async function VisitorBarChartBlock(): Promise<DashboardBlock> {
  const currentDate = new Date();
  const visitorKeys: string[] = [];
  const labels: string[] = [];
  
  // Generate visitor keys for last 12 months
  for (let i = 11; i >= 0; i--) {
    const date = new Date(currentDate);
    date.setMonth(date.getMonth() - i);
    
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    visitorKeys.push(`visitor_${month}_${year}`);
    labels.push(`${month}/${year}`);
  }
  
  const data = await fetchCounterLogs(visitorKeys);
  const values = visitorKeys.map(key => data[key] || 0);
  
  const visitorBlock = new DashboardBlock({ title: 'Monthly Visitors' });
  const visitorChart = new BarChart({
    data: {
      labels,
      values
    },
    height: 150,
    orientation: 'vertical'
  });
  
  const visitorPieChart = new PieChart({
    data: {
      labels: labels,
      values: values,
    },
  });
  
  visitorBlock.add(visitorChart);
  visitorBlock.add(visitorPieChart);
  return visitorBlock;
}

export async function HouseViewChartBlock(): Promise<DashboardBlock> {
  const currentDate = new Date();
  const houseViewKeys: string[] = [];
  const labels: string[] = [];
  
  // Generate house view keys for last 12 months
  for (let i = 11; i >= 0; i--) {
    const date = new Date(currentDate);
    date.setMonth(date.getMonth() - i);
    
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    houseViewKeys.push(`house_view_${month}_${year}`);
    labels.push(`${month}/${year}`);
  }
  
  const data = await fetchCounterLogs(houseViewKeys);
  const values = houseViewKeys.map(key => data[key] || 0);
  
  const houseViewBlock = new DashboardBlock({ title: 'Monthly House Views' });
  const houseViewChart = new BarChart({
    data: {
      labels,
      values
    },
    height: 150,
    orientation: 'vertical'
  });
  
  // const houseViewPieChart = new PieChart({
  //   data: {
  //     labels,
  //     values,
  //   },
  // });
  
  houseViewBlock.add(houseViewChart);
  // houseViewBlock.add(houseViewPieChart);
  return houseViewBlock;
}

export async function SlideBannerClickBlock(): Promise<DashboardBlock> {
  const now = new Date();
  const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
  const currentYear = now.getFullYear();
  
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonth = String(prevDate.getMonth() + 1).padStart(2, '0');
  const prevYear = prevDate.getFullYear();
  
  const currentLogName = `banner_slide_click_${currentMonth}_${currentYear}`;
  const prevLogName = `banner_slide_click_${prevMonth}_${prevYear}`;
  
  const data = await fetchCounterLogs([currentLogName, prevLogName]);
  
  const current = data[currentLogName] || 0;
  const previous = data[prevLogName] || 0;
  const percentage = previous > 0 ? Math.round(((current - previous) / previous) * 100) : 0;
  
  let trend: 'up' | 'down' | 'neutral' = 'neutral';
  if (current > previous && previous > 0) {
    trend = 'up';
  } else if (current < previous && previous > 0) {
    trend = 'down';
  }
  
  const bannerClickBlock = new DashboardBlock({ title: 'Slide Banner Clicks'});
  const bannerClickChart = new VarianceChart({
    className: 'mb-4',
    data: {
      current,
      previous,
      percentage: Math.abs(percentage),
      trend
    },
    metric: 'Monthly Clicks'
  });
  bannerClickBlock.add(bannerClickChart);
  return bannerClickBlock;
}

export async function FullscreenSlideBannerClickBlock(): Promise<DashboardBlock> {
  const now = new Date();
  const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
  const currentYear = now.getFullYear();
  
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonth = String(prevDate.getMonth() + 1).padStart(2, '0');
  const prevYear = prevDate.getFullYear();
  
  const currentLogName = `banner_fullscreen_click_${currentMonth}_${currentYear}`;
  const prevLogName = `banner_fullscreen_click_${prevMonth}_${prevYear}`;
  
  const data = await fetchCounterLogs([currentLogName, prevLogName]);
  
  const current = data[currentLogName] || 0;
  const previous = data[prevLogName] || 0;
  const percentage = previous > 0 ? Math.round(((current - previous) / previous) * 100) : 0;
  
  let trend: 'up' | 'down' | 'neutral' = 'neutral';
  if (current > previous && previous > 0) {
    trend = 'up';
  } else if (current < previous && previous > 0) {
    trend = 'down';
  }
  
  const bannerClickBlock = new DashboardBlock({ title: 'Fullscreen Slide Banner Clicks'});
  const bannerClickChart = new VarianceChart({
    className: 'mb-4',
    data: {
      current,
      previous,
      percentage: Math.abs(percentage),
      trend
    },
    metric: 'Monthly Clicks'
  });
  bannerClickBlock.add(bannerClickChart);
  return bannerClickBlock;
}

export async function PopupBannerClickBlock(): Promise<DashboardBlock> {
  const now = new Date();
  const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
  const currentYear = now.getFullYear();
  
  const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonth = String(prevDate.getMonth() + 1).padStart(2, '0');
  const prevYear = prevDate.getFullYear();
  
  const currentLogName = `banner_popup_click_${currentMonth}_${currentYear}`;
  const prevLogName = `banner_popup_click_${prevMonth}_${prevYear}`;
  
  const data = await fetchCounterLogs([currentLogName, prevLogName]);
  
  const current = data[currentLogName] || 0;
  const previous = data[prevLogName] || 0;
  const percentage = previous > 0 ? Math.round(((current - previous) / previous) * 100) : 0;
  
  let trend: 'up' | 'down' | 'neutral' = 'neutral';
  if (current > previous && previous > 0) {
    trend = 'up';
  } else if (current < previous && previous > 0) {
    trend = 'down';
  }
  
  const bannerClickBlock = new DashboardBlock({ title: 'Popup Banner Clicks'});
  const bannerClickChart = new VarianceChart({
    className: 'mb-4',
    data: {
      current,
      previous,
      percentage: Math.abs(percentage),
      trend
    },
    metric: 'Monthly Clicks'
  });
  bannerClickBlock.add(bannerClickChart);
  return bannerClickBlock;
}

export async function BannerStatsBlock(): Promise<DashboardBlock> {
  const bannerStatsBlock = new DashboardBlock({ title: 'Banner Statistics' });
  
  const slideBannerBlock = await SlideBannerClickBlock();
  const fullscreenSlideBannerBlock = await FullscreenSlideBannerClickBlock();
  const popupBannerBlock = await PopupBannerClickBlock();
  
  bannerStatsBlock.add(slideBannerBlock);
  bannerStatsBlock.add(fullscreenSlideBannerBlock);
  bannerStatsBlock.add(popupBannerBlock);
  
  return bannerStatsBlock;
}

