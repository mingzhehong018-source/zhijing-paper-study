import InkStudio from "@/components/ink/ink-studio";
export default async function Page({searchParams}:{searchParams:Promise<{concept?:string;route?:string}>}) {const params=await searchParams;return <InkStudio initialConcept={params.concept} initialLanding={!params.concept} initialRoute={params.route==="1"}/>;}
