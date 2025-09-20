'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff,
  Settings,
  Users,
  MessageSquare,
  Share
} from 'lucide-react';

export default function VideoConsultation() {
  const { t } = useTranslation();
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isCallActive, setIsCallActive] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('disconnected');
  
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  // Mock WebRTC functionality - in production, integrate with actual WebRTC service
  useEffect(() => {
    if (isCallActive && localVideoRef.current && isVideoOn) {
      // Request camera access
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then((stream) => {
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        })
        .catch(console.error);
    }
  }, [isCallActive, isVideoOn]);

  const startCall = () => {
    setIsCallActive(true);
    setConnectionStatus('connecting');
    
    // Simulate connection process
    setTimeout(() => {
      setConnectionStatus('connected');
    }, 2000);
  };

  const endCall = () => {
    setIsCallActive(false);
    setConnectionStatus('disconnected');
    
    // Stop all streams
    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getVideoTracks().forEach(track => {
        track.enabled = !isVideoOn;
      });
    }
  };

  const toggleAudio = () => {
    setIsAudioOn(!isAudioOn);
    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getAudioTracks().forEach(track => {
        track.enabled = !isAudioOn;
      });
    }
  };

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'text-green-600';
      case 'connecting': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case 'connected': return 'Connected';
      case 'connecting': return 'Connecting...';
      default: return 'Disconnected';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-xl p-6">
        <h1 className="text-3xl font-bold mb-2">{t('videoCall')}</h1>
        <p className="text-blue-100">Secure video consultations with healthcare providers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Video Area */}
        <div className="lg:col-span-3 space-y-4">
          {/* Remote Video */}
          <Card className="bg-black rounded-xl overflow-hidden">
            <div className="aspect-video relative bg-gradient-to-br from-blue-900 to-green-900">
              {isCallActive && connectionStatus === 'connected' ? (
                <video
                  ref={remoteVideoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  playsInline
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-12 h-12" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Dr. Rajesh Kumar</h3>
                    <p className={`text-sm ${getStatusColor()}`}>{getStatusText()}</p>
                  </div>
                </div>
              )}
              
              {/* Local Video (Picture in Picture) */}
              <div className="absolute top-4 right-4 w-48 h-32 bg-gray-800 rounded-lg overflow-hidden border-2 border-white/20">
                {isVideoOn ? (
                  <video
                    ref={localVideoRef}
                    className="w-full h-full object-cover"
                    autoPlay
                    playsInline
                    muted
                  />
                ) : (
                  <div className="w-full h-full bg-gray-600 flex items-center justify-center">
                    <VideoOff className="w-8 h-8 text-gray-400" />
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Call Controls */}
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-center space-x-4">
                <Button
                  onClick={toggleVideo}
                  variant={isVideoOn ? "default" : "destructive"}
                  size="lg"
                  className="rounded-full w-12 h-12 p-0"
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </Button>

                <Button
                  onClick={toggleAudio}
                  variant={isAudioOn ? "default" : "destructive"}
                  size="lg"
                  className="rounded-full w-12 h-12 p-0"
                >
                  {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </Button>

                {!isCallActive ? (
                  <Button
                    onClick={startCall}
                    className="bg-green-600 hover:bg-green-700 rounded-full w-16 h-16 p-0"
                  >
                    <Phone className="w-6 h-6" />
                  </Button>
                ) : (
                  <Button
                    onClick={endCall}
                    className="bg-red-600 hover:bg-red-700 rounded-full w-16 h-16 p-0"
                  >
                    <PhoneOff className="w-6 h-6" />
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full w-12 h-12 p-0"
                >
                  <Share className="w-5 h-5" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full w-12 h-12 p-0"
                >
                  <Settings className="w-5 h-5" />
                </Button>
              </div>

              <div className="text-center mt-4">
                <p className={`text-sm font-medium ${getStatusColor()}`}>
                  {getStatusText()}
                </p>
                {isCallActive && connectionStatus === 'connected' && (
                  <p className="text-xs text-gray-500 mt-1">
                    Call duration: 00:05:23
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Consultation Details */}
          <Card className="bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Consultation Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-800">Dr. Rajesh Kumar</h4>
                <p className="text-sm text-gray-600">General Medicine</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Patient</h4>
                <p className="text-sm text-gray-600">Priya Sharma</p>
                <p className="text-xs text-gray-500">Age: 28, Female</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Appointment</h4>
                <p className="text-sm text-gray-600">Jan 15, 2024 - 10:00 AM</p>
                <p className="text-xs text-gray-500">Duration: 30 minutes</p>
              </div>
            </CardContent>
          </Card>

          {/* Chat */}
          <Card className="bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4" />
                <span>Chat</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                <div className="bg-blue-50 rounded-lg p-2 text-sm">
                  <strong>Dr. Kumar:</strong> Good morning! How are you feeling today?
                </div>
                <div className="bg-green-50 rounded-lg p-2 text-sm">
                  <strong>Priya:</strong> Good morning doctor. I'm feeling much better than yesterday.
                </div>
                <div className="bg-blue-50 rounded-lg p-2 text-sm">
                  <strong>Dr. Kumar:</strong> That's great to hear. Let's discuss your test results.
                </div>
              </div>
              
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button size="sm" className="bg-blue-600">
                  Send
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start text-sm">
                <Share className="w-4 h-4 mr-2" />
                Share Screen
              </Button>
              <Button variant="outline" className="w-full justify-start text-sm">
                <MessageSquare className="w-4 h-4 mr-2" />
                Send File
              </Button>
              <Button variant="outline" className="w-full justify-start text-sm">
                <Settings className="w-4 h-4 mr-2" />
                Audio Settings
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Connection Quality Indicator */}
      {isCallActive && (
        <Card className="bg-white/60 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Connection Quality:</span>
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-4 bg-green-500 rounded"></div>
                  <div className="w-2 h-4 bg-green-500 rounded"></div>
                  <div className="w-2 h-4 bg-green-500 rounded"></div>
                  <div className="w-2 h-4 bg-gray-300 rounded"></div>
                </div>
                <span className="text-green-600 font-medium">Good</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}