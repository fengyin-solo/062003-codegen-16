/**
 * 偶像养成事务所 — 全部数值规则集中配置
 * 调整平衡性时只需修改此文件
 */
export const GAME_CONFIG = {
  // ── 胜利 / 失败条件 ──
  victory: {
    targetGroups: 3,        // 需培养出道组合数
    totalDays: 1095,        // 3 年（天）
    requirePositiveProfit: true,
  },

  // ── 初始资源 ──
  initial: {
    money: 80000,
    fans: 200,
    traineeCount: 5,
    statMin: 18,
    statMax: 42,
    fatigue: 10,
    stress: 8,
  },

  // ── 五维属性键名 ──
  stats: ['vocal', 'dance', 'rap', 'looks', 'charm'],
  statLabels: {
    vocal: '唱功',
    dance: '舞蹈',
    rap: '说唱',
    looks: '颜值',
    charm: '魅力',
  },

  // ── 日程活动 ──
  activities: {
    vocal: {
      label: '声乐课',
      icon: '🎤',
      statGain: { vocal: [4, 7] },
      fatigue: [10, 14],
      stress: [2, 4],
      moneyCost: 400,
      requiresTraining: true,
    },
    dance: {
      label: '舞蹈课',
      icon: '💃',
      statGain: { dance: [4, 7] },
      fatigue: [12, 16],
      stress: [2, 4],
      moneyCost: 400,
      requiresTraining: true,
    },
    rap: {
      label: '说唱课',
      icon: '🎧',
      statGain: { rap: [4, 7] },
      fatigue: [10, 14],
      stress: [3, 5],
      moneyCost: 400,
      requiresTraining: true,
    },
    physical: {
      label: '体能训练',
      icon: '🏋️',
      statGain: { dance: [1, 3], looks: [0, 1] },
      fatigue: [6, 10],
      stress: [-2, 0],
      moneyCost: 250,
      requiresTraining: true,
    },
    rest: {
      label: '休息',
      icon: '😴',
      statGain: {},
      fatigue: [-28, -18],
      stress: [-10, -5],
      moneyCost: 0,
      requiresTraining: false,
    },
    pr: {
      label: '公关活动',
      icon: '📸',
      statGain: { charm: [2, 4], looks: [1, 3] },
      fatigue: [5, 8],
      stress: [6, 14],
      fansGain: [80, 250],
      moneyCost: 1200,
      requiresTraining: false,
    },
  },

  // ── 疲劳 / 压力阈值 ──
  thresholds: {
    fatigueExhausted: 75,   // 训练效果减半
    fatigueCollapse: 92,    // 强制休息
    stressHigh: 65,         // 训练效果 -20%
    stressBreakdown: 88,    // 当天无法训练
    statCap: 100,
  },

  // ── 每日运营成本 ──
  dailyCosts: {
    baseOperatingCost: 600,
    perTraineeCost: 250,
    perDebutedCost: 800,
    perGroupCost: 500,
  },

  // ── 周末内部评级 ──
  rating: {
    interval: 7,
    debutScoreThreshold: 58,  // 综合评分达标可出道
    minGroupSize: 2,
    maxGroupSize: 5,
    scoreWeights: {
      vocal: 0.22,
      dance: 0.22,
      rap: 0.16,
      looks: 0.2,
      charm: 0.2,
    },
  },

  // ── 单曲发行 ──
  single: {
    creationCost: 15000,
    baseSales: 800,
    statWeight: 0.45,
    fansWeight: 0.35,
    charmWeight: 0.2,
    revenuePerSale: 6,
    cooldownDays: 30,
  },

  // ── 练习生关系 ──
  relationships: {
    min: -100,
    max: 100,
    synergyThreshold: 55,       // 默契线
    competitionThreshold: -35,    // 竞争线
    synergyBonus: 0.25,           // 默契训练加成
    competitionStress: [12, 22],
    dailyDrift: [-3, 3],
    trainingTogether: [4, 9],
    statGapCompetition: 18,
    initialRange: [-15, 25],
  },

  // ── 随机事件 ──
  events: {
    dailyChance: 0.18,
    types: {
      negative_news: {
        label: '负面新闻',
        weight: 22,
        fansLoss: [150, 600],
        stressGain: [8, 18],
        description: '媒体曝出练习生训练期间发生冲突，粉丝舆论下滑。',
      },
      poaching: {
        label: '挖角危机',
        weight: 14,
        successChance: 0.28,
        description: '竞争对手试图挖走你旗下最有潜力的练习生！',
      },
      illness: {
        label: '生病',
        weight: 20,
        duration: [2, 4],
        statDecay: [1, 3],
        stressGain: [5, 10],
        description: '一名练习生身体不适，需要休养。',
      },
      inspiration: {
        label: '灵感爆发',
        weight: 22,
        statBoost: [6, 14],
        description: '一名练习生突然迸发出创作灵感，能力大幅提升！',
      },
      fan_surge: {
        label: '粉丝暴涨',
        weight: 22,
        fansGain: [300, 900],
        description: '一段练习室花絮意外走红，粉丝数激增！',
      },
    },
  },

  // ── 练习生名字池 ──
  names: [
    '林星遥', '苏晚晴', '陈予安', '顾念初', '沈知夏',
    '江月白', '陆清欢', '唐小满', '许未央', '韩鹿鸣',
    '方念慈', '宋时雨', '叶知秋', '周慕青', '赵星河',
  ],

  // ── 主题企划周 ──
  themeWeek: {
    interval: 30,
    duration: 7,
    startDay: 15,
    participationCost: 2000,
    themes: [
      {
        id: 'vocal_dance_summer',
        name: '夏日活力唱跳周',
        icon: '☀️',
        description: '炎炎夏日，用充满活力的唱跳舞台点燃舞台！',
        color: '#ff7b54',
        focusStats: ['vocal', 'dance'],
        dailyTasks: [
          { day: 1, activity: 'vocal', count: 3, description: '3人参与声乐课', reward: { fans: 200 } },
          { day: 2, activity: 'dance', count: 3, description: '3人参与舞蹈课', reward: { fans: 200 } },
          { day: 3, activity: 'vocal', count: 4, description: '4人参与声乐课', reward: { statBoost: { vocal: 2 } } },
          { day: 4, activity: 'dance', count: 4, description: '4人参与舞蹈课', reward: { statBoost: { dance: 2 } } },
          { day: 5, activity: 'pr', count: 2, description: '2人参与公关活动', reward: { fans: 500 } },
          { day: 6, activity: 'vocal', count: 5, description: '全员参与声乐课', reward: { statBoost: { vocal: 3 } } },
          { day: 7, activity: 'dance', count: 5, description: '全员参与舞蹈课', reward: { statBoost: { dance: 3 } } },
        ],
        midWeekEvent: {
          day: 4,
          name: '中期检查',
          description: '企划周过半，来检验一下练习生们的进步吧！',
          bonusMultiplier: 1.2,
        },
        finalRewards: {
          perfect: {
            title: '唱跳全能王',
            fans: 3000,
            statBoost: { vocal: 5, dance: 5 },
            money: 8000,
          },
          good: {
            title: '活力练习生',
            fans: 1500,
            statBoost: { vocal: 2, dance: 2 },
            money: 3000,
          },
          participation: {
            title: '企划参与者',
            fans: 500,
            statBoost: {},
            money: 500,
          },
        },
      },
      {
        id: 'hiphop_storm',
        name: '嘻哈风暴周',
        icon: '🎧',
        description: '地下嘻哈风暴来袭，说唱舞蹈双重挑战！',
        color: '#9b59b6',
        focusStats: ['rap', 'dance'],
        dailyTasks: [
          { day: 1, activity: 'rap', count: 3, description: '3人参与说唱课', reward: { fans: 200 } },
          { day: 2, activity: 'dance', count: 3, description: '3人参与舞蹈课', reward: { fans: 200 } },
          { day: 3, activity: 'rap', count: 4, description: '4人参与说唱课', reward: { statBoost: { rap: 2 } } },
          { day: 4, activity: 'physical', count: 3, description: '3人体能训练', reward: { statBoost: { dance: 2 } } },
          { day: 5, activity: 'rap', count: 5, description: '全员参与说唱课', reward: { fans: 600 } },
          { day: 6, activity: 'dance', count: 4, description: '4人参与舞蹈课', reward: { statBoost: { dance: 3 } } },
          { day: 7, activity: 'pr', count: 3, description: '3人参与公关活动', reward: { fans: 800 } },
        ],
        midWeekEvent: {
          day: 4,
          name: 'Freestyle Battle',
          description: '即兴说唱对决，展现真正的嘻哈实力！',
          bonusMultiplier: 1.25,
        },
        finalRewards: {
          perfect: {
            title: '嘻哈霸主',
            fans: 3000,
            statBoost: { rap: 5, dance: 5 },
            money: 8000,
          },
          good: {
            title: '说唱新星',
            fans: 1500,
            statBoost: { rap: 2, dance: 2 },
            money: 3000,
          },
          participation: {
            title: '嘻哈爱好者',
            fans: 500,
            statBoost: {},
            money: 500,
          },
        },
      },
      {
        id: 'ballad_week',
        name: '抒情Ballad周',
        icon: '🎵',
        description: '用歌声传递情感，唱功与魅力的双重考验！',
        color: '#3498db',
        focusStats: ['vocal', 'charm'],
        dailyTasks: [
          { day: 1, activity: 'vocal', count: 3, description: '3人参与声乐课', reward: { fans: 200 } },
          { day: 2, activity: 'pr', count: 2, description: '2人参与公关活动', reward: { statBoost: { charm: 2 } } },
          { day: 3, activity: 'vocal', count: 4, description: '4人参与声乐课', reward: { statBoost: { vocal: 2 } } },
          { day: 4, activity: 'rest', count: 2, description: '2人休息调整状态', reward: { stressRelief: 15 } },
          { day: 5, activity: 'vocal', count: 5, description: '全员参与声乐课', reward: { fans: 500 } },
          { day: 6, activity: 'pr', count: 3, description: '3人参与公关活动', reward: { statBoost: { charm: 3 } } },
          { day: 7, activity: 'vocal', count: 4, description: '4人参与声乐课', reward: { statBoost: { vocal: 3 } } },
        ],
        midWeekEvent: {
          day: 4,
          name: '情感表达课',
          description: '学习如何用歌声传递真挚的情感。',
          bonusMultiplier: 1.2,
        },
        finalRewards: {
          perfect: {
            title: '情歌王子',
            fans: 3000,
            statBoost: { vocal: 5, charm: 5 },
            money: 8000,
          },
          good: {
            title: '灵魂歌手',
            fans: 1500,
            statBoost: { vocal: 2, charm: 2 },
            money: 3000,
          },
          participation: {
            title: 'Ballad学徒',
            fans: 500,
            statBoost: {},
            money: 500,
          },
        },
      },
      {
        id: 'performance_week',
        name: '全能舞台周',
        icon: '🌟',
        description: '全方位舞台挑战，唱跳说颜魅全面考验！',
        color: '#f1c40f',
        focusStats: ['vocal', 'dance', 'looks', 'charm'],
        dailyTasks: [
          { day: 1, activity: 'vocal', count: 3, description: '3人参与声乐课', reward: { fans: 150 } },
          { day: 2, activity: 'dance', count: 3, description: '3人参与舞蹈课', reward: { fans: 150 } },
          { day: 3, activity: 'physical', count: 4, description: '4人体能训练', reward: { statBoost: { looks: 2 } } },
          { day: 4, activity: 'pr', count: 3, description: '3人参与公关活动', reward: { statBoost: { charm: 2 } } },
          { day: 5, activity: 'vocal', count: 4, description: '4人参与声乐课', reward: { statBoost: { vocal: 2 } } },
          { day: 6, activity: 'dance', count: 4, description: '4人参与舞蹈课', reward: { statBoost: { dance: 2 } } },
          { day: 7, activity: 'pr', count: 4, description: '4人参与公关活动', reward: { fans: 800 } },
        ],
        midWeekEvent: {
          day: 4,
          name: '形象造型日',
          description: '打造完美舞台形象，颜值魅力双重提升！',
          bonusMultiplier: 1.15,
        },
        finalRewards: {
          perfect: {
            title: '舞台全能王',
            fans: 4000,
            statBoost: { vocal: 3, dance: 3, looks: 3, charm: 3 },
            money: 10000,
          },
          good: {
            title: '全能新星',
            fans: 2000,
            statBoost: { vocal: 1, dance: 1, looks: 1, charm: 1 },
            money: 4000,
          },
          participation: {
            title: '舞台追光者',
            fans: 600,
            statBoost: {},
            money: 800,
          },
        },
      },
    ],
  },

  // ── 存档 ──
  storage: {
    savesKey: 'idol-agency-saves-v1',
    themeKey: 'idol-agency-theme',
    maxSlots: 5,
  },
}
