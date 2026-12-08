export interface Project {
  tags?: string[];
  slug: string;
  name: string;
  englishName: string;
  summary: string;
  contributionSummary: string;
  resultSummary: string;
  featured: boolean;
  github: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  evidence: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    tags: ['URDF / STL', '仿真建模'],
    slug: 'rhinopi-x1', name: '轮腿机器人', englishName: '基于RhinoPi X1', featured: true,
    summary: '基于五杆轮腿机构，开展机器人建模、LQR + VMC 控制仿真与实机联调。',
    contributionSummary: '五连杆机构设计与仿真调参，并进行实机联调',
    resultSummary: '在MuJoCo内部完成模型搭建，并实现了平衡和行走',
    github: 'https://github.com/CLGTWDLL/Wheel_Robot_Pi',
    image: '/images/projects/wheel-legged-demo.gif',
    imageAlt: '基于 RhinoPi X1 的轮腿机器人实机演示动图',
    imageCaption: '基于 RhinoPi X1 的轮腿机器人实机演示。',
    evidence: [],
  },
  {
    tags: ['目标检测', '云台控制', 'STM32', 'K230'],
    slug: 'k230-vision', name: 'K230视觉与电机联调', englishName: '目标检测与电机控制', featured: false,
    summary: '面向钢球检测与位置反馈，结合 K230 端侧视觉、STM32 云台控制与电机驱动联调。',
    contributionSummary: '参与数据采集、检测部署，以及视觉与云台、电机的接口联调。',
    resultSummary: '通过串口开展视觉输出与云台电机控制联调。',
    github: 'https://github.com/CLGTWDLL/K230-Vision-Gimbal',
    image: '/images/projects/k230-detection.jpg',
    imageAlt: '钢球目标检测框和 Steel_ball 标签',
    imageCaption: 'K230 项目钢球目标检测输出。',
    evidence: [{ label: '标定结果摘要', url: '/evidence/k230-calibration.json' }],
  },
  {
    tags: ['模拟电路', 'PCB 设计', 'SolidWorks'],
    slug: 'stm', name: '扫描隧道显微镜（STM）', englishName: '控制板与前置放大板', featured: false,
    summary: '前置放大板用 OPA627 将隧穿电流转为电压，控制板用 ADS8685 采集该信号，并通过四颗 AD5761R 输出扫描与偏置电压。',
    contributionSummary: '参考机械小熊猫的开源 STM，重新设计控制板和前置放大板，并绘制配套屏蔽盒。',
    resultSummary: '已公开两块板的原理图、PCB 布局，以及屏蔽盒和盒盖的三维模型。',
    github: 'https://github.com/CLGTWDLL/STM',
    image: '/images/projects/stm-control-board.webp',
    imageAlt: 'STM 控制板的 PCB 布局，可见四组扫描与偏置输出电路及板边连接器',
    imageCaption: 'STM 控制板 PCB 布局，取自嘉立创 EDA 工程。',
    evidence: [],
  },
];
