import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Calculator,
  Calendar,
  FileText,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";

const tools = [
  {
    href: "/calculator",
    title: "Calculator",
    description: "For all your basic arithmetic needs.",
    icon: Calculator,
  },
  {
    href: "/calendar",
    title: "Calendar",
    description: "Keep track of your schedule and events.",
    icon: Calendar,
  },
  {
    href: "/word-to-pdf",
    title: "Word to PDF",
    description: "Effortlessly convert Word documents to PDF.",
    icon: FileText,
  },
  {
    href: "/image-optimizer",
    title: "Image Optimizer",
    description: "Reduce image file sizes without losing quality.",
    icon: ImageIcon,
  },
  {
    href: "/ai-image-enhancer",
    title: "AI Image Enhancer",
    description: "Upgrade your images with the power of AI.",
    icon: Sparkles,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Welcome to ToolSuite
        </h1>
        <p className="text-muted-foreground">
          Your all-in-one toolkit for everyday tasks.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <Link href={tool.href} key={tool.href} className="group">
            <Card className="h-full transform transition-all duration-300 ease-in-out group-hover:scale-105 group-hover:shadow-xl group-hover:border-primary">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <tool.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{tool.title}</CardTitle>
                    <CardDescription className="mt-1">
                      {tool.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
