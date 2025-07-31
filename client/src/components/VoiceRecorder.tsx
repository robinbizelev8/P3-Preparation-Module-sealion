import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useSpeechToText } from '@/hooks/useSpeechToText';
import { Mic, MicOff, Square, Play, Pause, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VoiceRecorderProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function VoiceRecorder({
  value,
  onChange,
  placeholder = "Start speaking or click the microphone button...",
  className
}: VoiceRecorderProps) {
  const [isRecordingSession, setIsRecordingSession] = useState(false);
  const [hasStartedRecording, setHasStartedRecording] = useState(false);
  
  const {
    isSupported,
    isListening,
    transcript,
    interimTranscript,
    finalTranscript,
    startListening,
    stopListening,
    resetTranscript,
    error
  } = useSpeechToText({
    continuous: true,
    interimResults: true,
    language: 'en-US'
  });

  // Update the parent component when transcript changes
  useEffect(() => {
    if (finalTranscript && isRecordingSession) {
      onChange(value + finalTranscript);
    }
  }, [finalTranscript, isRecordingSession, value, onChange]);

  const handleStartRecording = () => {
    setIsRecordingSession(true);
    setHasStartedRecording(true);
    resetTranscript();
    startListening();
  };

  const handleStopRecording = () => {
    stopListening();
    setIsRecordingSession(false);
  };

  const handlePauseResume = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleReset = () => {
    stopListening();
    setIsRecordingSession(false);
    setHasStartedRecording(false);
    resetTranscript();
    onChange('');
  };

  const displayText = isRecordingSession 
    ? value + finalTranscript + (interimTranscript ? ` ${interimTranscript}` : '')
    : value;

  if (!isSupported) {
    return (
      <div className={cn("space-y-4", className)}>
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="min-h-32"
        />
        <div className="text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
          Speech recognition is not supported in this browser. Please use text input instead.
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Text Display Area */}
      <div className="relative">
        <Textarea
          value={displayText}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "min-h-32 resize-none",
            isRecordingSession && "bg-blue-50 border-blue-300"
          )}
          readOnly={isRecordingSession}
        />
        
        {/* Live transcript indicator */}
        {isRecordingSession && interimTranscript && (
          <div className="absolute bottom-2 right-2 bg-blue-100 border border-blue-300 rounded px-2 py-1">
            <span className="text-xs text-blue-700 font-medium">Live: </span>
            <span className="text-xs text-blue-600 italic">{interimTranscript}</span>
          </div>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {!isRecordingSession ? (
            <Button
              onClick={handleStartRecording}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
            >
              <Mic className="w-4 h-4" />
              Start Recording
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                onClick={handlePauseResume}
                variant="outline"
                className="flex items-center gap-2"
              >
                {isListening ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Resume
                  </>
                )}
              </Button>
              
              <Button
                onClick={handleStopRecording}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700"
              >
                <Square className="w-4 h-4" />
                Stop
              </Button>
            </div>
          )}

          {hasStartedRecording && (
            <Button
              onClick={handleReset}
              variant="outline"
              className="flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          )}
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2">
          {isListening && (
            <div className="flex items-center gap-2 text-red-600">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Recording...</span>
            </div>
          )}
          
          {isRecordingSession && !isListening && (
            <div className="flex items-center gap-2 text-yellow-600">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-sm font-medium">Paused</span>
            </div>
          )}
        </div>
      </div>

      {/* Word Count and Duration */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>{displayText.trim().split(/\s+/).filter(word => word.length > 0).length} words</span>
        {isRecordingSession && (
          <span className="text-blue-600">Live transcription active</span>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
          Error: {error}
        </div>
      )}

      {/* Instructions */}
      {!hasStartedRecording && (
        <div className="text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-3">
          <p className="font-medium mb-1">Voice Recording Tips:</p>
          <ul className="text-xs space-y-1">
            <li>• Speak clearly and at a normal pace</li>
            <li>• Ensure your microphone is enabled</li>
            <li>• You can pause/resume recording as needed</li>
            <li>• Text will appear in real-time as you speak</li>
          </ul>
        </div>
      )}
    </div>
  );
}