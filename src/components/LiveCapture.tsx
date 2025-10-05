'use client';

import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertTriangle, Camera, Video } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function LiveCapture({ onCapture }: { onCapture: (file: File) => void }) {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [captureMode, setCaptureMode] = useState<'photo' | 'video' | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [countdown, setCountdown] = useState(20);

  useEffect(() => {
    if (isDialogOpen && captureMode) {
      const getMediaPermission = async () => {
        const constraints = captureMode === 'video' 
          ? { video: { facingMode: 'environment' }, audio: true }
          : { video: { facingMode: 'environment' } };
        
        try {
          const stream = await navigator.mediaDevices.getUserMedia(constraints);
          setHasPermission(true);

          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }

          if (captureMode === 'video') {
             mediaRecorderRef.current = new MediaRecorder(stream);
             const chunks: Blob[] = [];
             mediaRecorderRef.current.ondataavailable = (event) => {
               chunks.push(event.data);
             };
             mediaRecorderRef.current.onstop = () => {
               const blob = new Blob(chunks, { type: 'video/webm' });
               const file = new File([blob], `capture-${Date.now()}.webm`, { type: 'video/webm' });
               onCapture(file);
               stopStream();
               setIsDialogOpen(false);
             };
          }
        } catch (error) {
          console.error('Error accessing media device:', error);
          setHasPermission(false);
          toast({
            variant: 'destructive',
            title: 'Media Access Denied',
            description: 'Please enable camera/microphone permissions in your browser settings.',
          });
        }
      };

      getMediaPermission();

      return () => stopStream();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDialogOpen, captureMode, toast, onCapture]);
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);


  const stopStream = () => {
     if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
     }
     if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
     }
     if (recordingTimeoutRef.current) {
       clearTimeout(recordingTimeoutRef.current);
     }
     setHasPermission(null);
     setCaptureMode(null);
     setIsRecording(false);
     setCountdown(20);
  }

  const handleCapturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], `capture-${Date.now()}.png`, { type: 'image/png' });
            onCapture(file);
            stopStream();
            setIsDialogOpen(false);
          }
        }, 'image/png');
      }
    }
  };

  const handleToggleRecording = () => {
     if (mediaRecorderRef.current) {
       if (isRecording) {
         mediaRecorderRef.current.stop();
          if (recordingTimeoutRef.current) {
            clearTimeout(recordingTimeoutRef.current);
          }
       } else {
         mediaRecorderRef.current.start();
         setCountdown(20);
         recordingTimeoutRef.current = setTimeout(() => {
            if(mediaRecorderRef.current?.state === 'recording') {
                mediaRecorderRef.current.stop();
            }
         }, 20000);
       }
       setIsRecording(!isRecording);
     }
  };

  const openDialog = (mode: 'photo' | 'video') => {
    setCaptureMode(mode);
    setIsDialogOpen(true);
  }

  return (
     <Dialog open={isDialogOpen} onOpenChange={(open) => {
        if (!open) stopStream();
        setIsDialogOpen(open);
      }}>
       <DialogTrigger asChild>
        <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => openDialog('photo')}>
              <Camera className="mr-2 h-4 w-4" /> Photo
            </Button>
            <Button type="button" variant="outline" onClick={() => openDialog('video')}>
              <Video className="mr-2 h-4 w-4" /> Video
            </Button>
        </div>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Live {captureMode === 'photo' ? 'Photo' : 'Video'} Capture</DialogTitle>
          <DialogDescription>
            Point your camera at the issue. For photos, click "Take Photo". For videos, click "Start Recording" to begin a clip up to 20 seconds long.
          </DialogDescription>
        </DialogHeader>
         <div className="space-y-4">
            <div className="relative">
              <video ref={videoRef} autoPlay muted playsInline className="w-full h-auto rounded-md bg-muted aspect-video"></video>
              {isRecording && (
                <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  REC {countdown}s
                </div>
              )}
            </div>
            {hasPermission === false && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Media Access Required</AlertTitle>
                <AlertDescription>
                  Please allow camera/microphone access in your browser settings to use this feature.
                </AlertDescription>
              </Alert>
            )}
            <div className="flex justify-between">
               {captureMode === 'photo' && <Button onClick={handleCapturePhoto} disabled={!hasPermission}>Take Photo</Button>}
               {captureMode === 'video' && <Button onClick={handleToggleRecording} disabled={!hasPermission}>{isRecording ? 'Stop Recording' : 'Start Recording'}</Button>}
               <Button variant="secondary" onClick={() => setIsDialogOpen(false)}>Close</Button>
            </div>
          </div>
      </DialogContent>
    </Dialog>
  );
}
