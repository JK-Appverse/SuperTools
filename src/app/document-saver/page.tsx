
"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { format } from "date-fns";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  FileUp,
  FolderArchive,
  Save,
  Search,
  Trash2,
  File as FileIcon,
  FileImage,
  FileText,
  FileDigit,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type SavedDocument = {
  id: string;
  name: string;
  dataUrl: string;
  timestamp: number;
  type: string;
};

const getInitialDocs = (): SavedDocument[] => {
  if (typeof window === "undefined") return [];
  try {
    const savedDocs = localStorage.getItem("savedDocuments");
    return savedDocs ? JSON.parse(savedDocs) : [];
  } catch (error) {
    console.error("Failed to load documents from localStorage", error);
    return [];
  }
};

const getFileIcon = (type: string) => {
  if (type.startsWith("image/")) return <FileImage className="w-8 h-8 text-blue-500" />;
  if (type === "application/pdf") return <FileDigit className="w-8 h-8 text-red-500" />;
  if (type.startsWith("text/")) return <FileText className="w-8 h-8 text-gray-500" />;
  return <FileIcon className="w-8 h-8 text-gray-400" />;
};


export default function DocumentSaverPage() {
  const [documents, setDocuments] = useState<SavedDocument[]>(getInitialDocs);
  const [docName, setDocName] = useState("");
  const [docFile, setDocFile] = useState<File | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem("savedDocuments", JSON.stringify(documents));
    } catch (error) {
      console.error("Failed to save documents to localStorage", error);
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        toast({
            variant: 'destructive',
            title: 'Storage Full',
            description: 'Could not save new document because local storage is full.'
        })
      }
    }
  }, [documents, toast]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setDocFile(file);
      setDocName(file.name);
    }
  };

  const handleSaveDocument = () => {
    if (!docFile || !docName.trim()) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please select a file and provide a name.",
      });
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(docFile);
    reader.onload = () => {
      const newDoc: SavedDocument = {
        id: crypto.randomUUID(),
        name: docName.trim(),
        dataUrl: reader.result as string,
        timestamp: Date.now(),
        type: docFile.type,
      };
      setDocuments((prev) => [newDoc, ...prev]);
      setDocName("");
      setDocFile(null);
      toast({ title: "Document Saved!", description: `${newDoc.name} has been securely saved.` });
    };
    reader.onerror = (error) => {
        console.error("FileReader error:", error);
        toast({ variant: "destructive", title: "File Read Error", description: "Could not read the selected file."});
    }
  };
  
  const handleDeleteDoc = (id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
    toast({title: "Document Deleted"});
  }

  const filteredDocs = useMemo(() => {
    return documents
      .filter((doc) =>
        doc.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => b.timestamp - a.timestamp);
  }, [documents, searchTerm]);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderArchive className="w-6 h-6 text-primary" />
            Document Saver
          </CardTitle>
          <CardDescription>
            Securely save important documents in your browser for easy access.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/50 rounded-lg p-8 text-center h-full">
                <FileUp className="w-12 h-12 text-muted-foreground mb-4" />
                <p className="mb-2 text-muted-foreground break-all">
                    {docFile ? docFile.name : "Upload your document"}
                </p>
                <Input id="file-upload" type="file" className="sr-only" onChange={handleFileChange} />
                <Button asChild variant="outline">
                    <label htmlFor="file-upload">Browse File</label>
                </Button>
            </div>
            <div className="space-y-4">
                 <div className="grid w-full gap-1.5">
                    <Label htmlFor="doc-name">Document Name</Label>
                    <Input 
                        id="doc-name"
                        value={docName}
                        onChange={(e) => setDocName(e.target.value)}
                        placeholder="Enter a name for your document"
                    />
                </div>
                 <Button onClick={handleSaveDocument} className="w-full" disabled={!docFile || !docName}>
                    <Save className="mr-2 h-4 w-4" /> Save Document
                </Button>
            </div>
        </CardContent>
      </Card>
      
      <Card>
          <CardHeader>
            <CardTitle>Your Saved Documents</CardTitle>
            <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                <Input 
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                />
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto pr-2">
                {filteredDocs.length > 0 ? filteredDocs.map(doc => (
                    <div key={doc.id} className="group relative border rounded-lg p-4 flex flex-col justify-between hover:border-primary transition-colors">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteDoc(doc.id)}
                            className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-background/50"
                            aria-label="Delete document"
                        >
                            <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>

                        <a href={doc.dataUrl} download={doc.name}>
                            <div className="flex flex-col items-center justify-center h-32 bg-muted rounded-md mb-4 overflow-hidden">
                                {doc.type.startsWith('image/') ? (
                                    <Image src={doc.dataUrl} alt={doc.name} width={100} height={100} className="object-contain h-full w-auto"/>
                                ) : (
                                    getFileIcon(doc.type)
                                )}
                            </div>
                            <h3 className="font-semibold truncate">{doc.name}</h3>
                            <p className="text-xs text-muted-foreground">{format(new Date(doc.timestamp), "PP p")}</p>
                        </a>
                    </div>
                )) : (
                    <p className="col-span-full text-center text-muted-foreground py-10">No documents saved yet.</p>
                )}
            </div>
          </CardContent>
      </Card>
    </div>
  );
}
