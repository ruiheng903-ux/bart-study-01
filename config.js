window.BART_CONFIG = {
  // 实验标题与说明
  STUDY_TITLE: "气球任务",
  STUDY_SUBTITLE: "睡眠质量对风险决策的影响研究 · BART 实验",

  // 经典 BART 实验参数（已按买家要求设为 32 个正式气球）
  PRACTICE_BALLOONS: 2,     // 练习气球数（设为 0 可跳过练习）
  FORMAL_BALLOONS: 32,      // 正式气球总数：32 个
  MIN_BURST_PUMPS: 2,       // 最小爆破点
  MAX_BURST_PUMPS: 32,      // 最大爆破点
  POINTS_PER_PUMP: 1,       // 每次充气得分

  // 被试编号输入框提示（与问卷星对齐）
  ID_LABEL: "被试编号",
  ID_DESC: "开始前请填写主试发给你的被试编号，形如 P017-L 。",
  ID_PLACEHOLDER: "例如：P025-F",

  // 云端接口配置（已连接 Supabase 新加坡免费节点）
  SUPABASE_URL: "https://znjdhlmobeymacfrxwir.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_yaKJLSPjpzk5kwuqBl7J-w_Q-mS-1g6",

  // 主试数据后台访问密码（交付时可改为您指定的密码）
  ADMIN_PASSWORD: "bart2026"
};
