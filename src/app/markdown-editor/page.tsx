
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Terminal } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
// Note: This is a simplified markdown-to-html converter.
// For a full-featured app, a library like 'marked' or 'react-markdown' would be better.
import { micromark } from 'micromark';

const initialMarkdown = `
# Welcome to the Markdown Editor

This is a simple real-time markdown previewer.

## Features

- **Bold Text**: **like this**
- *Italic Text*: *like this*
- \`Inline Code\`: \`console.log("Hello!");\`
- [Links](https://example.com)
- > Blockquotes

\`\`\`javascript
// Code Block
function greet() {
  return "Hello, Markdown!";
}
\`\`\`

### Lists
1. First item
2. Second item
   - Nested item
`;

export default function MarkdownEditorPage() {
  const [markdown, setMarkdown] = useState(initialMarkdown);

  const htmlOutput = micromark(markdown);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Markdown Editor</CardTitle>
        <CardDescription>
          Write Markdown on the left and see the rendered HTML on the right.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
         <Alert>
            <Terminal className="h-4 w-4" />
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>
                This editor uses a lightweight parser. For complex markdown including tables or task lists, a more robust library would be needed.
            </AlertDescription>
        </Alert>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[70vh]">
          <Textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Type your Markdown here..."
            className="h-full font-mono text-base resize-none"
          />
          <div 
            className="prose dark:prose-invert max-w-none p-4 border rounded-lg bg-muted overflow-auto"
            dangerouslySetInnerHTML={{ __html: htmlOutput }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
