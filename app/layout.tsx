import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import "./deep-study.css";
import "./reading-atlas.css";
export const metadata: Metadata = {title:"知径 · 在纸上，连接知识",description:"一张安静的纸，一幅可以探索的知识图谱。MTH117 全课知识图谱与 176 篇深度讲解。",icons:{icon:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="zh-CN"><body>{children}</body></html>;}
