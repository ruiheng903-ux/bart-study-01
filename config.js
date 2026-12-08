window.BART_CONFIG = {
  // 实验标题与说明
  STUDY_TITLE: "气球风险决策任务 (BART)",
  STUDY_SUBTITLE: "睡眠质量与风险决策研究 · 实验部分",

  // 经典 BART 实验参数（可按买家要求随时调整）
  PRACTICE_BALLOONS: 2,     // 练习气球数（设为 0 可跳过练习）
  FORMAL_BALLOONS: 30,      // 正式气球总数（经典范式默认 30 个）
  MIN_BURST_PUMPS: 2,       // 最小爆破点
  MAX_BURST_PUMPS: 32,      // 最大爆破点（32 适合线上手机快速作答，亦可改为 64/128）
  POINTS_PER_PUMP: 1,       // 每次充气得分

  // 被试编号输入框提示（与问卷星对齐）
  ID_LABEL: "请输入您的实验编号（需与刚才问卷中填写的一致）",
  ID_PLACEHOLDER: "例如：手机号后四位 或 匿名代号",

  // 云端接口配置（已连接 Supabase 新加坡免费节点）
  SUPABASE_URL: "https://znjdhlmobeymacfrxwir.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_yaKJLSPjpzk5kwuqBl7J-w_Q-mS-1g6",

  // 主试数据后台访问密码（交付时可改为您指定的密码）
  ADMIN_PASSWORD: "bart2026"
};
