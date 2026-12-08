import backdrop from "@/app/components/SubpageBackdrop.module.css";
import { pageMetadata } from "@/app/seo";

export const metadata = pageMetadata({
  title: "硅谷数据中心服务覆盖范围 | FastLink Remote",
  description: "FastLink Remote 覆盖美国加州圣何塞、圣克拉拉、桑尼维尔及周边地区，为数据中心提供现场工程师支持与远程运维服务。",
  path: "/zh/coverage", otherPath: "/coverage", locale: "zh",
  keywords: ["圣何塞机房运维", "硅谷数据中心", "美国机房代维"],
});

export default function ChineseCoveragePage() {
  return (
    <main className={`min-h-screen text-white ${backdrop.page}`}>

      <section className={`border-b border-cyan-400/10 ${backdrop.hero} ${backdrop.coverageHero}`}>
        <div className="max-w-7xl mx-auto px-6 py-24">

          <div className="inline-flex items-center px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 text-sm">
            服务区域
          </div>

          <h1 className="mt-8 text-6xl font-black">
            美国硅谷
            <span className="block text-cyan-400">
              机房覆盖区域
            </span>
          </h1>

          <p className="mt-8 text-xl text-gray-300 max-w-3xl leading-9">
            FastLink Remote 为美国硅谷及湾区数据中心客户提供
            Remote Hands、Smart Hands、设备上架、GPU部署及紧急支持服务。
          </p>

        </div>
      </section>

      <section className={backdrop.sectionEdge}>
        <div className="max-w-7xl mx-auto px-6 py-20">

          <div className="grid md:grid-cols-2 gap-8">

            <div className="rounded-3xl border border-cyan-400/10 bg-[#0b1229]/80 p-8">
              <h2 className="text-3xl font-black">San Jose</h2>
              <p className="mt-4 text-gray-300">圣何塞是硅谷核心数据中心市场之一，FastLink 可为当地及周边数据中心提供现场工程师支持。</p>
            </div>

            <div className="rounded-3xl border border-cyan-400/10 bg-[#0b1229]/80 p-8">
              <h2 className="text-3xl font-black">Santa Clara</h2>
              <p className="mt-4 text-gray-300">圣克拉拉聚集大量数据中心和基础设施，是 FastLink 在硅谷重点覆盖的服务区域之一。</p>
            </div>

            <div className="rounded-3xl border border-cyan-400/10 bg-[#0b1229]/80 p-8">
              <h2 className="text-3xl font-black">Sunnyvale</h2>
              <p className="mt-4 text-gray-300">桑尼维尔位于硅谷核心区域，可协调周边数据中心的现场支持需求。</p>
            </div>

            <div className="rounded-3xl border border-cyan-400/10 bg-[#0b1229]/80 p-8">
              <h2 className="text-3xl font-black">Milpitas</h2>
              <p className="mt-4 text-gray-300">米尔皮塔斯连接圣何塞与东湾，是 FastLink 湾区现场支持覆盖的重要区域。</p>
            </div>

          </div>

        </div>
      </section>

    </main>
  )
}
