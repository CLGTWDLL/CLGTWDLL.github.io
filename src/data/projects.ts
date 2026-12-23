export interface Project {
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
    slug: 'rhinopi-x1', name: '轮腿机器人', englishName: '基于RhinoPi X1', featured: true,
    summary: '基于五杆轮腿机构，开展机器人建模、LQR + VMC 控制仿真与实机联调。',
    contributionSummary: '五连杆机构设计与仿真调参，并进行实机联调',
    resultSummary: '在 MuJoCo 中完成五杆闭环动力学建模与控制仿真。实机在 200\u00a0Hz 控制频率下实现了稳定站立和动态行走。',
    github: 'https://github.com/CLGTWDLL/Wheel_Robot_Pi',
    image: '/images/projects/wheel-legged-demo.gif',
    imageAlt: '基于 RhinoPi X1 的轮腿机器人实机演示动图',
    imageCaption: '基于 RhinoPi X1 的轮腿机器人实机演示。',
    evidence: [],
  },
  {
    slug: 'k230-vision', name: 'K230视觉与电机联调', englishName: '目标检测与电机控制', featured: false,
    summary: '面向钢球检测与位置反馈，结合 K230 端侧视觉、STM32 云台控制与电机驱动联调。',
    contributionSummary: '参与数据采集、检测部署，以及视觉与云台、电机的接口联调。',
    resultSummary: '相机标定的重投影均方根误差为 0.357\u00a0px。实机联调时，K230 通过串口将钢球位置传给 STM32，用于控制云台电机。',
    github: 'https://github.com/CLGTWDLL/K230-Vision-Gimbal',
    image: '/images/projects/k230-detection.jpg',
    imageAlt: '钢球目标检测框和 Steel_ball 标签',
    imageCaption: 'K230 项目钢球目标检测输出。',
    evidence: [{ label: '标定结果摘要', url: '/evidence/k230-calibration.json' }],
  },
  {
    slug: 'stm', name: '扫描隧道显微镜（STM）', englishName: '微弱电流测量与探针控制', featured: false,
    summary: '搭建 STM 测控系统，完成 4 组 64\u00a0×\u00a064 点光栅扫描，逐点记录 Z 轴指令和 ADC 读数。上位机可实时拟合 I–Z 曲线，筛选符合隧穿电流指数变化特征的区间。',
    contributionSummary: '设计 100\u00a0MΩ 跨阻前放和控制板，实现 16 位采集与四档量程切换。开发 STM32H723 自动逼近程序，根据基线噪声调整采样窗口，并对每次采样进行过流检测。',
    resultSummary: '输入接地时，自研板在 ±10.24\u00a0V 档的零偏绝对值为 0.444\u00a0mV，比同量程参考板低 92.9%。将自研板量程从 ±12.288\u00a0V 调至 ±5.12\u00a0V 后，三轮测试的平均接地噪声有效值从 202.06\u00a0µV 降至 96.77\u00a0µV，降幅为 52.1%。',
    github: 'https://github.com/CLGTWDLL/STM',
    image: '/images/projects/stm-board.jpg',
    imageAlt: 'STM 实机硬件，绿色电路板上焊有运放、ADC/DAC 芯片并连接排线和接线端子',
    imageCaption: 'STM 实机硬件。',
    evidence: [],
  },
];
