"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  FileText,
  Send,
  Download,
  X,
  MessageCircle,
  Sparkles,
  User,
  Bot,
  Info,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Eye,
  EyeOff,
  Brain,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import jsPDF from "jspdf";
import html2canvas from "html2canvas-pro";
import { getAiResponse } from "../services/geminiService";

interface AiApiResponse {
  response: string;
  htmlCode: string | null;
  moreQuestions: string[] | null;
}

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  htmlCode?: string | null;
}

export default function StunningChatApp() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [currentSuggestions, setCurrentSuggestions] = useState<string[]>([]);
  const [resumeHtml, setResumeHtml] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isResumePreviewOpen, setIsResumePreviewOpen] = useState(false);

  // State to manage the selected AI model
  const [selectedModel, setSelectedModel] = useState<"standard" | "pro">(
    "standard"
  );

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const resumeIframeRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const processResponse = useCallback((response: AiApiResponse) => {
    const aiMessage: Message = {
      id: Date.now().toString(),
      type: "ai",
      content: response.response,
      htmlCode: response.htmlCode,
    };
    setMessages((prev) => [...prev, aiMessage]);
    setCurrentSuggestions(response.moreQuestions || []);
    if (response.htmlCode) {
      setResumeHtml(response.htmlCode);
    }
  }, []);

  useEffect(() => {
    const fetchInitialMessage = async () => {
      if (messages.length > 0) return; // Only fetch if messages are empty
      setIsLoading(true);
      try {
        const response = await getAiResponse("start", selectedModel);
        processResponse(response);
      } catch (error) {
        console.error("Failed to get initial message:", error);
        const errorMessage: Message = {
          id: Date.now().toString(),
          type: "ai",
          content:
            "Welcome! I'm having a little trouble starting up. Please refresh the page.",
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInitialMessage();
  }, [processResponse, selectedModel, messages.length]);

  const handleSendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: messageText,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setCurrentSuggestions([]);
    setIsLoading(true);
    try {
      // Pass the selected model to the getAiResponse function
      const response = await getAiResponse(messageText, selectedModel);
      processResponse(response);
    } catch (error) {
      console.error("Failed to get AI response:", error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        type: "ai",
        content: "Sorry, I encountered an error. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const handleDownloadPdf = async () => {
    if (!resumeHtml) return;

    const tempDiv = document.createElement("div");
    tempDiv.style.position = "fixed";
    tempDiv.style.top = "-10000px";
    tempDiv.style.left = "-10000px";
    tempDiv.style.width = "794px"; // A4 width at 96 DPI
    tempDiv.innerHTML = `
    <div style="color: #000; background: #fff; font-family: Arial;">
      ${resumeHtml}
    </div>
  `;
    document.body.appendChild(tempDiv);

    try {
      const canvas = await html2canvas(tempDiv, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.98);
      const pdf = new jsPDF("p", "mm", "a4");

      const pageHeight = pdf.internal.pageSize.getHeight();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const imgProps = {
        width: pageWidth,
        height: (canvas.height * pageWidth) / canvas.width,
      };

      let position = 0;
      let remainingHeight = imgProps.height;

      while (remainingHeight > 0) {
        pdf.addImage(
          imgData,
          "JPEG",
          0,
          position,
          imgProps.width,
          imgProps.height
        );
        remainingHeight -= pageHeight;
        position -= pageHeight;
        if (remainingHeight > 0) {
          pdf.addPage();
        }
      }
      pdf.save("drafly-resume-generated.pdf");
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      document.body.removeChild(tempDiv);
    }
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Main Chat Area */}
      <div
        className={`flex flex-col transition-all duration-300 ${
          isResumePreviewOpen && resumeHtml ? "md:w-1/2 w-full" : "w-full"
        }`}
      >
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div
                  className="relative cursor-pointer"
                  onClick={() => router.push("/")}
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                </div>
                {/* <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                  <FileText className="w-5 h-5 text-primary-foreground" />
                </div> */}
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                  <Sparkles className="w-2 h-2 text-accent-foreground" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold font-heading bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Drafly
                </h1>
                <p className="text-sm text-muted-foreground font-medium">
                  Your AI Resume Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {resumeHtml && (
                <Button
                  onClick={() => setIsResumePreviewOpen(!isResumePreviewOpen)}
                  variant="outline"
                  size="sm"
                  className="hidden md:flex items-center gap-2"
                >
                  {isResumePreviewOpen ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                  {isResumePreviewOpen ? "Hide Preview" : "Show Preview"}
                </Button>
              )}

              {resumeHtml && (
                <Button
                  onClick={handleDownloadPdf}
                  size="sm"
                  className="md:hidden bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <Download className="w-4 h-4" />
                </Button>
              )}

              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm font-medium hidden sm:inline">
                      Powered by Gemini AI
                    </span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-primary" />
                      Google Gemini AI
                    </DialogTitle>
                  </DialogHeader>
                  {/* <div className="space-y-3 text-sm text-muted-foreground"> */}
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <p>
                      Drafly uses the{" "}
                      <span className="font-medium text-primary">
                        Google Gemini AI{" "}
                      </span>
                      model to guide you step-by-step in creating a
                      professional, tailored resume.
                    </p>
                    <p>
                      Gemini provides intelligent, context-aware suggestions
                      while keeping your resume flexible and customizable to
                      your needs.
                    </p>
                    <p>
                      We’re grateful to the Gemini team for enabling developers
                      to bring advanced AI features into projects like this.
                    </p>
                  </div>
                  {/* </div> */}
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </header>

        {/* Chat Messages */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto px-6 py-6 space-y-6"
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-4 message-slide-in ${
                message.type === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-md ${
                  message.type === "user"
                    ? "bg-primary"
                    : "bg-card border border-border"
                }`}
              >
                {message.type === "user" ? (
                  <User className="w-5 h-5 text-primary-foreground" />
                ) : (
                  <Bot className="w-5 h-5 text-card-foreground" />
                )}
              </div>

              <div
                className={`max-w-[75%] ${
                  message.type === "user" ? "text-right" : "text-left"
                }`}
              >
                <div
                  className={`rounded-2xl px-5 py-4 shadow-sm ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-card text-card-foreground border border-border rounded-bl-md"
                  }`}
                >
                  <div className="prose max-w-none text-sm leading-relaxed prose-p:my-1 prose-ul:my-1 prose-li:my-0">
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                  </div>

                  {message.htmlCode && (
                    <div className="mt-4 flex flex-col gap-2">
                      <Button
                        onClick={handleDownloadPdf}
                        className="md:hidden bg-accent hover:bg-accent/90 text-accent-foreground shadow-md"
                        size="sm"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        <span className="font-medium">Download Resume</span>
                      </Button>
                      <Button
                        onClick={() => setIsModalOpen(true)}
                        className="hidden md:flex bg-accent hover:bg-accent/90 text-accent-foreground shadow-md"
                        size="sm"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        <span className="font-medium">View Resume</span>
                        <Sparkles className="w-3 h-3 ml-2" />
                      </Button>
                    </div>
                  )}
                </div>
                <p
                  className={`text-xs text-muted-foreground mt-2 ${
                    message.type === "user" ? "text-right" : "text-left"
                  }`}
                >
                  Just now
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start gap-4 message-slide-in">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-md">
                <Bot className="w-5 h-5 text-card-foreground" />
              </div>
              <div className="bg-card border border-border rounded-2xl rounded-bl-md px-5 py-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-primary rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-primary rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                  <span className="text-sm text-muted-foreground font-medium">
                    AI is crafting your response...
                  </span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {currentSuggestions.length > 0 && (
          <div className="px-6 pb-4">
            <p className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Quick suggestions:
            </p>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {currentSuggestions.map((suggestion, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors px-3 py-2 text-sm bg-muted text-muted-foreground border border-border whitespace-nowrap flex-shrink-0"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        {/* <div className="bg-card border-t border-border p-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute left-3 bottom-2.5 h-8 w-8 p-0 rounded-full text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Sparkles className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64 mb-1" align="start">
                  <DropdownMenuLabel>Select Model</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup
                    value={selectedModel}
                    onValueChange={(value) =>
                      setSelectedModel(value as "standard" | "pro")
                    }
                  >
                    <DropdownMenuRadioItem value="standard">
                      <div className="flex flex-col">
                        <span className="font-medium">Standard Model</span>
                        <span className="text-xs text-muted-foreground">
                          Fast and efficient for general tasks.
                        </span>
                      </div>
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="pro" disabled>
                      <div className="flex justify-between items-center w-full">
                        <div className="flex flex-col">
                          <span className="font-medium text-muted-foreground/70">
                            Pro Model
                          </span>
                          <span className="text-xs text-muted-foreground/70">
                            Advanced capabilities for complex needs.
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 ml-2">
                          <Badge
                            variant="secondary"
                            className="bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300"
                          >
                            Premium
                          </Badge>
                          <Badge variant="outline">Soon</Badge>
                        </div>
                      </div>
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              <Textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Tell me about your experience, skills, or ask questions..."
                className="pl-12 pr-12 h-20 bg-input border-border focus:border-primary focus:ring-primary/20 rounded-xl py-3 resize-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(inputValue);
                  }
                }}
                disabled={isLoading}
              />
              <Button
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isLoading}
                className="absolute right-2 bottom-2.5 h-9 w-9 p-0 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-md"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between mt-3">
            <p className="text-xs text-muted-foreground">
              AI-generated content may be inaccurate. Verify important details.
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-primary"
            >
              <Info className="w-3 h-3 mr-1" />
              Feedback
            </Button>
          </div>
        </div>
      </div> */}

        <div className="bg-card border-t border-border p-3 lg:p-6">
          <div className="flex-1 flex flex-col gap-3">
            <div className="flex justify-end items-center">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-2 text-sm text-muted-foreground font-medium"
                  >
                    <Sparkles className="w-4 h-4 text-primary" />
                    {selectedModel === "standard"
                      ? "Standard Model"
                      : "Pro Model"}
                    <ChevronDown className="w-4 h-4 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64 mb-0" align="end">
                  <DropdownMenuLabel>Select Model</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup
                    value={selectedModel}
                    onValueChange={(value) =>
                      setSelectedModel(value as "standard" | "pro")
                    }
                  >
                    <DropdownMenuRadioItem value="standard">
                      <div className="flex flex-col">
                        <span className="font-medium">Standard Model</span>
                        <span className="text-xs text-muted-foreground">
                          Fast and efficient for general tasks.
                        </span>
                      </div>
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="pro" disabled>
                      <div className="flex justify-between items-center w-full">
                        <div className="flex flex-col">
                          <span className="font-medium text-muted-foreground/70">
                            Pro Model
                          </span>
                          <span className="text-xs text-muted-foreground/70">
                            Advanced capabilities for complex needs.
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 ml-2">
                          <Badge
                            variant="secondary"
                            className="bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300"
                          >
                            Premium
                          </Badge>
                          <Badge variant="outline">Soon</Badge>
                        </div>
                      </div>
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="relative">
              <Textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Tell me about your experience, skills, or ask questions..."
                className="pr-12 h-20 bg-input border-border focus:border-primary focus:ring-primary/20 rounded-xl py-3 resize-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(inputValue);
                  }
                }}
                disabled={isLoading}
              />
              <Button
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isLoading}
                className="absolute right-2 bottom-2.5 h-9 w-9 p-0 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground shadow-md"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between mt-3">
            <p className="text-xs text-muted-foreground">
              AI-generated content may be inaccurate. Verify important details.
            </p>
            <a
              href="https://forms.gle/dYWwDpMkGJdih2KE7"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-muted-foreground hover:text-primary"
              >
                <Info className="w-3 h-3 mr-1" />
                Feedback
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Resume Preview Sidebar */}
      {isResumePreviewOpen && resumeHtml && (
        <div className="hidden md:flex w-1/2 border-l border-border bg-muted/30 flex-col">
          <div className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              <h3 className="font-serif font-semibold text-foreground">
                Resume Preview
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <Button
                onClick={handleDownloadPdf}
                size="sm"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
              <Button
                onClick={() => setIsModalOpen(true)}
                variant="outline"
                size="sm"
              >
                <Maximize2 className="w-4 h-4" />
              </Button>
              <Button
                onClick={() => setIsResumePreviewOpen(false)}
                variant="ghost"
                size="sm"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div
              className="bg-white rounded-lg shadow-sm border border-border overflow-hidden"
              dangerouslySetInnerHTML={{ __html: resumeHtml }}
            />
          </div>
        </div>
      )}

      {/* Full Screen Resume Modal */}
      {isModalOpen && resumeHtml && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex flex-col">
          <Card className="flex-1 m-4 flex flex-col bg-background shadow-2xl rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-border bg-card">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-primary-foreground" />
                </div>
                <h2 className="text-xl font-serif font-bold text-foreground">
                  Resume Preview
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
                  <Button
                    onClick={() =>
                      setZoomLevel((prev) => Math.max(prev - 0.1, 0.5))
                    }
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    disabled={zoomLevel <= 0.5}
                  >
                    <ZoomOut className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => setZoomLevel(1)}
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                  >
                    <span className="text-xs font-medium">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                  </Button>
                  <Button
                    onClick={() =>
                      setZoomLevel((prev) => Math.min(prev + 0.1, 2))
                    }
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    disabled={zoomLevel >= 2}
                  >
                    <ZoomIn className="w-4 h-4" />
                  </Button>
                </div>
                <Button
                  onClick={handleDownloadPdf}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  size="sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
                <Button
                  onClick={() => setIsModalOpen(false)}
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-muted/30 p-8">
              <div
                className="mx-auto bg-white shadow-lg rounded-lg overflow-hidden transition-transform duration-200"
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: "center top",
                  maxWidth: "800px",
                }}
                dangerouslySetInnerHTML={{ __html: resumeHtml }}
              />
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
