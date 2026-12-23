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
    tags: ['五杆闭环动力学建模', 'LQR + VMC 耦合控制', '实机控制频率 200 Hz'],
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
    tags: ['YOLOv5 端侧部署', '云台视觉伺服联调', '标定重投影误差 0.357 px RMS'],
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
    tags: ['低噪声跨阻前放设计', '自动逼近与防撞针控制', '本底噪声峰峰值 11.3 pA'],
    slug: 'stm', name: '扫描隧道显微镜（STM）', englishName: '控制板与前置放大板', featured: false,
    summary: '前置放大板用 OPA627 将隧穿电流转为电压，控制板用 ADS8685 采集该信号，并通过四颗 AD5761R 输出扫描与偏置电压。已完成两块板的实物制作与调试。',
    contributionSummary: '重新设计控制板和前置放大板，并绘制配套屏蔽盒。',
    resultSummary: '控制板正常实现 ADC 采集与 DAC 输出；完成 16-bit ADC/DAC 闭环测试与微弱信号低噪声放大验证。原理图、PCB 布局及屏蔽盒三维模型均已公开。',
    github: 'https://github.com/CLGTWDLL/STM',
    image: '/images/projects/stm-board.jpg',
    imageAlt: 'STM 实机硬件，绿色电路板上焊有运放、ADC/DAC 芯片并连接排线和接线端子',
    imageCaption: 'STM 实机硬件。',
    evidence: [],
  },
];
