import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import "./deep-study.css";
import "./reading-atlas.css";
import "./linear-algebra.css";
import "./reading-navigation.css";
import "./learning-trail.css";
import "./statistics-visuals.css";
import "./statistics-study.css";
import "./reading-help.css";
import "./physics-study.css";
import "./phone-folio.css";
import "./phone-editorial.css";
export const metadata: Metadata = {title:"知径 · 在纸上，连接知识",description:"一张安静的纸，一幅可以探索的知识图谱。MTH117 实分析、MTH107 高等线性代数、MTH113 概率统计、MTH026 微积分 I、MTH028 线性代数与高中物理，沿知识图谱理解概念、证明与联系。",icons:{icon:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="zh-CN"><body>{children}</body></html>;}
