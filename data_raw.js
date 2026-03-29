const locations = [
  {
    city: "巴黎", cityEn: "Paris", country: "法国", lat: 48.8566, lng: 2.3522,
    items: [
      { 
        type: "movie", title: "午夜巴黎", titleEn: "Midnight in Paris", year: 2011, creator: "伍迪·艾伦", rating: 8.3, genres: ["奇幻","喜剧","爱情"], 
        desc: "一位作家在午夜的巴黎街头穿越回1920年代，与众多文学艺术巨匠相遇。", 
        doubanUrl: "https://movie.douban.com/subject/4919153/", 
        tip: "沿塞纳河左岸漫步，探访莎士比亚书店",
        spots: [
          { name: "莎士比亚书店", nameEn: "Shakespeare and Company", lat: 48.8526, lng: 2.3471, address: "37 Rue de la Bûcherie" },
          { name: "花神咖啡馆", nameEn: "Café de Flore", lat: 48.8540, lng: 2.3325, address: "172 Bd Saint-Germain" }
        ]
      },
      { 
        type: "movie", title: "天使爱美丽", titleEn: "Amélie", year: 2001, creator: "让-皮埃尔·热内", rating: 8.9, genres: ["喜剧","爱情"], 
        desc: "古灵精怪的爱美丽在巴黎蒙马特高地展开的一系列助人为乐与寻爱之旅。", 
        doubanUrl: "https://movie.douban.com/subject/1292215/", 
        tip: "去双风车咖啡馆喝杯咖啡，感受蒙马特风情",
        spots: [
          { name: "双风车咖啡馆", nameEn: "Café des Deux Moulins", lat: 48.8848, lng: 2.3333, address: "15 Rue Lepic" },
          { name: "圣心大教堂", nameEn: "Sacré-Cœur", lat: 48.8867, lng: 2.3431, address: "35 Rue du Chevalier de la Barre" }
        ]
      }
    ]
  },
  {
    city: "北京", cityEn: "Beijing", country: "中国", lat: 39.9042, lng: 116.4074,
    items: [
      { 
        type: "movie", title: "霸王别姬", titleEn: "Farewell My Concubine", year: 1993, creator: "陈凯歌", rating: 9.6, genres: ["剧情","爱情","同性"], 
        desc: "跨越半个世纪的悲欢离合，展现了两位京剧伶人跌宕起伏的命运。", 
        doubanUrl: "https://movie.douban.com/subject/1291546/", 
        tip: "寻访北京的老胡同与梅兰芳纪念馆",
        spots: [
          { name: "梅兰芳大剧院", nameEn: "Mei Lanfang Grand Theater", lat: 39.9329, lng: 116.3496, address: "西城区平安里西大街32号" },
          { name: "故宫博物院", nameEn: "The Palace Museum", lat: 39.9163, lng: 116.3971, address: "东城区景山前街4号" }
        ]
      },
      { 
        type: "movie", title: "阳光灿烂的日子", titleEn: "In the Heat of the Sun", year: 1994, creator: "姜文", rating: 8.8, genres: ["剧情"], 
        desc: "文化大革命时期的北京，一群生活在部队大院里的部队子弟的青春岁月。", 
        doubanUrl: "https://movie.douban.com/subject/1291875/", 
        tip: "骑行穿梭在什刹海与老军区大院周围",
        spots: [
          { name: "什刹海", nameEn: "Shichahai", lat: 39.9388, lng: 116.3951, address: "西城区地安门西大街" },
          { name: "北京展览馆", nameEn: "Beijing Exhibition Center", lat: 39.9405, lng: 116.3374, address: "西城区西直门外大街135号" }
        ]
      }
    ]
  },
  {
    city: "上海", cityEn: "Shanghai", country: "中国", lat: 31.2304, lng: 121.4737,
    items: [
      { 
        type: "tv", title: "繁花", titleEn: "Blossoms Shanghai", year: 2023, creator: "王家卫", rating: 8.7, genres: ["剧情","爱情"], 
        desc: "20世纪90年代的上海，阿宝在时代浪潮中蜕变成宝总的传奇故事。", 
        doubanUrl: "https://movie.douban.com/subject/33400212/", 
        tip: "夜游黄河路，品尝本帮菜与排骨年糕",
        spots: [
          { name: "黄河路", nameEn: "Huanghe Road", lat: 31.2355, lng: 121.4673, address: "黄浦区黄河路" },
          { name: "和平饭店", nameEn: "Fairmont Peace Hotel", lat: 31.2405, lng: 121.4851, address: "黄浦区南京东路20号" }
        ]
      },
      { 
        type: "movie", title: "色，戒", titleEn: "Lust, Caution", year: 2007, creator: "李安", rating: 8.6, genres: ["剧情","爱情","惊悚"], 
        desc: "抗战时期的上海，女大学生王佳芝化名麦太太，接近汉奸易先生图谋刺杀。", 
        doubanUrl: "https://movie.douban.com/subject/2129039/", 
        tip: "探访张爱玲故居与武康路的老洋房",
        spots: [
          { name: "张爱玲故居", nameEn: "Eileen Chang's Former Residence", lat: 31.2268, lng: 121.4465, address: "静安区常德路195号" },
          { name: "武康大楼", nameEn: "Wukang Mansion", lat: 31.2039, lng: 121.4398, address: "徐汇区淮海中路1850号" }
        ]
      }
    ]
  },
  {
    city: "重庆", cityEn: "Chongqing", country: "中国", lat: 29.5630, lng: 106.5516,
    items: [
      { 
        type: "movie", title: "少年的你", titleEn: "Better Days", year: 2019, creator: "曾国祥", rating: 8.2, genres: ["剧情","爱情","犯罪"], 
        desc: "一场高考前夕的校园意外，改变了两个少年的命运。", 
        doubanUrl: "https://movie.douban.com/subject/30166972/", 
        tip: "打卡皇冠大扶梯与魁星楼的魔幻地形",
        spots: [
          { name: "皇冠大扶梯", nameEn: "Crown Escalator", lat: 29.5543, lng: 106.5492, address: "渝中区两路口中山三路107号皇冠大厦1层" },
          { name: "魁星楼", nameEn: "Kuixing Pavilion", lat: 29.5668, lng: 106.5771, address: "渝中区临江门大唐广场17号" }
        ]
      },
      { 
        type: "movie", title: "疯狂的石头", titleEn: "Crazy Stone", year: 2006, creator: "宁浩", rating: 8.6, genres: ["喜剧","犯罪"], 
        desc: "一块价值连城的翡翠引发的几方势力的明争暗斗。", 
        doubanUrl: "https://movie.douban.com/subject/1865064/", 
        tip: "乘坐长江索道，俯瞰山城迷宫般的建筑",
        spots: [
          { name: "长江索道", nameEn: "Yangtze River Cableway", lat: 29.5593, lng: 106.5828, address: "渝中区新华路151号" },
          { name: "罗汉寺", nameEn: "Luohan Temple", lat: 29.5615, lng: 106.5802, address: "渝中区罗汉寺街7号" }
        ]
      }
    ]
  },
  {
    city: "香港", cityEn: "Hong Kong", country: "中国", lat: 22.3193, lng: 114.1694,
    items: [
      { 
        type: "movie", title: "重庆森林", titleEn: "Chungking Express", year: 1994, creator: "王家卫", rating: 8.8, genres: ["剧情","爱情"], 
        desc: "两段在都市中擦肩而过的爱情故事，充满迷离的港岛风情。", 
        doubanUrl: "https://movie.douban.com/subject/1292220/", 
        tip: "在中环半山扶梯重温电影中的经典回眸",
        spots: [
          { name: "重庆大厦", nameEn: "Chungking Mansions", lat: 22.2963, lng: 114.1724, address: "尖沙咀弥敦道36-44号" },
          { name: "中环半山扶梯", nameEn: "Central-Mid-Levels Escalator", lat: 22.2831, lng: 114.1541, address: "中环租庇利街" }
        ]
      },
      { 
        type: "movie", title: "花样年华", titleEn: "In the Mood for Love", year: 2000, creator: "王家卫", rating: 8.8, genres: ["剧情","爱情"], 
        desc: "1960年代的香港，周慕云与苏丽珍之间克制而暧昧的爱情。", 
        doubanUrl: "https://movie.douban.com/subject/1291557/", 
        tip: "在金雀餐厅原址附近寻找六十年代的复古气息",
        spots: [
          { name: "金雀餐厅(原址)", nameEn: "Goldfinch Restaurant", lat: 22.2796, lng: 114.1833, address: "铜锣湾兰芳道13-15号" },
          { name: "石板街(砵甸乍街)", nameEn: "Pottinger Street", lat: 22.2833, lng: 114.1552, address: "中环砵甸乍街" }
        ]
      }
    ]
  },
  {
    city: "台北", cityEn: "Taipei", country: "中国", lat: 25.0330, lng: 121.5654,
    items: [
      { 
        type: "movie", title: "一一", titleEn: "Yi Yi", year: 2000, creator: "杨德昌", rating: 9.1, genres: ["剧情","爱情","家庭"], 
        desc: "通过台北一个中产阶级家庭的视角，展现了生命的各个阶段与台湾社会的切片。", 
        doubanUrl: "https://movie.douban.com/subject/1292434/", 
        tip: "漫步圆山大饭店与大安森林公园",
        spots: [
          { name: "大安森林公园", nameEn: "Daan Forest Park", lat: 25.0305, lng: 121.5353, address: "大安区新生南路二段1号" },
          { name: "圆山大饭店", nameEn: "The Grand Hotel", lat: 25.0784, lng: 121.5262, address: "中山区中山北路四段1号" }
        ]
      },
      { 
        type: "movie", title: "蓝色大门", titleEn: "Blue Gate Crossing", year: 2002, creator: "易智言", rating: 8.4, genres: ["剧情","爱情","同性"], 
        desc: "高中生孟克柔与张士豪之间青涩的夏日青春物语。", 
        doubanUrl: "https://movie.douban.com/subject/1307793/", 
        tip: "在师大附中外感受青春校园的气息",
        spots: [
          { name: "师大附中", nameEn: "The Affiliated Senior High School", lat: 25.0357, lng: 121.5414, address: "大安区信义路三段143号" },
          { name: "民生社区", nameEn: "Minsheng Community", lat: 25.0583, lng: 121.5583, address: "松山区民生东路五段" }
        ]
      }
    ]
  },
  {
    city: "澳门", cityEn: "Macau", country: "中国", lat: 22.1987, lng: 113.5439,
    items: [
      { 
        type: "movie", title: "伊莎贝拉", titleEn: "Isabella", year: 2006, creator: "彭浩翔", rating: 7.7, genres: ["剧情"], 
        desc: "澳门回归前夕，一名停职警员与一个自称是他私生女的少女的温情故事。", 
        doubanUrl: "https://movie.douban.com/subject/1472553/", 
        tip: "穿梭于澳门的老街巷与葡萄牙风情建筑",
        spots: [
          { name: "东望洋灯塔", nameEn: "Guia Lighthouse", lat: 22.1966, lng: 113.5497, address: "东望洋山山顶" },
          { name: "恋爱巷", nameEn: "Travessa da Paixao", lat: 22.1975, lng: 113.5407, address: "大三巴街与新胜街之间" }
        ]
      },
      { 
        type: "movie", title: "游龙戏凤", titleEn: "Look for a Star", year: 2009, creator: "刘伟强", rating: 6.2, genres: ["喜剧","爱情"], 
        desc: "亿万富翁与赌场发牌员在澳门的一段现代灰姑娘童话。", 
        doubanUrl: "https://movie.douban.com/subject/3143527/", 
        tip: "体验路氹金光大道的奢华与黑沙海滩的宁静",
        spots: [
          { name: "美高梅金殿", nameEn: "MGM Macau", lat: 22.1861, lng: 113.5478, address: "外港新填海区孙逸仙大马路" },
          { name: "黑沙海滩", nameEn: "Hac Sa Beach", lat: 22.1189, lng: 113.5701, address: "路环岛南侧" }
        ]
      }
    ]
  },
  {
    city: "广州", cityEn: "Guangzhou", country: "中国", lat: 23.1291, lng: 113.2644,
    items: [
      { 
        type: "movie", title: "风中有朵雨做的云", titleEn: "The Shadow Play", year: 2018, creator: "娄烨", rating: 7.3, genres: ["剧情","悬疑","犯罪"], 
        desc: "沿海小城的一起坠楼案，牵扯出几代人的恩怨纠葛，展现城中村的变迁。", 
        doubanUrl: "https://movie.douban.com/subject/26752088/", 
        tip: "探索冼村的城中村风貌与珠江新城的现代建筑",
        spots: [
          { name: "冼村", nameEn: "Xiancun", lat: 23.1228, lng: 113.3283, address: "天河区冼村路" },
          { name: "猎德大桥", nameEn: "Liede Bridge", lat: 23.1093, lng: 113.3308, address: "海珠区与天河区交界" }
        ]
      },
      { 
        type: "movie", title: "亲爱的", titleEn: "Dearest", year: 2014, creator: "陈可辛", rating: 8.4, genres: ["剧情","家庭"], 
        desc: "失去孩子的父母在茫茫人海中寻子的催人泪下的故事，部分场景在广州取景。", 
        doubanUrl: "https://movie.douban.com/subject/25773932/", 
        tip: "走访老城区的骑楼与城中村地带",
        spots: [
          { name: "上下九步行街", nameEn: "Shangxiajiu Pedestrian Street", lat: 23.1167, lng: 113.2452, address: "荔湾区上下九" },
          { name: "广州火车站", nameEn: "Guangzhou Railway Station", lat: 23.1481, lng: 113.2575, address: "越秀区环市西路159号" }
        ]
      }
    ]
  },
  {
    city: "成都", cityEn: "Chengdu", country: "中国", lat: 30.5728, lng: 104.0668,
    items: [
      { 
        type: "movie", title: "好雨时节", titleEn: "A Good Rain Knows", year: 2009, creator: "许秦豪", rating: 7.0, genres: ["剧情","爱情"], 
        desc: "在成都出差的韩国小伙与大学时代的暗恋对象重逢的浪漫故事。", 
        doubanUrl: "https://movie.douban.com/subject/3609804/", 
        tip: "在杜甫草堂感受诗意，去宽窄巷子品味慢生活",
        spots: [
          { name: "杜甫草堂", nameEn: "Du Fu Thatched Cottage", lat: 30.6622, lng: 104.0272, address: "青羊区青华路37号" },
          { name: "宽窄巷子", nameEn: "Kuanzhai Alley", lat: 30.6636, lng: 104.0534, address: "青羊区长顺上街127号" }
        ]
      },
      { 
        type: "movie", title: "功夫熊猫3", titleEn: "Kung Fu Panda 3", year: 2016, creator: "吕寅荣 / 亚历山德罗·卡罗尼", rating: 7.8, genres: ["喜剧","动画","冒险"], 
        desc: "阿宝回到神秘的熊猫村，面对新的敌人与使命，熊猫村原型取自青城山。", 
        doubanUrl: "https://movie.douban.com/subject/11589036/", 
        tip: "寻幽青城山，探访熊猫基地",
        spots: [
          { name: "青城山", nameEn: "Mount Qingcheng", lat: 30.8984, lng: 103.5701, address: "都江堰市青城山镇" },
          { name: "成都大熊猫繁育研究基地", nameEn: "Chengdu Research Base of Giant Panda Breeding", lat: 30.7363, lng: 104.1436, address: "成华区熊猫大道1375号" }
        ]
      }
    ]
  },
  {
    city: "杭州", cityEn: "Hangzhou", country: "中国", lat: 30.2741, lng: 120.1551,
    items: [
      { 
        type: "movie", title: "非诚勿扰", titleEn: "If You Are the One", year: 2008, creator: "冯小刚", rating: 7.2, genres: ["喜剧","爱情"], 
        desc: "海归秦奋踏上相亲之旅，与空姐梁笑笑在西溪湿地等地留下了足迹。", 
        doubanUrl: "https://movie.douban.com/subject/3120198/", 
        tip: "乘船游览西溪湿地，感受水乡秘境",
        spots: [
          { name: "西溪国家湿地公园", nameEn: "Xixi National Wetland Park", lat: 30.2678, lng: 120.0634, address: "西湖区天目山路518号" },
          { name: "灵隐寺", nameEn: "Lingyin Temple", lat: 30.2407, lng: 120.0963, address: "西湖区法云弄1号" }
        ]
      },
      { 
        type: "tv", title: "新白娘子传奇", titleEn: "The Legend of White Snake", year: 1992, creator: "夏祖辉", rating: 9.1, genres: ["爱情","奇幻","古装"], 
        desc: "白素贞与许仙在西湖断桥相会的经典民间传说。", 
        doubanUrl: "https://movie.douban.com/subject/2053644/", 
        tip: "漫步断桥残雪与雷峰塔",
        spots: [
          { name: "断桥", nameEn: "Broken Bridge", lat: 30.2599, lng: 120.1415, address: "西湖区白堤东端" },
          { name: "雷峰塔", nameEn: "Leifeng Pagoda", lat: 30.2319, lng: 120.1449, address: "西湖区南山路15号" }
        ]
      }
    ]
  },
  {
    city: "南京", cityEn: "Nanjing", country: "中国", lat: 32.0603, lng: 118.7969,
    items: [
      { 
        type: "movie", title: "金陵十三钗", titleEn: "The Flowers of War", year: 2011, creator: "张艺谋", rating: 8.3, genres: ["剧情","历史","战争"], 
        desc: "1937年南京沦陷时，一座天主教堂里避难的女性们的悲壮故事。", 
        doubanUrl: "https://movie.douban.com/subject/3642843/", 
        tip: "参观南京大屠杀遇难同胞纪念馆，缅怀历史",
        spots: [
          { name: "侵华日军南京大屠杀遇难同胞纪念馆", nameEn: "The Memorial of the Nanjing Massacre", lat: 32.0348, lng: 118.7456, address: "建邺区水西门大街418号" },
          { name: "石鼓路天主教堂", nameEn: "Shigulu Catholic Church", lat: 32.0402, lng: 118.7801, address: "秦淮区石鼓路112号" }
        ]
      },
      { 
        type: "movie", title: "春风沉醉的夜晚", titleEn: "Spring Fever", year: 2009, creator: "娄烨", rating: 8.1, genres: ["剧情","同性"], 
        desc: "几个年轻人在南京的街头巷尾陷入复杂的情感纠葛。", 
        doubanUrl: "https://movie.douban.com/subject/3232292/", 
        tip: "夜晚漫步颐和路公馆区与玄武湖边",
        spots: [
          { name: "颐和路", nameEn: "Yihe Road", lat: 32.0664, lng: 118.7618, address: "鼓楼区颐和路" },
          { name: "玄武湖", nameEn: "Xuanwu Lake", lat: 32.0734, lng: 118.7961, address: "玄武区玄武巷1号" }
        ]
      }
    ]
  },
  {
    city: "武汉", cityEn: "Wuhan", country: "中国", lat: 30.5928, lng: 114.3055,
    items: [
      { 
        type: "movie", title: "南方车站的聚会", titleEn: "The Wild Goose Lake", year: 2019, creator: "刁亦男", rating: 7.4, genres: ["剧情","犯罪"], 
        desc: "重金悬赏的逃犯在野鹅塘周边与各路人马展开的亡命之旅。", 
        doubanUrl: "https://movie.douban.com/subject/30159423/", 
        tip: "探访武汉的城中村与东湖边的隐秘角落",
        spots: [
          { name: "东湖", nameEn: "East Lake", lat: 30.5513, lng: 114.3732, address: "武昌区沿湖大道16号" },
          { name: "鹦鹉洲长江大桥", nameEn: "Yingwuzhou Yangtze River Bridge", lat: 30.5283, lng: 114.2694, address: "汉阳区与武昌区之间" }
        ]
      },
      { 
        type: "movie", title: "浮城谜事", titleEn: "Mystery", year: 2012, creator: "娄烨", rating: 7.5, genres: ["剧情","悬疑"], 
        desc: "由一桩离奇车祸引发的都市出轨与复仇谜案，充满武汉的阴郁气质。", 
        doubanUrl: "https://movie.douban.com/subject/6874403/", 
        tip: "乘坐长江轮渡，感受江城风雾",
        spots: [
          { name: "光谷步行街", nameEn: "Optics Valley Pedestrian Street", lat: 30.5057, lng: 114.3986, address: "洪山区光谷广场" },
          { name: "武汉长江大桥", nameEn: "Wuhan Yangtze River Bridge", lat: 30.5484, lng: 114.2818, address: "武昌区临江大道" }
        ]
      }
    ]
  },
  {
    city: "西安", cityEn: "Xi'an", country: "中国", lat: 34.3416, lng: 108.9398,
    items: [
      { 
        type: "movie", title: "活着", titleEn: "To Live", year: 1994, creator: "张艺谋", rating: 9.3, genres: ["剧情","历史"], 
        desc: "福贵在时代的大背景下历经家国变故的悲喜人生，包含大量陕西民俗风貌。", 
        doubanUrl: "https://movie.douban.com/subject/1292365/", 
        tip: "听一场秦腔，感受关中大地的苍凉与厚重",
        spots: [
          { name: "易俗社", nameEn: "Yisu Grand Theater", lat: 34.2646, lng: 108.9472, address: "新城区西一路282号" },
          { name: "西安城墙", nameEn: "Xi'an City Wall", lat: 34.2541, lng: 108.9402, address: "碑林区南大街" }
        ]
      },
      { 
        type: "tv", title: "长安十二时辰", titleEn: "The Longest Day in Chang'an", year: 2019, creator: "曹盾", rating: 8.2, genres: ["悬疑","古装"], 
        desc: "大唐盛世，死囚张小敬与名士李必在上元节前夕拯救长安的故事。", 
        doubanUrl: "https://movie.douban.com/subject/26848624/", 
        tip: "夜游大唐不夜城，梦回盛世长安",
        spots: [
          { name: "大唐不夜城", nameEn: "Grand Tang Mall", lat: 34.2185, lng: 108.9621, address: "雁塔区慈恩路46号" },
          { name: "大雁塔", nameEn: "Giant Wild Goose Pagoda", lat: 34.2181, lng: 108.9593, address: "雁塔区大慈恩寺内" }
        ]
      }
    ]
  },
  {
    city: "哈尔滨", cityEn: "Harbin", country: "中国", lat: 45.8038, lng: 126.5350,
    items: [
      { 
        type: "movie", title: "白日焰火", titleEn: "Black Coal, Thin Ice", year: 2014, creator: "刁亦男", rating: 7.5, genres: ["剧情","悬疑","犯罪"], 
        desc: "冰天雪地里的碎尸案，落魄警察在追查真相中卷入危险的感情漩涡。", 
        doubanUrl: "https://movie.douban.com/subject/21350493/", 
        tip: "在冰雪覆盖的松花江畔寻找影片中的冷冽气息",
        spots: [
          { name: "松花江畔", nameEn: "Songhua River Side", lat: 45.7831, lng: 126.6133, address: "道里区斯大林公园" },
          { name: "哈尔滨游乐园(摩天轮)", nameEn: "Harbin Amusement Park", lat: 45.7719, lng: 126.6698, address: "南岗区东大直街1号" }
        ]
      },
      { 
        type: "movie", title: "悬崖之上", titleEn: "Cliff Walkers", year: 2021, creator: "张艺谋", rating: 7.6, genres: ["剧情","动作","悬疑"], 
        desc: "上世纪三十年代的伪满洲国，共产党特工在冰城执行代号“乌特拉”的秘密行动。", 
        doubanUrl: "https://movie.douban.com/subject/34874432/", 
        tip: "漫步中央大街，欣赏俄式洋房建筑",
        spots: [
          { name: "中央大街", nameEn: "Zhongyang Street", lat: 45.7725, lng: 126.6214, address: "道里区中央大街" },
          { name: "圣索菲亚教堂", nameEn: "St. Sophia Cathedral", lat: 45.7684, lng: 126.6216, address: "道里区透笼街88号" }
        ]
      }
    ]
  },
  {
    city: "东京", cityEn: "Tokyo", country: "日本", lat: 35.6762, lng: 139.6503,
    items: [
      { 
        type: "movie", title: "迷失东京", titleEn: "Lost in Translation", year: 2003, creator: "索菲亚·科波拉", rating: 7.8, genres: ["剧情","爱情"], 
        desc: "两个在异国他乡感到孤独的美国人在东京的柏悦酒店相遇并结伴游荡。", 
        doubanUrl: "https://movie.douban.com/subject/1291845/", 
        tip: "在新宿的霓虹灯下漫步，去柏悦酒店酒吧俯瞰夜景",
        spots: [
          { name: "东京柏悦酒店", nameEn: "Park Hyatt Tokyo", lat: 35.6859, lng: 139.6908, address: "新宿区西新宿3-7-1-2" },
          { name: "涩谷十字路口", nameEn: "Shibuya Crossing", lat: 35.6595, lng: 139.7005, address: "涩谷区道玄坂2丁目" }
        ]
      },
      { 
        type: "movie", title: "你的名字。", titleEn: "Your Name.", year: 2016, creator: "新海诚", rating: 8.5, genres: ["爱情","动画","奇幻"], 
        desc: "东京少年与乡下少女在梦中互换身体，交织出跨越时空的奇迹。", 
        doubanUrl: "https://movie.douban.com/subject/26683290/", 
        tip: "前往须贺神社的阶梯，打卡电影经典海报取景地",
        spots: [
          { name: "须贺神社阶梯", nameEn: "Suga Shrine Stairs", lat: 35.6853, lng: 139.7226, address: "新宿区须贺町5番地" },
          { name: "国立新美术馆", nameEn: "The National Art Center", lat: 35.6653, lng: 139.7264, address: "港区六本木7-22-2" }
        ]
      }
    ]
  },
  {
    city: "京都", cityEn: "Kyoto", country: "日本", lat: 35.0116, lng: 135.7681,
    items: [
      { 
        type: "movie", title: "艺伎回忆录", titleEn: "Memoirs of a Geisha", year: 2005, creator: "罗伯·马歇尔", rating: 7.6, genres: ["剧情","爱情"], 
        desc: "二战前后的日本，贫苦少女小百合被卖到艺伎馆，成长为京都最传奇的艺伎。", 
        doubanUrl: "https://movie.douban.com/subject/1309069/", 
        tip: "穿上和服，在伏见稻荷大社的千本鸟居下拍照",
        spots: [
          { name: "伏见稻荷大社", nameEn: "Fushimi Inari Taisha", lat: 34.9671, lng: 135.7727, address: "伏见区深草薮之内町68" },
          { name: "祇园花见小路", nameEn: "Gion Hanami-koji", lat: 35.0031, lng: 135.7750, address: "东山区祇园町南侧" }
        ]
      },
      { 
        type: "movie", title: "罗生门", titleEn: "Rashomon", year: 1950, creator: "黑泽明", rating: 8.8, genres: ["剧情","悬疑","犯罪"], 
        desc: "平安时代的京都，一桩武士被杀案通过当事人和目击者不同视角的讲述，揭示了人性的复杂。", 
        doubanUrl: "https://movie.douban.com/subject/1291856/", 
        tip: "探访古刹与竹林，感受古都的幽静深邃",
        spots: [
          { name: "岚山竹林", nameEn: "Arashiyama Bamboo Grove", lat: 35.0175, lng: 135.6720, address: "右京区嵯峨小仓山田渊山町" },
          { name: "罗城门遗址", nameEn: "Rajomon Ruins", lat: 34.9789, lng: 135.7441, address: "南区唐桥罗城门町" }
        ]
      }
    ]
  },
  {
    city: "大阪", cityEn: "Osaka", country: "日本", lat: 34.6937, lng: 135.5023,
    items: [
      { 
        type: "movie", title: "黑雨", titleEn: "Black Rain", year: 1989, creator: "雷德利·斯科特", rating: 7.2, genres: ["动作","犯罪","惊悚"], 
        desc: "两名纽约警察在日本大阪押解黑帮头目时，卷入日本黑帮的火拼之中。", 
        doubanUrl: "https://movie.douban.com/subject/1293774/", 
        tip: "夜晚在道顿堀感受赛博朋克风的繁华与市井",
        spots: [
          { name: "道顿堀", nameEn: "Dotonbori", lat: 34.6687, lng: 135.5013, address: "中央区道顿堀" },
          { name: "心斋桥", nameEn: "Shinsaibashi", lat: 34.6713, lng: 135.5015, address: "中央区心斋桥筋" }
        ]
      },
      { 
        type: "movie", title: "名侦探柯南：唐红的恋歌", titleEn: "Detective Conan: The Crimson Love Letter", year: 2017, creator: "静野孔文", rating: 7.3, genres: ["动画","悬疑"], 
        desc: "以大阪和京都为舞台，围绕百人一首花牌赛展开的连环杀人事件。", 
        doubanUrl: "https://movie.douban.com/subject/26915245/", 
        tip: "打卡读卖电视台大楼及周边，感受关西风情",
        spots: [
          { name: "大阪城公园", nameEn: "Osaka Castle Park", lat: 34.6873, lng: 135.5262, address: "中央区大阪城1-1" },
          { name: "读卖电视台新大楼", nameEn: "YTV Building", lat: 34.6925, lng: 135.5342, address: "中央区城见1丁目3-50" }
        ]
      }
    ]
  },
  {
    city: "镰仓", cityEn: "Kamakura", country: "日本", lat: 35.3192, lng: 139.5467,
    items: [
      { 
        type: "movie", title: "海街日记", titleEn: "Our Little Sister", year: 2015, creator: "是枝裕和", rating: 8.8, genres: ["剧情","家庭"], 
        desc: "镰仓的三姐妹收留了同父异母的小妹，四人在老宅里相依为命的温情日常。", 
        doubanUrl: "https://movie.douban.com/subject/25895901/", 
        tip: "去极乐寺站打卡，漫步七里滨海滩",
        spots: [
          { name: "极乐寺站", nameEn: "Gokurakuji Station", lat: 35.3093, lng: 139.5273, address: "镰仓市极乐寺三丁目" },
          { name: "七里滨", nameEn: "Shichirigahama", lat: 35.3059, lng: 139.5097, address: "镰仓市七里滨" }
        ]
      },
      { 
        type: "tv", title: "灌篮高手", titleEn: "Slam Dunk", year: 1993, creator: "西泽信孝", rating: 9.7, genres: ["动画","运动"], 
        desc: "樱木花道与流川枫等人在高中篮球部追逐全国大赛梦想的青春热血故事。", 
        doubanUrl: "https://movie.douban.com/subject/1461157/", 
        tip: "在镰仓高校前站等待一辆驶过的江之电",
        spots: [
          { name: "镰仓高校前站道口", nameEn: "Kamakurakokomae Station Crossing", lat: 35.3065, lng: 139.5020, address: "镰仓市腰越一丁目" },
          { name: "江之岛", nameEn: "Enoshima", lat: 35.3005, lng: 139.4809, address: "藤泽市江之岛" }
        ]
      }
    ]
  },
  {
    city: "首尔", cityEn: "Seoul", country: "韩国", lat: 37.5665, lng: 126.9780,
    items: [
      { 
        type: "movie", title: "寄生虫", titleEn: "Parasite", year: 2019, creator: "奉俊昊", rating: 8.8, genres: ["剧情","喜剧","惊悚"], 
        desc: "住在半地下室的穷人家庭通过各种手段逐步寄生于富豪家庭，引发了不可挽回的悲剧。", 
        doubanUrl: "https://movie.douban.com/subject/27010768/", 
        tip: "探访首尔的富人区与老旧街区，感受城市折叠",
        spots: [
          { name: "紫霞隧道", nameEn: "Jahamun Tunnel", lat: 37.5878, lng: 126.9664, address: "钟路区清云洞" },
          { name: "猪米超市(取景地)", nameEn: "Doijissal Supermarket", lat: 37.5562, lng: 126.9535, address: "麻浦区阿岘洞" }
        ]
      },
      { 
        type: "tv", title: "请回答1988", titleEn: "Reply 1988", year: 2015, creator: "申源浩", rating: 9.7, genres: ["剧情","喜剧","爱情"], 
        desc: "首尔市道峰区双门洞五家人之间的邻里温情与五个发小的青春故事。", 
        doubanUrl: "https://movie.douban.com/subject/26302614/", 
        tip: "在首尔寻找八十年代的复古回忆",
        spots: [
          { name: "双门洞胡同(布景原型地)", nameEn: "Ssangmun-dong", lat: 37.6482, lng: 127.0347, address: "道峰区双门洞" },
          { name: "新村梨大周边", nameEn: "Sinchon/Edae Area", lat: 37.5552, lng: 126.9369, address: "西大门区新村" }
        ]
      }
    ]
  },
  {
    city: "曼谷", cityEn: "Bangkok", country: "泰国", lat: 13.7563, lng: 100.5018,
    items: [
      { 
        type: "movie", title: "宿醉2", titleEn: "The Hangover Part II", year: 2011, creator: "托德·菲利普斯", rating: 6.9, genres: ["喜剧"], 
        desc: "伴郎团在曼谷的婚前派对失控，第二天醒来后在异国他乡疯狂寻找失踪的新娘弟弟。", 
        doubanUrl: "https://movie.douban.com/subject/4122119/", 
        tip: "在莲花酒店顶层酒吧俯瞰曼谷迷醉夜景",
        spots: [
          { name: "莲花大酒店 Sky Bar", nameEn: "Lebua at State Tower Sky Bar", lat: 13.7216, lng: 100.5168, address: "1055 Silom Road, Bangrak" },
          { name: "考山路", nameEn: "Khaosan Road", lat: 13.7588, lng: 100.4973, address: "Khaosan Road, Phra Nakhon" }
        ]
      },
      { 
        type: "movie", title: "唐人街探案", titleEn: "Detective Chinatown", year: 2015, creator: "陈思诚", rating: 7.7, genres: ["喜剧","悬疑","动作"], 
        desc: "落榜警校生与远房表舅在曼谷唐人街卷入离奇命案，联手破案的爆笑故事。", 
        doubanUrl: "https://movie.douban.com/subject/26311973/", 
        tip: "穿梭于唐人街的繁华喧闹与市井美食中",
        spots: [
          { name: "曼谷唐人街(耀华力路)", nameEn: "Yaowarat Road", lat: 13.7408, lng: 100.5098, address: "Yaowarat Road, Samphanthawong" },
          { name: "大皇宫", nameEn: "The Grand Palace", lat: 13.7500, lng: 100.4913, address: "Na Phra Lan Road, Phra Nakhon" }
        ]
      }
    ]
  },
  {
    city: "伦敦", cityEn: "London", country: "英国", lat: 51.5074, lng: -0.1278,
    items: [
      { 
        type: "movie", title: "哈利·波特与魔法石", titleEn: "Harry Potter and the Sorcerer's Stone", year: 2001, creator: "克里斯·哥伦布", rating: 9.1, genres: ["奇幻","冒险"], 
        desc: "孤儿哈利·波特得知自己是巫师后，进入霍格沃茨魔法学校展开的奇幻冒险。", 
        doubanUrl: "https://movie.douban.com/subject/1295038/", 
        tip: "在国王十字车站寻找通往魔法世界的站台",
        spots: [
          { name: "国王十字车站 9¾站台", nameEn: "Platform 9¾ at King's Cross", lat: 51.5322, lng: -0.1243, address: "Euston Rd, London N1 9AL" },
          { name: "利德贺市场(对角巷取景地)", nameEn: "Leadenhall Market", lat: 51.5126, lng: -0.0834, address: "Gracechurch St, London EC3V 1LT" }
        ]
      },
      { 
        type: "movie", title: "诺丁山", titleEn: "Notting Hill", year: 1999, creator: "罗杰·米歇尔", rating: 8.0, genres: ["喜剧","爱情"], 
        desc: "普通书店老板与好莱坞超级女星在伦敦诺丁山发生的浪漫邂逅。", 
        doubanUrl: "https://movie.douban.com/subject/1292340/", 
        tip: "逛波多贝罗市集，寻找街角的那家旅行书店",
        spots: [
          { name: "诺丁山书店", nameEn: "The Notting Hill Bookshop", lat: 51.5137, lng: -0.2037, address: "13 Blenheim Cres, London W11 2EE" },
          { name: "波多贝罗市集", nameEn: "Portobello Road Market", lat: 51.5161, lng: -0.2057, address: "Portobello Rd, London W11 1LJ" }
        ]
      }
    ]
  },
  {
    city: "罗马", cityEn: "Rome", country: "意大利", lat: 41.9028, lng: 12.4964,
    items: [
      { 
        type: "movie", title: "罗马假日", titleEn: "Roman Holiday", year: 1953, creator: "威廉·惠勒", rating: 9.1, genres: ["喜剧","爱情"], 
        desc: "厌倦了皇家繁文缛节的公主在罗马微服私访，与一名记者度过了难忘的一天。", 
        doubanUrl: "https://movie.douban.com/subject/1293839/", 
        tip: "吃一口意式冰淇淋，坐在西班牙广场的台阶上发呆",
        spots: [
          { name: "西班牙广场", nameEn: "Piazza di Spagna", lat: 41.9059, lng: 12.4827, address: "Piazza di Spagna, 00187 Roma" },
          { name: "特雷维喷泉", nameEn: "Trevi Fountain", lat: 41.9009, lng: 12.4833, address: "Piazza di Trevi, 00187 Roma" }
        ]
      },
      { 
        type: "movie", title: "甜蜜的生活", titleEn: "La Dolce Vita", year: 1960, creator: "费德里科·费里尼", rating: 8.6, genres: ["剧情","喜剧"], 
        desc: "三流记者穿梭于罗马的上流社会与市井生活之间，体验着奢靡与虚无。", 
        doubanUrl: "https://movie.douban.com/subject/1293630/", 
        tip: "夜晚经过特雷维喷泉，回味安妮塔的经典戏水场景",
        spots: [
          { name: "威尼托大街", nameEn: "Via Vittorio Veneto", lat: 41.9067, lng: 12.4886, address: "Via Vittorio Veneto, Roma" },
          { name: "圣彼得大教堂", nameEn: "St. Peter's Basilica", lat: 41.9021, lng: 12.4539, address: "Piazza San Pietro, 00120 Città del Vaticano" }
        ]
      }
    ]
  },
  {
    city: "威尼斯", cityEn: "Venice", country: "意大利", lat: 45.4408, lng: 12.3155,
    items: [
      { 
        type: "movie", title: "魂断威尼斯", titleEn: "Death in Venice", year: 1971, creator: "卢基诺·维斯康蒂", rating: 8.3, genres: ["剧情"], 
        desc: "生病的德国作曲家在威尼斯丽都岛度假，迷恋上了一位绝美少年，最终死于霍乱肆虐的水城。", 
        doubanUrl: "https://movie.douban.com/subject/1292881/", 
        tip: "前往丽都岛，感受潟湖的黄昏与昔日的奢华",
        spots: [
          { name: "丽都岛大酒店", nameEn: "Hotel des Bains", lat: 45.4093, lng: 12.3687, address: "Lungomare Guglielmo Marconi, 17, Lido" },
          { name: "圣马可广场", nameEn: "Piazza San Marco", lat: 45.4336, lng: 12.3384, address: "Piazza San Marco, 30124 Venezia" }
        ]
      },
      { 
        type: "movie", title: "致命伴旅", titleEn: "The Tourist", year: 2010, creator: "弗洛里安·亨克尔·冯·多纳斯马尔克", rating: 7.0, genres: ["动作","悬疑","惊悚"], 
        desc: "美国游客在水城威尼斯偶遇神秘女子，陷入一场跨国追杀的浪漫冒险。", 
        doubanUrl: "https://movie.douban.com/subject/3534571/", 
        tip: "乘坐贡多拉穿行于狭窄水道，入住大运河畔的酒店",
        spots: [
          { name: "大运河", nameEn: "Grand Canal", lat: 45.4382, lng: 12.3315, address: "Grand Canal, Venezia" },
          { name: "达涅利酒店", nameEn: "Hotel Danieli", lat: 45.4336, lng: 12.3414, address: "Riva degli Schiavoni, 4196, 30122 Venezia" }
        ]
      }
    ]
  },
  {
    city: "佛罗伦萨", cityEn: "Florence", country: "意大利", lat: 43.7695, lng: 11.2558,
    items: [
      { 
        type: "movie", title: "看得见风景的房间", titleEn: "A Room with a View", year: 1985, creator: "詹姆斯·伊沃里", rating: 8.3, genres: ["剧情","爱情"], 
        desc: "英国贵族小姐在佛罗伦萨旅行时，冲破阶级观念与青年乔治相爱的故事。", 
        doubanUrl: "https://movie.douban.com/subject/1301072/", 
        tip: "推开窗眺望百花大教堂，在阿诺河畔漫步",
        spots: [
          { name: "领主广场", nameEn: "Piazza della Signoria", lat: 43.7693, lng: 11.2560, address: "Piazza della Signoria, 50122 Firenze" },
          { name: "老桥", nameEn: "Ponte Vecchio", lat: 43.7681, lng: 11.2531, address: "Ponte Vecchio, 50125 Firenze" }
        ]
      },
      { 
        type: "movie", title: "但丁密码", titleEn: "Inferno", year: 2016, creator: "朗·霍华德", rating: 6.3, genres: ["动作","悬疑","惊悚"], 
        desc: "符号学教授兰登在佛罗伦萨醒来，失去记忆的他必须跟随《神曲》指引拯救世界。", 
        doubanUrl: "https://movie.douban.com/subject/24860318/", 
        tip: "探寻韦奇奥宫的秘密通道，参观波波里花园",
        spots: [
          { name: "韦奇奥宫", nameEn: "Palazzo Vecchio", lat: 43.7693, lng: 11.2562, address: "Piazza della Signoria, 50122 Firenze" },
          { name: "波波里花园", nameEn: "Boboli Gardens", lat: 43.7623, lng: 11.2483, address: "Piazza de' Pitti, 1, 50125 Firenze" }
        ]
      }
    ]
  },
  {
    city: "柏林", cityEn: "Berlin", country: "德国", lat: 52.5200, lng: 13.4050,
    items: [
      { 
        type: "movie", title: "柏林苍穹下", titleEn: "Wings of Desire", year: 1987, creator: "维姆·文德斯", rating: 8.5, genres: ["剧情","奇幻","爱情"], 
        desc: "两位天使在冷战时期的柏林上空游荡，倾听凡人心声，其中一位最终渴望堕入凡间。", 
        doubanUrl: "https://movie.douban.com/subject/1292850/", 
        tip: "在胜利纪念柱仰望金色的天使雕像",
        spots: [
          { name: "胜利纪念柱", nameEn: "Berlin Victory Column", lat: 52.5145, lng: 13.3501, address: "Großer Stern, 10557 Berlin" },
          { name: "柏林国立图书馆", nameEn: "Berlin State Library", lat: 52.5076, lng: 13.3697, address: "Potsdamer Straße 33, 10785 Berlin" }
        ]
      },
      { 
        type: "movie", title: "罗拉快跑", titleEn: "Run Lola Run", year: 1998, creator: "汤姆·提克威", rating: 8.1, genres: ["动作","犯罪","惊悚"], 
        desc: "罗拉必须在20分钟内筹集十万马克救男友，每一次奔跑都指向不同的命运。", 
        doubanUrl: "https://movie.douban.com/subject/1292275/", 
        tip: "穿过柏林街头，感受城市跳动的狂躁脉搏",
        spots: [
          { name: "奥伯鲍姆桥", nameEn: "Oberbaum Bridge", lat: 52.5015, lng: 13.4457, address: "Oberbaumbrücke, Berlin" },
          { name: "御林广场", nameEn: "Gendarmenmarkt", lat: 52.5136, lng: 13.3927, address: "Gendarmenmarkt, 10117 Berlin" }
        ]
      }
    ]
  },
  {
    city: "维也纳", cityEn: "Vienna", country: "奥地利", lat: 48.2082, lng: 16.3738,
    items: [
      { 
        type: "movie", title: "爱在黎明破晓前", titleEn: "Before Sunrise", year: 1995, creator: "理查德·林克莱特", rating: 8.8, genres: ["剧情","爱情"], 
        desc: "美国青年与法国女孩在火车上偶遇，在维也纳共度了浪漫的一夜。", 
        doubanUrl: "https://movie.douban.com/subject/1292224/", 
        tip: "乘坐普拉特游乐园的摩天轮，去音像店听一张唱片",
        spots: [
          { name: "普拉特游乐园百年摩天轮", nameEn: "Wiener Riesenrad", lat: 48.2166, lng: 16.3959, address: "Riesenradplatz 1, 1020 Wien" },
          { name: "阿尔贝蒂娜博物馆露台", nameEn: "Albertina Terrace", lat: 48.2045, lng: 16.3682, address: "Albertinaplatz 1, 1010 Wien" }
        ]
      },
      { 
        type: "movie", title: "第三人", titleEn: "The Third Man", year: 1949, creator: "卡罗尔·里德", rating: 8.2, genres: ["悬疑","惊悚"], 
        desc: "二战后的维也纳，一名美国作家调查朋友离奇死亡的真相，揭开黑市的罪恶。", 
        doubanUrl: "https://movie.douban.com/subject/1293375/", 
        tip: "参加地下水道之旅，寻找神秘的第三人",
        spots: [
          { name: "卡尔广场地下水道入口", nameEn: "Third Man Tour / Karlsplatz", lat: 48.2003, lng: 16.3698, address: "Karlsplatz-Girardipark, 1010 Wien" },
          { name: "中央公墓", nameEn: "Vienna Central Cemetery", lat: 48.1500, lng: 16.4422, address: "Simmeringer Hauptstraße 234, 1110 Wien" }
        ]
      }
    ]
  },
  {
    city: "布拉格", cityEn: "Prague", country: "捷克", lat: 50.0755, lng: 14.4378,
    items: [
      { 
        type: "movie", title: "布拉格之恋", titleEn: "The Unbearable Lightness of Being", year: 1988, creator: "菲利普·考夫曼", rating: 8.2, genres: ["剧情","爱情"], 
        desc: "布拉格之春前后的捷克，外科医生托马斯与特蕾莎、萨宾娜之间的爱情与命运。", 
        doubanUrl: "https://movie.douban.com/subject/1292376/", 
        tip: "在老城广场听钟声，走过查理大桥",
        spots: [
          { name: "查理大桥", nameEn: "Charles Bridge", lat: 50.0865, lng: 14.4114, address: "Karlův most, 110 00 Praha 1" },
          { name: "老城广场", nameEn: "Old Town Square", lat: 50.0876, lng: 14.4206, address: "Staroměstské nám., 110 00 Josefov" }
        ]
      },
      { 
        type: "movie", title: "碟中谍", titleEn: "Mission: Impossible", year: 1996, creator: "布莱恩·德·帕尔玛", rating: 8.2, genres: ["动作","冒险","惊悚"], 
        desc: "特工伊森·亨特在布拉格执行任务遭遇惨败，他必须查明真相洗清冤屈。", 
        doubanUrl: "https://movie.douban.com/subject/1292484/", 
        tip: "夜游伏尔塔瓦河畔，寻找谍战的冷峻气息",
        spots: [
          { name: "国家博物馆", nameEn: "National Museum", lat: 50.0792, lng: 14.4305, address: "Václavské nám. 68, 110 00 Nové Město" },
          { name: "康帕岛", nameEn: "Kampa Island", lat: 50.0847, lng: 14.4084, address: "Kampa, 118 00 Praha 1" }
        ]
      }
    ]
  },
  {
    city: "马德里", cityEn: "Madrid", country: "西班牙", lat: 40.4168, lng: -3.7038,
    items: [
      { 
        type: "movie", title: "回归", titleEn: "Volver", year: 2006, creator: "佩德罗·阿莫多瓦", rating: 8.1, genres: ["喜剧","犯罪","剧情"], 
        desc: "西班牙三代女性的悲欢离合，展现了马德里工人阶级社区的女性互助。", 
        doubanUrl: "https://movie.douban.com/subject/1477322/", 
        tip: "漫步马德里的老社区，感受阿莫多瓦式的浓烈色彩",
        spots: [
          { name: "马约尔广场", nameEn: "Plaza Mayor", lat: 40.4154, lng: -3.7074, address: "Plaza Mayor, 28012 Madrid" },
          { name: "丽池公园", nameEn: "El Retiro Park", lat: 40.4153, lng: -3.6845, address: "Plaza de la Independencia, 7, 28001 Madrid" }
        ]
      },
      { 
        type: "tv", title: "纸钞屋", titleEn: "Money Heist", year: 2017, creator: "阿莱克斯·皮纳", rating: 8.6, genres: ["动作","犯罪","悬疑"], 
        desc: "神秘的“教授”策划了针对西班牙皇家造币厂的惊天劫案。", 
        doubanUrl: "https://movie.douban.com/subject/27622447/", 
        tip: "前往西班牙高等科学研究理事会(剧中造币厂外景)打卡",
        spots: [
          { name: "西班牙高等科学研究理事会", nameEn: "CSIC Headquarters", lat: 40.4410, lng: -3.6872, address: "Calle de Serrano, 117, 28006 Madrid" },
          { name: "卡亚俄广场", nameEn: "Plaza del Callao", lat: 40.4201, lng: -3.7058, address: "Plaza del Callao, 28013 Madrid" }
        ]
      }
    ]
  },
  {
    city: "巴塞罗那", cityEn: "Barcelona", country: "西班牙", lat: 41.3851, lng: 2.1734,
    items: [
      { 
        type: "movie", title: "午夜巴塞罗那", titleEn: "Vicky Cristina Barcelona", year: 2008, creator: "伍迪·艾伦", rating: 7.8, genres: ["喜剧","爱情","剧情"], 
        desc: "两个美国女孩在巴塞罗那度夏，与一位奔放的艺术家及其前妻卷入情感纠葛。", 
        doubanUrl: "https://movie.douban.com/subject/2132490/", 
        tip: "穿梭于高迪的奇幻建筑与桂尔公园的马赛克长椅",
        spots: [
          { name: "桂尔公园", nameEn: "Park Güell", lat: 41.4145, lng: 2.1527, address: "08024 Barcelona" },
          { name: "圣家族大教堂", nameEn: "La Sagrada Familia", lat: 41.4036, lng: 2.1744, address: "Carrer de Mallorca, 401, 08013 Barcelona" }
        ]
      },
      { 
        type: "movie", title: "看不见的客人", titleEn: "The Invisible Guest", year: 2016, creator: "奥里奥尔·保罗", rating: 8.8, genres: ["犯罪","悬疑","惊悚"], 
        desc: "年轻企业家在密室中醒来发现情人被杀，他必须与金牌女律师编织出一个完美的谎言。", 
        doubanUrl: "https://movie.douban.com/subject/26628357/", 
        tip: "在巴塞罗那的现代街区感受悬疑气氛的底层逻辑",
        spots: [
          { name: "哥特区", nameEn: "Gothic Quarter", lat: 41.3828, lng: 2.1769, address: "Barri Gòtic, Barcelona" },
          { name: "米拉之家", nameEn: "Casa Milà", lat: 41.3954, lng: 2.1619, address: "Passeig de Gràcia, 92, 08008 Barcelona" }
        ]
      }
    ]
  },
  {
    city: "雅典", cityEn: "Athens", country: "希腊", lat: 37.9838, lng: 23.7275,
    items: [
      { 
        type: "movie", title: "爱在午夜降临前", titleEn: "Before Midnight", year: 2013, creator: "理查德·林克莱特", rating: 8.8, genres: ["剧情","爱情"], 
        desc: "杰西与赛琳娜在希腊伯罗奔尼撒半岛度过夏日假期，在无休止的探讨中直面婚姻的真相。", 
        doubanUrl: "https://movie.douban.com/subject/10535568/", 
        tip: "逛逛雅典卫城，在落日余晖中散步",
        spots: [
          { name: "雅典卫城", nameEn: "Acropolis of Athens", lat: 37.9715, lng: 23.7257, address: "Athens 105 58" },
          { name: "普拉卡区", nameEn: "Plaka", lat: 37.9732, lng: 23.7291, address: "Plaka, Athens" }
        ]
      },
      { 
        type: "movie", title: "我的废柴生活", titleEn: "My Life in Ruins", year: 2009, creator: "唐纳德·佩特瑞", rating: 6.6, genres: ["喜剧","爱情"], 
        desc: "失去激情的导游带领一群奇葩游客游览希腊遗迹，最终找回了对生活和爱情的狂热。", 
        doubanUrl: "https://movie.douban.com/subject/3074095/", 
        tip: "在古希腊遗址中寻找神话的回音",
        spots: [
          { name: "帕特农神庙", nameEn: "Parthenon", lat: 37.9715, lng: 23.7267, address: "Athens 105 58" },
          { name: "宪法广场", nameEn: "Syntagma Square", lat: 37.9753, lng: 23.7361, address: "Syntagma Square, Athens" }
        ]
      }
    ]
  },
  {
    city: "爱丁堡", cityEn: "Edinburgh", country: "英国", lat: 55.9533, lng: -3.1883,
    items: [
      { 
        type: "movie", title: "猜火车", titleEn: "Trainspotting", year: 1996, creator: "丹尼·博伊尔", rating: 8.5, genres: ["剧情","喜剧","犯罪"], 
        desc: "一群生活在爱丁堡的边缘青年的糜烂生活与荒诞抉择。", 
        doubanUrl: "https://movie.douban.com/subject/1292287/", 
        tip: "狂奔过王子街，感受苏格兰青年的颓废与迷茫",
        spots: [
          { name: "王子街", nameEn: "Princes Street", lat: 55.9525, lng: -3.1973, address: "Princes St, Edinburgh" },
          { name: "卡尔顿山", nameEn: "Calton Hill", lat: 55.9547, lng: -3.1837, address: "Calton Hill, Edinburgh EH7 5AA" }
        ]
      },
      { 
        type: "movie", title: "一天", titleEn: "One Day", year: 2011, creator: "罗勒·莎菲", rating: 7.9, genres: ["剧情","爱情"], 
        desc: "艾玛和德斯特在爱丁堡大学毕业相识，约定在每年的这一天见面，跨越20年的情感羁绊。", 
        doubanUrl: "https://movie.douban.com/subject/4262172/", 
        tip: "登亚瑟王座俯瞰全城，走过维多利亚街的弯道",
        spots: [
          { name: "亚瑟王座", nameEn: "Arthur's Seat", lat: 55.9441, lng: -3.1618, address: "Holyrood Park, Edinburgh EH8 8HG" },
          { name: "维多利亚街", nameEn: "Victoria Street", lat: 55.9482, lng: -3.1942, address: "Victoria St, Edinburgh EH1 2EX" }
        ]
      }
    ]
  },
  {
    city: "阿姆斯特丹", cityEn: "Amsterdam", country: "荷兰", lat: 52.3676, lng: 4.9041,
    items: [
      { 
        type: "movie", title: "星运里的错", titleEn: "The Fault in Our Stars", year: 2014, creator: "乔什·布恩", rating: 7.9, genres: ["剧情","爱情"], 
        desc: "两位身患癌症的青少年跨越重洋来到阿姆斯特丹，寻找喜欢的作家并拥抱初恋。", 
        doubanUrl: "https://movie.douban.com/subject/21352814/", 
        tip: "坐在运河边的长椅上感受宁静，参观安妮·弗兰克之家",
        spots: [
          { name: "安妮·弗兰克之家", nameEn: "Anne Frank House", lat: 52.3752, lng: 4.8840, address: "Prinsengracht 263-267, 1016 GV Amsterdam" },
          { name: "皇帝运河边的长椅", nameEn: "Leidsegracht Bench", lat: 52.3662, lng: 4.8845, address: "Leidsegracht 4, 1016 CM Amsterdam" }
        ]
      },
      { 
        type: "movie", title: "戴珍珠耳环的少女", titleEn: "Girl with a Pearl Earring", year: 2003, creator: "彼得·韦柏", rating: 7.8, genres: ["剧情","爱情","传记"], 
        desc: "17世纪的荷兰，贫苦女佣葛丽叶成为画家维米尔的模特，成就了这幅传世名画。", 
        doubanUrl: "https://movie.douban.com/subject/1305417/", 
        tip: "去国立博物馆欣赏维米尔真迹(虽取景地主要在代尔夫特，但藏品在此)",
        spots: [
          { name: "荷兰国立博物馆", nameEn: "Rijksmuseum", lat: 52.3600, lng: 4.8852, address: "Museumstraat 1, 1071 XX Amsterdam" },
          { name: "水坝广场", nameEn: "Dam Square", lat: 52.3731, lng: 4.8926, address: "Dam, 1012 NP Amsterdam" }
        ]
      }
    ]
  },
  {
    city: "纽约", cityEn: "New York", country: "美国", lat: 40.7128, lng: -74.0060,
    items: [
      { 
        type: "movie", title: "出租车司机", titleEn: "Taxi Driver", year: 1976, creator: "马丁·斯科塞斯", rating: 8.5, genres: ["剧情","犯罪"], 
        desc: "越战退伍军人特拉维斯在纽约开夜间出租车，在繁华堕落的城市中滑向暴力的深渊。", 
        doubanUrl: "https://movie.douban.com/subject/1292223/", 
        tip: "霓虹灯下的时代广场与百老汇的喧嚣",
        spots: [
          { name: "时代广场", nameEn: "Times Square", lat: 40.7580, lng: -73.9855, address: "Manhattan, NY 10036" },
          { name: "华盛顿广场公园", nameEn: "Washington Square Park", lat: 40.7308, lng: -73.9973, address: "Washington Square, New York, NY 10012" }
        ]
      },
      { 
        type: "tv", title: "老友记", titleEn: "Friends", year: 1994, creator: "大卫·克莱恩 / 玛尔塔·考夫曼", rating: 9.8, genres: ["喜剧","爱情"], 
        desc: "曼哈顿六个好朋友长达十年的嬉笑怒骂与互相陪伴。", 
        doubanUrl: "https://movie.douban.com/subject/1301753/", 
        tip: "打卡格林威治村的老友记公寓大楼外观",
        spots: [
          { name: "老友记公寓楼", nameEn: "Friends Apartment Building", lat: 40.7323, lng: -74.0054, address: "90 Bedford St, New York, NY 10014" },
          { name: "中央公园", nameEn: "Central Park", lat: 40.7812, lng: -73.9665, address: "New York, NY" }
        ]
      }
    ]
  },
  {
    city: "洛杉矶", cityEn: "Los Angeles", country: "美国", lat: 34.0522, lng: -118.2437,
    items: [
      { 
        type: "movie", title: "爱乐之城", titleEn: "La La Land", year: 2016, creator: "达米恩·查泽雷", rating: 8.4, genres: ["剧情","爱情","歌舞"], 
        desc: "在洛杉矶追梦的爵士钢琴家与女演员相爱，最终在现实的重压下渐行渐远。", 
        doubanUrl: "https://movie.douban.com/subject/25934014/", 
        tip: "黄昏时分前往格里菲斯天文台，重温那支绝美星空舞",
        spots: [
          { name: "格里菲斯天文台", nameEn: "Griffith Observatory", lat: 34.1184, lng: -118.3004, address: "2800 E Observatory Rd, Los Angeles, CA 90027" },
          { name: "天使铁路", nameEn: "Angels Flight Railway", lat: 34.0514, lng: -118.2496, address: "351 S Hill St, Los Angeles, CA 90013" }
        ]
      },
      { 
        type: "movie", title: "银翼杀手", titleEn: "Blade Runner", year: 1982, creator: "雷德利·斯科特", rating: 8.5, genres: ["科幻","惊悚"], 
        desc: "2019年的反乌托邦洛杉矶，银翼杀手戴克受命追捕潜入地球的复制人。", 
        doubanUrl: "https://movie.douban.com/subject/1292833/", 
        tip: "探访布拉德伯里大厦，感受赛博朋克起源地的建筑美学",
        spots: [
          { name: "布拉德伯里大厦", nameEn: "Bradbury Building", lat: 34.0505, lng: -118.2478, address: "304 S Broadway, Los Angeles, CA 90013" },
          { name: "联合车站", nameEn: "Union Station", lat: 34.0562, lng: -118.2365, address: "800 N Alameda St, Los Angeles, CA 90012" }
        ]
      }
    ]
  },
  {
    city: "芝加哥", cityEn: "Chicago", country: "美国", lat: 41.8781, lng: -87.6298,
    items: [
      { 
        type: "movie", title: "蝙蝠侠：黑暗骑士", titleEn: "The Dark Knight", year: 2008, creator: "克里斯托弗·诺兰", rating: 9.2, genres: ["剧情","动作","科幻"], 
        desc: "蝙蝠侠与小丑在哥谭市展开智力与体力的生死较量，哥谭的冷峻外观大量取景于芝加哥。", 
        doubanUrl: "https://movie.douban.com/subject/1851857/", 
        tip: "站在韦恩塔(原芝加哥期货交易所)下感受钢铁森林的压迫感",
        spots: [
          { name: "芝加哥期货交易所大楼", nameEn: "Chicago Board of Trade Building", lat: 41.8778, lng: -87.6322, address: "141 W Jackson Blvd, Chicago, IL 60604" },
          { name: "海军码头", nameEn: "Navy Pier", lat: 41.8917, lng: -87.6042, address: "600 E Grand Ave, Chicago, IL 60611" }
        ]
      },
      { 
        type: "movie", title: "春天不是读书天", titleEn: "Ferris Bueller's Day Off", year: 1986, creator: "约翰·休斯", rating: 7.9, genres: ["喜剧"], 
        desc: "高中生费里斯装病逃课，拉着女友和死党在芝加哥度过了疯狂而完美的一天。", 
        doubanUrl: "https://movie.douban.com/subject/1292901/", 
        tip: "模仿费里斯去芝加哥艺术博物馆欣赏点彩画派大作",
        spots: [
          { name: "芝加哥艺术博物馆", nameEn: "The Art Institute of Chicago", lat: 41.8796, lng: -87.6237, address: "111 S Michigan Ave, Chicago, IL 60603" },
          { name: "西尔斯大厦(威利斯大厦)", nameEn: "Willis Tower", lat: 41.8789, lng: -87.6359, address: "233 S Wacker Dr, Chicago, IL 60606" }
        ]
      }
    ]
  },
  {
    city: "旧金山", cityEn: "San Francisco", country: "美国", lat: 37.7749, lng: -122.4194,
    items: [
      { 
        type: "movie", title: "迷魂记", titleEn: "Vertigo", year: 1958, creator: "阿尔弗雷德·希区柯克", rating: 8.7, genres: ["悬疑","惊悚","爱情"], 
        desc: "患有恐高症的警探被雇佣跟踪朋友的妻子，卷入了一场精心策划的谋杀迷局。", 
        doubanUrl: "https://movie.douban.com/subject/1292659/", 
        tip: "在金门大桥的雾气中迷失，仰望艺术宫的罗马圆顶",
        spots: [
          { name: "金门大桥堡", nameEn: "Fort Point (Golden Gate Bridge)", lat: 37.8105, lng: -122.4770, address: "Marine Dr, San Francisco, CA 94129" },
          { name: "艺术宫", nameEn: "Palace of Fine Arts", lat: 37.8029, lng: -122.4484, address: "3601 Lyon St, San Francisco, CA 94123" }
        ]
      },
      { 
        type: "movie", title: "当幸福来敲门", titleEn: "The Pursuit of Happyness", year: 2006, creator: "加布里埃莱·穆奇诺", rating: 9.2, genres: ["剧情","家庭","传记"], 
        desc: "落魄的推销员带着儿子在旧金山流浪，凭借坚持不懈最终成为华尔街投资专家的励志故事。", 
        doubanUrl: "https://movie.douban.com/subject/1849031/", 
        tip: "乘坐叮当车，感受旧金山高低起伏的街道",
        spots: [
          { name: "九曲花街", nameEn: "Lombard Street", lat: 37.8020, lng: -122.4187, address: "Lombard St, San Francisco, CA 94133" },
          { name: "旧金山唐人街", nameEn: "Chinatown", lat: 37.7941, lng: -122.4078, address: "Grant Ave, San Francisco, CA 94108" }
        ]
      }
    ]
  },
  {
    city: "西雅图", cityEn: "Seattle", country: "美国", lat: 47.6062, lng: -122.3321,
    items: [
      { 
        type: "movie", title: "西雅图夜未眠", titleEn: "Sleepless in Seattle", year: 1993, creator: "诺拉·艾芙隆", rating: 7.9, genres: ["喜剧","爱情"], 
        desc: "丧妻的建筑师通过电台节目吐露心声，远在巴尔的摩的女记者被打动，两人最终在帝国大厦相遇。", 
        doubanUrl: "https://movie.douban.com/subject/1293348/", 
        tip: "去派克市场买束花，在联合湖畔看船屋",
        spots: [
          { name: "联合湖(船屋停泊地)", nameEn: "Lake Union", lat: 47.6358, lng: -122.3331, address: "Lake Union, Seattle, WA" },
          { name: "派克市场", nameEn: "Pike Place Market", lat: 47.6097, lng: -122.3422, address: "85 Pike St, Seattle, WA 98101" }
        ]
      },
      { 
        type: "tv", title: "实习医生格蕾", titleEn: "Grey's Anatomy", year: 2005, creator: "珊达·莱梅斯", rating: 8.9, genres: ["剧情","爱情"], 
        desc: "以西雅图的恩典医院为背景，聚焦年轻外科医生们的职业成长与情感波折。", 
        doubanUrl: "https://movie.douban.com/subject/1360875/", 
        tip: "仰望太空针塔，俯瞰翡翠之城的全貌",
        spots: [
          { name: "太空针塔", nameEn: "Space Needle", lat: 47.6205, lng: -122.3493, address: "400 Broad St, Seattle, WA 98109" },
          { name: "凯瑞公园", nameEn: "Kerry Park", lat: 47.6295, lng: -122.3599, address: "211 W Highland Dr, Seattle, WA 98119" }
        ]
      }
    ]
  },
  {
    city: "布宜诺斯艾利斯", cityEn: "Buenos Aires", country: "阿根廷", lat: -34.6037, lng: -58.3816,
    items: [
      { 
        type: "movie", title: "春光乍泄", titleEn: "Happy Together", year: 1997, creator: "王家卫", rating: 8.9, genres: ["剧情","爱情","同性"], 
        desc: "黎耀辉与何宝荣在地球另一端的阿根廷互相折磨与纠缠的爱情故事。", 
        doubanUrl: "https://movie.douban.com/subject/1292656/", 
        tip: "漫步博卡区探寻探戈酒馆，寻找世界尽头的伊瓜苏",
        spots: [
          { name: "博卡区", nameEn: "La Boca", lat: -34.6360, lng: -58.3626, address: "Caminito, Buenos Aires" },
          { name: "七九大道与方尖碑", nameEn: "Obelisco", lat: -34.6037, lng: -58.3816, address: "Av. 9 de Julio s/n, C1043 CABA" }
        ]
      },
      { 
        type: "movie", title: "谜一样的双眼", titleEn: "The Secret in Their Eyes", year: 2009, creator: "胡安·何塞·坎帕内利亚", rating: 8.3, genres: ["剧情","悬疑","惊悚"], 
        desc: "退休检察官写书回忆25年前的一桩奸杀悬案，牵扯出无尽的爱与复仇。", 
        doubanUrl: "https://movie.douban.com/subject/4079216/", 
        tip: "走过五月广场，感受阿根廷的历史激荡",
        spots: [
          { name: "五月广场", nameEn: "Plaza de Mayo", lat: -34.6083, lng: -58.3712, address: "Av. Hipólito Yrigoyen s/n, C1087 CABA" },
          { name: "雅典人书店", nameEn: "El Ateneo Grand Splendid", lat: -34.5961, lng: -58.3942, address: "Av. Sta. Fe 1860, C1123 CABA" }
        ]
      }
    ]
  },
  {
    city: "悉尼", cityEn: "Sydney", country: "澳大利亚", lat: -33.8688, lng: 151.2093,
    items: [
      { 
        type: "movie", title: "海底总动员", titleEn: "Finding Nemo", year: 2003, creator: "安德鲁·斯坦顿", rating: 8.5, genres: ["喜剧","动画","冒险"], 
        desc: "小丑鱼马林和多莉横跨大洋寻找被潜水员抓走到悉尼牙医诊所的儿子尼莫。", 
        doubanUrl: "https://movie.douban.com/subject/1307315/", 
        tip: "来到悉尼港，打卡那个著名的潜水面罩上的地址 P. Sherman, 42 Wallaby Way",
        spots: [
          { name: "悉尼歌剧院", nameEn: "Sydney Opera House", lat: -33.8568, lng: 151.2153, address: "Bennelong Point, Sydney NSW 2000" },
          { name: "悉尼海港大桥", nameEn: "Sydney Harbour Bridge", lat: -33.8523, lng: 151.2108, address: "Sydney Harbour Bridge, Sydney NSW" }
        ]
      },
      { 
        type: "movie", title: "黑客帝国", titleEn: "The Matrix", year: 1999, creator: "莉莉·沃卓斯基 / 拉娜·沃卓斯基", rating: 9.1, genres: ["动作","科幻"], 
        desc: "黑客尼奥发现所谓的世界只是名为“母体”的计算机人工智能系统创造的虚拟幻境。", 
        doubanUrl: "https://movie.douban.com/subject/1291843/", 
        tip: "穿梭于马丁广场，寻找黑衣人特工走过的现代街景",
        spots: [
          { name: "马丁广场", nameEn: "Martin Place", lat: -33.8675, lng: 151.2090, address: "Martin Pl, Sydney NSW 2000" },
          { name: "海德公园", nameEn: "Hyde Park", lat: -33.8731, lng: 151.2113, address: "Elizabeth St, Sydney NSW 2000" }
        ]
      }
    ]
  },
  {
    city: "伊斯坦布尔", cityEn: "Istanbul", country: "土耳其", lat: 41.0082, lng: 28.9784,
    items: [
      { 
        type: "movie", title: "007：大破天幕杀机", titleEn: "Skyfall", year: 2012, creator: "萨姆·门德斯", rating: 7.1, genres: ["动作","惊悚","冒险"], 
        desc: "邦德在伊斯坦布尔大巴扎屋顶上演惊险刺激的摩托车追逐战。", 
        doubanUrl: "https://movie.douban.com/subject/3180629/", 
        tip: "迷失在大巴扎的香料与地毯中",
        spots: [
          { name: "大巴扎", nameEn: "Grand Bazaar", lat: 41.0106, lng: 28.9680, address: "Beyazıt, Kalpakçılar Cd. No:22, 34126 Fatih/İstanbul" },
          { name: "蓝色清真寺", nameEn: "Blue Mosque", lat: 41.0054, lng: 28.9768, address: "Sultan Ahmet, Atmeydanı Cd. No:7, 34122 Fatih/İstanbul" }
        ]
      },
      { 
        type: "movie", title: "东方快车谋杀案", titleEn: "Murder on the Orient Express", year: 1974, creator: "西德尼·吕美特", rating: 8.4, genres: ["剧情","悬疑","犯罪"], 
        desc: "大侦探波洛在从伊斯坦布尔出发的东方快车上侦破一桩离奇的密室杀人案。", 
        doubanUrl: "https://movie.douban.com/subject/1292045/", 
        tip: "参观锡尔凯吉火车站，感受旧日东方快车的奢华起航",
        spots: [
          { name: "锡尔凯吉火车站", nameEn: "Sirkeci Railway Station", lat: 41.0151, lng: 28.9774, address: "Hoca Paşa, Ankara Cd., 34110 Fatih/İstanbul" },
          { name: "圣索菲亚大教堂", nameEn: "Hagia Sophia", lat: 41.0086, lng: 28.9802, address: "Sultan Ahmet, Ayasofya Meydanı No:1, 34122 Fatih/İstanbul" }
        ]
      }
    ]
  }
];