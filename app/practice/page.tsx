import InkStudio from "@/components/ink/ink-studio";
export default async function Practice({searchParams}:{searchParams:Promise<{concept?:string;mode?:string}>}) {const params=await searchParams;return <InkStudio initialView="practice" initialConcept={params.concept} initialReview={params.mode === "review"}/>;}
