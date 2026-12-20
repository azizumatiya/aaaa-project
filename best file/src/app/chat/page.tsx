'use client'

import { useState, useEffect, useRef } from 'react'
import { Send, Phone, MessageCircle, User, Clock, Star, Check, X, Minimize2, Maximize2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import Navigation from '@/components/Navigation'
import Link from 'next/link'

interface Message {
  id: string
  sender: 'user' | 'technician'
  content: string
  timestamp: Date
  technicianId?: string
  technicianName?: string
  isRead: boolean
}

interface Technician {
  id: string
  name: string
  profession: string
  rating: number
  avatar: string
  isOnline: boolean
  lastSeen?: Date
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'technician',
      content: 'Hello! I\'m Rajesh Kumar, an electrician. How can I help you today?',
      timestamp: new Date(Date.now() - 300000),
      technicianId: '1',
      technicianName: 'Rajesh Kumar',
      isRead: false
    }
  ])
  
  const [newMessage, setNewMessage] = useState('')
  const [selectedTechnician, setSelectedTechnician] = useState<string | null>(null)
  const [isTyping, setIsTyping] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const technicians: Technician[] = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      profession: 'Electrician',
      rating: 4.8,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      isOnline: true,
      lastSeen: new Date()
    },
    {
      id: '2',
      name: 'Amit Sharma',
      profession: 'Plumber',
      rating: 4.6,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      isOnline: true,
      lastSeen: new Date(Date.now() - 600000)
    },
    {
      id: '3',
      name: 'Suresh Patel',
      profession: 'AC Technician',
      rating: 4.9,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      isOnline: false,
      lastSeen: new Date(Date.now() - 1800000)
    }
  ]

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedTechnician) return

    const message: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: newMessage,
      timestamp: new Date(),
      isRead: false
    }

    setMessages([...messages, message])
    setNewMessage('')
    
    // Simulate technician response
    setTimeout(() => {
      const technician = technicians.find(t => t.id === selectedTechnician)
      if (technician) {
        const response: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'technician',
          content: 'Thank you for your message! I\'m available to help. What service do you need?',
          timestamp: new Date(),
          technicianId: technician.id,
          technicianName: technician.name,
          isRead: false
        }
        setMessages(prev => [...prev, response])
      }
    }, 2000)

    setIsTyping(true)
    setTimeout(() => setIsTyping(false), 3000)
  }

  const handleTechnicianSelect = (technicianId: string) => {
    setSelectedTechnician(technicianId)
    // Mark messages as read when switching technicians
    setMessages(prev => prev.map(msg => 
      msg.technicianId === technicianId ? { ...msg, isRead: true } : msg
    ))
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-6 h-[calc(100vh-80px)]">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
          {/* Technicians List */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Technicians</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[calc(100vh-140px)]">
                  <div className="space-y-2">
                    {technicians.map((technician) => (
                      <div
                        key={technician.id}
                        className={`flex items-center space-x-3 p-3 cursor-pointer hover:bg-gray-100 rounded-lg ${
                          selectedTechnician === technician.id ? 'bg-blue-50 border-blue-300' : ''
                        }`}
                        onClick={() => handleTechnicianSelect(technician.id)}
                      >
                        <div className="relative">
                          <img
                            src={technician.avatar}
                            alt={technician.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          {technician.isOnline && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900">{technician.name}</p>
                              <p className="text-sm text-gray-500">{technician.profession}</p>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="h-3 w-3 text-yellow-400 fill-current" />
                              <span className="text-sm font-semibold">{technician.rating}</span>
                            </div>
                          </div>
                          {technician.lastSeen && !technician.isOnline && (
                            <p className="text-xs text-gray-400">
                              Last seen: {formatTime(technician.lastSeen)}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3">
            <Card className="h-full flex flex-col">
              <CardHeader className="flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {selectedTechnician ? (
                      <>
                        <img
                          src={technicians.find(t => t.id === selectedTechnician)?.avatar || ''}
                          alt="Technician"
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium text-gray-900">
                            {technicians.find(t => t.id === selectedTechnician)?.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {technicians.find(t => t.id === selectedTechnician)?.profession}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div>
                        <p className="text-gray-500">Select a technician to start chatting</p>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedTechnician && (
                      <Badge className={
                        technicians.find(t => t.id === selectedTechnician)?.isOnline 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }>
                        {technicians.find(t => t.id === selectedTechnician)?.isOnline ? 'Online' : 'Offline'}
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsMinimized(!isMinimized)}
                    >
                      {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="flex-1 p-0">
                {selectedTechnician ? (
                  <>
                    {/* Messages Area */}
                    <ScrollArea className="h-[calc(100vh-200px)] mb-4">
                      <div className="space-y-4">
                        {messages
                          .filter(msg => msg.technicianId === selectedTechnician)
                          .map((message) => (
                            <div
                              key={message.id}
                              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                              <div
                                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                                  message.sender === 'user' 
                                    ? 'bg-blue-600 text-white' 
                                    : 'bg-gray-200 text-gray-900'
                                }`}
                              >
                                {message.sender === 'technician' && (
                                  <p className="text-xs text-gray-500 mb-1">
                                    {message.technicianName}
                                  </p>
                                )}
                                <p className="text-sm">{message.content}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                  {formatTime(message.timestamp)}
                                </p>
                              </div>
                            </div>
                          ))}
                      </div>
                    </ScrollArea>

                    {/* Typing Indicator */}
                    {isTyping && (
                      <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                        <span>Technician is typing...</span>
                      </div>
                    )}

                    {/* Message Input */}
                    <div className="flex items-center space-x-2 p-4 border-t">
                      <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            handleSendMessage()
                          }
                        }}
                      />
                      <Button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        size="icon"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Chat</h3>
                      <p className="text-gray-600 mb-4">Select a technician from the list to start chatting</p>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3 text-sm text-gray-500">
                          <Phone className="h-4 w-4" />
                          <span>Response time: Usually within 30 minutes</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm text-gray-500">
                          <Clock className="h-4 w-4" />
                          <span>Available hours: 9 AM - 6 PM</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm text-gray-500">
                          <Star className="h-4 w-4" />
                          <span>Average rating: 4.7/5</span>
                        </div>
                      </div>
                      <Link href="/technicians/electricians">
                        <Button>Browse Technicians</Button>
                      </Link>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}