import { TechnologyReveal } from "./technology-reveal";
import {
  siReact, siNextdotjs, siVuedotjs, siAngular, siJavascript, siTypescript, siTailwindcss,
  siNodedotjs, siPython, siDjango, siFastapi, siOpenjdk, siDotnet, siGo, siPhp,
  siFlutter, siSwift, siKotlin, siExpo, siPostgresql, siMysql, siMongodb, siRedis, siFirebase, siSupabase,
  siGooglecloud, siDocker, siKubernetes, siTerraform, siGithubactions, siVercel,
  siAnthropic, siGooglegemini, siLangchain, siPytorch, siTensorflow, siHuggingface,
} from "simple-icons";

const groups = [
  ["Frontend", [
    ["React", siReact], ["Next.js", siNextdotjs], ["Vue.js", siVuedotjs], ["Angular", siAngular],
    ["JavaScript", siJavascript], ["TypeScript", siTypescript], ["Tailwind CSS", siTailwindcss],
  ]],
  ["Backend", [
    ["Node.js", siNodedotjs], ["Python", siPython], ["Django", siDjango], ["FastAPI", siFastapi],
    ["Java", siOpenjdk], [".NET", siDotnet], ["Go", siGo], ["PHP", siPhp],
  ]],
  ["Mobile", [
    ["React Native", siReact], ["Flutter", siFlutter], ["Swift", siSwift], ["Kotlin", siKotlin], ["Expo", siExpo],
  ]],
  ["Databases", [
    ["PostgreSQL", siPostgresql], ["MySQL", siMysql], ["MongoDB", siMongodb], ["Redis", siRedis],
    ["Firebase", siFirebase], ["Supabase", siSupabase],
  ]],
  ["Cloud & DevOps", [
    ["AWS", "/reference/aws.svg"], ["Microsoft Azure", "/reference/azure.svg"], ["Google Cloud", siGooglecloud],
    ["Docker", siDocker], ["Kubernetes", siKubernetes], ["Terraform", siTerraform],
    ["GitHub Actions", siGithubactions], ["Vercel", siVercel],
  ]],
  ["AI & Machine Learning", [
    ["OpenAI", "/reference/openai.svg"], ["Anthropic", siAnthropic], ["Google Gemini", siGooglegemini],
    ["LangChain", siLangchain], ["PyTorch", siPytorch], ["TensorFlow", siTensorflow], ["Hugging Face", siHuggingface],
  ]],
] as const;

export function TechnologyGroups() {
  return <TechnologyReveal>
    <ul className="technology-tiles" aria-label="Technologies">
      {groups.flatMap(([category, technologies]) => technologies.map(([name, icon]) => ({ category, name, icon }))).map(({ category, name, icon }) => <li key={name} title={`${name} · ${category}`}>
        <span className="technology-logo">
          {typeof icon === "string" ? <img src={icon} alt="" width={38} height={38} /> :
            <svg viewBox="0 0 24 24" width={38} height={38} aria-hidden="true"><path d={icon.path} fill={`#${icon.hex}`} /></svg>}
        </span>
        <span>{name}</span>
      </li>)}
    </ul>
  </TechnologyReveal>;
}



