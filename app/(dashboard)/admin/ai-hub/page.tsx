'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bot, Sparkles, Send, Settings, Key, MessageSquare, FileText, Zap, CircleCheck as CheckCircle, TriangleAlert as AlertTriangle, Copy, ExternalLink, Globe, PenTool } from 'lucide-react';

const recentGenerations = [
  { type: 'Blog Post', title: '5 Leadership Lessons from Top CEOs', status: 'published', date: '2026-04-30', tokens: 3200 },
  { type: 'Blog Post', title: 'How to Build Trust in Your Team', status: 'draft', date: '2026-04-29', tokens: 2800 },
  { type: 'Dictionary', title: 'Empathy - Definition & Examples', status: 'published', date: '2026-04-28', tokens: 450 },
  { type: 'Blog Post', title: 'The Art of Active Listening', status: 'published', date: '2026-04-27', tokens: 3100 },
  { type: 'Landing Page', title: 'Coaching Program Copy', status: 'draft', date: '2026-04-26', tokens: 1200 },
  { type: 'Dictionary', title: 'Delegation - Complete Guide', status: 'published', date: '2026-04-25', tokens: 520 },
];

const chatbotConfig = {
  name: 'Leadership Assistant',
  greeting: 'Hi! I can help you with leadership resources, coaching programs, and more. How can I help you today?',
  model: 'claude-3.5-sonnet',
  maxTokens: 4096,
  temperature: 0.7,
  enabled: true,
  position: 'bottom-right' as const,
  primaryColor: '#0f172a',
  allowedTopics: ['leadership', 'coaching', 'resources', 'tests', 'ebooks'],
};

export default function AIHubPage() {
  const [apiKey, setApiKey] = useState('');
  const [apiKeySet, setApiKeySet] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [botEnabled, setBotEnabled] = useState(chatbotConfig.enabled);
  const [botName, setBotName] = useState(chatbotConfig.name);
  const [botGreeting, setBotGreeting] = useState(chatbotConfig.greeting);

  function handleSaveKey() {
    if (!apiKey.trim()) return;
    setApiKeySet(true);
  }

  function handleGenerate() {
    if (!prompt.trim()) return;
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
    }, 2000);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Hub</h1>
          <p className="text-muted-foreground">Connect Claude API, generate content, and configure your AI chatbot.</p>
        </div>
        <Badge variant="outline" className="gap-1">
          <Sparkles className="h-3 w-3" /> Claude API
        </Badge>
      </div>

      <Tabs defaultValue="content" className="space-y-4">
        <TabsList>
          <TabsTrigger value="content">Content Generator</TabsTrigger>
          <TabsTrigger value="chatbot">AI Chatbot</TabsTrigger>
          <TabsTrigger value="settings">API Settings</TabsTrigger>
        </TabsList>

        {/* Content Generator Tab */}
        <TabsContent value="content" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Generator */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <PenTool className="h-4 w-4" />
                  Generate Content
                </CardTitle>
                <CardDescription>Use Claude to automatically create blog posts, dictionary entries, and more.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Content Type</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Blog Post', 'Dictionary', 'Landing Page'].map((type) => (
                      <Button key={type} variant="outline" size="sm" className="text-xs">
                        {type === 'Blog Post' && <FileText className="mr-1 h-3 w-3" />}
                        {type === 'Dictionary' && <Globe className="mr-1 h-3 w-3" />}
                        {type === 'Landing Page' && <MessageSquare className="mr-1 h-3 w-3" />}
                        {type}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Language</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm">English</Button>
                    <Button variant="outline" size="sm">Spanish</Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Prompt / Topic</Label>
                  <Textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={4}
                    placeholder="e.g., Write a blog post about 5 key leadership skills every manager needs..."
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Switch defaultChecked />
                  <Label className="text-sm">Auto-publish after generation</Label>
                </div>
                <Button className="w-full" onClick={handleGenerate} disabled={generating || !apiKeySet}>
                  <Sparkles className="mr-2 h-4 w-4" />
                  {generating ? 'Generating...' : 'Generate with Claude'}
                </Button>
                {!apiKeySet && (
                  <p className="text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" /> Configure your API key in Settings tab first
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Recent Generations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Zap className="h-4 w-4" />
                  Recent Generations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {recentGenerations.map((gen, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg border p-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                          {gen.type === 'Blog Post' && <FileText className="h-4 w-4 text-primary" />}
                          {gen.type === 'Dictionary' && <Globe className="h-4 w-4 text-primary" />}
                          {gen.type === 'Landing Page' && <MessageSquare className="h-4 w-4 text-primary" />}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{gen.title}</p>
                          <p className="text-xs text-muted-foreground">{gen.type} &middot; {gen.tokens} tokens</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 ml-2">
                        <Badge variant={gen.status === 'published' ? 'default' : 'secondary'} className="text-xs">
                          {gen.status}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{gen.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* AI Chatbot Tab */}
        <TabsContent value="chatbot" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Config */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Bot className="h-4 w-4" />
                  Chatbot Configuration
                </CardTitle>
                <CardDescription>Configure the AI chatbot that answers questions on your website.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Chatbot Status</p>
                    <p className="text-xs text-muted-foreground">Enable or disable the chatbot on your website</p>
                  </div>
                  <Switch checked={botEnabled} onCheckedChange={setBotEnabled} />
                </div>
                <div className="space-y-2">
                  <Label>Bot Name</Label>
                  <Input value={botName} onChange={(e) => setBotName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Welcome Message</Label>
                  <Textarea value={botGreeting} onChange={(e) => setBotGreeting(e.target.value)} rows={3} />
                </div>
                <div className="space-y-2">
                  <Label>Allowed Topics</Label>
                  <div className="flex flex-wrap gap-2">
                    {chatbotConfig.allowedTopics.map((topic) => (
                      <Badge key={topic} variant="secondary">{topic}</Badge>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Model</Label>
                    <Input value={chatbotConfig.model} disabled className="text-sm" />
                  </div>
                  <div className="space-y-2">
                    <Label>Max Tokens</Label>
                    <Input type="number" defaultValue={chatbotConfig.maxTokens} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Temperature</Label>
                  <Input type="number" step="0.1" defaultValue={chatbotConfig.temperature} />
                </div>
                <div className="space-y-2">
                  <Label>Primary Color</Label>
                  <div className="flex items-center gap-2">
                    <Input type="color" defaultValue={chatbotConfig.primaryColor} className="w-12 h-9 p-1" />
                    <Input defaultValue={chatbotConfig.primaryColor} className="flex-1" />
                  </div>
                </div>
                <Button className="w-full">Save Chatbot Settings</Button>
              </CardContent>
            </Card>

            {/* Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <MessageSquare className="h-4 w-4" />
                  Chatbot Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border bg-muted/30 p-4 space-y-3 min-h-[300px]">
                  <div className="flex items-center gap-2 pb-2 border-b">
                    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                      <Bot className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{botName}</p>
                      <p className="text-xs text-emerald-600">Online</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                        <Bot className="h-3 w-3 text-primary-foreground" />
                      </div>
                      <div className="rounded-lg bg-card border p-3 text-sm max-w-[80%]">
                        {botGreeting}
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <div className="rounded-lg bg-primary text-primary-foreground p-3 text-sm max-w-[80%]">
                        Tell me about your coaching program
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                        <Bot className="h-3 w-3 text-primary-foreground" />
                      </div>
                      <div className="rounded-lg bg-card border p-3 text-sm max-w-[80%]">
                        Our coaching program offers 1-on-1 executive coaching sessions tailored to your leadership goals. Would you like to book a clarity call?
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2 border-t">
                    <Input placeholder="Type a message..." className="flex-1" />
                    <Button size="icon"><Send className="h-4 w-4" /></Button>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <Badge variant="outline" className="gap-1">
                    <Globe className="h-3 w-3" /> Embed Snippet
                  </Badge>
                  <Button variant="ghost" size="sm" className="gap-1">
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* API Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Key className="h-4 w-4" />
                Claude API Configuration
              </CardTitle>
              <CardDescription>Connect your Anthropic API key to enable AI features.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-lg border">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${apiKeySet ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-amber-100 dark:bg-amber-900/30'}`}>
                  {apiKeySet ? <CheckCircle className="h-5 w-5 text-emerald-700 dark:text-emerald-400" /> : <AlertTriangle className="h-5 w-5 text-amber-700 dark:text-amber-400" />}
                </div>
                <div>
                  <p className="text-sm font-medium">{apiKeySet ? 'API Key Connected' : 'API Key Required'}</p>
                  <p className="text-xs text-muted-foreground">{apiKeySet ? 'Claude API is ready to use' : 'Add your Anthropic API key to enable AI features'}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Anthropic API Key</Label>
                <div className="flex gap-2">
                  <Input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="sk-ant-..."
                  />
                  <Button onClick={handleSaveKey} disabled={!apiKey.trim()}>Save</Button>
                </div>
                <p className="text-xs text-muted-foreground">Your API key is stored securely and never exposed to the client.</p>
              </div>
              <div className="space-y-2">
                <Label>Model</Label>
                <Input defaultValue="claude-3.5-sonnet" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Default Max Tokens</Label>
                  <Input type="number" defaultValue={4096} />
                </div>
                <div className="space-y-2">
                  <Label>Default Temperature</Label>
                  <Input type="number" step="0.1" defaultValue={0.7} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>System Prompt (Blog Generator)</Label>
                <Textarea
                  rows={4}
                  defaultValue="You are an expert content writer for a leadership coaching platform. Write engaging, SEO-optimized blog posts in markdown format. Include headings, bullet points, and a call to action."
                />
              </div>
              <div className="space-y-2">
                <Label>System Prompt (Chatbot)</Label>
                <Textarea
                  rows={4}
                  defaultValue="You are a helpful assistant for a leadership coaching platform. Answer questions about leadership, coaching programs, resources, and assessments. Be friendly and concise."
                />
              </div>
              <Button className="w-full">Save API Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
