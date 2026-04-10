import ImageEditor from "@/components/ImageEditor";
import Image from "next/image";
// i creact
// npx shadcn@latest add button
// npx shadcn@latest add card
// npx shadcn@latest add input
// npx shadcn@latest add textarea
//  npx shadcn@latest add progress
// npx shadcn@latest add sonner
// npx shadcn@latest add tabs
// npx shadcn@latest add badge
// npx shadcn@latest add separator
// npm install --save react-dropzone


export default function Home() {
  return (
<div className="min-h-screen bg-background">
<div className="cpntainer mx-auto p-4">
<div className="text-center mb-8">
  <h1 className="text-4xl font-bold text-foreground mb-2">AI Image editor</h1>
<p>paword by googles Nano Banan Model</p>
</div>
<ImageEditor/>
</div>
</div>
  );
}
