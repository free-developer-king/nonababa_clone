"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Sparkles, Download, Loader2 } from "lucide-react"
import { useDropzone } from "react-dropzone"

export function ImageEditor() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [aiResponse, setAiResponse] = useState<string | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        setUploadedImage(reader.result as string)
        setGeneratedImage(null)
        setAiResponse(null)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".webp"],
    },
    maxFiles: 1,
    maxSize: 10485760, // 10MB
  })

  const handleGenerate = async () => {
    if (!uploadedImage || !prompt) return

    setIsGenerating(true)
    try {
      // Call our API route
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: uploadedImage,
          prompt: prompt,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to generate")
      }

      const data = await response.json()

      console.log("Received data:", data)

      // If the API returns an image URL, use it
      if (data.imageUrl) {
        console.log("Generated image URL:", data.imageUrl)
        setGeneratedImage(data.imageUrl)
        setAiResponse(data.content || "Image generated successfully!")
      } else if (data.content) {
        // Fallback to text-only response
        console.log("AI Response:", data.content)
        setAiResponse(data.content)
        setGeneratedImage(uploadedImage)
      }
    } catch (error: any) {
      console.error("Error:", error)
      setAiResponse(`Error: ${error.message}`)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement("a")
      link.href = generatedImage
      link.download = "nano-banana-edited.png"
      link.click()
    }
  }

  return (
    <section id="editor" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-balance">Get Started</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">Try The AI Editor</p>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
            commands
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="border-border/50">
            <CardContent className="p-6 lg:p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Upload Section */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Upload Image</h3>
                    <p className="text-sm text-muted-foreground mb-4">Max 10MB • PNG, JPG, WEBP</p>
                  </div>

                  <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                      isDragActive ? "border-accent bg-accent/5" : "border-border hover:border-accent/50"
                    }`}
                  >
                    <input {...getInputProps()} />
                    {uploadedImage ? (
                      <div className="space-y-4">
                        <img
                          src={uploadedImage || "/placeholder.svg"}
                          alt="Uploaded"
                          className="max-h-64 mx-auto rounded-lg"
                        />
                        <p className="text-sm text-muted-foreground">Click or drag to replace</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="mx-auto w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                          <Upload className="h-6 w-6 text-accent-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">Drop your image here</p>
                          <p className="text-sm text-muted-foreground">or click to browse</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Prompt Input */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Main Prompt</label>
                    <Textarea
                      placeholder="Describe how you want to edit the image..."
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      rows={4}
                      className="resize-none"
                    />
                  </div>

                  <Button
                    onClick={handleGenerate}
                    disabled={!uploadedImage || !prompt || isGenerating}
                    className="w-full"
                    size="lg"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Generate Now
                      </>
                    )}
                  </Button>
                </div>

                {/* Output Section */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Output Gallery</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      AI analysis and responses appear here
                    </p>
                  </div>

                  <Card className="bg-muted/30 border-border/50">
                    <CardContent className="p-8">
                      {generatedImage ? (
                        <div className="space-y-4">
                          <img
                            src={generatedImage || "/placeholder.svg"}
                            alt="Generated"
                            className="w-full rounded-lg"
                          />
                          {aiResponse && (
                            <div className="space-y-2">
                              <label className="text-sm font-medium">AI Response:</label>
                              <div className="bg-background rounded-lg p-4 text-sm whitespace-pre-wrap border border-border/50">
                                {aiResponse}
                              </div>
                            </div>
                          )}
                          <Button onClick={handleDownload} variant="outline" className="w-full bg-transparent">
                            <Download className="mr-2 h-4 w-4" />
                            Download Image
                          </Button>
                        </div>
                      ) : (
                        <div className="text-center py-16 space-y-4">
                          <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                            <Sparkles className="h-8 w-8 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium">Ready for instant generation</p>
                            <p className="text-sm text-muted-foreground">Enter your prompt and unleash the power</p>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
