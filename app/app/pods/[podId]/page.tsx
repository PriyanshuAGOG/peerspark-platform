"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, Settings, Crown, Video, MessageSquare, FolderOpen, Share2, Star, Target, Download, Clock, Play, Pause, Volume2, Maximize, PenTool, Square, Circle, Type, Eraser, Undo, Redo, Save, Upload, ImageIcon, Mic, MicOff, Camera, CameraOff, ScreenShare, Hand, ChevronRight, BookOpen, Calendar, Home, ArrowLeft } from 'lucide-react'
import { useParams, useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

const POD_DATA = {
  "dsa-masters": {
    id: "dsa-masters",
    name: "DSA Masters",
    description: "Daily coding practice and algorithm discussions with industry experts",
    category: "Programming",
    members: 1247,
    rating: 4.9,
    difficulty: "Advanced",
    tags: ["DSA", "Algorithms", "Interview Prep", "Competitive Programming"],
    mentor: {
      name: "Rahul Sharma",
      avatar: "/placeholder.svg?height=60&width=60",
      title: "Ex-Google SDE",
      bio: "5+ years at Google, helped 1000+ students crack tech interviews",
    },
    cover: "/placeholder.svg?height=200&width=800&text=DSA+Masters+Cover",
    isJoined: true,
    role: "Member",
    streak: 15,
    progress: 75,
    nextSession: "Today 8:00 PM",
    weeklyHours: "8-10 hours",
    features: ["Live Sessions", "1:1 Mentorship", "Mock Interviews", "Job Referrals"],
    stats: {
      totalSessions: 156,
      completionRate: 89,
      averageRating: 4.8,
      studyHours: 240,
    },
  },
}

const POD_MEMBERS = [
  {
    id: "1",
    name: "Arjun Patel",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Member",
    streak: 22,
    joinedDate: "2 months ago",
    contributions: 45,
    isOnline: true,
  },
  {
    id: "2",
    name: "Priya Sharma",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Moderator",
    streak: 18,
    joinedDate: "3 months ago",
    contributions: 67,
    isOnline: true,
  },
  {
    id: "3",
    name: "Karan Singh",
    avatar: "/placeholder.svg?height=40&width=40",
    role: "Member",
    streak: 12,
    joinedDate: "1 month ago",
    contributions: 23,
    isOnline: false,
  },
]

const POD_RESOURCES = [
  {
    id: "1",
    title: "Binary Trees Complete Guide",
    description: "Comprehensive guide covering all binary tree concepts and problems",
    type: "notes",
    author: "Rahul Sharma",
    uploadDate: "2 days ago",
    downloads: 234,
    size: "3.2 MB",
    thumbnail: "/placeholder.svg?height=120&width=160&text=Binary+Trees",
  },
  {
    id: "2",
    title: "Graph Algorithms Video Series",
    description: "Step-by-step video explanations of important graph algorithms",
    type: "videos",
    author: "Arjun Patel",
    uploadDate: "1 week ago",
    downloads: 156,
    size: "45 MB",
    thumbnail: "/placeholder.svg?height=120&width=160&text=Graph+Videos",
  },
]

export default function PodDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const podId = params.podId as string

  const [activeTab, setActiveTab] = useState("overview")
  const [isInSession, setIsInSession] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isAudioOn, setIsAudioOn] = useState(true)
  const [isScreenSharing, setIsScreenSharing] = useState(false)
  const [selectedTool, setSelectedTool] = useState("pen")
  const [currentVideo, setCurrentVideo] = useState("")
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const pod = POD_DATA[podId as keyof typeof POD_DATA]

  if (!pod) {
    return (
      <div className="flex-1 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Pod Not Found</h2>
            <p className="text-muted-foreground mb-4">The pod you're looking for doesn't exist.</p>
            <Button onClick={() => router.push("/app/pods")} className="bg-primary hover:bg-primary/90">
              Back to My Pods
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const handleJoinSession = () => {
    setIsInSession(true)
    toast({
      title: "Joining Session",
      description: `Welcome to ${pod.name} virtual classroom!`,
    })
  }

  const handleLeaveSession = () => {
    setIsInSession(false)
    toast({
      title: "Left Session",
      description: "You've left the virtual classroom",
    })
  }

  const handleVideoToggle = () => {
    setIsVideoOn(!isVideoOn)
    toast({
      title: isVideoOn ? "Camera Off" : "Camera On",
      description: `Your camera is now ${isVideoOn ? "disabled" : "enabled"}`,
    })
  }

  const handleAudioToggle = () => {
    setIsAudioOn(!isAudioOn)
    toast({
      title: isAudioOn ? "Microphone Off" : "Microphone On",
      description: `Your microphone is now ${isAudioOn ? "muted" : "unmuted"}`,
    })
  }

  const handleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing)
    toast({
      title: isScreenSharing ? "Screen Share Stopped" : "Screen Share Started",
      description: isScreenSharing ? "You stopped sharing your screen" : "You're now sharing your screen",
    })
  }

  const handlePlayVideo = (videoUrl: string) => {
    setCurrentVideo(videoUrl)
    setIsVideoPlaying(true)
    toast({
      title: "Playing Video",
      description: "Video content loaded successfully",
    })
  }

  const handleOpenChat = () => {
    router.push(`/app/chat?room=${podId}`)
  }

  const handleOpenCalendar = () => {
    router.push(`/app/calendar?pod=${podId}`)
  }

  const handleOpenVault = () => {
    router.push(`/app/vault?pod=${podId}`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="md:hidden p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="h-8 w-8">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-lg font-bold">{pod.name}</h1>
            <p className="text-sm text-muted-foreground">{pod.members.toLocaleString()} members</p>
          </div>
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden md:block relative mb-8">
        <img
          src={pod.cover || "/placeholder.svg"}
          alt={`${pod.name} cover`}
          className="w-full h-48 object-cover rounded-lg"
        />
        <div className="absolute inset-0 bg-black/40 rounded-lg"></div>
        <div className="absolute bottom-6 left-6 text-white">
          <div className="flex items-center space-x-4 mb-4">
            <div>
              <h1 className="text-4xl font-bold">{pod.name}</h1>
              <p className="text-lg opacity-90">{pod.description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-white/20 text-white border-white/30">
              <Users className="w-3 h-3 mr-1" />
              {pod.members.toLocaleString()} members
            </Badge>
            <Badge className="bg-white/20 text-white border-white/30">
              <Star className="w-3 h-3 mr-1" />
              {pod.rating} rating
            </Badge>
            <Badge className="bg-white/20 text-white border-white/30">{pod.difficulty}</Badge>
            {pod.role === "Leader" && (
              <Badge className="bg-yellow-500/80 text-white">
                <Crown className="w-3 h-3 mr-1" />
                Leader
              </Badge>
            )}
          </div>
        </div>
        <div className="absolute top-6 right-6">
          <div className="flex items-center space-x-2">
            <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20 md:pb-8">
        {/* Navigation Tabs */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-secondary/50 rounded-lg p-1 max-w-fit overflow-x-auto">
            {[
              { value: "overview", label: "Overview", icon: Home },
              { value: "classroom", label: "Classroom", icon: Video },
              { value: "chat", label: "Chat", icon: MessageSquare },
              { value: "vault", label: "Vault", icon: FolderOpen },
              { value: "members", label: "Members", icon: Users },
              { value: "calendar", label: "Calendar", icon: Calendar },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`flex items-center space-x-2 px-3 md:px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.value
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              {/* Your Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="w-5 h-5 mr-2" />
                    Your Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Overall Progress</span>
                        <span className="text-sm text-muted-foreground">{pod.progress}%</span>
                      </div>
                      <Progress value={pod.progress} className="w-full" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Study Streak</span>
                        <span className="text-sm text-muted-foreground">{pod.streak} days</span>
                      </div>
                      <Progress value={(pod.streak / 30) * 100} className="w-full" />
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">{pod.stats.studyHours}</div>
                      <div className="text-sm text-muted-foreground">Study Hours</div>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">{pod.stats.totalSessions}</div>
                      <div className="text-sm text-muted-foreground">Sessions Attended</div>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">{pod.stats.completionRate}%</div>
                      <div className="text-sm text-muted-foreground">Completion Rate</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <Button
                    onClick={() => setActiveTab("classroom")}
                    className="h-auto p-4 flex flex-col items-center space-y-2"
                  >
                    <Video className="w-6 h-6" />
                    <span className="text-sm">Join Session</span>
                  </Button>
                  <Button
                    onClick={handleOpenChat}
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
                  >
                    <MessageSquare className="w-6 h-6" />
                    <span className="text-sm">Pod Chat</span>
                  </Button>
                  <Button
                    onClick={handleOpenVault}
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
                  >
                    <FolderOpen className="w-6 h-6" />
                    <span className="text-sm">Resources</span>
                  </Button>
                  <Button
                    onClick={handleOpenCalendar}
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
                  >
                    <Calendar className="w-6 h-6" />
                    <span className="text-sm">Schedule</span>
                  </Button>
                </CardContent>
              </Card>

              {/* Pod Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Pod Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2 md:grid-cols-2">
                    {pod.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Mentor Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Pod Mentor</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <img
                      src={pod.mentor.avatar || "/placeholder.svg"}
                      alt={pod.mentor.name}
                      className="w-16 h-16 rounded-full"
                    />
                    <div>
                      <h4 className="font-semibold">{pod.mentor.name}</h4>
                      <p className="text-sm text-muted-foreground">{pod.mentor.title}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{pod.mentor.bio}</p>
                  <Button className="w-full bg-transparent" variant="outline">
                    Message Mentor
                  </Button>
                </CardContent>
              </Card>

              {/* Pod Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Pod Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Average Rating</span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      <span className="font-semibold">{pod.stats.averageRating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Weekly Hours</span>
                    <span className="font-semibold">{pod.weeklyHours}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Success Rate</span>
                    <span className="font-semibold">{pod.stats.completionRate}%</span>
                  </div>
                </CardContent>
              </Card>

              {/* Tags */}
              <Card>
                <CardHeader>
                  <CardTitle>Tags</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {pod.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "classroom" && (
          <div className="space-y-6">
            {/* Main Video/Content Area */}
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-4">
                {/* Video Player / Screen Share Area */}
                <Card className="bg-black text-white">
                  <CardContent className="p-0 relative aspect-video">
                    {currentVideo ? (
                      <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                        <div className="text-center">
                          <Play className="w-16 h-16 mx-auto mb-4 text-white" />
                          <p className="text-lg">Video: Graph Algorithms Explained</p>
                          <p className="text-sm text-gray-400">Duration: 45:30</p>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                        <div className="text-center">
                          <Video className="w-16 h-16 mx-auto mb-4 text-white" />
                          <p className="text-lg">Virtual Classroom</p>
                          <p className="text-sm text-gray-400">Ready for live session</p>
                        </div>
                      </div>
                    )}

                    {/* Video Controls */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                          className="bg-black/50 hover:bg-black/70"
                        >
                          {isVideoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </Button>
                        <Button size="sm" variant="secondary" className="bg-black/50 hover:bg-black/70">
                          <Volume2 className="w-4 h-4" />
                        </Button>
                        <span className="text-sm">15:30 / 45:30</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="secondary" className="bg-black/50 hover:bg-black/70">
                          <Settings className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="secondary" className="bg-black/50 hover:bg-black/70">
                          <Maximize className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Whiteboard */}
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Interactive Whiteboard</CardTitle>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          <Save className="w-4 h-4 mr-2" />
                          Save
                        </Button>
                        <Button size="sm" variant="outline">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Whiteboard Tools */}
                    <div className="flex items-center space-x-2 mb-4 p-2 bg-secondary/50 rounded-lg">
                      {[
                        { tool: "pen", icon: PenTool, label: "Pen" },
                        { tool: "square", icon: Square, label: "Rectangle" },
                        { tool: "circle", icon: Circle, label: "Circle" },
                        { tool: "text", icon: Type, label: "Text" },
                        { tool: "eraser", icon: Eraser, label: "Eraser" },
                      ].map(({ tool, icon: Icon, label }) => (
                        <Button
                          key={tool}
                          size="sm"
                          variant={selectedTool === tool ? "default" : "ghost"}
                          onClick={() => setSelectedTool(tool)}
                          className="h-8 w-8 p-0"
                        >
                          <Icon className="w-4 h-4" />
                        </Button>
                      ))}
                      <div className="h-6 w-px bg-border mx-2" />
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <Undo className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <Redo className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Whiteboard Canvas */}
                    <div className="w-full h-64 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <PenTool className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-sm">Click and draw on the whiteboard</p>
                        <p className="text-xs">Use tools above to create diagrams and notes</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* YouTube Integration */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Video Resources</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-secondary/50 cursor-pointer">
                        <div className="w-16 h-12 bg-red-600 rounded flex items-center justify-center">
                          <Play className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">Graph Algorithms Explained</h4>
                          <p className="text-xs text-muted-foreground">45:30 • 234K views</p>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handlePlayVideo("graph-algorithms")}
                          className="bg-primary hover:bg-primary/90"
                        >
                          <Play className="w-3 h-3 mr-1" />
                          Play
                        </Button>
                      </div>
                      <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-secondary/50 cursor-pointer">
                        <div className="w-16 h-12 bg-red-600 rounded flex items-center justify-center">
                          <Play className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">Dynamic Programming Patterns</h4>
                          <p className="text-xs text-muted-foreground">1:02:15 • 156K views</p>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handlePlayVideo("dp-patterns")}
                          className="bg-primary hover:bg-primary/90"
                        >
                          <Play className="w-3 h-3 mr-1" />
                          Play
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                {/* Session Controls */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Session Controls</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {!isInSession ? (
                      <Button onClick={handleJoinSession} className="w-full bg-green-600 hover:bg-green-700">
                        <Video className="w-4 h-4 mr-2" />
                        Join Live Session
                      </Button>
                    ) : (
                      <Button onClick={handleLeaveSession} variant="destructive" className="w-full">
                        <Video className="w-4 h-4 mr-2" />
                        Leave Session
                      </Button>
                    )}

                    {isInSession && (
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          size="sm"
                          variant={isVideoOn ? "default" : "secondary"}
                          onClick={handleVideoToggle}
                          className="flex-1"
                        >
                          {isVideoOn ? <Camera className="w-4 h-4" /> : <CameraOff className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant={isAudioOn ? "default" : "secondary"}
                          onClick={handleAudioToggle}
                          className="flex-1"
                        >
                          {isAudioOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant={isScreenSharing ? "default" : "outline"}
                          onClick={handleScreenShare}
                          className="col-span-2"
                        >
                          <ScreenShare className="w-4 h-4 mr-2" />
                          {isScreenSharing ? "Stop Sharing" : "Share Screen"}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Participants */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Participants ({POD_MEMBERS.length})</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {POD_MEMBERS.map((member) => (
                      <div key={member.id} className="flex items-center space-x-3">
                        <div className="relative">
                          <img src={member.avatar || "/placeholder.svg"} alt={member.name} className="w-8 h-8 rounded-full" />
                          {member.isOnline && (
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.role}</p>
                        </div>
                        {member.role === "Moderator" && <Crown className="w-4 h-4 text-yellow-500" />}
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <Hand className="w-4 h-4 mr-2" />
                      Raise Hand
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent" onClick={handleOpenChat}>
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Open Chat
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <Upload className="w-4 h-4 mr-2" />
                      Share File
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Take Notes
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        {activeTab === "chat" && (
          <div className="h-96">
            <Card className="h-full">
              <CardContent className="p-4 h-full flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">Pod Chat</h3>
                  <p className="text-muted-foreground mb-4">Chat with other pod members</p>
                  <Button onClick={handleOpenChat} className="bg-primary hover:bg-primary/90">
                    Open Full Chat
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "vault" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Pod Resources</h3>
              <Button onClick={handleOpenVault} variant="outline" className="bg-transparent">
                <FolderOpen className="w-4 h-4 mr-2" />
                View All Resources
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {POD_RESOURCES.map((resource) => (
                <Card key={resource.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-4">
                      <img
                        src={resource.thumbnail || "/placeholder.svg"}
                        alt={resource.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate">{resource.title}</h4>
                        <p className="text-xs text-muted-foreground mb-2">{resource.description}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>By {resource.author}</span>
                          <span>{resource.size}</span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-muted-foreground">{resource.downloads} downloads</span>
                          <Button size="sm" variant="outline" className="bg-transparent">
                            <Download className="w-3 h-3 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "members" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Pod Members ({pod.members.toLocaleString()})</h3>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {POD_MEMBERS.map((member) => (
                <Card key={member.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <img
                          src={member.avatar || "/placeholder.svg"}
                          alt={member.name}
                          className="w-12 h-12 rounded-full"
                        />
                        <div>
                          <h4 className="font-semibold">{member.name}</h4>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Badge variant="outline" className="text-xs">
                              {member.role}
                            </Badge>
                            <span>•</span>
                            <span>{member.streak} day streak</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        <div>{member.contributions} contributions</div>
                        <div>Joined {member.joinedDate}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "calendar" && (
          <div className="h-96">
            <Card className="h-full">
              <CardContent className="p-4 h-full flex items-center justify-center">
                <div className="text-center">
                  <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">Pod Calendar</h3>
                  <p className="text-muted-foreground mb-4">View upcoming sessions and events</p>
                  <Button onClick={handleOpenCalendar} className="bg-primary hover:bg-primary/90">
                    Open Full Calendar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
