/* ==========================================================================
   Shenzhen Yuxin Weiye Technology Co., Ltd. — Interactive Showcase App
   ========================================================================== */

const I18N = {
  en: {
    "topbar.tagline": "Shenzhen Electronics Manufacturing & Export OEM/ODM Facility · Est. 2015",
    "topbar.location": "Longhua, Shenzhen, China",
    "brand.name": "YUXIN WEIYE",
    "brand.sub": "Shenzhen Yuxin Weiye Tech",
    "brand.legalShort": "Shenzhen Yuxin Weiye Technology Co., Ltd.",
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.capabilities": "Capabilities",
    "nav.quality": "Quality",
    "nav.about": "About Us",
    "nav.contact": "Contact",
    "nav.cta": "Project Specs",

    "hero.eyebrow": "SHENZHEN YUXIN WEIYE TECHNOLOGY CO., LTD. · EST. 2015",
    "hero.title": "Precision PCB/PCBA &<br />Intelligent Controller Manufacturing",
    "hero.desc": "Dedicated electronics manufacturing partner in Longhua, Shenzhen — delivering multi-layer PCB/PCBA, fast-charging power banks, industrial control boards, and DMX/PWM film & stage lighting controllers for global export OEM/ODM projects.",
    "hero.btnPrimary": "Explore Product Lines",
    "hero.btnSecondary": "Manufacturing Specs",

    "stats.founded": "Year Established",
    "stats.area": "Shenzhen Facility",
    "stats.lines": "SMT & Assembly Lines",
    "stats.engineers": "R&D & QC Engineers",

    "products.kicker": "CORE BUSINESS & PRODUCT PORTFOLIO",
    "products.title": "Five Specialized Electronics & Export Processing Lines",
    "products.subtitle": "From high-reliability bare PCB fabrication and turnkey SMT assembly to finished power banks and professional lighting & industrial controllers built for international compliance.",
    "filter.all": "All Solutions",
    "filter.pcb": "PCB / PCBA",
    "filter.powerbank": "Power Banks",
    "filter.industrial": "Industrial Controllers",
    "filter.film": "Film Light Controllers",
    "filter.stage": "Stage Light Controllers",
    "product.viewSpecs": "Technical Specs",
    "product.oemBadge": "OEM / ODM Export",

    "cap.kicker": "ENGINEERING & PRODUCTION CAPABILITIES",
    "cap.title": "PCB/PCBA Technical Parameters & Export Workflow",
    "cap.subtitle": "Practical, transparent production specifications engineered for rapid prototyping, mid-volume custom orders, and stable export manufacturing.",
    "cap.matrixTitle": "PCB & SMT Capability Matrix",
    "cap.matrixSub": "Standard & thermal-management assembly specifications",
    "cap.equipTitle": "Key Workshop Equipment",
    "cap.equipSub": "Dalang, Longhua production floor",
    "cap.odmTitle": "Controller R&D & Protocol Expertise",
    "cap.odmDesc": "Hardware schematic design, PCB layout optimization, MCU firmware development, and EMC pre-compliance tuning for export lighting and industrial control systems.",

    "workflow.title": "Export OEM / ODM Project Processing Workflow",
    "workflow.note": "Accepted formats: Gerber, BOM, Pick & Place, Schematics, 3D STEP",

    "qa.kicker": "QUALITY CONTROL & GLOBAL COMPLIANCE",
    "qa.title": "Strict 6-Stage Inspection & Export Readiness",
    "qa.subtitle": "Every batch undergoes structured incoming verification, optical solder inspection, functional testing, and full-load aging before export dispatch.",
    "qa.certTitle": "Target Export Compliance & Quality Standards",
    "qa.certDesc": "Supporting product manufacturing aligned with international electrical safety, environmental, and battery transport regulations.",
    "cert.iso": "Quality Management System",
    "cert.ce": "European Conformity",
    "cert.fcc": "North America EMC",
    "cert.rohs": "Lead-Free & Eco Compliant",
    "cert.ul": "Flame-Retardant PCB Standard",
    "cert.un383": "Lithium Battery Export Safe",

    "about.kicker": "ABOUT THE COMPANY",
    "about.title": "Shenzhen Yuxin Weiye Technology Co., Ltd.",
    "about.p1": "Founded in May 2015 in Longhua District, Shenzhen — China's premier electronics manufacturing hub — Shenzhen Yuxin Weiye Technology Co., Ltd. specializes in PCB/PCBA contract manufacturing and intelligent electronic controller solutions for export-oriented projects.",
    "about.p2": "Over the past decade, we have built stable manufacturing capabilities spanning precision SMT/DIP assembly, PD fast-charging mobile power banks, industrial automation controllers, and specialized flicker-free film & stage DMX512 lighting control systems. Our engineering-first approach focuses on reliable workmanship, stable component sourcing, and predictable delivery schedules.",
    "about.hl1": "Years in Electronics Manufacturing",
    "about.hl2": "Average First-Pass Inspection Yield",
    "about.hl3": "Export Markets Served via OEM/ODM",
    "about.verifiedBadge": "Registered Manufacturer Profile",
    "about.cardTitle": "Corporate Information",
    "about.labelName": "Legal Name",
    "about.valName": "Shenzhen Yuxin Weiye Technology Co., Ltd.<br /><span class=\"cn-sub\">深圳市宇鑫伟业科技有限公司</span>",
    "about.labelCode": "Unified Social Credit Code",
    "about.labelType": "Entity Type",
    "about.valType": "Limited Liability Company (Manufacturer)",
    "about.labelFounded": "Date Established",
    "about.valFounded": "2015-05-11",
    "about.labelScope": "Primary Business",
    "about.valScope": "PCB/PCBA, Mobile Power Banks, Industrial Controllers, Film & Stage Light Controllers, Export OEM/ODM",
    "about.labelAddr": "Registered Facility",
    "about.valAddr": "4F, Building 2, Chaohuilou Industrial Park, No. 119 Huating Road, Langkou Community, Dalang Street, Longhua District, Shenzhen, China",

    "contact.kicker": "CORPORATE CONTACT",
    "contact.title": "Facility Location & Project Inquiries",
    "contact.subtitle": "Connect with our Shenzhen engineering and export support office for technical documentation, sample evaluation, or manufacturing specifications.",
    "contact.officeTitle": "Shenzhen Headquarters & Factory",
    "contact.addrLabel": "Factory Address",
    "contact.addrPrimary": "4F, Building 2, Chaohuilou Industrial Park, No. 119 Huating Road, Langkou Community, Dalang Street, Longhua District, Shenzhen, Guangdong, China",
    "contact.addrSecondary": "深圳市龙华区大浪街道浪口社区华霆路119号潮回楼工业园2栋4层",
    "contact.emailLabel": "Business Email",
    "contact.phoneLabel": "Office Telephone",
    "contact.hoursLabel": "Working Hours",
    "contact.hoursVal": "Monday – Saturday, 09:00 – 18:00 (GMT+8)",
    "contact.formTitle": "Send a Project Message",
    "form.name": "Your Name *",
    "form.email": "Work Email *",
    "form.company": "Company Name",
    "form.category": "Product Category",
    "form.message": "Project Specifications / Message *",
    "form.submit": "Submit Inquiry",
    "form.errRequired": "Please complete your name, valid email address, and project message.",
    "form.success": "Thank you. Your inquiry summary has been recorded for Shenzhen Yuxin Weiye Technology. Our team will respond via email during business hours.",

    "footer.desc": "Precision PCB/PCBA assembly, mobile power banks, industrial automation controllers, and DMX/PWM film & stage lighting controller manufacturing in Shenzhen since 2015.",
    "footer.navTitle": "Navigation",
    "footer.prodTitle": "Product Lines",
    "footer.addrTitle": "Facility",
    "footer.copyright": "© 2015–2026 Shenzhen Yuxin Weiye Technology Co., Ltd. (深圳市宇鑫伟业科技有限公司). All rights reserved.",

    "modal.specHeading": "Key Technical Parameters",
    "modal.oemLabel": "OEM / ODM Export Support:"
  },
  zh: {
    "topbar.tagline": "深圳精密电子制造与出口 OEM/ODM 加工基地 · 始于 2015 年",
    "topbar.location": "中国 · 深圳龙华区",
    "brand.name": "宇鑫伟业科技",
    "brand.sub": "YUXIN WEIYE TECH",
    "brand.legalShort": "深圳市宇鑫伟业科技有限公司",
    "nav.home": "首页",
    "nav.products": "主营产品",
    "nav.capabilities": "工艺能力",
    "nav.quality": "品质合规",
    "nav.about": "关于我们",
    "nav.contact": "联系我们",
    "nav.cta": "项目对接",

    "hero.eyebrow": "深圳市宇鑫伟业科技有限公司 · 成立于 2015 年",
    "hero.title": "精密 PCB/PCBA 制造与<br />智能控制器出口加工方案商",
    "hero.desc": "扎根深圳龙华大浪电子制造产业带，专注多层 PCB/PCBA 贴装、快充手机充电宝、工业自动化控制板及影视/舞台灯光控制器研发生产，为海内外客户提供稳定可靠的 OEM/ODM 出口项目加工服务。",
    "hero.btnPrimary": "查看核心产品线",
    "hero.btnSecondary": "制造工艺参数",

    "stats.founded": "企业成立年份",
    "stats.area": "深圳生产基地",
    "stats.lines": "SMT 贴片及组装线",
    "stats.engineers": "研发与品控工程师",

    "products.kicker": "CORE BUSINESS & PRODUCT PORTFOLIO",
    "products.title": "五大核心电子产品与出口加工业务线",
    "products.subtitle": "涵盖高可靠性 PCB 制板与包工包料 PCBA 贴片、便携快充移动电源，以及工业控制与专业影视/舞台灯光控制方案。",
    "filter.all": "全部方案",
    "filter.pcb": "PCB / PCBA 加工",
    "filter.powerbank": "手机充电宝",
    "filter.industrial": "工业控制器",
    "filter.film": "影视灯控制器",
    "filter.stage": "舞台灯控制器",
    "product.viewSpecs": "查看技术规格",
    "product.oemBadge": "支持出口 OEM/ODM",

    "cap.kicker": "ENGINEERING & PRODUCTION CAPABILITIES",
    "cap.title": "PCB/PCBA 工艺能力表与出口加工流程",
    "cap.subtitle": "公开透明的制造工艺边界，兼顾快速工程打样、中小批量试产及稳定大货出口交付。",
    "cap.matrixTitle": "PCB 制板与 SMT 贴装能力表",
    "cap.matrixSub": "常规多层板、灯控铝基板及精密贴片参数",
    "cap.equipTitle": "主力生产与检测设备",
    "cap.equipSub": "深圳龙华大浪生产车间实配",
    "cap.odmTitle": "控制器软硬件研发与协议专长",
    "cap.odmDesc": "具备原理图设计、PCB Layout 散热与抗干扰优化、MCU 嵌入式驱动开发及出口 EMC 预整改能力，适配工业与专业演艺灯光场景。",

    "workflow.title": "出口项目 OEM / ODM 标准化加工流程",
    "workflow.note": "支持工程文件：Gerber、BOM 表、坐标文件、原理图、3D 结构图",

    "qa.kicker": "QUALITY CONTROL & GLOBAL COMPLIANCE",
    "qa.title": "六重品质管控体系与国际出口合规支持",
    "qa.subtitle": "每批次产品均严格执行来料检验、锡膏与光学检测、功能测试及满载高温老化流程，确保海外交付良率。",
    "qa.certTitle": "主流出口合规与品质标准支持",
    "qa.certDesc": "配合海外客户及出口项目完成常规安规、电磁兼容、环保指令及锂电池海空运安全测试要求。",
    "cert.iso": "质量管理体系标准",
    "cert.ce": "欧盟安全与电磁兼容",
    "cert.fcc": "北美电磁兼容标准",
    "cert.rohs": "无铅环保指令合规",
    "cert.ul": "PCB 阻燃等级标准",
    "cert.un383": "锂电海空运安全规范",

    "about.kicker": "ABOUT THE COMPANY",
    "about.title": "深圳市宇鑫伟业科技有限公司",
    "about.p1": "深圳市宇鑫伟业科技有限公司成立于 2015 年 5 月，位于深圳市龙华区大浪街道。公司依托珠三角成熟的电子元器件供应链体系，长期深耕 PCB/PCBA 精密加工及各类智能控制器的研发与出口制造。",
    "about.p2": "十余年来，公司逐步形成了覆盖多层 PCB/铝基板 PCBA 贴装、PD 快充移动电源、工业控制主板以及高频无频闪影视灯控与 DMX512 舞台灯控在内的五大业务矩阵。我们坚持务实稳健的工程理念，重视工艺细节、品控追溯与准时交付。",
    "about.hl1": "电子制造与加工行业深耕",
    "about.hl2": "产线常规一次检验直通率",
    "about.hl3": "OEM/ODM 间接及直接出口市场",
    "about.verifiedBadge": "工商登记实体制造企业",
    "about.cardTitle": "企业基础工商档案",
    "about.labelName": "企业全称",
    "about.valName": "深圳市宇鑫伟业科技有限公司<br /><span class=\"cn-sub\">Shenzhen Yuxin Weiye Technology Co., Ltd.</span>",
    "about.labelCode": "统一社会信用代码",
    "about.labelType": "企业类型",
    "about.valType": "有限责任公司（电子制造加工）",
    "about.labelFounded": "成立日期",
    "about.valFounded": "2015年05月11日",
    "about.labelScope": "主营业务",
    "about.valScope": "PCB/PCBA、手机充电宝、工业控制器、影视灯控制器、舞台灯控制器、出口项目加工",
    "about.labelAddr": "工厂注册地址",
    "about.valAddr": "深圳市龙华区大浪街道浪口社区华霆路119号潮回楼工业园2栋4层",

    "contact.kicker": "CORPORATE CONTACT",
    "contact.title": "工厂地址与项目对接方式",
    "contact.subtitle": "欢迎联系深圳龙华工厂技术与业务团队，获取产品规格资料、评估打样方案或探讨出口 OEM/ODM 加工合作。",
    "contact.officeTitle": "深圳总部与生产基地",
    "contact.addrLabel": "工厂详细地址",
    "contact.addrPrimary": "深圳市龙华区大浪街道浪口社区华霆路119号潮回楼工业园2栋4层",
    "contact.addrSecondary": "4F, Building 2, Chaohuilou Industrial Park, No. 119 Huating Road, Langkou Community, Dalang Street, Longhua District, Shenzhen, China",
    "contact.emailLabel": "企业邮箱",
    "contact.phoneLabel": "办公电话",
    "contact.hoursLabel": "工作时间",
    "contact.hoursVal": "周一至周六 09:00 – 18:00 (北京时间)",
    "contact.formTitle": "在线提交项目需求",
    "form.name": "您的姓名 *",
    "form.email": "工作邮箱 *",
    "form.company": "公司名称",
    "form.category": "意向产品类别",
    "form.message": "项目规格说明 / 留言内容 *",
    "form.submit": "提交需求信息",
    "form.errRequired": "请填写您的姓名、有效邮箱及项目说明内容。",
    "form.success": "提交成功！您的项目信息已登记至深圳市宇鑫伟业科技有限公司，工作人员将在工作时间内通过邮件与您联系。",

    "footer.desc": "始于 2015 年，专注深圳本地 PCB/PCBA 精密贴装、手机充电宝、工业控制器及影视/舞台灯光控制器出口项目加工。",
    "footer.navTitle": "网站导航",
    "footer.prodTitle": "主营产品线",
    "footer.addrTitle": "生产基地",
    "footer.copyright": "© 2015–2026 深圳市宇鑫伟业科技有限公司 (Shenzhen Yuxin Weiye Technology Co., Ltd.) 版权所有。",

    "modal.specHeading": "核心技术规格参数",
    "modal.oemLabel": "出口 OEM / ODM 定制支持："
  }
};

const PRODUCTS = [
  {
    id: "pcb-pcba",
    category: "pcb",
    series: "YX-PCBA Series",
    image: "assets/images/prod-pcb.jpg",
    catLabel: { en: "PCB & PCBA Manufacturing", zh: "PCB / PCBA 精密加工" },
    title: {
      en: "Multilayer FR-4 & Aluminum PCB / Turnkey PCBA",
      zh: "多层 FR-4 / 高导热铝基板及全包料 PCBA 贴装"
    },
    summary: {
      en: "Precision 1–12 layer PCB fabrication and automated SMT/DIP assembly for power electronics, LED lighting drivers, and embedded control modules.",
      zh: "提供 1–12 层精密 PCB 制板及全自动 SMT/DIP 贴装，广泛适用于大功率灯控铝基板、电源管理板及嵌入式主控板。"
    },
    tags: ["1–12 Layers", "ENIG / HASL", "0201 / BGA", "Turnkey"],
    specs: [
      { k: { en: "Layer Count & Base", zh: "支持层数与基材" }, v: { en: "1–12 Layers; FR-4 (TG150/170), Aluminum MCPCB (1.0–3.0 W/m·K)", zh: "1–12 层；FR-4 (TG150/170)、高导热铝基板 (1.0–3.0 W/m·K)" } },
      { k: { en: "Surface Finish", zh: "表面处理工艺" }, v: { en: "ENIG (Immersion Gold), Lead-Free HASL, OSP", zh: "沉金 (ENIG)、无铅喷锡 (LF-HASL)、OSP 抗氧化" } },
      { k: { en: "SMT Assembly Capability", zh: "SMT 贴装精度" }, v: { en: "0201 / 0402 passives, QFN, SOP, BGA (≥0.4mm pitch), Wave DIP", zh: "支持 0201/0402 阻容、QFN、SOP、BGA (≥0.4mm 间距) 及波峰焊插件" } },
      { k: { en: "Service Mode", zh: "承接模式" }, v: { en: "Full Turnkey, Consigned Materials, Prototype & Export Mass Production", zh: "包工包料 (Turnkey)、来料加工、快板打样及出口批量生产" } }
    ],
    oemNote: {
      en: "DFM engineering review included prior to tooling; RoHS lead-free soldering and AOI/FCT test reports available per export lot.",
      zh: "投产前免费提供 DFM 可制造性审核；全程无铅 RoHS 工艺，支持随货提供 AOI 检测及功能测试报告。"
    }
  },
  {
    id: "power-bank",
    category: "powerbank",
    series: "YX-PB Series",
    image: "assets/images/prod-powerbank.jpg",
    catLabel: { en: "Consumer Power Electronics", zh: "便携快充移动电源" },
    title: {
      en: "USB-C PD Fast-Charging Mobile Power Banks",
      zh: "USB-C PD 快充手机充电宝（出口 OEM/ODM）"
    },
    summary: {
      en: "Compact 10,000mAh–20,000mAh portable power banks featuring 22.5W–65W PD 3.0 fast charging, NTC thermal protection, and private-label customization.",
      zh: "10,000mAh–20,000mAh 主流容量段，支持 22.5W–65W PD 3.0 双向快充与多重电芯安全保护，支持海外品牌贴牌与包装定制。"
    },
    tags: ["10K–20K mAh", "PD 22.5W–65W", "UN38.3 / MSDS", "CE / FCC"],
    specs: [
      { k: { en: "Battery Capacity", zh: "电芯容量规格" }, v: { en: "10,000mAh / 20,000mAh High-Density Li-Polymer Cells", zh: "10,000mAh / 20,000mAh 高密度聚合物锂电芯" } },
      { k: { en: "Fast-Charge Protocols", zh: "快充协议支持" }, v: { en: "USB-C PD 3.0, PPS, QC 3.0, Optional Magnetic Wireless 15W", zh: "USB-C PD 3.0、PPS、QC 3.0，可选 15W 磁吸无线充模块" } },
      { k: { en: "Safety Protections", zh: "安全防护机制" }, v: { en: "OVP, OCP, SCP, Over-Discharge & Dual NTC Temperature Control", zh: "过压/过流/短路/过放保护 + 双路 NTC 智能温控保护" } },
      { k: { en: "Export Compliance", zh: "出口合规标准" }, v: { en: "UN38.3, MSDS, IEC 62133, CE, FCC, RoHS Ready", zh: "符合 UN38.3、MSDS、IEC 62133、CE、FCC、RoHS 出口要求" } }
    ],
    oemNote: {
      en: "Custom enclosure colors, laser-etched logos, retail gift boxes, and localized multilingual manuals for international markets.",
      zh: "支持外壳配色定制、激光镭雕 Logo、出口多语言彩盒与说明书一站式配套交付。"
    }
  },
  {
    id: "industrial-ctrl",
    category: "industrial",
    series: "YX-IC Series",
    image: "assets/images/prod-industrial.jpg",
    catLabel: { en: "Industrial Automation", zh: "工业自动化控制" },
    title: {
      en: "Industrial Embedded & DIN-Rail Controllers",
      zh: "工业自动化控制主板及导轨式控制器"
    },
    summary: {
      en: "High-reliability industrial control boards and enclosures with optically isolated I/O, RS485/Modbus/CAN interfaces, and wide-temperature operation.",
      zh: "面向自动化设备与产线控制的高可靠主控模块，配备光电隔离 I/O、RS485/Modbus/CAN 工业总线及宽温抗干扰设计。"
    },
    tags: ["RS485 / Modbus", "CAN / Ethernet", "-40°C~85°C", "EMI Shielded"],
    specs: [
      { k: { en: "Power Input", zh: "供电规格" }, v: { en: "DC 12V–36V Wide Input with Reverse-Polarity & Surge Protection", zh: "DC 12V–36V 宽压输入，带防反接与浪涌保护电路" } },
      { k: { en: "Communication Bus", zh: "通信接口协议" }, v: { en: "Isolated RS485 (Modbus RTU), CAN 2.0B, Ethernet TCP/IP, UART", zh: "隔离型 RS485 (Modbus RTU)、CAN 2.0B、以太网 TCP/IP、UART" } },
      { k: { en: "Operating Environment", zh: "工作温宽与防护" }, v: { en: "-40°C to +85°C Industrial Grade; Optional Conformal Coating", zh: "-40°C 至 +85°C 工业级宽温；可选三防漆涂覆工艺" } },
      { k: { en: "MCU / Architecture", zh: "主控架构" }, v: { en: "ARM Cortex-M / STM32 / GD32 Custom Hardware & Firmware", zh: "基于 ARM Cortex-M / STM32 / GD32 定制软硬件方案" } }
    ],
    oemNote: {
      en: "Long-lifecycle BOM management, hardware watchdog reliability, and custom FCT test jig development for industrial export clients.",
      zh: "提供长生命周期元器件选型管理、硬件看门狗可靠性设计，以及专属 FCT 自动化测试治具配套。"
    }
  },
  {
    id: "film-light-ctrl",
    category: "film",
    series: "YX-FLC Series",
    image: "assets/images/prod-film-light.jpg",
    catLabel: { en: "Broadcast & Cinema Lighting", zh: "专业影视灯光控制" },
    title: {
      en: "Flicker-Free Film & Studio LED Light Controllers",
      zh: "高频无频闪影视灯控制器与恒流驱动板"
    },
    summary: {
      en: "Precision bi-color and RGBWW cinema LED controllers engineered with >25kHz PWM dimming, ultra-smooth 0.1% low-end dimming, and silent thermal control.",
      zh: "专为高显指双色温及 RGBWW 影视灯设计的精密控制器，具备 >25kHz 高频无频闪 PWM 调光、0.1% 超平滑低亮控制及静音散热管理。"
    },
    tags: [">25kHz PWM", "0.1% Dimming", "DMX512 / CRMX", "BLE Mesh"],
    specs: [
      { k: { en: "Power Range", zh: "适配功率范围" }, v: { en: "60W – 1,200W Constant-Current LED Driver & Control Box", zh: "60W – 1,200W 影视灯恒流驱动板及外置控制盒" } },
      { k: { en: "Dimming Performance", zh: "调光与无频闪指标" }, v: { en: "16-bit Resolution, >25kHz High-Freq PWM (Zero Flicker for High-Speed Cameras)", zh: "16-bit 调光精度，>25kHz 高频 PWM 驱动（满足高速摄影无频闪要求）" } },
      { k: { en: "Control Protocols", zh: "支持控制协议" }, v: { en: "DMX512 / RDM, Wireless CRMX / LumenRadio Ready, Bluetooth Mesh APP", zh: "DMX512 / RDM、无线 CRMX / 2.4G 接口预留、蓝牙 Mesh 手机 APP 控制" } },
      { k: { en: "User Interface", zh: "人机交互配置" }, v: { en: "OLED / TFT Status Display, Precision Rotary Encoders, V-Mount Support", zh: "OLED/TFT 屏显、精密阻尼编码旋钮、支持 V 口电池供电管理" } }
    ],
    oemNote: {
      en: "Full ODM customization for bi-color CCT, HSI/RGBWW color mixing curves, fan noise curves, and CE/FCC EMC optimization.",
      zh: "支持双色温 CCT / RGBWW 混光算法定制、温控静音风扇曲线调校，以及出口 CE/FCC 电磁兼容优化。"
    }
  },
  {
    id: "stage-light-ctrl",
    category: "stage",
    series: "YX-SLC Series",
    image: "assets/images/prod-stage-light.jpg",
    catLabel: { en: "Stage & Live Event Lighting", zh: "专业舞台灯光控制" },
    title: {
      en: "DMX512 / Art-Net Stage Lighting Controllers",
      zh: "DMX512 / Art-Net 舞台灯控制器与驱动主控"
    },
    summary: {
      en: "Robust DMX512/RDM consoles and internal stage fixture driver boards for moving heads, LED PARs, and architectural wash lights under demanding live-event conditions.",
      zh: "面向摇头灯、LED 帕灯及演出控台的稳定型 DMX512/RDM 控制与驱动方案，具备强抗干扰、防浪涌及多通道同步响应能力。"
    },
    tags: ["DMX512 / RDM", "Art-Net / sACN", "Isolated XLR", "Surge Protected"],
    specs: [
      { k: { en: "Lighting Protocols", zh: "舞台协议支持" }, v: { en: "USITT DMX512-A, ANSI E1.20 RDM, Art-Net 4, sACN (Ethernet)", zh: "标准 DMX512-A、双向 RDM 协议、Art-Net 4、sACN 网络协议" } },
      { k: { en: "Signal Isolation", zh: "信号隔离与抗干扰" }, v: { en: "2500Vrms Opto-Isolated DMX Ports with TVS ESD/Surge Protection", zh: "2500Vrms 光电隔离 DMX 端口，内置 TVS 静电与防雷浪涌保护" } },
      { k: { en: "Application Fixtures", zh: "适配灯具类型" }, v: { en: "Moving Head Beam/Spot, Stage PAR/Wash, Pixel Bar, DMX Console Modules", zh: "摇头光束/图案灯、舞台帕灯/染色灯、像素灯条及小型 DMX 控台" } },
      { k: { en: "Thermal & Reliability", zh: "稳定性测试" }, v: { en: "100% 4–12 Hour Full-Load Burn-In Aging Before Packaging", zh: "出厂前执行 4–12 小时满载高温老化测试，确保演出现场零故障" } }
    ],
    oemNote: {
      en: "Custom DMX channel tables, stepper motor silent drive control, and ruggedized PCBA assembly for European & North American lighting brands.",
      zh: "可定制 DMX 通道表、步进电机静音驱动算法及大电流厚铜板贴装，适配欧美演艺灯光品牌出口标准。"
    }
  },
  {
    id: "export-oem-odm",
    category: "pcb",
    series: "YX-EMS Export",
    image: "assets/images/hero-smt.jpg",
    catLabel: { en: "Export Project Processing", zh: "出口项目整机加工" },
    title: {
      en: "End-to-End Export OEM/ODM Electronics Processing",
      zh: "一站式电子出口项目 OEM/ODM 加工与整机组装"
    },
    summary: {
      en: "Integrated export contract manufacturing combining component sourcing, PCBA production, firmware flashing, enclosure assembly, aging tests, and export-ready packing.",
      zh: "整合元器件采购、PCBA 贴片、程序烧录、整机组装、满载老化及出口包装的一站式加工服务，助力海外订单省心落地。"
    },
    tags: ["Turnkey EMS", "Firmware Flash", "Box Build", "Export Packing"],
    specs: [
      { k: { en: "Supply Chain Scope", zh: "供应链覆盖" }, v: { en: "Authorized IC & Passive Sourcing, BOM Cost Optimization & Alternates", zh: "正规渠道芯片与阻容采购、BOM 降本评估及国产/进口替代方案" } },
      { k: { en: "Assembly & Flashing", zh: "组装与测试服务" }, v: { en: "MCU Firmware Programming, Calibration, Box-Build Mechanical Assembly", zh: "MCU 固件烧录、参数校准、外壳结构整机组装与功能全检" } },
      { k: { en: "Export Documentation", zh: "出口配套支持" }, v: { en: "Neutral/Custom Carton Labeling, Barcode Traceability, Packing Lists", zh: "中性或定制外箱唛头、条码追溯标签及出口装箱单据配合" } },
      { k: { en: "Trade Terms", zh: "常规合作条款" }, v: { en: "EXW Shenzhen, FOB Shenzhen/Hong Kong, Flexible Pilot & Volume Batches", zh: "支持 EXW 深圳、FOB 深圳/香港，灵活承接试产与批量出口订单" } }
    ],
    oemNote: {
      en: "NDA protection available for client Gerbers, schematics, and firmware binaries throughout the entire production cycle.",
      zh: "全程尊重客户知识产权，支持签署 NDA 保密协议保护 Gerber 图纸、原理图及固件程序安全。"
    }
  }
];

const CAPABILITY_ROWS = [
  { k: { en: "PCB Layer Count", zh: "PCB 常规层数" }, v: { en: "1 – 12 Layers (FR-4, High-TG, Aluminum/Copper MCPCB)", zh: "1 – 12 层（FR-4、高 TG 板、灯控铝基板/铜基板）" } },
  { k: { en: "Board Thickness", zh: "板厚范围" }, v: { en: "0.4 mm – 3.2 mm (Standard 1.6 mm)", zh: "0.4 mm – 3.2 mm（常规 1.6 mm）" } },
  { k: { en: "Min Trace / Space", zh: "最小线宽 / 线距" }, v: { en: "3.5 mil / 3.5 mil (0.09 mm)", zh: "3.5 mil / 3.5 mil (0.09 mm)" } },
  { k: { en: "Min Mechanical Drill", zh: "最小机械钻孔" }, v: { en: "0.20 mm (Finished hole ≥ 0.15 mm)", zh: "0.20 mm（成品孔径 ≥ 0.15 mm）" } },
  { k: { en: "Copper Weight", zh: "铜厚规格" }, v: { en: "0.5 oz – 3.0 oz (Heavy copper for high-power controllers)", zh: "0.5 oz – 3.0 oz（支持大功率控制器厚铜板）" } },
  { k: { en: "Surface Finish", zh: "表面处理工艺" }, v: { en: "ENIG (Immersion Gold), Lead-Free HASL, OSP, Immersion Tin", zh: "沉金 (ENIG)、无铅喷锡 (LF-HASL)、OSP、沉锡" } },
  { k: { en: "SMT Component Package", zh: "SMT 贴装封装" }, v: { en: "0201 / 0402 / 0603, SOP, QFP, QFN, BGA (≥ 0.4 mm pitch)", zh: "0201 / 0402 / 0603、SOP、QFP、QFN、BGA（≥0.4 mm 间距）" } },
  { k: { en: "Soldering & Coating", zh: "焊接与防护工艺" }, v: { en: "Lead-Free 10-Zone Reflow, Wave Soldering, Selective Conformal Coating", zh: "十温区无铅回流焊、波峰焊、工业板三防漆涂覆" } }
];

const EQUIPMENT_LIST = [
  { name: { en: "High-Speed SMT Pick & Place Lines", zh: "全自动高速 SMT 贴片产线" }, spec: { en: "Auto Stencil Printer + High-Precision Mounters", zh: "全自动锡膏印刷 + 高精度贴片机" }, qty: "3 Lines" },
  { name: { en: "10-Zone Lead-Free Reflow & Wave Soldering", zh: "十温区无铅回流焊 & 波峰焊" }, spec: { en: "Thermal-Profile Controlled Soldering", zh: "精准温区曲线控制，兼容 RoHS 工艺" }, qty: "3 + 1 Sets" },
  { name: { en: "Inline SPI & AOI Optical Inspection", zh: "SPI 锡膏检测仪 & AOI 光学检测" }, spec: { en: "Automated Solder Paste & Joint Verification", zh: "自动识别少锡、连锡、虚焊及极性偏移" }, qty: "4 Sets" },
  { name: { en: "DIP Assembly & Functional Test Lines", zh: "DIP 插件组装与 FCT 功能测试线" }, spec: { en: "Firmware Flashing & Dedicated Test Fixtures", zh: "程序烧录、灯控调光校验及整机组装" }, qty: "2 Lines" },
  { name: { en: "Constant-Temp Full-Load Burn-In Room", zh: "恒温满载老化测试房" }, spec: { en: "Dedicated Aging Racks for Power & Lighting Units", zh: "针对充电宝、电源及大功率灯控满载老化" }, qty: "1 Room" }
];

const WORKFLOW_STEPS = [
  { num: "01", name: { en: "Files & DFM Review", zh: "资料评估与 DFM" }, desc: { en: "Evaluate Gerber, BOM, or ODM specs for manufacturability and cost.", zh: "接收 Gerber/BOM 或 ODM 需求，完成可制造性及物料评估。" } },
  { num: "02", name: { en: "Prototype & Validation", zh: "工程打样与验证" }, desc: { en: "Rapid PCB/PCBA or controller sample build for functional sign-off.", zh: "快速制作样板/样机，配合客户完成功能及协议测试确认。" } },
  { num: "03", name: { en: "Sourcing & IQC", zh: "物料齐套与 IQC" }, desc: { en: "Procure verified ICs, cells, and enclosures with incoming inspection.", zh: "正规渠道采买芯片、电芯与结构件，严格执行来料检验。" } },
  { num: "04", name: { en: "SMT, Assembly & Aging", zh: "量产贴装与老化" }, desc: { en: "Automated SMT/DIP production, AOI/FCT tests, and full-load aging.", zh: "全自动贴装插件、光学与功能全检，及高温满载老化筛选。" } },
  { num: "05", name: { en: "OQC & Export Dispatch", zh: "OQC 抽检与出口" }, desc: { en: "Final AQL audit, anti-static & export carton packing via Shenzhen/HK.", zh: "出货质量终检、防静电及出口合规包装，支持深圳/香港发运。" } }
];

const QC_STAGES = [
  { code: "01 · IQC", title: { en: "Incoming QC", zh: "来料品质检验" }, desc: { en: "Verify PCB finish, IC authenticity, battery cells, and passive tolerances.", zh: "核验 PCB 品质、芯片批次、电芯参数及阻容耐压容差。" } },
  { code: "02 · SPI", title: { en: "Solder Paste Check", zh: "锡膏厚度检测" }, desc: { en: "3D paste volume inspection immediately after stencil printing.", zh: "印刷后实时检测锡膏厚度与偏移，从源头杜绝虚焊。" } },
  { code: "03 · AOI", title: { en: "Optical Inspection", zh: "AOI 光学检测" }, desc: { en: "100% automated optical check for polarity, tombstoning, and bridges.", zh: "炉后 100% 自动光学扫描，排查连锡、立碑、缺件与反贴。" } },
  { code: "04 · FCT", title: { en: "Functional Test", zh: "FCT 功能全检" }, desc: { en: "Verify PD output, DMX/RS485 comms, and PWM flicker-free dimming.", zh: "逐片实测快充协议、DMX/RS485 通信及高频无频闪调光。" } },
  { code: "05 · AGING", title: { en: "Burn-In Aging", zh: "高温满载老化" }, desc: { en: "Continuous load stress testing to screen out early thermal failures.", zh: "4–12 小时满载通电老化，提前筛除早期热失效器件。" } },
  { code: "06 · OQC", title: { en: "Outgoing Audit", zh: "出货终检核验" }, desc: { en: "Appearance, firmware version, labeling, and export drop-safe packing.", zh: "外观复检、固件版本核对、条码追溯及出口防摔包装确认。" } }
];

let currentLang = "en";
let currentCategory = "all";

function applyTranslations() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.title = currentLang === "zh"
    ? "深圳市宇鑫伟业科技有限公司 | PCB/PCBA 与智能控制器出口制造"
    : "Shenzhen Yuxin Weiye Technology Co., Ltd. | PCB/PCBA & Intelligent Controller Manufacturer";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Update form placeholders
  const nameInput = document.getElementById("c-name");
  const companyInput = document.getElementById("c-company");
  const msgInput = document.getElementById("c-msg");
  if (currentLang === "zh") {
    nameInput.placeholder = "例如：张先生 / 李女士";
    companyInput.placeholder = "请输入您的公司或项目名称";
    msgInput.placeholder = "请简述您的目标产品类型、预计批量、控制协议或出口认证要求...";
  } else {
    nameInput.placeholder = "Alex Morgan";
    companyInput.placeholder = "Company / Organization";
    msgInput.placeholder = "Share your target product type, estimated quantity, protocol or certification requirements...";
  }

  renderProducts();
  renderCapabilities();
  renderWorkflow();
  renderQC();
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const dict = I18N[currentLang];
  const filtered = currentCategory === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === currentCategory);

  grid.innerHTML = filtered.map((p) => `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.title[currentLang]}" loading="lazy" />
        <span class="product-series-tag">${p.series}</span>
      </div>
      <div class="product-body">
        <div class="product-cat">${p.catLabel[currentLang]}</div>
        <h3 class="product-title">${p.title[currentLang]}</h3>
        <p class="product-summary">${p.summary[currentLang]}</p>
        <div class="product-specs-mini">
          ${p.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
        </div>
        <div class="product-footer">
          <button type="button" class="spec-btn" data-product-id="${p.id}">
            <span>${dict["product.viewSpecs"]}</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
          <span class="oem-badge">${dict["product.oemBadge"]}</span>
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".spec-btn").forEach((btn) => {
    btn.addEventListener("click", () => openSpecModal(btn.dataset.productId));
  });
}

function renderCapabilities() {
  const tbody = document.querySelector("#capability-table tbody");
  tbody.innerHTML = CAPABILITY_ROWS.map((row) => `
    <tr>
      <th>${row.k[currentLang]}</th>
      <td>${row.v[currentLang]}</td>
    </tr>
  `).join("");

  const eqList = document.getElementById("equipment-list");
  eqList.innerHTML = EQUIPMENT_LIST.map((item) => `
    <li>
      <div>
        <div class="equip-name">${item.name[currentLang]}</div>
        <div class="equip-spec">${item.spec[currentLang]}</div>
      </div>
      <span class="equip-qty">${item.qty}</span>
    </li>
  `).join("");
}

function renderWorkflow() {
  const wrap = document.getElementById("workflow-steps");
  wrap.innerHTML = WORKFLOW_STEPS.map((s) => `
    <div class="wf-step">
      <div class="wf-num">STEP ${s.num}</div>
      <div class="wf-name">${s.name[currentLang]}</div>
      <div class="wf-desc">${s.desc[currentLang]}</div>
    </div>
  `).join("");
}

function renderQC() {
  const grid = document.getElementById("qc-grid");
  grid.innerHTML = QC_STAGES.map((q) => `
    <div class="qc-card">
      <span class="qc-code">${q.code}</span>
      <div class="qc-title">${q.title[currentLang]}</div>
      <p class="qc-desc">${q.desc[currentLang]}</p>
    </div>
  `).join("");
}

function openSpecModal(productId) {
  const prod = PRODUCTS.find((p) => p.id === productId);
  if (!prod) return;
  const dict = I18N[currentLang];
  const modal = document.getElementById("spec-modal");
  const body = document.getElementById("modal-body");

  body.innerHTML = `
    <div class="modal-top">
      <img src="${prod.image}" alt="${prod.title[currentLang]}" />
      <div>
        <div class="modal-series">${prod.series} · ${prod.catLabel[currentLang]}</div>
        <h3 class="modal-title" id="modal-title">${prod.title[currentLang]}</h3>
        <p class="modal-desc">${prod.summary[currentLang]}</p>
      </div>
    </div>
    <div class="modal-spec-box">
      <h4>${dict["modal.specHeading"]}</h4>
      <table class="spec-table">
        <tbody>
          ${prod.specs.map((s) => `
            <tr>
              <th>${s.k[currentLang]}</th>
              <td>${s.v[currentLang]}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
    <div class="modal-oem-note">
      <strong>${dict["modal.oemLabel"]}</strong> ${prod.oemNote[currentLang]}
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeSpecModal() {
  const modal = document.getElementById("spec-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", () => {
  // Language Switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = btn.dataset.lang;
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b === btn));
      applyTranslations();
    });
  });

  // Category Filters
  document.querySelectorAll("#product-filters .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCategory = btn.dataset.category;
      document.querySelectorAll("#product-filters .filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderProducts();
    });
  });

  // Footer quick category filters
  document.querySelectorAll("[data-quick-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      currentCategory = link.dataset.quickFilter;
      document.querySelectorAll("#product-filters .filter-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.category === currentCategory);
      });
      renderProducts();
    });
  });

  // Modal Close Controls
  document.getElementById("modal-close").addEventListener("click", closeSpecModal);
  document.getElementById("spec-modal").addEventListener("click", (e) => {
    if (e.target.id === "spec-modal") closeSpecModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSpecModal();
  });

  // Mobile Menu
  const menuBtn = document.getElementById("mobile-menu-btn");
  const nav = document.getElementById("main-nav");
  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll(".nav-link").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Header Scroll & Active Nav Highlight
  const header = document.getElementById("site-header");
  const sections = ["home", "products", "capabilities", "quality", "about", "contact"];
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
    const pos = window.scrollY + 130;
    let activeId = "home";
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= pos) activeId = id;
    }
    document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }, { passive: true });

  // Contact Form Demo Feedback
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = I18N[currentLang];
    const name = document.getElementById("c-name").value.trim();
    const email = document.getElementById("c-email").value.trim();
    const msg = document.getElementById("c-msg").value.trim();

    if (!name || !email || !email.includes("@") || !msg) {
      feedback.className = "form-feedback error";
      feedback.textContent = dict["form.errRequired"];
      return;
    }

    feedback.className = "form-feedback success";
    feedback.textContent = dict["form.success"];
    form.reset();
  });

  applyTranslations();
});
