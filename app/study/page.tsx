import InkStudio from "@/components/ink/ink-studio";
export default async function Study({searchParams}:{searchParams:Promise<{concept?:string}>}) {const params=await searchParams;return <InkStudio initialView="study" initialConcept={params.concept}/>;}
