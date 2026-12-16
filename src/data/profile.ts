export const profile = {
  name: '李浩涵',
  englishName: 'Haohan Li',
  university: '重庆大学',
  universityEnglish: 'Chongqing University',
  college: '国家卓越工程师学院',
  email: '20244783@stu.cqu.edu.cn',
  github: 'https://github.com/CLGTWDLL',
  interests: ['具身智能', '机器人操作与运动控制'],
  researchInterests: ['具身智能', '机器人操作与运动控制', '运动规划', '柔顺力控', '受限操作'],
  introduction: '我在重庆大学国家卓越工程师学院学习，研究兴趣为具身智能、机器人操作与运动控制。项目经历包括七自由度/双臂机械臂的受限操作与柔顺控制研究，以及五杆轮腿机器人建模与控制、K230 视觉与云台电机联调、扫描隧道显微镜控制板与前置放大板设计。',
  major: null as string | null,
  educationPeriod: '2024.9 至今' as string | null,
  awards: [
    { name: 'VEX 亚洲公开赛 VEXU 全能奖', year: '2025–2026' },
    { name: 'VEX 亚洲公开赛 VEXU 一等奖', year: '2025–2026' },
    { name: '科创青禾全国 VEX 精英赛 VEXU 一等奖', year: '2026' },
    { name: '国家奖学金', year: '2025–2026 学年' },
    { name: '全国大学生电子设计竞赛重庆赛区省级三等奖', year: '2026' },
    { name: '重庆大学基础机器人训练赛冠军', year: '2024' },
  ] as { name: string; year: string }[],
  // Add your real PDF to public/files/, then set /files/lihaohan-cv.pdf here.
  resumeUrl: '/files/lihaohan-cv.pdf' as string | null,
};
