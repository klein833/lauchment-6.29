import { PointerEvent, useEffect, useState } from "react";

const imgImage4 = "/figma-assets/logo-cat.png";
const imgImage8 = "/figma-assets/ai-cat.png";
const imgEllipse1 = "/figma-assets/ellipse-left.svg";
const imgEllipse3 = "/figma-assets/ellipse-right.svg";
const imgEllipse2 = "/figma-assets/ellipse-large.svg";
const imgAddButton = "/figma-assets/add-button.svg";
const imgSendButton = "/figma-assets/send-button.svg";
const imgArrowFilled = "/figma-assets/arrow-filled.svg";
const imgPixelPet = "/figma-assets/launchmate-pixel-pet.svg";
const imgStaticPet = "/figma-assets/launchmate-static-pet.png";
const imgIpPet = "/figma-assets/launchmate-ip-pet.png";
const imgWorkbenchLogo = "/figma-assets/workbench-logo.png";
const imgWorkbenchAiCat = "/figma-assets/workbench-ai-cat.png";
const imgWorkbenchAvatar = "/figma-assets/workbench-avatar.png";
const imgWorkbenchMainPoster = "/figma-assets/workbench-main-poster.png";
const imgWorkbenchThumbGreen = "/figma-assets/workbench-thumb-green.png";
const imgWorkbenchThumbYellow = "/figma-assets/workbench-thumb-yellow.png";
const imgWorkbenchTrash = "/figma-assets/workbench-trash.svg";
const imgWorkbenchPerson = "/figma-assets/workbench-person.svg";
const imgWorkbenchSend = "/figma-assets/workbench-send.svg";
const imgWorkbenchCursor = "/figma-assets/workbench-cursor.svg";
const imgWorkbenchText = "/figma-assets/workbench-text.svg";
const imgWorkbenchPhoto = "/figma-assets/workbench-photo.svg";
const imgWorkbenchAdjust = "/figma-assets/workbench-adjust.svg";

const promptPrefix = "让 LaunchMate 帮你策划";
const promptExamples = [
  `${promptPrefix}一场校园社团招新活动`,
  `${promptPrefix}一场新品发布会预热活动`,
  `${promptPrefix}一次会员日促销活动`,
  `${promptPrefix}一个社群裂变打卡活动`,
  `${promptPrefix}一场大学生暑期拉新活动`
];

const assistantTips = [
  "618 后可以做一波复购唤醒，主打限时返场和老客专属福利。",
  "小红书更适合先讲真实使用场景，再把活动福利藏进结尾 CTA。",
  "朋友圈活动建议把门槛降到一句话参与，转化会更轻。",
  "抖音方向可以试试挑战话题 + 模板化口播，方便用户跟拍。",
  "最近适合提前准备七夕、开学季和暑期收官的活动钩子。"
];

const platformFilters = ["全部", "小红书", "抖音", "公众号", "朋友圈", "视频号"];
const taskFilters = [
  "全部",
  "新品推广",
  "活动招募",
  "门店开业",
  "节日营销",
  "内容种草",
  "账号涨粉",
  "促销转化",
  "社群裂变"
];

const templateCards = [
  {
    title: "夏日新品试用招募",
    platform: "小红书",
    type: "活动招募",
    usage: "2.3k 人使用",
    image: imgWorkbenchMainPoster,
    ratio: "portrait"
  },
  {
    title: "护肤新品首发种草",
    platform: "朋友圈",
    type: "新品推广",
    usage: "1.8k 人收藏",
    image: imgWorkbenchThumbGreen,
    ratio: "landscape"
  },
  {
    title: "会员日限时福利",
    platform: "公众号",
    type: "促销转化",
    usage: "3.1k 人使用",
    ratio: "square"
  },
  {
    title: "咖啡店新品菜单",
    platform: "小红书",
    type: "内容种草",
    usage: "1.2k 人收藏",
    ratio: "tall"
  },
  {
    title: "校园社团招新计划",
    platform: "视频号",
    type: "活动招募",
    usage: "980 人使用",
    ratio: "portrait"
  },
  {
    title: "周末门店开业预热",
    platform: "朋友圈",
    type: "门店开业",
    usage: "1.6k 人使用",
    ratio: "wide"
  },
  {
    title: "短视频口播封面",
    platform: "抖音",
    type: "账号涨粉",
    usage: "2.7k 人收藏",
    ratio: "short"
  },
  {
    title: "节日礼盒促销海报",
    platform: "小红书",
    type: "节日营销",
    usage: "2.1k 人使用",
    image: imgWorkbenchThumbYellow,
    ratio: "landscape"
  },
  {
    title: "社群裂变邀请卡",
    platform: "朋友圈",
    type: "社群裂变",
    usage: "1.4k 人使用",
    ratio: "square"
  },
  {
    title: "品牌直播预约提醒",
    platform: "公众号",
    type: "促销转化",
    usage: "860 人收藏",
    ratio: "portrait"
  },
  {
    title: "真实用户反馈合集",
    platform: "小红书",
    type: "内容种草",
    usage: "1.9k 人使用",
    ratio: "tall"
  },
  {
    title: "新品体验官招募",
    platform: "视频号",
    type: "活动招募",
    usage: "2.5k 人使用",
    image: imgWorkbenchThumbGreen,
    ratio: "wide"
  },
  {
    title: "门店周年庆物料",
    platform: "朋友圈",
    type: "门店开业",
    usage: "1.1k 人收藏",
    ratio: "portrait"
  },
  {
    title: "618 复购唤醒计划",
    platform: "公众号",
    type: "促销转化",
    usage: "3.6k 人使用",
    ratio: "short"
  },
  {
    title: "新品开箱内容脚本",
    platform: "抖音",
    type: "内容种草",
    usage: "2.2k 人收藏",
    ratio: "square"
  }
];

const radarPlatforms = ["全部", "小红书", "抖音", "公众号", "视频号", "B站", "微博"];
const radarIndustries = ["全部行业", "美妆个护", "餐饮美食", "校园教育", "电商零售", "生活方式", "母婴亲子"];
const radarTimes = ["实时", "24小时", "7天"];

const focusHotspots = [
  {
    title: "毕业季内容进入上升期",
    meta: "最近24小时相关内容增长 126%",
    image: imgWorkbenchMainPoster,
    size: "large"
  },
  {
    title: "夏日低卡饮品受追捧",
    meta: "餐饮美食 · 增长 94%",
    image: imgWorkbenchThumbGreen,
    size: "small"
  },
  {
    title: "早八通勤妆分享增长快",
    meta: "美妆个护 · 增长 78%",
    image: imgWorkbenchThumbYellow,
    size: "small"
  }
];

const risingHotspots = [
  {
    rank: "01",
    title: "低成本毕业照",
    platform: "小红书",
    growth: "86%",
    summary: "学生党毕业照拍摄和氛围感穿搭正在升温",
    tags: ["校园", "摄影", "穿搭"],
    image: imgWorkbenchMainPoster
  },
  {
    rank: "02",
    title: "夏日低卡饮品",
    platform: "抖音",
    growth: "74%",
    summary: "轻负担饮品、冰杯搭配和便利店组合内容更容易被收藏",
    tags: ["餐饮", "夏日", "种草"],
    image: imgWorkbenchThumbGreen
  },
  {
    rank: "03",
    title: "早八通勤妆",
    platform: "小红书",
    growth: "69%",
    summary: "快速出门、清透底妆和学生党平价单品成为主要切入点",
    tags: ["美妆", "通勤", "学生党"],
    image: imgWorkbenchThumbYellow
  },
  {
    rank: "04",
    title: "端午礼盒轻量化",
    platform: "公众号",
    growth: "61%",
    summary: "品牌更适合用小规格礼盒、试吃装和亲友分享场景切入",
    tags: ["节日", "礼盒", "电商"]
  },
  {
    rank: "05",
    title: "周末城市轻徒步",
    platform: "B站",
    growth: "57%",
    summary: "城市周边路线、装备清单和新手友好攻略持续升温",
    tags: ["生活方式", "户外", "攻略"]
  }
];

const marketingNodes = [
  {
    name: "儿童节",
    distance: "还有 5 天",
    industries: "母婴亲子 / 教育 / 零食",
    suggestion: "突出陪伴感和轻量互动，适合做亲子打卡活动。"
  },
  {
    name: "端午节",
    distance: "还有 12 天",
    industries: "餐饮 / 礼盒 / 本地生活",
    suggestion: "用礼赠、试吃和节日限定包装提升转化。"
  },
  {
    name: "父亲节",
    distance: "还有 18 天",
    industries: "男士护理 / 家电 / 服饰",
    suggestion: "适合从实用礼物和情绪表达两个角度切入。"
  },
  {
    name: "夏至",
    distance: "还有 21 天",
    industries: "饮品 / 防晒 / 户外",
    suggestion: "适合强调清爽、降温、防晒和夏日生活方式。"
  }
];

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function MarketingPetAssistant() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isBubbleOpen, setIsBubbleOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const [side, setSide] = useState<"left" | "right">("right");
  const [offsetY, setOffsetY] = useState(430);
  const [dragStart, setDragStart] = useState<{
    pointerX: number;
    pointerY: number;
    offsetY: number;
  } | null>(null);

  useEffect(() => {
    if (window.sessionStorage.getItem("launchmatePetDismissed") === "true") {
      setIsBubbleOpen(false);
      return;
    }

    const firstTimer = window.setTimeout(() => {
      setIsBubbleOpen(true);
    }, 4200);

    const tipTimer = window.setInterval(() => {
      setTipIndex((index) => (index + 1) % assistantTips.length);
      setIsBubbleOpen(true);
    }, 22000);

    return () => {
      window.clearTimeout(firstTimer);
      window.clearInterval(tipTimer);
    };
  }, []);

  const clampOffsetY = (value: number) => {
    const maxY = Math.max(220, window.innerHeight - 250);
    return Math.min(Math.max(value, 220), maxY);
  };

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragStart({
      pointerX: event.clientX,
      pointerY: event.clientY,
      offsetY
    });
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!dragStart) return;

    const movedX = event.clientX - dragStart.pointerX;
    const movedY = event.clientY - dragStart.pointerY;

    if (Math.abs(movedX) < 6 && Math.abs(movedY) < 6) return;

    const nextY = clampOffsetY(dragStart.offsetY + movedY);
    setOffsetY(nextY);

    if (Math.abs(movedX) > 120) {
      setSide(event.clientX < window.innerWidth / 2 ? "left" : "right");
    }
  };

  const handlePointerUp = () => {
    setDragStart(null);
  };

  const closeBubble = () => {
    setIsBubbleOpen(false);
    window.sessionStorage.setItem("launchmatePetDismissed", "true");
  };

  return (
    <aside
      className={[
        "pet-assistant",
        `pet-assistant-${side}`,
        isCollapsed ? "is-collapsed" : "",
        isBubbleOpen && !isCollapsed ? "has-bubble" : ""
      ].join(" ")}
      style={{ top: `${offsetY}px` }}
      aria-label="LaunchMate 营销助手"
    >
      {isBubbleOpen && !isCollapsed && (
        <div className="pet-bubble" role="status">
          <button
            className="pet-bubble-close"
            type="button"
            aria-label="关闭助手提示"
            onClick={closeBubble}
          >
            ×
          </button>
          <p className="pet-bubble-kicker">运营搭子提示</p>
          <p>{assistantTips[tipIndex]}</p>
        </div>
      )}

      <button
        className="pet-toggle"
        type="button"
        aria-label={isCollapsed ? "展开 LaunchMate 营销助手" : "打开 LaunchMate 营销助手提示"}
        onClick={() => {
          if (isCollapsed) {
            setIsCollapsed(false);
            return;
          }

          setIsBubbleOpen((open) => !open);
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <span className="pet-character" aria-hidden="true">
          <img className="pet-pixel-image" src={imgPixelPet} alt="" />
          <svg className="pet-drawn-svg" viewBox="0 0 320 320" role="img">
            <defs>
              <radialGradient id="petPurpleGlow" cx="38%" cy="20%" r="82%">
                <stop offset="0%" stopColor="#dba8ff" />
                <stop offset="42%" stopColor="#9855ff" />
                <stop offset="100%" stopColor="#5122d0" />
              </radialGradient>
              <linearGradient id="petPurpleDeep" x1="66" y1="36" x2="272" y2="276">
                <stop offset="0%" stopColor="#c985ff" />
                <stop offset="48%" stopColor="#7c3ff0" />
                <stop offset="100%" stopColor="#38149c" />
              </linearGradient>
              <radialGradient id="petFaceSoft" cx="45%" cy="34%" r="72%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="72%" stopColor="#fffefe" />
                <stop offset="100%" stopColor="#efe8ff" />
              </radialGradient>
              <radialGradient id="petEye" cx="36%" cy="27%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="18%" stopColor="#ffffff" />
                <stop offset="20%" stopColor="#352185" />
                <stop offset="100%" stopColor="#12064d" />
              </radialGradient>
              <linearGradient id="petBelly" x1="182" y1="202" x2="260" y2="300">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f0e9ff" />
              </linearGradient>
              <filter id="petSoftShadow" x="-35%" y="-35%" width="170%" height="180%">
                <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#7144df" floodOpacity="0.22" />
              </filter>
            </defs>
            <g filter="url(#petSoftShadow)" className="pet-svg-breathe">
              <path
                className="pet-ear-left"
                d="M64 116C17 80 24 28 78 31c59 4 107 48 119 101-48 31-101 21-133-16Z"
                fill="url(#petPurpleGlow)"
              />
              <path
                className="pet-ear-right"
                d="M190 44c17-62 82-64 109-9 30 62 7 132-40 163-43-35-85-93-69-154Z"
                fill="url(#petPurpleGlow)"
              />
              <path
                d="M119 116c16-54 116-86 174-30 49 48 45 129 1 179-52 59-154 45-184-23-19-42-11-87 9-126Z"
                fill="#4c20c2"
                opacity="0.22"
              />
              <path
                d="M104 122c8-70 119-105 184-42 54 52 49 142 0 193-56 59-164 38-190-39-13-38-5-78 6-112Z"
                fill="url(#petPurpleDeep)"
              />
              <path
                d="M128 113c41-42 118-50 164-6-26-17-75-20-115 0-35 18-57 50-60 88-11-31-7-61 11-82Z"
                fill="#d9a6ff"
                opacity="0.26"
              />
              <path
                d="M188 210c36-10 76 17 82 63 4 32-22 47-58 36-39-12-62-44-51-72 5-14 14-23 27-27Z"
                fill="url(#petBelly)"
              />
              <ellipse
                className="pet-face-shape"
                cx="178"
                cy="151"
                rx="82"
                ry="63"
                fill="url(#petFaceSoft)"
                transform="rotate(-12 178 151)"
              />
              <path
                d="M94 147c-3 29 24 67 74 76 57 11 103-18 114-57-8 55-58 84-119 71-55-12-85-56-69-90Z"
                fill="#d9ccff"
                opacity="0.2"
              />
              <path d="M123 162c-8 6-20 2-23-7" stroke="#1b0b59" strokeWidth="5" strokeLinecap="round" fill="none" />
              <ellipse cx="137" cy="160" rx="18" ry="27" fill="url(#petEye)" transform="rotate(-16 137 160)" />
              <ellipse cx="216" cy="129" rx="18" ry="27" fill="url(#petEye)" transform="rotate(-13 216 129)" />
              <circle cx="131" cy="149" r="6.5" fill="#ffffff" />
              <circle cx="210" cy="117" r="6.5" fill="#ffffff" />
              <ellipse cx="131" cy="188" rx="20" ry="12" fill="#ff99c9" opacity="0.42" />
              <ellipse cx="235" cy="164" rx="20" ry="12" fill="#ff99c9" opacity="0.42" />
              <path d="M181 181c12-10 29-4 29 11 0 17-19 27-32 13-9-9-7-17 3-24Z" fill="#16074c" />
              <path d="M190 201c7-7 18-5 22 3-7 9-18 11-26 4 1-3 2-5 4-7Z" fill="#ff6c9b" />
              <path d="M253 200c27-5 49 11 58 38 5 16-7 29-24 22-29-12-45-34-34-60Z" fill="url(#petPurpleDeep)" />
              <g className="pet-grip-hand">
                <ellipse cx="292" cy="147" rx="17" ry="28" fill="#ffffff" />
                <rect x="281" y="118" width="34" height="15" rx="9" fill="#ffffff" />
                <rect x="283" y="136" width="36" height="15" rx="9" fill="#ffffff" />
                <rect x="282" y="154" width="33" height="15" rx="9" fill="#ffffff" />
                <path d="M285 121c10 5 18 5 29 1M287 139c10 5 19 5 30 1M286 157c9 5 17 5 27 1" stroke="#e7defb" strokeWidth="2" strokeLinecap="round" />
              </g>
              <path
                d="M81 224c19-28 52-32 71-10 13 16 3 43-22 48-29 7-60-10-49-38Z"
                fill="url(#petPurpleDeep)"
              />
              <ellipse cx="116" cy="236" rx="29" ry="21" fill="#ffffff" transform="rotate(-15 116 236)" />
            </g>
          </svg>
        </span>
        <span className="pet-mini-label">AI</span>
      </button>

      {!isCollapsed && (
        <button
          className="pet-collapse"
          type="button"
          aria-label="收起桌宠助手"
          onClick={() => {
            setIsCollapsed(true);
            setIsBubbleOpen(false);
          }}
        >
          收起
        </button>
      )}
    </aside>
  );
}

function StaticMarketingPetAssistant({ tips = assistantTips }: { tips?: string[] }) {
  const [isBubbleVisible, setIsBubbleVisible] = useState(true);
  const [petTipIndex, setPetTipIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        setIsBubbleVisible((visible) => {
          if (visible) return false;

          setPetTipIndex((index) => (index + 1) % tips.length);
          return true;
        });
      },
      isBubbleVisible ? 6000 : 9000
    );

    return () => window.clearTimeout(timer);
  }, [isBubbleVisible, tips.length]);

  const handlePetClick = () => {
    setPetTipIndex((index) => (index + 1) % tips.length);
    setIsBubbleVisible(true);
  };

  return (
    <aside
      className="static-pet-assistant"
      aria-label="LaunchMate 营销助手提示"
    >
      {isBubbleVisible && (
        <div className="static-pet-bubble" role="status">
          <p className="static-pet-kicker">运营搭子提示</p>
          <p>{tips[petTipIndex]}</p>
        </div>
      )}
      <div
        className="static-pet-drag"
        role="button"
        tabIndex={0}
        aria-label="查看 LaunchMate 营销助手提示"
        onClick={handlePetClick}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handlePetClick();
          }
        }}
      >
        <img className="static-pet-image" src={imgIpPet} alt="LaunchMate 营销助手" draggable={false} />
      </div>
    </aside>
  );
}

function WorkbenchPageV2({ onBack }: { onBack: () => void }) {
  const tabs = ["主视觉", "小红书", "朋友圈海报", "公众号首图", "横版Banner"];
  const tools = [
    { label: "选择元素", icon: imgWorkbenchCursor },
    { label: "修改文字", icon: imgWorkbenchText },
    { label: "修改文字", icon: imgWorkbenchPhoto },
    { label: "修改文字", icon: imgWorkbenchAdjust },
    { label: "更多", chevron: true }
  ];
  const versions = [
    { label: "版本2", image: imgWorkbenchThumbGreen, current: true },
    { label: "版本2", image: imgWorkbenchThumbGreen },
    { label: "版本3", image: imgWorkbenchThumbYellow }
  ];

  return (
    <main className="workbench-page workbench-page-v2" aria-label="LaunchMate 工作台">
      <header className="workbench-header">
        <div className="workbench-header-left">
          <button className="workbench-back" type="button" aria-label="返回首页" onClick={onBack}>
            ‹
          </button>
          <div className="workbench-brand">
            <img src={imgWorkbenchLogo} alt="" />
            <span>LaunchMate</span>
          </div>
          <button className="workbench-title" type="button">
            夏日新品试用活动
            <span>⌄</span>
          </button>
        </div>
        <div className="workbench-actions">
          <button type="button">保存</button>
          <button type="button" className="workbench-export">
            导出
          </button>
        </div>
      </header>

      <section className="workbench-shell">
        <aside className="assistant-panel">
          <div className="panel-title">
            <div>
              <img src={imgWorkbenchAiCat} alt="" />
              <span>AI 创意助手</span>
            </div>
            <button className="clear-chat-button" type="button">
              <img src={imgWorkbenchTrash} alt="" />
              <span>清空对话</span>
            </button>
          </div>

          <div className="chat-stream">
            <div className="assistant-row">
              <img src={imgWorkbenchAvatar} alt="" />
              <div className="assistant-message">
                我已理解您的活动需求：
                <br />
                为新品试用活动生成宣传主视觉和配套文案。
                <br />
                还需要确认几个创意偏好
              </div>
            </div>

            <div className="info-tags">
              <p>我已识别到的信息</p>
              <div>
                <span>活动</span>
                <strong>新品试用</strong>
                <span>渠道</span>
                <strong>小红书</strong>
                <span>目标</span>
                <strong>吸引报名</strong>
              </div>
            </div>

            <div className="assistant-row compact">
              <img src={imgWorkbenchAvatar} alt="" />
              <div className="choice-card">
                <p>希望主视觉是什么风格？</p>
                <div className="choice-list">
                  <button className="selected">清新自然</button>
                  <button>年轻活力</button>
                  <button>高级简约</button>
                </div>
              </div>
            </div>

            <div className="assistant-row compact">
              <img src={imgWorkbenchAvatar} alt="" />
              <div className="choice-card">
                <p>主要面向谁？</p>
                <div className="choice-list">
                  <button>新手用户</button>
                  <button className="selected">大学生</button>
                  <button>精致白领</button>
                </div>
              </div>
            </div>

            <div className="assistant-row compact">
              <img src={imgWorkbenchAvatar} alt="" />
              <div className="choice-card">
                <p>主要目的是什么？</p>
                <div className="choice-list">
                  <button className="selected">轻松种草</button>
                  <button>直接转化</button>
                  <button>品牌感</button>
                </div>
              </div>
            </div>

            <div className="user-reply">
              希望清新自然，面向大学生，文案亲和一点
              <span><img src={imgWorkbenchPerson} alt="" /></span>
            </div>

            <div className="assistant-row compact">
              <img src={imgWorkbenchAvatar} alt="" />
              <div className="assistant-message short">好的！我会按照你的偏好生成主视觉方向和文案内容</div>
            </div>

            <div className="typing-dot">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="chat-input">
            <span>继续补充或修改，例如：颜色更明亮，标题更突出</span>
            <button type="button"><img src={imgWorkbenchSend} alt="" /></button>
          </div>
        </aside>

        <section className="canvas-panel">
          <nav className="creative-tabs" aria-label="创意类型">
            {tabs.map((tab, index) => (
              <button className={index === 0 ? "active" : ""} type="button" key={tab}>
                {tab}
              </button>
            ))}
          </nav>

          <div className="tool-strip">
            {tools.map((tool, index) => (
              <button className={index === 0 ? "active" : ""} type="button" key={`${tool.label}-${index}`}>
                {tool.icon && <img src={tool.icon} alt="" />}
                {tool.label}
              </button>
            ))}
          </div>

          <div className="poster-preview">
            <img className="poster-asset" src={imgWorkbenchMainPoster} alt="夏日新品试用活动主视觉" />
          </div>

          <div className="version-row">
            <p>方案版本</p>
            <div className="version-list">
              {versions.map((item, index) => (
                <button type="button" className={index === 0 ? "active" : ""} key={`${item.label}-${index}`}>
                  <img className="mini-poster" src={item.image} alt="" />
                  <span>{item.label}</span>
                  {item.current && <span>当前版本</span>}
                </button>
              ))}
              <button type="button" className="new-version">
                +
                <span>新建版本</span>
              </button>
            </div>
          </div>
        </section>

        <aside className="suggestion-panel">
          <div className="suggestion-title">AI方案建议</div>
        </aside>
      </section>
    </main>
  );
}

function WorkbenchPageClean({ onBack }: { onBack: () => void }) {
  const [hasCanvasSelection, setHasCanvasSelection] = useState(true);
  const [localEditDraft, setLocalEditDraft] = useState("");
  const [isRightPetOpen, setIsRightPetOpen] = useState(false);
  const tabs = ["主视觉", "小红书", "朋友圈海报", "公众号首图", "横版Banner"];
  const quickEditTags = ["更醒目", "更年轻", "强化利益点", "颜色更清爽", "其他内容不变"];
  const marketingSuggestions = [
    { label: "标题更醒目", prompt: "请把主标题改得更醒目一点，保留清新自然的感觉。" },
    { label: "强化免费试用", prompt: "请强化“免费试用”的利益点，让用户一眼看到参与价值。" },
    { label: "产品图放大", prompt: "请适当放大产品图，让新品试用的主体更突出。" },
    { label: "CTA 更有行动感", prompt: "请把报名按钮文案改得更有行动感，促进用户立即参与。" },
    { label: "减少装饰元素", prompt: "请减少不必要的装饰元素，让标题、产品和报名入口更清楚。" }
  ];
  const tools = [
    { label: "选择元素", icon: imgWorkbenchCursor },
    { label: "修改文字", icon: imgWorkbenchText },
    { label: "替换图片", icon: imgWorkbenchPhoto },
    { label: "调整", icon: imgWorkbenchAdjust },
    { label: "更多", chevron: true }
  ];
  const versions = [
    { label: "版本2", image: imgWorkbenchThumbGreen, current: true },
    { label: "版本2", image: imgWorkbenchThumbGreen },
    { label: "版本3", image: imgWorkbenchThumbYellow }
  ];

  return (
    <main className="workbench-clean" aria-label="LaunchMate 工作台">
      <header className="workbench-clean__header">
        <div className="workbench-clean__nav-left">
          <button className="workbench-clean__back" type="button" aria-label="返回首页" onClick={onBack}>
            ‹
          </button>
          <div className="workbench-clean__brand">
            <span className="workbench-clean__logo-crop" aria-hidden="true">
              <img src={imgImage4} alt="" />
            </span>
            <span>LaunchMate</span>
          </div>
          <button className="workbench-clean__title" type="button">
            夏日新品试用活动
            <ChevronDownIcon className="workbench-clean__chevron" />
          </button>
        </div>
        <div className="workbench-clean__actions">
          <button type="button">保存</button>
          <button type="button" className="workbench-clean__export">
            导出
          </button>
        </div>
      </header>

      <section className="workbench-clean__body">
        <aside className="workbench-clean__panel workbench-clean__chat">
          <div className="workbench-clean__panel-head">
            <div className="workbench-clean__panel-title">
              <span className="workbench-clean__logo-crop workbench-clean__logo-crop--small" aria-hidden="true">
                <img src={imgImage4} alt="" />
              </span>
              <span>AI 创意助手</span>
            </div>
            <button className="workbench-clean__clear" type="button">
              <img src={imgWorkbenchTrash} alt="" />
              <span>清空对话</span>
            </button>
          </div>

          <div className="workbench-clean__chat-scroll">
            <div className="workbench-clean__message-row">
              <img className="workbench-clean__avatar" src={imgWorkbenchAvatar} alt="" />
              <div className="workbench-clean__bubble">
                我已理解您的活动需求：
                <br />
                为新品试用活动生成宣传主视觉和配套文案。
                <br />
                还需要确认几个创意偏好
              </div>
            </div>

            <div className="workbench-clean__summary-card">
              <p>需求摘要</p>
              <dl>
                <div>
                  <dt>活动</dt>
                  <dd>新品试用</dd>
                </div>
                <div>
                  <dt>渠道</dt>
                  <dd>小红书</dd>
                </div>
                <div>
                  <dt>目标</dt>
                  <dd>吸引报名</dd>
                </div>
                <div>
                  <dt>受众</dt>
                  <dd>大学生</dd>
                </div>
                <div>
                  <dt>风格</dt>
                  <dd>清新自然</dd>
                </div>
              </dl>
            </div>

            <div className="workbench-clean__message-row">
              <img className="workbench-clean__avatar" src={imgWorkbenchAvatar} alt="" />
              <div className="workbench-clean__choice-card">
                <p>希望主视觉是什么风格？</p>
                <div>
                  <button className="is-selected" type="button">清新自然</button>
                  <button type="button">年轻活力</button>
                  <button type="button">高级简约</button>
                </div>
              </div>
            </div>

            <div className="workbench-clean__message-row">
              <img className="workbench-clean__avatar" src={imgWorkbenchAvatar} alt="" />
              <div className="workbench-clean__choice-card">
                <p>主要面向谁？</p>
                <div>
                  <button type="button">新手用户</button>
                  <button className="is-selected" type="button">大学生</button>
                  <button type="button">精致白领</button>
                </div>
              </div>
            </div>

            <div className="workbench-clean__message-row">
              <img className="workbench-clean__avatar" src={imgWorkbenchAvatar} alt="" />
              <div className="workbench-clean__choice-card">
                <p>主要目的是什么？</p>
                <div>
                  <button className="is-selected" type="button">轻松种草</button>
                  <button type="button">直接转化</button>
                  <button type="button">品牌感</button>
                </div>
              </div>
            </div>

            <div className="workbench-clean__user-row">
              <div className="workbench-clean__user-bubble">希望清新自然，面向大学生，文案亲和一点</div>
              <span><img src={imgWorkbenchPerson} alt="" /></span>
            </div>

            <div className="workbench-clean__message-row">
              <img className="workbench-clean__avatar" src={imgWorkbenchAvatar} alt="" />
              <div className="workbench-clean__bubble workbench-clean__bubble--short">
                好的！我会按照你的偏好生成主视觉方向和文案内容
              </div>
            </div>

            <div className="workbench-clean__typing" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="workbench-clean__composer">
            {hasCanvasSelection && (
              <div className="workbench-clean__selected-target">
                <span>已选中：1. 主标题</span>
                <button type="button" aria-label="取消选中" onClick={() => setHasCanvasSelection(false)}>
                  ×
                </button>
              </div>
            )}
            <div className="workbench-clean__quick-edits" aria-label="快捷修改">
              {quickEditTags.map((tag) => (
                <button type="button" key={tag} onClick={() => setLocalEditDraft(tag)}>
                  {tag}
                </button>
              ))}
            </div>
            <div className="workbench-clean__input">
              <textarea
                value={localEditDraft}
                onChange={(event) => setLocalEditDraft(event.target.value)}
                placeholder="告诉我你想如何修改“主标题”……"
                rows={2}
              />
              <button type="button" aria-label="发送">
                <img src={imgWorkbenchSend} alt="" />
              </button>
            </div>
            <p className="workbench-clean__ai-note">内容由 AI 生成，可继续补充或修改</p>
          </div>
        </aside>

        <section className="workbench-clean__panel workbench-clean__canvas">
          <nav className="workbench-clean__tabs" aria-label="创意类型">
            {tabs.map((tab, index) => (
              <button className={index === 0 ? "is-active" : ""} type="button" key={tab}>
                {tab}
              </button>
            ))}
          </nav>

          <div className="workbench-clean__tools">
            {tools.map((tool, index) => (
              <button className={index === 0 ? "is-active" : ""} type="button" key={`${tool.label}-${index}`}>
                {tool.icon && <img src={tool.icon} alt="" />}
                {tool.label}
                {"chevron" in tool && tool.chevron && (
                  <ChevronDownIcon className="workbench-clean__tool-chevron" />
                )}
              </button>
            ))}
          </div>

          <div
            className="workbench-clean__preview"
            onClick={() => setHasCanvasSelection(true)}
            role="button"
            tabIndex={0}
            aria-label="主视觉编辑画布"
          >
            <div className="workbench-clean__artboard">
              <img src={imgWorkbenchMainPoster} alt="夏日新品试用活动主视觉" />
              {hasCanvasSelection && (
                <div className="workbench-clean__selection" aria-label="已选中主标题元素">
                  <span>1</span>
                </div>
              )}
            </div>
            <div className="workbench-clean__canvas-controls" aria-label="画布控制">
              <button type="button" aria-label="撤销">↶</button>
              <button type="button" aria-label="重做">↷</button>
              <button type="button">适应画布</button>
              <button type="button">100%</button>
              <button type="button" aria-label="缩小">−</button>
              <button type="button" aria-label="放大">+</button>
            </div>
          </div>

          <div className="workbench-clean__versions">
            <p>方案版本</p>
            <div>
              {versions.map((item, index) => (
                <button className={item.current ? "is-active" : ""} type="button" key={`${item.label}-${index}`}>
                  <img src={item.image} alt="" />
                  <span>{item.label}</span>
                  {item.current && <em>当前版本</em>}
                </button>
              ))}
              <button className="workbench-clean__new-version" type="button">
                <strong>+</strong>
                <span>新建版本</span>
              </button>
            </div>
          </div>
        </section>

        <aside className="workbench-clean__panel workbench-clean__suggestions">
          <div className="workbench-clean__suggestion-head">AI方案建议</div>
          <div className="workbench-clean__suggestion-scroll">
            <section className="workbench-clean__suggestion-card">
              <h3>整体感觉</h3>
              <p>清新自然、利益点明确，适合面向大学生进行新品试用宣传。</p>
            </section>

            <section className="workbench-clean__suggestion-card is-open">
              <h3>营销问题</h3>
              <ul className="workbench-clean__issue-list">
                <li>主标题有氛围感，但利益点还可以更直接。</li>
                <li>“免费试用”可以进一步突出。</li>
                <li>报名按钮行动感还不够强。</li>
              </ul>
            </section>

            <section className="workbench-clean__suggestion-card is-open">
              <h3>推荐修改</h3>
              <div className="workbench-clean__suggestion-tags">
                {marketingSuggestions.map((item) => (
                  <button type="button" key={item.label} onClick={() => setLocalEditDraft(item.prompt)}>
                    {item.label}
                  </button>
                ))}
              </div>
            </section>

            <section className="workbench-clean__suggestion-card">
              <h3>发布建议</h3>
              <dl className="workbench-clean__publish-list">
                <div>
                  <dt>推荐平台</dt>
                  <dd>小红书</dd>
                </div>
                <div>
                  <dt>推荐尺寸</dt>
                  <dd>3:4</dd>
                </div>
                <div>
                  <dt>建议发布时间</dt>
                  <dd>18:00—22:00</dd>
                </div>
                <div>
                  <dt>推荐内容重点</dt>
                  <dd>免费试用、大学生、限时招募</dd>
                </div>
              </dl>
            </section>
            <section className="workbench-clean__suggestion-card">
              <h3>优化优先级</h3>
              <ul className="workbench-clean__priority-list">
                <li><strong>高优先级</strong><span>免费试用利益点不够突出</span></li>
                <li><strong>中优先级</strong><span>CTA 行动力偏弱</span></li>
                <li><strong>低优先级</strong><span>装饰元素略多</span></li>
              </ul>
            </section>

            <section className="workbench-clean__suggestion-card">
              <h3>平台提醒 / 爆款参考</h3>
              <ul className="workbench-clean__issue-list">
                <li>小红书近期更适合“福利感 + 限时感”表达。</li>
                <li>面向大学生，建议突出“低门槛”和“免费体验”。</li>
                <li>3:4 首图建议减少信息层级，强化主卖点。</li>
              </ul>
            </section>

            <section className="workbench-clean__suggestion-card">
              <h3>可复用建议文案</h3>
              <div className="workbench-clean__copy-list">
                <button type="button" onClick={() => setLocalEditDraft("请把文案改成：免费试用名额限时开放，并强化限时感。")}>
                  免费试用名额限时开放
                </button>
                <button type="button" onClick={() => setLocalEditDraft("请把文案改成：大学生专属体验计划，并突出低门槛参与。")}>
                  大学生专属体验计划
                </button>
                <button type="button" onClick={() => setLocalEditDraft("请把文案改成：现在报名，优先获得新品试用资格。")}>
                  现在报名，优先获得新品试用资格
                </button>
              </div>
            </section>
          </div>

          <section className={`workbench-clean__pet-card ${isRightPetOpen ? "is-open" : "is-idle"}`}>
            {isRightPetOpen && (
              <div className="workbench-clean__pet-bubble">
                <p className="workbench-clean__pet-kicker">发现 3 个营销问题</p>
                <p>“免费试用”利益点还不够突出</p>
                <div className="workbench-clean__pet-actions">
                  <button type="button" onClick={() => setIsRightPetOpen(true)}>查看建议</button>
                  <button
                    type="button"
                    onClick={() => setLocalEditDraft("请强化“免费试用”的利益点，让用户一眼看到参与价值。")}
                  >
                    带入左侧修改
                  </button>
                </div>
              </div>
            )}
            <button
              className="workbench-clean__pet-trigger"
              type="button"
              aria-label={isRightPetOpen ? "收起 AI 营销助手建议" : "展开 AI 营销助手建议"}
              onClick={() => setIsRightPetOpen((open) => !open)}
            >
              <img src={imgIpPet} alt="LaunchMate IP 营销助手" />
            </button>
          </section>
        </aside>
      </section>
    </main>
  );
}

function WorkbenchPage({ onBack }: { onBack: () => void }) {
  const previewVersions = ["版本2", "版本2", "版本3"];

  return (
    <main className="workbench-page" aria-label="LaunchMate 工作台">
      <header className="workbench-header">
        <div className="workbench-header-left">
          <button className="workbench-back" type="button" aria-label="返回首页" onClick={onBack}>
            ‹
          </button>
          <div className="workbench-brand">
            <img src={imgImage4} alt="" />
            <span>LaunchMate</span>
          </div>
          <button className="workbench-title" type="button">
            夏日新品试用活动
            <span>⌄</span>
          </button>
        </div>
        <div className="workbench-actions">
          <button type="button">保存</button>
          <button type="button" className="workbench-export">
            导出
          </button>
        </div>
      </header>

      <section className="workbench-shell">
        <aside className="assistant-panel">
          <div className="panel-title">
            <div>
              <img src={imgImage8} alt="" />
              <span>AI 创意助手</span>
            </div>
            <button type="button">清空对话</button>
          </div>

          <div className="chat-stream">
            <div className="assistant-row">
              <img src={imgImage8} alt="" />
              <div className="assistant-message">
                我已理解您的活动需求：
                <br />
                为新品试用活动生成宣传主视觉和配套文案。
                <br />
                还需要确认几个创意偏好
              </div>
            </div>

            <div className="info-tags">
              <p>我已识别到的信息</p>
              <div>
                <span>活动</span>
                <strong>新品试用</strong>
                <span>渠道</span>
                <strong>小红书</strong>
                <span>目标</span>
                <strong>吸引报名</strong>
              </div>
            </div>

            <div className="assistant-row compact">
              <img src={imgImage8} alt="" />
              <div className="choice-card">
                <p>希望主视觉是什么风格？</p>
                <div className="choice-list">
                  <button className="selected">清新自然</button>
                  <button>年轻活力</button>
                  <button>高级简约</button>
                </div>
              </div>
            </div>

            <div className="assistant-row compact">
              <img src={imgImage8} alt="" />
              <div className="choice-card">
                <p>主要面向谁？</p>
                <div className="choice-list">
                  <button>新手用户</button>
                  <button className="selected">大学生</button>
                  <button>精致白领</button>
                </div>
              </div>
            </div>

            <div className="assistant-row compact">
              <img src={imgImage8} alt="" />
              <div className="choice-card">
                <p>主要面向谁？</p>
                <div className="choice-list">
                  <button className="selected">轻松种草</button>
                  <button>直接转化</button>
                  <button>品牌感</button>
                </div>
              </div>
            </div>

            <div className="user-reply">
              希望清新自然，面向大学生，文案亲和一点
              <span>●</span>
            </div>

            <div className="assistant-row compact">
              <img src={imgImage8} alt="" />
              <div className="assistant-message short">好的！我会按照你的偏好生成主视觉方向和文案内容</div>
            </div>
            <div className="typing-dot">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="chat-input">
            <span>继续补充或修改，例如：颜色更明亮，标题更突出</span>
            <button type="button">➤</button>
          </div>
        </aside>

        <section className="canvas-panel">
          <nav className="creative-tabs" aria-label="创意类型">
            {["主视觉", "小红书", "朋友圈海报", "公众号首图", "横版Banner"].map((tab, index) => (
              <button className={index === 0 ? "active" : ""} type="button" key={tab}>
                {tab}
              </button>
            ))}
          </nav>

          <div className="tool-strip">
            <button className="active" type="button">选择元素</button>
            <button type="button">修改文字</button>
            <button type="button">修改文字</button>
            <button type="button">修改文字</button>
            <button type="button">
              更多
              <ChevronDownIcon className="workbench-clean__tool-chevron" />
            </button>
          </div>

          <div className="poster-preview">
            <div className="poster-placeholder">
              <span>主视觉图片占位</span>
              <p>等待接入 Figma 原始图片素材</p>
            </div>
          </div>

          <div className="version-row">
            <p>方案版本</p>
            <div className="version-list">
              {previewVersions.map((item, index) => (
                <button type="button" className={index === 0 ? "active" : ""} key={`${item}-${index}`}>
                  <span className="mini-poster" />
                  {item}
                </button>
              ))}
              <button type="button" className="new-version">+<span>新建版本</span></button>
            </div>
          </div>
        </section>

        <aside className="suggestion-panel">
          <div className="suggestion-title">AI方案建议</div>
        </aside>
      </section>
    </main>
  );
}

function LaunchMateNavbar({
  active,
  onHome,
  onRadar,
  onReview
}: {
  active?: "radar" | "review";
  onHome?: () => void;
  onRadar?: () => void;
  onReview?: () => void;
}) {
  return (
    <header className="nav-content" data-node-id="397:372">
      <div className="nav-left" data-node-id="397:371">
        <div className="brand" data-node-id="397:368">
          <div className="brand-mark" data-node-id="395:21">
            <img alt="" src={imgImage4} />
          </div>
          <span data-node-id="391:10">LaunchMate</span>
        </div>
        <nav className="nav-links" aria-label="主导航" data-node-id="397:365">
          <button type="button" data-node-id="391:11" onClick={onHome}>AI创作</button>
          <button type="button" data-node-id="391:12">内容库</button>
          <button
            className={active === "radar" ? "is-active" : ""}
            type="button"
            data-node-id="391:13"
            onClick={onRadar}
          >
            热点雷达
          </button>
          <button
            className={active === "review" ? "is-active" : ""}
            type="button"
            data-node-id="391:14"
            onClick={onReview}
          >
            数据复盘
          </button>
          <button type="button" data-node-id="391:16">运营助手</button>
        </nav>
      </div>
      <div className="nav-actions" data-node-id="397:367">
        <button className="login-button" type="button" data-node-id="391:15">
          登录
        </button>
        <button className="create-button" type="button" data-node-id="397:366" onClick={onHome}>
          免费创建活动
        </button>
      </div>
    </header>
  );
}

function HotRadarPage({
  onHome,
  onRadar,
  onReview
}: {
  onHome: () => void;
  onRadar: () => void;
  onReview: () => void;
}) {
  return (
    <main className="radar-page" aria-label="LaunchMate 热点雷达">
      <header className="radar-nav-shell">
        <div className="nav-bg" />
        <div className="nav-line" />
        <LaunchMateNavbar active="radar" onHome={onHome} onRadar={onRadar} onReview={onReview} />
      </header>

      <section className="radar-hero">
        <div>
          <p className="radar-eyebrow">内容机会发现</p>
          <h1>热点雷达</h1>
          <p>发现正在发生的热点，抓住每一次内容机会</p>
        </div>
        <label className="radar-search">
          <span>搜索</span>
          <input type="search" placeholder="搜索热点关键词" />
        </label>
      </section>

      <section className="radar-filters" aria-label="热点筛选">
        <div className="radar-filter-row">
          {radarPlatforms.map((item, index) => (
            <button className={index === 0 ? "is-active" : ""} type="button" key={item}>
              {item}
            </button>
          ))}
        </div>
        <div className="radar-filter-row">
          {radarIndustries.map((item, index) => (
            <button className={index === 0 ? "is-active" : ""} type="button" key={item}>
              {item}
            </button>
          ))}
        </div>
        <div className="radar-filter-row radar-filter-row--time">
          {radarTimes.map((item, index) => (
            <button className={index === 0 ? "is-active" : ""} type="button" key={item}>
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="radar-focus" aria-label="焦点热点">
        <article className="radar-focus-card radar-focus-card--large">
          <img src={focusHotspots[0].image} alt={focusHotspots[0].title} />
          <div>
            <p>{focusHotspots[0].meta}</p>
            <h2>{focusHotspots[0].title}</h2>
            <button type="button">查看热点详情</button>
          </div>
        </article>
        <div className="radar-focus-side">
          {focusHotspots.slice(1).map((item) => (
            <article className="radar-focus-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <div>
                <p>{item.meta}</p>
                <h3>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="radar-section" aria-label="正在升温的热点">
        <div className="radar-section__head">
          <h2>正在升温的热点</h2>
          <p>从内容趋势里找到适合下一条发布的切入角度</p>
        </div>
        <div className="radar-rising-grid">
          {risingHotspots.map((item) => (
            <article className="radar-hot-card" key={item.title}>
              <div className="radar-hot-cover">
                {item.image ? (
                  <img src={item.image} alt={item.title} />
                ) : (
                  <div className="radar-hot-placeholder">
                    <span>{item.platform}</span>
                  </div>
                )}
                <span className="radar-rank">{item.rank}</span>
                <button className="radar-save" type="button" aria-label={`收藏 ${item.title}`}>♡</button>
                <button className="radar-read" type="button">查看解读</button>
              </div>
              <div className="radar-hot-body">
                <h3>{item.title}</h3>
                <p className="radar-hot-meta">
                  {item.platform} · <span>热度增长 {item.growth}</span>
                </p>
                <p className="radar-hot-summary">{item.summary}</p>
                <div className="radar-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="radar-section radar-nodes" aria-label="即将到来的营销节点">
        <div className="radar-section__head">
          <h2>即将到来的营销节点</h2>
          <p>提前准备内容角度，减少临时追热点的压力</p>
        </div>
        <div className="radar-node-grid">
          {marketingNodes.map((node) => (
            <article className="radar-node-card" key={node.name}>
              <span>{node.distance}</span>
              <h3>{node.name}</h3>
              <p>{node.industries}</p>
              <small>{node.suggestion}</small>
            </article>
          ))}
        </div>
      </section>

      <StaticMarketingPetAssistant tips={["需要我帮你解读热点或生成内容吗？"]} />
    </main>
  );
}

const reviewTabs = ["全部平台", "小红书", "抖音", "公众号", "视频号"];

const reviewRelatedItems = [
  {
    title: "夏日保湿饮品测评",
    platform: "小红书",
    date: "6月15日",
    views: "9.1万",
    saves: "5,120",
    rate: "5.3%",
    image: imgWorkbenchThumbGreen,
    tone: "green"
  },
  {
    title: "早八通勤妆容分享",
    platform: "抖音",
    date: "6月12日",
    views: "7.3万",
    saves: "3,482",
    rate: "4.1%",
    image: imgWorkbenchThumbYellow,
    tone: "orange"
  },
  {
    title: "夏日新品试用招募",
    platform: "公众号",
    date: "6月18日",
    views: "5.6万",
    saves: "2,961",
    rate: "5.0%",
    image: imgWorkbenchMainPoster,
    tone: "green"
  }
];

const reviewBreakdowns = [
  ["01", "标题利益点明确", "直接传达“免费试用”福利，吸引注意。"],
  ["02", "画面信息一眼看懂", "场景化展示产品与福利，降低理解成本。"],
  ["03", "CTA 出现足够明确", "“立即报名”按钮突出，行动路径清晰。"],
  ["04", "适合大学生人群", "文案与福利直击学生需求，提升共鸣度。"]
];

const reviewInsightTags = ["免费试用", "大学生", "真实体验", "报名方式", "夏日护肤"];

const reviewComments = [
  ["终于有适合学生党的免费试用活动了，已经报名！", "1.2w"],
  ["敏感肌能用吗？成分温和不刺激就想试试。", "3,421"],
  ["报名需要填什么信息呀？什么时候公布名单呀？", "2,136"]
];

const reviewRules = [
  {
    title: "明确福利的标题",
    desc: "含“免费/福利/招募”等利益点的标题，平均点击率提升 34%。",
    icon: "↗",
    tone: "purple"
  },
  {
    title: "18:00–21:00",
    desc: "该时间段发布的内容，互动率较其他时段高出 62%。",
    icon: "◷",
    tone: "pink"
  },
  {
    title: "真实产品图/实拍",
    desc: "包含实物/场景图的内容，互动率平均提升 27%。",
    icon: "▧",
    tone: "green"
  },
  {
    title: "收藏向内容",
    desc: "高收藏内容的转化率比普通内容高出 41%。",
    icon: "◇",
    tone: "amber"
  }
];

function TrendChart() {
  return (
    <div className="review-trend-chart" aria-label="近30天表现趋势图">
      <svg viewBox="0 0 640 238" role="img">
        <defs>
          <linearGradient id="reviewChartFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#7c5cff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#7c5cff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[34, 74, 114, 154, 194].map((y) => (
          <line key={y} x1="48" x2="604" y1={y} y2={y} />
        ))}
        {["05/19", "05/25", "05/31", "06/06", "06/12", "06/18"].map((label, index) => (
          <text key={label} x={54 + index * 108} y="224">
            {label}
          </text>
        ))}
        {["15k", "10k", "5k", "0"].map((label, index) => (
          <text className="review-axis" key={label} x="10" y={42 + index * 52}>
            {label}
          </text>
        ))}
        {["9%", "6%", "3%", "0%"].map((label, index) => (
          <text className="review-axis review-axis-right" key={label} x="612" y={42 + index * 52}>
            {label}
          </text>
        ))}
        <path
          className="review-chart-fill"
          d="M54 156 C86 112 112 116 136 90 C168 56 190 118 220 104 C254 88 276 82 306 104 C334 122 366 118 392 86 C422 50 452 112 482 86 C514 56 536 96 566 72 C586 54 594 38 604 24 L604 194 L54 194 Z"
        />
        <path
          className="review-line review-line-purple"
          d="M54 156 C86 112 112 116 136 90 C168 56 190 118 220 104 C254 88 276 82 306 104 C334 122 366 118 392 86 C422 50 452 112 482 86 C514 56 536 96 566 72 C586 54 594 38 604 24"
        />
        <path
          className="review-line review-line-blue"
          d="M54 178 C88 172 112 150 140 148 C166 144 184 94 218 126 C246 154 278 122 304 132 C332 144 356 172 388 158 C418 140 452 92 482 132 C510 166 540 150 566 130 C588 110 596 98 604 88"
        />
        <path
          className="review-line review-line-green"
          d="M54 194 C96 190 132 188 160 180 C194 162 220 146 250 170 C280 194 314 186 344 178 C378 166 402 146 432 156 C464 168 492 136 524 150 C554 164 578 174 604 168"
        />
      </svg>
    </div>
  );
}

function MiniTrend({ tone }: { tone: "green" | "orange" }) {
  return (
    <svg className={`review-mini-trend review-mini-trend--${tone}`} viewBox="0 0 86 34" aria-hidden="true">
      <path d="M4 27 C14 26 16 18 24 18 C32 18 34 8 42 7 C50 6 51 23 59 22 C68 21 69 9 82 5" />
    </svg>
  );
}

function DataReviewPage({
  onHome,
  onRadar,
  onReview
}: {
  onHome: () => void;
  onRadar: () => void;
  onReview: () => void;
}) {
  return (
    <main className="review-page" aria-label="LaunchMate 数据复盘">
      <header className="radar-nav-shell">
        <div className="nav-bg" />
        <div className="nav-line" />
        <LaunchMateNavbar active="review" onHome={onHome} onRadar={onRadar} onReview={onReview} />
      </header>

      <section className="review-hero">
        <div>
          <h1>数据复盘</h1>
          <p>回看发布内容，找到真正有效的表达方式</p>
        </div>
      </section>

      <section className="review-filters" aria-label="数据复盘筛选">
        <div className="review-tab-row">
          {reviewTabs.map((tab, index) => (
            <button className={index === 0 ? "is-active" : ""} type="button" key={tab}>
              {tab}
            </button>
          ))}
        </div>
        <button className="review-date-filter" type="button">
          近30天
          <span>⌄</span>
        </button>
      </section>

      <section className="review-top-grid" aria-label="核心复盘">
        <article className="review-card review-hero-poster">
          <img src={imgWorkbenchMainPoster} alt="夏日新品试用招募代表作品" />
        </article>

        <article className="review-card review-performance">
          <div className="review-title-line">
            <div>
              <h2>夏日新品试用招募</h2>
              <p><strong>小红书</strong> 6月18日 18:30 发布</p>
            </div>
          </div>
          <div className="review-metric-grid">
            <div><strong>12.4万</strong><span>浏览</span></div>
            <div><strong>8,420</strong><span>收藏</span></div>
            <div><strong>6.8%</strong><span>互动率</span></div>
            <div className="is-hot"><strong>126% ↑</strong><span>超出平均水平</span></div>
          </div>
          <div className="review-chart-head">
            <h3>近30天表现趋势</h3>
            <div>
              <span className="is-purple">浏览量</span>
              <span className="is-blue">收藏数</span>
              <span className="is-green">互动率</span>
            </div>
          </div>
          <TrendChart />
        </article>

        <article className="review-card review-related">
          {reviewRelatedItems.map((item) => (
            <div className="review-related-item" key={item.title}>
              <img src={item.image} alt={item.title} />
              <div>
                <h3>{item.title}</h3>
                <p><strong>{item.platform}</strong> {item.date}</p>
                <dl>
                  <div><dt>{item.views}</dt><dd>浏览</dd></div>
                  <div><dt>{item.saves}</dt><dd>收藏</dd></div>
                  <div><dt>{item.rate}</dt><dd>互动率</dd></div>
                </dl>
              </div>
              <MiniTrend tone={item.tone as "green" | "orange"} />
            </div>
          ))}
          <button className="review-link-button" type="button">查看全部内容 <span>›</span></button>
        </article>
      </section>

      <section className="review-bottom-grid" aria-label="内容分析">
        <article className="review-card review-breakdown">
          <h2>内容拆解 <span>ⓘ</span></h2>
          <div className="review-breakdown-body">
            <div className="review-breakdown-poster">
              <img src={imgWorkbenchMainPoster} alt="内容拆解缩略图" />
              {reviewBreakdowns.map(([num]) => (
                <span className={`review-poster-marker review-poster-marker--${num}`} key={num}>
                  {num}
                </span>
              ))}
            </div>
            <div>
              {reviewBreakdowns.map(([num, title, desc]) => (
                <section key={num}>
                  <span>{num}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>

        <article className="review-card review-user-insights">
          <h2>用户关注点 <span>ⓘ</span></h2>
          <div className="review-insight-tags">
            {reviewInsightTags.map((tag, index) => (
              <span className={index === 2 ? "is-warm" : ""} key={tag}>{tag}</span>
            ))}
          </div>
          <div className="review-comment-list">
            {reviewComments.map(([text, likes], index) => (
              <div className="review-comment" key={text}>
                <span>{["林", "陈", "周"][index]}</span>
                <p>{text}</p>
                <small>♡ {likes}</small>
              </div>
            ))}
          </div>
          <button className="review-link-button" type="button">查看更多用户反馈 <span>›</span></button>
        </article>

        <article className="review-card review-rules">
          <h2>账号规律 <span>ⓘ</span></h2>
          <div className="review-rule-grid">
            {reviewRules.map((rule) => (
              <section className={`review-rule review-rule--${rule.tone}`} key={rule.title}>
                <span>{rule.icon}</span>
                <div>
                  <h3>{rule.title}</h3>
                  <p>{rule.desc}</p>
                </div>
              </section>
            ))}
          </div>
        </article>
      </section>

      <StaticMarketingPetAssistant tips={["我可以帮你把表现好的内容规律，转成下一条可发布方案。"]} />
    </main>
  );
}

export function LaunchMateVibecoding() {
  const [view, setView] = useState<"home" | "workbench" | "radar" | "review">("home");
  const [promptIndex, setPromptIndex] = useState(0);
  const [typedPrompt, setTypedPrompt] = useState("");
  const [isDeletingPrompt, setIsDeletingPrompt] = useState(false);

  useEffect(() => {
    const currentPrompt = promptExamples[promptIndex];
    const hasTypedFullPrompt = typedPrompt === currentPrompt;
    const hasDeletedToPrefix = typedPrompt === promptPrefix;
    const shouldStartNextPrompt = isDeletingPrompt && hasDeletedToPrefix;
    const shouldPauseOnFullPrompt = !isDeletingPrompt && hasTypedFullPrompt;

    const timer = window.setTimeout(() => {
      if (shouldPauseOnFullPrompt) {
        setIsDeletingPrompt(true);
        return;
      }

      if (shouldStartNextPrompt) {
        setPromptIndex((index) => (index + 1) % promptExamples.length);
        setIsDeletingPrompt(false);
        return;
      }

      if (isDeletingPrompt) {
        setTypedPrompt((text) => text.slice(0, -1));
        return;
      }

      setTypedPrompt((text) => currentPrompt.slice(0, text.length + 1));
    }, shouldPauseOnFullPrompt ? 1300 : shouldStartNextPrompt ? 260 : isDeletingPrompt ? 34 : 72);

    return () => window.clearTimeout(timer);
  }, [isDeletingPrompt, promptIndex, typedPrompt]);

  if (view === "workbench") {
    return <WorkbenchPageClean onBack={() => setView("home")} />;
  }

  if (view === "radar") {
    return (
      <HotRadarPage
        onHome={() => setView("home")}
        onRadar={() => setView("radar")}
        onReview={() => setView("review")}
      />
    );
  }

  if (view === "review") {
    return (
      <DataReviewPage
        onHome={() => setView("home")}
        onRadar={() => setView("radar")}
        onReview={() => setView("review")}
      />
    );
  }

  return (
    <main className="min-h-screen bg-[#1f1f1f]">
      <section className="vibe-stage" aria-label="LaunchMate vibecoding page">
        <div
          className="vibe-frame bg-[#f9f9fb]"
          data-node-id="391:2"
          data-name="LaunchMate 首页灰度排版参考"
        >
          <div className="glow glow-left" data-node-id="397:361">
            <img alt="" src={imgEllipse1} />
          </div>
          <div className="glow glow-right" data-node-id="397:363">
            <img alt="" src={imgEllipse3} />
          </div>
          <div className="glow glow-top-right" data-node-id="397:362">
            <img alt="" src={imgEllipse2} />
          </div>
          <div className="glow glow-top-left" data-node-id="397:398">
            <img alt="" src={imgEllipse2} />
          </div>

          <div className="nav-bg" data-node-id="391:6" />
          <div className="nav-line" data-node-id="391:7" />

          <LaunchMateNavbar onRadar={() => setView("radar")} onReview={() => setView("review")} />

          <div className="ai-pill" data-node-id="391:18">
            <div className="ai-icon" data-node-id="397:400">
              <img alt="" src={imgImage8} />
            </div>
            <p className="ai-label" data-node-id="391:19">
              AI 活动搭建助手
            </p>
          </div>

          <h1 className="hero-title hero-title-dark" data-node-id="391:20">
            说出你的活动想法
          </h1>
          <h2 className="hero-title hero-title-purple" data-node-id="391:21">
            直接获得可上线的活动方案
          </h2>
          <p className="hero-copy hero-copy-one" data-node-id="391:22">
            无需代码，也不用研究复杂的 AI 工具。
          </p>
          <p className="hero-copy hero-copy-two" data-node-id="391:23">
            输入活动目标、对象和玩法，LaunchMate 为你生成活动方案、页面和运营素材。
          </p>

          <div className="prompt-card" data-node-id="391:24">
            <p className="prompt-text" data-node-id="391:25">
              <span className="prompt-copy">
                {typedPrompt}
                <span className="typing-caret" aria-hidden="true" />
              </span>
            </p>
            <button className="add-button" aria-label="添加素材" data-node-id="391:26">
              <img alt="" src={imgAddButton} />
              <span data-node-id="391:27">+</span>
            </button>
            <div className="mode-select" data-node-id="395:61">
              <span data-node-id="391:28">活动方案</span>
              <span className="mode-arrow">
                <img alt="" src={imgArrowFilled} />
              </span>
            </div>
            <button
              className="send-button"
              aria-label="发送"
              data-node-id="391:29"
              onClick={() => setView("workbench")}
            >
              <img alt="" src={imgSendButton} />
              <span data-node-id="391:30">↑</span>
            </button>
          </div>

          <p className="bottom-note" data-node-id="391:31">
            一句话描述需求 · 自动生成方案和活动页 · 结果可继续编辑
          </p>

          <section className="template-library" aria-label="热门运营模板">
            <div className="template-library__head">
              <div>
                <h2>热门运营模板</h2>
                <p>从真实运营场景开始，快速生成可发布的完整方案</p>
              </div>
              <div className="template-library__tools" aria-label="模板搜索与排序">
                <label className="template-search">
                  <span>搜索</span>
                  <input type="search" placeholder="搜索行业、平台或活动" />
                </label>
                <button type="button" className="is-active">最新</button>
                <button type="button">热门</button>
              </div>
            </div>

            <div className="template-filters" aria-label="模板筛选">
              <div className="template-filter-row" aria-label="平台分类">
                {platformFilters.map((item, index) => (
                  <button className={index === 0 ? "is-active" : ""} type="button" key={item}>
                    {item}
                  </button>
                ))}
              </div>
              <div className="template-filter-row template-filter-row--tasks" aria-label="运营任务">
                {taskFilters.map((item, index) => (
                  <button className={index === 0 ? "is-active" : ""} type="button" key={item}>
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="template-masonry" aria-label="模板瀑布流">
              {templateCards.map((card) => (
                <article className="template-card" key={`${card.title}-${card.platform}`}>
                  <div className={`template-cover template-cover--${card.ratio}`}>
                    {card.image ? (
                      <img src={card.image} alt={card.title} loading="lazy" />
                    ) : (
                      <div className="template-cover__placeholder">
                        <span>{card.platform}</span>
                      </div>
                    )}
                    <button type="button">使用方案</button>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.platform} · {card.type}</p>
                  <span>{card.usage}</span>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
      <StaticMarketingPetAssistant />
    </main>
  );
}
