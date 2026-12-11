window.rarepaqEvent = {
  "tracks": [
    {
      "id": "01-A1",
      "song": "聖誕走進部落",
      "version": "電影主題曲版_1",
      "duration": 255,
      "main": false,
      "audio": "./media/audio/01-A1.mp3",
      "cover": "./media/art/01.webp"
    },
    {
      "id": "01-A2",
      "song": "聖誕走進部落",
      "version": "電影主題曲版_2",
      "duration": 263.2,
      "main": false,
      "audio": "./media/audio/01-A2.mp3",
      "cover": "./media/art/01.webp"
    },
    {
      "id": "01-D",
      "song": "聖誕走進部落",
      "version": "日系動畫版",
      "duration": 242.4,
      "main": true,
      "audio": "./media/audio/01-D.mp3",
      "cover": "./media/art/01.webp"
    },
    {
      "id": "01-X",
      "song": "聖誕走進部落",
      "version": "愉悅版",
      "duration": 179.44,
      "main": false,
      "audio": "./media/audio/01-X.mp3",
      "cover": "./media/art/01.webp"
    },
    {
      "id": "02-1",
      "song": "星光下的報佳音",
      "version": "傳統教會四部合唱版",
      "duration": 229.96,
      "main": false,
      "audio": "./media/audio/02-1.mp3",
      "cover": "./media/art/02.webp"
    },
    {
      "id": "02-2",
      "song": "星光下的報佳音",
      "version": "部落清晨報佳音版",
      "duration": 269.96,
      "main": true,
      "audio": "./media/audio/02-2.mp3",
      "cover": "./media/art/02.webp"
    },
    {
      "id": "03-A1",
      "song": "啦里吧的聖誕派對",
      "version": "復古聖誕爵士搖擺版_1",
      "duration": 229.6,
      "main": false,
      "audio": "./media/audio/03-A1.mp3",
      "cover": "./media/art/03.webp"
    },
    {
      "id": "03-A2",
      "song": "啦里吧的聖誕派對",
      "version": "復古聖誕爵士搖擺版_2",
      "duration": 229.6,
      "main": false,
      "audio": "./media/audio/03-A2.mp3",
      "cover": "./media/art/03.webp"
    },
    {
      "id": "03-C",
      "song": "啦里吧的聖誕派對",
      "version": "復古像素聖誕遊戲版",
      "duration": 229.2,
      "main": true,
      "audio": "./media/audio/03-C.mp3",
      "cover": "./media/art/03.webp"
    },
    {
      "id": "04-A",
      "song": "小小馬槽的夢",
      "version": "母親的聖誕搖籃曲",
      "duration": 208.8,
      "main": true,
      "audio": "./media/audio/04-A.mp3",
      "cover": "./media/art/04.webp"
    },
    {
      "id": "04-C",
      "song": "小小馬槽的夢",
      "version": "童話動畫音樂盒版",
      "duration": 209.16,
      "main": false,
      "audio": "./media/audio/04-C.mp3",
      "cover": "./media/art/04.webp"
    },
    {
      "id": "05-A",
      "song": "冬夜裡的一杯暖茶",
      "version": "冬夜暖心爵士版",
      "duration": 269.8,
      "main": false,
      "audio": "./media/audio/05-A.mp3",
      "cover": "./media/art/05.webp"
    },
    {
      "id": "05-D",
      "song": "冬夜裡的一杯暖茶",
      "version": "深夜教會與鋼琴版",
      "duration": 269.32,
      "main": true,
      "audio": "./media/audio/05-D.mp3",
      "cover": "./media/art/05.webp"
    }
  ],
  "stages": [
    {
      "id": "all",
      "label": "全曲輪播",
      "time": "全部編曲",
      "description": "13 首依序輪播",
      "tracks": [
        "01-D",
        "03-A1",
        "05-A",
        "02-2",
        "01-X",
        "04-C",
        "03-C",
        "01-A1",
        "04-A",
        "03-A2",
        "02-1",
        "01-A2",
        "05-D"
      ],
      "repeat": "queue",
      "autoNext": true,
      "tip": "全部 13 個音檔依序播放，播完自動回到第一首。這是連續聆聽清單，現場有主持或演出時請停止，再切換活動情境。"
    },
    {
      "id": "welcome",
      "label": "準備與迎賓",
      "time": "15:00–16:00（暫定）",
      "description": "電影主題曲、暖心爵士與日系動畫",
      "tracks": [
        "01-A1",
        "05-A",
        "01-X",
        "01-D"
      ],
      "repeat": "queue",
      "autoNext": true,
      "tip": "低音量循環。16:00 正式開始前按「淡出停止」；愉悅版沿用本機檔名，企劃對應待核對。"
    },
    {
      "id": "opening",
      "label": "正式開場",
      "time": "16:00 開始",
      "description": "聖誕走進部落・日系動畫版",
      "tracks": [
        "01-D",
        "01-A1"
      ],
      "repeat": "off",
      "autoNext": false,
      "tip": "按下先播放日系動畫版一次；電影主題曲版列為備選，可點曲目切換。主持或長者導覽開始前停止。"
    },
    {
      "id": "market",
      "label": "市集與賞燈",
      "time": "16:00–19:30（暫定）",
      "description": "爵士搖擺、人聲與鋼琴交替",
      "tracks": [
        "03-A1",
        "05-A",
        "02-2",
        "01-X",
        "03-A2",
        "05-D"
      ],
      "repeat": "queue",
      "autoNext": true,
      "tip": "六首清單循環，維持可交談音量。共用音響時，D 區主持、表演或影片發聲前請按「淡出停止」。"
    },
    {
      "id": "transition",
      "label": "小舞台轉場",
      "time": "16:30–19:30（暫定）",
      "description": "復古遊戲版與爵士搖擺版選播",
      "tracks": [
        "03-C",
        "03-A2"
      ],
      "repeat": "off",
      "autoNext": false,
      "tip": "預設播完一首停止。轉場不必播完整首，依主持口令按「淡出停止」。下一位演出者開始前須停止音樂。"
    },
    {
      "id": "story",
      "label": "聖經故事前後",
      "time": "依小舞台節目順序",
      "description": "音樂盒、搖籃曲與四部合唱",
      "tracks": [
        "04-C",
        "04-A",
        "02-1"
      ],
      "repeat": "off",
      "autoNext": false,
      "tip": "三首供演出前後選播，預設播完一首停止。音樂盒版與搖籃曲版都有歌詞，避開演員對白；四部合唱版可於謝幕後祝福使用。"
    },
    {
      "id": "blessings",
      "label": "許願樹與陪伴",
      "time": "18:00–19:30（暫定）",
      "description": "暖茶鋼琴版與爵士純音樂",
      "tracks": [
        "05-D",
        "05-A"
      ],
      "repeat": "queue",
      "autoNext": true,
      "tip": "兩首純音樂循環。長者、青年或主持開始發言前停止；分享後若要播放搖籃曲，可從「聖經故事前後」選曲。"
    },
    {
      "id": "awards",
      "label": "頒獎進退場",
      "time": "19:30–20:00（暫定）",
      "description": "派對音樂進退場、電影版合照",
      "tracks": [
        "03-C",
        "03-A1",
        "01-A2"
      ],
      "repeat": "off",
      "autoNext": false,
      "tip": "預設播完一首停止。前兩首供進退場，電影版供合照或結尾；唱票、宣讀得獎與致詞時請停止。"
    },
    {
      "id": "farewell",
      "label": "自由賞燈與送客",
      "time": "20:00–20:30（暫定）",
      "description": "電影主題曲、報佳音與安靜收尾",
      "tracks": [
        "01-A2",
        "02-1",
        "02-2",
        "05-D"
      ],
      "repeat": "off",
      "autoNext": true,
      "tip": "依序接播約 17 分鐘，播完停止。需要延長可選暖茶鋼琴版並開啟「單曲循環」；20:30 撤場前停止。"
    }
  ]
};
