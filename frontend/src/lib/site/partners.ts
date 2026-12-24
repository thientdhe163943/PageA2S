import type { StaticImageData } from 'next/image';
import asiaGlobalTravel from '@/assets/site/partners/asia-global-travel.webp';
import asiaGolf from '@/assets/site/partners/asia-golf.webp';
import asiaGroup from '@/assets/site/partners/asia-group.webp';
import asiaSolar from '@/assets/site/partners/asia-solar.webp';
import fiveArrows from '@/assets/site/partners/five-arrows.webp';
import grantEOnes from '@/assets/site/partners/grant-e-ones.webp';
import hqt from '@/assets/site/partners/hqt.webp';
import koueiKensetsu from '@/assets/site/partners/kouei-kensetsu.webp';
import nahaco from '@/assets/site/partners/nahaco.webp';
import nqy from '@/assets/site/partners/nqy.webp';
import openSekai from '@/assets/site/partners/open-sekai.webp';
import shimizuya from '@/assets/site/partners/shimizuya.webp';
import vyPlanning from '@/assets/site/partners/vy-planning.webp';

export interface Partner {
  name: string;
  logo: StaticImageData;
  /** Bỏ trống khi công ty chưa có website: logo hiện mà không bấm được. */
  website?: string;
}

/** Asia Group và các công ty cùng hệ thống, theo danh sách trên website Grant E One's Vietnam. */
export const partners: Partner[] = [
  { name: 'Asia Group', logo: asiaGroup, website: 'https://achauasiagroup.com/' },
  { name: 'NQY Service', logo: nqy, website: 'https://nqy.vn/' },
  { name: 'Asia Global Travel', logo: asiaGlobalTravel },
  { name: 'Five Arrows', logo: fiveArrows },
  { name: 'Grant E One’s', logo: grantEOnes, website: 'https://granteonesvn.com/' },
  { name: 'Kouei Kensetsu', logo: koueiKensetsu, website: 'https://www.kouei-k.com/' },
  { name: 'Nahaco', logo: nahaco },
  { name: 'Asia Golf', logo: asiaGolf },
  { name: 'Asia Group Solar Energy', logo: asiaSolar },
  { name: 'Vy Planning', logo: vyPlanning },
  { name: 'HQT', logo: hqt },
  { name: 'Open Sekai', logo: openSekai, website: 'https://opensekai.vn/' },
  { name: 'Shimizuya', logo: shimizuya },
];
