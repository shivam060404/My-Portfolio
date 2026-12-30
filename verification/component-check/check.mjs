import { build } from "vite"
import {resolve} from "node:path"
await build({define:{'process.env.NODE_ENV':'"production"'},resolve:{alias:{"@":resolve("src")}},build:{outDir:"../component-check",emptyOutDir:false,lib:{entry:"browser-check.tsx",name:"Check",formats:["iife"],fileName:()=>"component.js"}}})
