import type { Metadata } from "next";
import {
  ButtonLink,
  Container,
  CtaSection,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/app/components/DesignSystem";
import {
  ServiceCapabilityStrip,
  ServiceFaq,
  ServiceModule,
  ServiceProcess,
  ServiceStatusPanel,
  ServiceTaskGrid,
} from "@/app/components/ServicesV2";
import backdrop from "@/app/components/SubpageBackdrop.module.css";
import styles from "../../services/services-v2.module.css";
import { pageMetadata, StructuredData, siteUrl } from "@/app/seo";

export const metadata: Metadata = pageMetadata({
  title: "美国数据中心远程运维服务 | FastLink Remote",
  description: "FastLink Remote 为中国及全球客户提供美国硅谷机房现场支持服务，包括设备上架、收货发货、GPU服务器部署、Remote Hands、Smart Hands、硬件更换及紧急现场支持。",
  path: "/zh/services", otherPath: "/services", locale: "zh",
  keywords: ["美国机房远程运维", "美国数据中心运维", "美国服务器上下架", "美国 GPU 服务器部署", "Remote Hands", "Smart Hands"],
});

const services = [
  {
    title: "设备上架（Rack & Stack）",
    desc: "服务器、交换机、存储设备安装部署与机柜整理。",
    href: "/zh/contact",
    cta: "提交服务请求",
  },
  {
    title: "收货与发货",
    desc: "设备签收、验货、拍照、库存登记与全球发货支持。",
    href: "/zh/contact",
    cta: "提交服务请求",
  },
  {
    title: "故障排查",
    desc: "服务器、网络、电源及硬件故障现场诊断。",
    href: "/zh/contact",
    cta: "提交服务请求",
  },
  {
    title: "GPU服务器部署",
    desc: "AI服务器安装、GPU集群部署与现场验证。",
    href: "/zh/contact",
    cta: "提交服务请求",
  },
  {
    title: "综合布线",
    desc: "光纤、网线及结构化布线整理服务。",
    href: "/zh/contact",
    cta: "提交服务请求",
  },
  {
    title: "硬件更换",
    desc: "内存、硬盘、SSD、电源及网卡更换服务。",
    href: "/zh/contact",
    cta: "提交服务请求",
  },
];

const capabilities = [
  { title: "7×24", desc: "紧急支持" },
  { title: "快速协调", desc: "按需求确认" },
  { title: "中英双语", desc: "沟通无障碍" },
  { title: "硅谷本地", desc: "现场工程师" },
];

const detailSections = [
  {
    title: "设备上架（Rack & Stack）",
    desc: "我们提供服务器、交换机、存储设备及网络设备的安装部署服务。包括导轨安装、机柜布局、设备固定、供电连接、标签管理、资产登记以及现场照片记录。",
  },
  {
    title: "收货与发货服务",
    desc: "可协助客户接收设备、开箱验货、拍照确认、库存登记、设备暂存及发货安排，特别适合海外客户远程管理美国机房设备。",
  },
  {
    title: "GPU服务器部署",
    desc: "支持 AI 服务器、GPU 集群及高密度计算平台部署。包括机柜安装、电源验证、网络连接检查、GPU硬件检查以及现场部署支持。",
  },
];

const commonTasks = [
  {
    title: "服务器与设备现场操作",
    items: [
      "服务器上下架，以及服务器、存储和交换机安装",
      "PDU、电源线与供电状态检查；设备开关机、重启及状态确认",
      "指示灯、告警、序列号和资产标签核对",
      "硬盘、内存、电源、风扇和网卡等部件更换",
      "设备外观、连接状态检查及硬件故障初步排查",
    ],
  },
  {
    title: "机柜布线与线缆管理",
    items: [
      "网线、光纤跳线连接与更换，以及 DAC、AOC、铜缆布线",
      "端口与线缆核对、线缆追踪和标签整理",
      "机柜理线，整理冗余或废弃线缆",
      "新设备布线，并与客户远程团队确认连接关系",
    ],
  },
  {
    title: "协助网络远程调试",
    items: [
      "按客户远程网络工程师指示插拔网线、光纤和更换 SFP / QSFP 光模块",
      "检查端口 Link 状态、确认端口和设备位置",
      "连接 Console 线，协助远程 Console 调试",
      "经客户授权和指示执行 Ping / 基础连通性测试",
      "协助排查物理层连接问题；网络方案和故障判断由客户团队主导",
    ],
  },
  {
    title: "GPU / AI 服务器部署",
    items: [
      "GPU 服务器上架及高密度服务器安装",
      "电源连接、A/B 路电源和网络连接检查",
      "GPU 服务器布线、设备标签和施工拍照记录",
      "部署完成状态确认",
    ],
  },
  {
    title: "收货、验货与发货",
    items: [
      "代收设备，检查包装外观并核对数量",
      "记录型号、序列号并拍照确认",
      "协调设备临时存放、重新包装和发货准备",
      "退货与 RMA 协助",
    ],
  },
  {
    title: "现场检查与故障排查",
    items: [
      "检查设备状态、指示灯、告警、电源和线缆连接",
      "按客户要求进行现场检查和设备拍照",
      "协助远程工程师定位故障",
      "更换已确认故障的部件",
    ],
  },
];

const processSteps = [
  { title: "提交需求", desc: "提供任务内容、机房地点、进场要求和期望时间。" },
  { title: "确认安排", desc: "确认工作范围、所需材料、时间及现场工程师安排。" },
  { title: "现场执行", desc: "工程师按客户指示实施，必要时与远程团队实时沟通。" },
  { title: "完工报告", desc: "提供施工拍照记录、设备信息、操作备注和完成确认。" },
];

const coverageCities = ["圣何塞", "圣克拉拉", "桑尼维尔", "米尔皮塔斯", "弗里蒙特", "纽瓦克"];

const faqs = [
  {
    q: "FastLink 可以协助哪些现场工作？",
    a: "我们可按客户要求提供服务器上下架、机柜理线、硬件更换、设备检查、GPU 服务器部署、收货发货及现场工程师支持。",
  },
  {
    q: "可以配合客户网络工程师远程调试吗？",
    a: "可以。现场工程师可根据客户远程团队的指示连接线缆、检查端口状态、连接 Console 线及协助排查物理层问题；网络方案和故障判断仍由客户团队主导。",
  },
  {
    q: "服务覆盖哪些区域？",
    a: "现场支持覆盖圣何塞、圣克拉拉、桑尼维尔、米尔皮塔斯、弗里蒙特和纽瓦克等硅谷及湾区地区。具体机房进场与服务安排可在询价时确认。",
  },
];

export default function ChineseServicesPage() {
  return (
    <main className={`${styles.page} ${backdrop.page}`}>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", name: "美国数据中心远程运维服务", description: metadata.description, provider: { "@type": "Organization", name: "FastLink Remote", url: siteUrl }, areaServed: "Silicon Valley, California", url: `${siteUrl}/zh/services` }} />
      <section className={`${styles.hero} ${backdrop.hero}`}>
        <Container className={styles.heroGrid}>
          <div>
            <Eyebrow className={styles.heroKicker}>FASTLINK REMOTE 服务项目</Eyebrow>
            <h1 className={styles.heroTitle}>美国数据中心远程运维服务</h1>
            <p className={styles.heroLead}>
              FastLink Remote 为中国及全球客户提供美国硅谷机房现场支持服务，
              包括设备上架、收货发货、GPU服务器部署、Remote Hands、
              Smart Hands、硬件更换及紧急现场支持。
            </p>
            <div className={styles.heroActions}>
              <ButtonLink href="/zh/contact">获取报价</ButtonLink>
            </div>
          </div>
          <ServiceStatusPanel
            label="服务能力"
            title="硅谷本地现场工程师"
            metrics={[
              { label: "紧急支持", value: "7×24" },
              { label: "响应安排", value: "按需求确认" },
              { label: "沟通", value: "中英双语" },
              { label: "现场支持", value: "硅谷本地" },
            ]}
          />
        </Container>
      </section>

      <Section className={`${styles.section} ${styles.coreSection} ${backdrop.sectionEdge}`}>
        <SectionHeading
          eyebrow="服务项目"
          title="美国硅谷机房现场支持"
          description="从设备部署、物流协调到故障排查与硬件更换。"
        />
        <div className={styles.moduleGrid}>
          {services.map((service, index) => (
            <ServiceModule key={service.title} item={service} index={index} />
          ))}
        </div>
      </Section>

      <Section className={styles.section}>
        <SectionHeading
          eyebrow="现场工程师支持"
          title="常见现场服务内容"
          description="从设备操作、机柜布线到协助网络远程调试，按客户要求完成具体现场工作。"
        />
        <ServiceTaskGrid groups={commonTasks} />
        <div className={styles.taskCta}>
          <div>
            <h3>没有看到您需要的项目？</h3>
            <p>把现场需求告诉我们，我们可以确认是否能够提供支持。</p>
          </div>
          <ButtonLink href="/zh/contact">获取报价</ButtonLink>
        </div>
      </Section>

      <Section tone="alternate" className={styles.sectionAlt}>
        <SectionHeading
          eyebrow="服务详细说明"
          title="现场工作内容"
          description="美国硅谷机房现场运维与 Remote Hands 服务。"
        />
        <div className={styles.detailGrid}>
          {detailSections.map((detail) => (
            <article className={styles.detailBlock} key={detail.title}>
              <h3>{detail.title}</h3>
              <p>{detail.desc}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className={styles.section}>
        <SectionHeading eyebrow="为什么选择 FastLink Remote" title="本地响应，清晰沟通" />
        <ServiceCapabilityStrip items={capabilities} />
      </Section>

      <Section tone="alternate" className={styles.sectionAlt}>
        <SectionHeading
          eyebrow="服务流程"
          title="从需求确认到完工报告"
          description="现场工作按约定范围执行，并向远程团队反馈进度与结果。"
        />
        <ServiceProcess steps={processSteps} />
      </Section>

      <Section className={styles.section}>
        <SectionHeading
          eyebrow="覆盖范围"
          title="硅谷及湾区现场支持"
          description="为主要数据中心区域的计划性工作和紧急需求提供现场工程师支持。"
        />
        <div className={styles.locations}>
          {coverageCities.map((city) => <div className={styles.location} key={city}>{city}</div>)}
        </div>
      </Section>

      <Section tone="alternate" className={styles.sectionAlt} width="narrow">
        <SectionHeading
          eyebrow="常见问题"
          title="现场服务常见问题"
          description="了解可协助的工作内容、配合方式与覆盖区域。"
        />
        <ServiceFaq items={faqs} />
      </Section>

      <CtaSection
        className={styles.quietCta}
        title="需要机房现场支持？"
        description="FastLink Remote 提供美国硅谷机房现场运维与 Remote Hands 服务。"
        actions={<ButtonLink href="/zh/contact">获取报价</ButtonLink>}
      />
    </main>
  );
}
