import { Aperture, Blocks, Orbit, Waypoints } from 'lucide-react'

export const skillGroups = [
  { number: '01', title: '策略与研究', items: ['用户研究', '竞品分析', '体验地图', '信息架构'] },
  { number: '02', title: 'UI 与产品', items: ['界面设计', '交互设计', '设计系统', '原型设计', '数据可视化'] },
  { number: '03', title: '品牌与视觉', items: ['品牌视觉', '活动运营', 'KV 设计', '版式设计', '视觉规范'] },
  { number: '04', title: 'AI 与动效', items: ['AI 图像生成', '提示词设计', '动态图形', '交互动效', '视频视觉'] },
  { number: '05', title: '工具', items: ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'Blender', 'Midjourney', 'ComfyUI'] },
]

export const capabilities = [
  {
    number: '01',
    title: '产品体验设计',
    description: '从需求梳理、信息架构到高保真界面和交互原型。',
    icon: Waypoints,
  },
  {
    number: '02',
    title: '品牌视觉表达',
    description: '建立统一的视觉语言，并适配品牌、运营和营销场景。',
    icon: Aperture,
  },
  {
    number: '03',
    title: 'AI 创意工作流',
    description: '结合 AI 图像、提示词和设计工具提高创意探索效率。',
    icon: Orbit,
  },
  {
    number: '04',
    title: '动效与交互表达',
    description: '通过克制的动效强化操作反馈、节奏和品牌记忆。',
    icon: Blocks,
  },
]
