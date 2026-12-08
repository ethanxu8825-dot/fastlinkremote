import backdrop from "@/app/components/SubpageBackdrop.module.css";
import { pageMetadata } from "@/app/seo";

export const metadata = pageMetadata({
  title: "美国机房运维资源中心 | FastLink Remote",
  description: "了解美国数据中心 Remote Hands、服务器上下架、GPU 部署与设备收货发货的实用知识。",
  path: "/zh/blog", otherPath: "/blog", locale: "zh",
});

export default function ChineseBlogPage() {
  const posts = [
    {
      title: "如何选择硅谷 Remote Hands 服务（英文）",
      desc: "了解现场支持服务范围和供应商评估要点；文章目前为英文。",
      href: "/blog/HTFRMT",
    },
    {
      title: "GPU 服务器部署注意事项（英文）",
      desc: "了解供电、散热、布线与部署验证要点；文章目前为英文。",
      href: "/blog/gpu-deployment-best-practices",
    },
    {
      title: "Remote Hands 与 Smart Hands 的区别（英文）",
      desc: "了解两种机房现场服务模式及适用场景；文章目前为英文。",
      href: "/blog/remote-hands-vs-smart-hands",
    },
    {
      title: "美国机房收货验货注意事项（英文）",
      desc: "设备签收、开箱检查、拍照记录与库存管理；文章目前为英文。",
      href: "/blog/receiving-shipping-checklist",
    },
  ]

  return (
    <main className={`min-h-screen bg-[#050816] text-white ${backdrop.subpage}`}>

      <section className="border-b border-cyan-400/10">
        <div className="max-w-7xl mx-auto px-6 py-24">

          <div className="inline-flex items-center px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 text-sm">
            资源中心
          </div>

          <h1 className="mt-8 text-6xl font-black">
            技术文章
            <span className="block text-cyan-400">
              与行业指南
            </span>
          </h1>

          <p className="mt-8 text-xl text-gray-300 max-w-3xl leading-9">
            分享美国机房运维、Remote Hands、GPU部署、设备上架、
            收货发货及数据中心管理经验。
          </p>

        </div>
      </section>

      <section>
        <div className="max-w-7xl mx-auto px-6 py-20">

          <div className="grid md:grid-cols-2 gap-8">

            {posts.map((post) => (

              <a
                key={post.title}
                href={post.href}
                className="rounded-3xl border border-cyan-400/10 bg-[#0b1229]/80 p-8 hover:border-cyan-400/30 transition block"
              >

                <h2 className="text-3xl font-black">
                  {post.title}
                </h2>

                <p className="mt-4 text-gray-400 leading-8">
                  {post.desc}
                </p>

                <div className="mt-8 text-cyan-400 font-semibold">
                  阅读文章 →
                </div>

              </a>

            ))}

          </div>

        </div>
      </section>

    </main>
  )
}
