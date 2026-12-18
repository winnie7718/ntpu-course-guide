/**
 * 北大選課資訊指南 (NTPU Course Guide) - 教師與跨學期開課索引資料庫
 *
 * 【資料原則】
 * - 依 COURSES_DATA（115-1 / 115-2）與 TEACHER_REVIEWS_DATA 自動彙整。
 * - 不同字形之教師姓名各自保留，不猜測合併（例如：曾家璿 / 曾家臻、謝璦如 / 謝瓊如、詹佳縈 / 詹佳榮）。
 * - 「開課紀錄 (offerings)」與「歷史評價索引 (relatedReviews)」明確分離，嚴禁跨課程套用評價。
 * - 合授課程拆分為各教師分別列出開課紀錄，並以 coTaught / coInstructors 註記。
 */

const FACULTY_DATA = [
    {
        "name":  "丁姵如",
        "departments":  [
                            "企管系",
                            "企碩"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U4018",
                              "courseCode":  "U4018",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "管理實務專題研討",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三6~8　商2F02",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "楊運秀 黃友誠 丁姵如 林婷鈴 蔡坤宏"
                          },
                          {
                              "courseId":  "115-1-M5059",
                              "courseCode":  "M5059",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企碩",
                              "courseName":  "文獻回顧與技巧",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週二2~4　商2F12_互動",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-M6192",
                              "courseCode":  "M6192",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企碩",
                              "courseName":  "消費者行為研究",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週四5~7　商5F25",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "黃文曄 丁姵如"
                          },
                          {
                              "courseId":  "115-1-U3019",
                              "courseCode":  "U3019",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "文獻回顧與技巧",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週二2~4　商2F12_互動",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U4210",
                              "courseCode":  "U4210",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "消費者行為研究",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週四5~7　商5F25",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "黃文曄 丁姵如"
                          },
                          {
                              "courseId":  "115-2-M6068",
                              "courseCode":  "M6068",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企碩",
                              "courseName":  "消費者研究專題研討",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週四5~7 商5F02",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U4015",
                              "courseCode":  "U4015",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "消費者研究專題研討",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週四5~7 商5F02",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U4019",
                              "courseCode":  "U4019",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "國際企業管理",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四2~4 商1F05",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "丁姵如、林婷鈴"
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "王允中",
        "departments":  [
                            "語言"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-U1024",
                              "courseCode":  "U1024",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "語言",
                              "courseName":  "大學英文：當代議題聽講訓練",
                              "credits":  2,
                              "language":  "英語",
                              "schedule":  "每週五7~8 文4F05_L",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "王祝三",
        "departments":  [
                            "企碩",
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-M6112",
                              "courseCode":  "M6112",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企碩",
                              "courseName":  "證券分析",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二5~7　商5F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U3219",
                              "courseCode":  "U3219",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "證券分析",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二5~7　商5F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "王健合",
        "departments":  [
                            "經濟系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1043",
                              "courseCode":  "U1043",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "經濟系",
                              "courseName":  "經濟學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四5~7　文2F02",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1043",
                              "courseCode":  "U1043",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "經濟系",
                              "courseName":  "經濟學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四5~7 文2F02",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "王嵐琪",
        "departments":  [
                            "經濟系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-U2297",
                              "courseCode":  "U2297",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "經濟系",
                              "courseName":  "貨幣銀行學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四5~7 商1F16",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [
                               {
                                   "reviewId":  "REV-NO21-WANG-MACRO",
                                   "courseName":  "總體經濟學",
                                   "courseSerial":  null,
                                   "term":  "110學年",
                                   "sourcePlatform":  "NTPU 選課大全 no21.ntpu.org 歷史截圖"
                               }
                           ],
        "dataNote":  "110學年「總體經濟學」評價截圖原字曾記為「王胤琪」，依確認統一為「王嵐琪」；跨課程評價絕不混用。"
    },
    {
        "name":  "王鴻龍",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1213",
                              "courseCode":  "U1213",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7　商2F03",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1213",
                              "courseCode":  "U1213",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7 商2F03",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "白惠明",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1131",
                              "courseCode":  "U1131",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7　商2F08",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1131",
                              "courseCode":  "U1131",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7 商2F08",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "朱紀仰",
        "departments":  [
                            "經濟系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1121",
                              "courseCode":  "U1121",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "經濟系",
                              "courseName":  "經濟學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四5~7　商2F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1121",
                              "courseCode":  "U1121",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "經濟系",
                              "courseName":  "經濟學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四5~7 商2F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [
                               {
                                   "reviewId":  "REV-NO21-U1121-ZHU",
                                   "courseName":  "經濟學",
                                   "courseSerial":  "U1121",
                                   "term":  "110學年",
                                   "sourcePlatform":  "NTPU 選課大全 no21.ntpu.org 歷史截圖"
                               }
                           ],
        "dataNote":  null
    },
    {
        "name":  "余日彰",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1263",
                              "courseCode":  "U1263",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週一5~7　公2F36",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1263",
                              "courseCode":  "U1263",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週一5~7 公2F36",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "吳成��",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U4062",
                              "courseCode":  "U4062",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "供應鏈管理",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4　商5F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  "原檔教師姓名含亂碼字元（U+FFFD），維持原樣待查證官方課表。"
    },
    {
        "name":  "吳志英",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2002",
                              "courseCode":  "U2002",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "企業倫理與永續發展",
                              "credits":  1,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週四5~6　社B02",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U1172",
                              "courseCode":  "U1172",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "企業概論",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4　商2F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "吳志英 林婷鈴 楊運秀"
                          },
                          {
                              "courseId":  "115-1-U1282",
                              "courseCode":  "U1282",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "企業概論",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4　商2F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "楊運秀 吳志英 林婷鈴"
                          },
                          {
                              "courseId":  "115-1-U2116",
                              "courseCode":  "U2116",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "組織理論與行為",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二5~7　商2F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U4382",
                              "courseCode":  "U4382",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "管理實務專題研討",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三6~8　商1F05",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U2630",
                              "courseCode":  "U2630",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "企業倫理與永續發展",
                              "credits":  1,
                              "language":  "英語",
                              "schedule":  "每週一8~9 商1F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1199",
                              "courseCode":  "U1199",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "管理學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4 商2F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "楊運秀、吳志英"
                          },
                          {
                              "courseId":  "115-2-U1200",
                              "courseCode":  "U1200",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "管理學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4 商2F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "吳志英、楊運秀"
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "吳依縈",
        "departments":  [
                            "企管系",
                            "企碩"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2121",
                              "courseCode":  "U2121",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "組織理論與行為",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週二5~7　商1F09 第二教室商2F03",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U3727",
                              "courseCode":  "U3727",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "策略管理",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週四5~7 商3F11、第二教室商1F15",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-M5208",
                              "courseCode":  "M5208",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企碩",
                              "courseName":  "創業與創業投資",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週五5~7 商2F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U4041",
                              "courseCode":  "U4041",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "創業與創業投資",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週五5~7 商2F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "吳孟紋",
        "departments":  [
                            "企碩",
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-M6639",
                              "courseCode":  "M6639",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企碩",
                              "courseName":  "國際金融",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週一5~7 商1F15",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U4051",
                              "courseCode":  "U4051",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "國際金融",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週一5~7 商1F15",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "李緒東",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U3093",
                              "courseCode":  "U3093",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "顧客關係管理",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三5~7　資1F-08",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U2325",
                              "courseCode":  "U2325",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "作業管理",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二5~7 法2F03",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "汪志堅",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-U3126",
                              "courseCode":  "U3126",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "消費者行為",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週五2~4 商2F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "汪志堅、楊運秀"
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "阮氏妙恆",
        "departments":  [
                            "財務金融碩士學位學程"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-M5200",
                              "courseCode":  "M5200",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "財務金融碩士學位學程",
                              "courseName":  "國際財務管理",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週二2~4 商2F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U3079",
                              "courseCode":  "U3079",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "財務金融碩士學位學程",
                              "courseName":  "國際財務管理",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週二2~4 商2F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "林定香",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2109",
                              "courseCode":  "U2109",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週二2~4　商1F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U2109",
                              "courseCode":  "U2109",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週二2~4 商1F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [
                               {
                                   "reviewId":  "REV-NO21-LIN-DX-STAT",
                                   "courseName":  "統計學",
                                   "courseSerial":  null,
                                   "term":  "110學年",
                                   "sourcePlatform":  "NTPU 選課大全 no21.ntpu.org 歷史截圖"
                               }
                           ],
        "dataNote":  null
    },
    {
        "name":  "林怡利",
        "departments":  [
                            "語言"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1208",
                              "courseCode":  "U1208",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "語言",
                              "courseName":  "大學英文：英文閱讀與討論",
                              "credits":  2,
                              "language":  "英語 Partially English",
                              "schedule":  "每週五7~8　文2F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1650",
                              "courseCode":  "U1650",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "語言",
                              "courseName":  "大學英文：英文閱讀與討論",
                              "credits":  2,
                              "language":  "英語",
                              "schedule":  "每週五7~8 文3F10_L",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "林俊佑",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U3108",
                              "courseCode":  "U3108",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "人力資源管理",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週一5~7　法1F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "林美珍",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U3096",
                              "courseCode":  "U3096",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "行為財務專題研討",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4　商2F03",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "林婷鈴",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1172",
                              "courseCode":  "U1172",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "企業概論",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4　商2F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "吳志英 林婷鈴 楊運秀"
                          },
                          {
                              "courseId":  "115-1-U1282",
                              "courseCode":  "U1282",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "企業概論",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4　商2F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "楊運秀 吳志英 林婷鈴"
                          },
                          {
                              "courseId":  "115-1-U4018",
                              "courseCode":  "U4018",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "管理實務專題研討",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三6~8　商2F02",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "楊運秀 黃友誠 丁姵如 林婷鈴 蔡坤宏"
                          },
                          {
                              "courseId":  "115-2-U4019",
                              "courseCode":  "U4019",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "國際企業管理",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四2~4 商1F05",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "丁姵如、林婷鈴"
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "林資荃",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2097",
                              "courseCode":  "U2097",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4　商3F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U2097",
                              "courseCode":  "U2097",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4 商3F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "邱敬淵",
        "departments":  [
                            "經濟系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2046",
                              "courseCode":  "U2046",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "經濟系",
                              "courseName":  "個體經濟學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週五5~7　商2F05",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "邵宗瑩",
        "departments":  [
                            "語言"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1132",
                              "courseCode":  "U1132",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "語言",
                              "courseName":  "大學英文：基礎商用英文",
                              "credits":  2,
                              "language":  "英語 Partially English",
                              "schedule":  "每週五7~8　文5F06_L",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1069",
                              "courseCode":  "U1069",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "語言",
                              "courseName":  "大學英文：基礎商用英文",
                              "credits":  2,
                              "language":  "英語",
                              "schedule":  "每週五7~8 文5F06_L",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "徐樂文",
        "departments":  [
                            "企碩",
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-M5067",
                              "courseCode":  "M5067",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企碩",
                              "courseName":  "國際經營策略",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二5~7 商2F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U4018",
                              "courseCode":  "U4018",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "國際經營策略",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二5~7 商2F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "殷雅玲",
        "departments":  [
                            "語言"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1067",
                              "courseCode":  "U1067",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "語言",
                              "courseName":  "大學英文",
                              "credits":  2,
                              "language":  "英語 Partially English",
                              "schedule":  "每週五7~8　文3F09_L",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1067",
                              "courseCode":  "U1067",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "語言",
                              "courseName":  "大學英文",
                              "credits":  2,
                              "language":  "英語",
                              "schedule":  "每週五7~8 文3F09_L",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "張光泰",
        "departments":  [
                            "財務金融碩士學位學程"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1120",
                              "courseCode":  "U1120",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "財務金融碩士學位學程",
                              "courseName":  "經濟學",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週四7~9　商2F06",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-M5064",
                              "courseCode":  "M5064",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "財務金融碩士學位學程",
                              "courseName":  "財務報表分析",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週三7~9　商1F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U2190",
                              "courseCode":  "U2190",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "財務金融碩士學位學程",
                              "courseName":  "財務報表分析",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週三7~9　商1F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1120",
                              "courseCode":  "U1120",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "財務金融碩士學位學程",
                              "courseName":  "經濟學",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週四7~9 商2F06",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "張瑋倫",
        "departments":  [
                            "企碩",
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-M5196",
                              "courseCode":  "M5196",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企碩",
                              "courseName":  "企業數位轉型",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週一5~7　商5F25",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U4289",
                              "courseCode":  "U4289",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "企業數位轉型",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週一5~7　商5F25",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U3153",
                              "courseCode":  "U3153",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "資訊管理",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四2~4 商3F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-M6128",
                              "courseCode":  "M6128",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企碩",
                              "courseName":  "人工智慧企業與社會",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週四5~7 商3F17_階梯教室",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U4398",
                              "courseCode":  "U4398",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "人工智慧企業與社會",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週四5~7 商3F17_階梯教室",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "許玉雪",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2210",
                              "courseCode":  "U2210",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4　法1F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U2210",
                              "courseCode":  "U2210",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4 法1F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "郭大維",
        "departments":  [
                            "法律學系法學組"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-U2069",
                              "courseCode":  "U2069",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "法律學系法學組",
                              "courseName":  "商事法",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四2~4 法2F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "郭俐君",
        "departments":  [
                            "會計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1445",
                              "courseCode":  "U1445",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "會計系",
                              "courseName":  "會計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4　商2F06 實習每週四3~4　商2F06",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1445",
                              "courseCode":  "U1445",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "會計系",
                              "courseName":  "會計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4 商2F06、實習每週四3~4 商2F06",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "陳心懿",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U3105",
                              "courseCode":  "U3105",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "人力資源管理",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7　商3F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "陳欣儒",
        "departments":  [
                            "會計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1302",
                              "courseCode":  "U1302",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "會計系",
                              "courseName":  "會計學",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週二2~4　商2F10 實習每週四3~4　商2F07",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1302",
                              "courseCode":  "U1302",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "會計系",
                              "courseName":  "會計學",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週二2~4 商2F10、實習每週四3~4 商2F07",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "陳秉洋",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2239",
                              "courseCode":  "U2239",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4　商1F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U2239",
                              "courseCode":  "U2239",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4 商1F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "陳俊志",
        "departments":  [
                            "經濟系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2105",
                              "courseCode":  "U2105",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "經濟系",
                              "courseName":  "個體經濟學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4　法1F19",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "陳宥杉",
        "departments":  [
                            "企碩",
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-M6066",
                              "courseCode":  "M6066",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企碩",
                              "courseName":  "綠色環境管理",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週二5~7　商1F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U3095",
                              "courseCode":  "U3095",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "綠色環境管理",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週二5~7　商1F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "陳盈臻",
        "departments":  [
                            "經濟系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-U2347",
                              "courseCode":  "U2347",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "經濟系",
                              "courseName":  "總體經濟學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四5~7 商2F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "陳睿祥",
        "departments":  [
                            "會計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1303",
                              "courseCode":  "U1303",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "會計系",
                              "courseName":  "會計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4　商2F05 實習每週四3~4　文1F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1303",
                              "courseCode":  "U1303",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "會計系",
                              "courseName":  "會計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4 商2F05、實習每週四3~4 文1F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "彭怡婷",
        "departments":  [
                            "語言"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1140",
                              "courseCode":  "U1140",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "語言",
                              "courseName":  "大學英文：當代議題聽講訓練",
                              "credits":  2,
                              "language":  "英語 Partially English",
                              "schedule":  "每週五7~8　文3F10_L",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1648",
                              "courseCode":  "U1648",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "語言",
                              "courseName":  "大學英文：當代議題聽講訓練",
                              "credits":  2,
                              "language":  "英語",
                              "schedule":  "每週五7~8 文3F02_L",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "彭奕農",
        "departments":  [
                            "企管系",
                            "企碩"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-U3726",
                              "courseCode":  "U3726",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "策略管理",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四5~7 商1F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-M5399",
                              "courseCode":  "M5399",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企碩",
                              "courseName":  "創新管理",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週三2~4 商2F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U3096",
                              "courseCode":  "U3096",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "創新管理",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週三2~4 商2F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "曾家臻",
        "departments":  [
                            "會計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-U1164",
                              "courseCode":  "U1164",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "會計系",
                              "courseName":  "會計學",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週二2~4 商2F11、實習每週四3~4 法1F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "曾家璿",
        "departments":  [
                            "會計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1164",
                              "courseCode":  "U1164",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "會計系",
                              "courseName":  "會計學",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週二2~4　法2F02 實習每週四3~4　文2F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "游擱嘉",
        "departments":  [
                            "企管系",
                            "企碩"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2122",
                              "courseCode":  "U2122",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "財務管理",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7　商1F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U4069",
                              "courseCode":  "U4069",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "社會創新與企業CSR提案實務",
                              "credits":  2,
                              "language":  "中文",
                              "schedule":  "每週六2~7",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-M5213",
                              "courseCode":  "M5213",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企碩",
                              "courseName":  "金融數據分析",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週三2~4 商1F15",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U3105",
                              "courseCode":  "U3105",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "金融數據分析",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週三2~4 商1F15",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "須上英",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1195",
                              "courseCode":  "U1195",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7　商1F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1195",
                              "courseCode":  "U1195",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7 商1F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "黃友誠",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U4018",
                              "courseCode":  "U4018",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "管理實務專題研討",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三6~8　商2F02",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "楊運秀 黃友誠 丁姵如 林婷鈴 蔡坤宏"
                          },
                          {
                              "courseId":  "115-1-U3006",
                              "courseCode":  "U3006",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "中小企業行銷管理",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週四5~7　商1F05",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U3040",
                              "courseCode":  "U3040",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "內容行銷",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二5~7 商1F15",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "黃文曄",
        "departments":  [
                            "企管系",
                            "企碩"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2091",
                              "courseCode":  "U2091",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "行銷管理",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週四2~4　法2F28",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-M6192",
                              "courseCode":  "M6192",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企碩",
                              "courseName":  "消費者行為研究",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週四5~7　商5F25",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "黃文曄 丁姵如"
                          },
                          {
                              "courseId":  "115-1-U4210",
                              "courseCode":  "U4210",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "消費者行為研究",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週四5~7　商5F25",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "黃文曄 丁姵如"
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "黃旭立",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1095",
                              "courseCode":  "U1095",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "電腦概論與程式設計",
                              "credits":  2,
                              "language":  "中文",
                              "schedule":  "每週二5~6　資B1F-01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U1269",
                              "courseCode":  "U1269",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "電腦概論與程式設計",
                              "credits":  2,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週五5~6　資1F-14",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U3080",
                              "courseCode":  "U3080",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "網站企劃",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4　資B1F-04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1095",
                              "courseCode":  "U1095",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "電腦概論與程式設計",
                              "credits":  2,
                              "language":  "中文",
                              "schedule":  "每週二5~6 資B1F-01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1269",
                              "courseCode":  "U1269",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "電腦概論與程式設計",
                              "credits":  2,
                              "language":  "英語",
                              "schedule":  "每週五5~6 資1F-14",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "黃美綺",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U4377",
                              "courseCode":  "U4377",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "管理實務專題研討",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三6~8　商2F13",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U2125",
                              "courseCode":  "U2125",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "投資學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7 商3F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "楊溥泰",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U3381",
                              "courseCode":  "U3381",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "商業分析",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四2~4　商3F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U2016",
                              "courseCode":  "U2016",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "作業管理",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週二5~7 商1F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "楊運秀",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1172",
                              "courseCode":  "U1172",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "企業概論",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4　商2F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "吳志英 林婷鈴 楊運秀"
                          },
                          {
                              "courseId":  "115-1-U1282",
                              "courseCode":  "U1282",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "企業概論",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4　商2F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "楊運秀 吳志英 林婷鈴"
                          },
                          {
                              "courseId":  "115-1-U4018",
                              "courseCode":  "U4018",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "管理實務專題研討",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三6~8　商2F02",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "楊運秀 黃友誠 丁姵如 林婷鈴 蔡坤宏"
                          },
                          {
                              "courseId":  "115-2-U1199",
                              "courseCode":  "U1199",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "管理學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4 商2F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "楊運秀、吳志英"
                          },
                          {
                              "courseId":  "115-2-U1200",
                              "courseCode":  "U1200",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "管理學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三2~4 商2F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "吳志英、楊運秀"
                          },
                          {
                              "courseId":  "115-2-U3126",
                              "courseCode":  "U3126",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "消費者行為",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週五2~4 商2F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "汪志堅、楊運秀"
                          },
                          {
                              "courseId":  "115-2-U3278",
                              "courseCode":  "U3278",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "電子商務",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三7~9 商2F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "詹佳榮",
        "departments":  [
                            "企碩",
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-M6645",
                              "courseCode":  "M6645",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企碩",
                              "courseName":  "衍生性金融商品",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週三7~9 商1F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U3776",
                              "courseCode":  "U3776",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "衍生性金融商品",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週三7~9 商1F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "詹佳縈",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2115",
                              "courseCode":  "U2115",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "財務管理",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週一5~7　商2F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "雷淑儀",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1077",
                              "courseCode":  "U1077",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7　文2F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U2094",
                              "courseCode":  "U2094",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4　文2F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1077",
                              "courseCode":  "U1077",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7 文2F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U2094",
                              "courseCode":  "U2094",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4 文2F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "劉德芝",
        "departments":  [
                            "經濟系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1138",
                              "courseCode":  "U1138",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "經濟系",
                              "courseName":  "經濟學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四5~7　社B01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1138",
                              "courseCode":  "U1138",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "經濟系",
                              "courseName":  "經濟學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四5~7 社B01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "歐士田",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1072",
                              "courseCode":  "U1072",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週一5~7　商2F05",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U2375",
                              "courseCode":  "U2375",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週二2~4　商2F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1072",
                              "courseCode":  "U1072",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週一5~7 商2F05",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U2375",
                              "courseCode":  "U2375",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週二2~4 商2F09",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "蔡元棠",
        "departments":  [
                            "會計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2131",
                              "courseCode":  "U2131",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "會計系",
                              "courseName":  "中級會計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三5~7　商1F01 實習每週五5~6　商2F07",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U2131",
                              "courseCode":  "U2131",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "會計系",
                              "courseName":  "中級會計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三5~7 商1F01、實習每週五5~6 商2F07",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "蔡坤宏",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U4018",
                              "courseCode":  "U4018",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "管理實務專題研討",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三6~8　商2F02",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "楊運秀 黃友誠 丁姵如 林婷鈴 蔡坤宏"
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "蔡旻曉",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1015",
                              "courseCode":  "U1015",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7　商7F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "蔡昱唯",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-U1015",
                              "courseCode":  "U1015",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7 商7F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "蔡蕙如",
        "departments":  [
                            "語言"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1078",
                              "courseCode":  "U1078",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "語言",
                              "courseName":  "大學英文：當代議題聽講訓練",
                              "credits":  2,
                              "language":  "英語 Partially English",
                              "schedule":  "每週五7~8　文3F01_L",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "蔡顯童",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2140",
                              "courseCode":  "U2140",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "行銷管理",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四2~4　商3F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U3775",
                              "courseCode":  "U3775",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "行銷管理專題研討",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週二5~7 商2F02",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "鄭啟均",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U4053",
                              "courseCode":  "U4053",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "企業實習",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一2~4　商1F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U4581",
                              "courseCode":  "U4581",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "企業實習",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一2~4 商1F05",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "盧佳慧",
        "departments":  [
                            "經濟系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1110",
                              "courseCode":  "U1110",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "經濟系",
                              "courseName":  "經濟學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四5~7　社104",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1110",
                              "courseCode":  "U1110",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "經濟系",
                              "courseName":  "經濟學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四5~7 社104",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "盧建霖",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-U2323",
                              "courseCode":  "U2323",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "投資學",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週一5~7 商1F11",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "蕭宇翔",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U3180",
                              "courseCode":  "U3180",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "商業分析",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週四2~4　商2F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U4143",
                              "courseCode":  "U4143",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "管理實務專題研討",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三6~8　商2F04",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U3779",
                              "courseCode":  "U3779",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "品質管理",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週二5~7 商5F44",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "謝榮桂",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1055",
                              "courseCode":  "U1055",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "電腦概論與程式設計",
                              "credits":  2,
                              "language":  "中文",
                              "schedule":  "每週四3~4　資1F-14",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U1167",
                              "courseCode":  "U1167",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "電腦概論與程式設計",
                              "credits":  2,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週二5~6　商3F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-1-U4383",
                              "courseCode":  "U4383",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "管理實務專題研討",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三6~8　商5F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "謝榮桂 魏嘉宏"
                          },
                          {
                              "courseId":  "115-2-U1055",
                              "courseCode":  "U1055",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "電腦概論與程式設計",
                              "credits":  2,
                              "language":  "中文",
                              "schedule":  "每週四3~4 資1F-14",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1167",
                              "courseCode":  "U1167",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "電腦概論與程式設計",
                              "credits":  2,
                              "language":  "英語",
                              "schedule":  "每週二5~6 商3F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "謝璦如",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U2374",
                              "courseCode":  "U2374",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4　商1F16",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "謝瓊如",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-2-U2374",
                              "courseCode":  "U2374",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "統計學",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4 商1F16",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "謝獻章",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U3248",
                              "courseCode":  "U3248",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "廣告管理",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週二2~4　法2F28",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "魏嘉宏",
        "departments":  [
                            "企管系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U4383",
                              "courseCode":  "U4383",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "管理實務專題研討",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週三6~8　商5F01",
                              "gradingMethod":  "未公開",
                              "coTaught":  true,
                              "coInstructors":  "謝榮桂 魏嘉宏"
                          },
                          {
                              "courseId":  "115-1-U2024",
                              "courseCode":  "U2024",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "企管系",
                              "courseName":  "商業程式設計",
                              "credits":  3,
                              "language":  "英語 Predominantly English",
                              "schedule":  "每週五2~4　資1F-08",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U3161",
                              "courseCode":  "U3161",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "資訊管理",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週四2~4 商3F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U4010",
                              "courseCode":  "U4010",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "企管系",
                              "courseName":  "資料探勘",
                              "credits":  3,
                              "language":  "英語",
                              "schedule":  "每週一5~7 商3F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    },
    {
        "name":  "蘇聖珠",
        "departments":  [
                            "統計系"
                        ],
        "offerings":  [
                          {
                              "courseId":  "115-1-U1334",
                              "courseCode":  "U1334",
                              "term":  "115-1",
                              "semester":  "115學年度第1學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7　商2F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          },
                          {
                              "courseId":  "115-2-U1334",
                              "courseCode":  "U1334",
                              "term":  "115-2",
                              "semester":  "115學年度第2學期",
                              "department":  "統計系",
                              "courseName":  "微積分",
                              "credits":  3,
                              "language":  "中文",
                              "schedule":  "每週一5~7 商2F10",
                              "gradingMethod":  "未公開",
                              "coTaught":  false,
                              "coInstructors":  null
                          }
                      ],
        "relatedReviews":  [

                           ],
        "dataNote":  null
    }
];

/**
 * 依教師姓名查詢教師索引資料
 * @param {string} name
 * @returns {object|null}
 */
function findFacultyByName(name) {
  const key = String(name || '').trim();
  if (!key) return null;
  return FACULTY_DATA.find((f) => f.name === key) || null;
}

/**
 * 取得某門課程之授課教師「其他已收錄開課紀錄」（排除當前這門課）
 * @param {object} course
 * @returns {Array<{instructor: string, dataNote: string|null, offerings: object[]}>}
 */
function getOtherOfferingsForCourse(course) {
  if (!course || !course.instructor) return [];
  const names = String(course.instructor)
    .split(/[、,，\s\u3000]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const uniqueNames = Array.from(new Set(names));
  const results = [];

  for (const name of uniqueNames) {
    const f = findFacultyByName(name);
    if (!f) continue;
    const others = f.offerings.filter((o) => o.courseId !== course.id);
    if (others.length > 0 || f.dataNote) {
      results.push({
        instructor: f.name,
        dataNote: f.dataNote || null,
        offerings: others
      });
    }
  }

  return results;
}