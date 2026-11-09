import InkStudio from "@/components/ink/ink-studio";
export default async function Practice({searchParams}:{searchParams:Promise<{concept?:string}>}) {const params=await searchParams;return <InkStudio initialView="practice" initialConcept={params.concept}/>;}
