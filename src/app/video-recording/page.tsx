"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { LogoHomeLink } from "@/components/logo-home-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type StatusTone = "info" | "success";

const VIDEO_CONSTRAINTS: MediaStreamConstraints["video"] = {
  width: { ideal: 640 },
  height: { ideal: 360 },
  frameRate: { ideal: 30 },
};

const SUPPORTED_TYPES = [
  "video/webm;codecs=vp9,opus",
  "video/webm;codecs=vp8,opus",
  "video/webm",
];

export default function VideoRecordingPage() {
  const liveVideoRef = useRef<HTMLVideoElement | null>(null);
  const playbackVideoRef = useRef<HTMLVideoElement | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recordedUrlRef = useRef<string | null>(null);

  const [isMediaReady, setIsMediaReady] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusTone, setStatusTone] = useState<StatusTone>("info");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isMediaRecorderSupported = useMemo(
    () => typeof window !== "undefined" && "MediaRecorder" in window && "mediaDevices" in navigator,
    []
  );

  useEffect(() => {
    setIsMediaReady(isMediaRecorderSupported);
  }, [isMediaRecorderSupported]);

  useEffect(() => {
    return () => {
      cleanupStream();
      if (recordedUrlRef.current) {
        URL.revokeObjectURL(recordedUrlRef.current);
        recordedUrlRef.current = null;
      }
    };
  }, []);

  const cleanupStream = () => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (liveVideoRef.current) {
      liveVideoRef.current.srcObject = null;
    }

    setIsRecording(false);
    setIsInitializing(false);
  };

  const prepareRecorder = (stream: MediaStream) => {
    let selectedType = "";
    for (const type of SUPPORTED_TYPES) {
      if (MediaRecorder.isTypeSupported(type)) {
        selectedType = type;
        break;
      }
    }

    const recorder = new MediaRecorder(stream, selectedType ? { mimeType: selectedType } : {});
    chunksRef.current = [];

    recorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        chunksRef.current.push(event.data);
      }
    };

    recorder.onstop = () => {
      const chunks = chunksRef.current;
      if (!chunks.length) {
        setErrorMessage("No video data captured. Please record again.");
        setStatusMessage(null);
        return;
      }

      const blob = new Blob(chunks, { type: selectedType || "video/webm" });
      if (recordedUrlRef.current) {
        URL.revokeObjectURL(recordedUrlRef.current);
      }
      const url = URL.createObjectURL(blob);
      recordedUrlRef.current = url;
      setRecordedUrl(url);
      setStatusTone("info");
      setStatusMessage("Recording finished. Review your clip before submitting.");
    };

    recorderRef.current = recorder;
  };

  const initializeStream = async () => {
    setIsInitializing(true);
    setErrorMessage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: VIDEO_CONSTRAINTS,
        audio: true,
      });

      streamRef.current = stream;
      prepareRecorder(stream);

      if (liveVideoRef.current) {
        liveVideoRef.current.srcObject = stream;
        await liveVideoRef.current.play();
      }

      setIsRecording(true);
      recorderRef.current?.start();
      setStatusTone("info");
      setStatusMessage("Recording started. Keep your introduction concise and authentic.");
    } catch (error) {
      console.error("Failed to initialize media stream", error);
      setErrorMessage("Unable to access camera or microphone. Please check permissions.");
      cleanupStream();
    } finally {
      setIsInitializing(false);
    }
  };

  const handleStartRecording = async () => {
    if (!isMediaReady) {
      setErrorMessage("Recording is not supported in this browser. Please try Chrome or Firefox.");
      return;
    }

    if (isRecording || isInitializing) {
      return;
    }

    if (recordedUrlRef.current) {
      URL.revokeObjectURL(recordedUrlRef.current);
      recordedUrlRef.current = null;
    }
    setRecordedUrl(null);
    setStatusMessage(null);

    await initializeStream();
  };

  const handleStopRecording = () => {
    if (!isRecording || !recorderRef.current) {
      return;
    }
    recorderRef.current.stop();
    cleanupStream();
  };

  const handleResetRecording = () => {
    cleanupStream();
    if (recordedUrlRef.current) {
      URL.revokeObjectURL(recordedUrlRef.current);
      recordedUrlRef.current = null;
    }
    setRecordedUrl(null);
    setStatusMessage(null);
    setErrorMessage(null);
  };

  const handleSubmitRecording = () => {
    if (!recordedUrl) {
      setErrorMessage("Please record a video before submitting.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    setStatusMessage("Uploading preview to Zeil backend placeholder...");
    setStatusTone("info");

    window.setTimeout(() => {
      setIsSubmitting(false);
      setStatusTone("success");
      setStatusMessage(
        "Recording queued for backend integration. Submission will sync once the API endpoint is available."
      );
    }, 1600);
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.16),_transparent_65%)] dark:bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.3),_transparent_65%)]"
      />

      <header className="flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-3">
          <LogoHomeLink />
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Zeil Hackathon</p>
            <h1 className="mt-1 text-2xl font-semibold">Video Introduction</h1>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 pb-16 md:px-12">
        <section>
          <Card className="border-[#7F56FF]/15 dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Record a 360p introduction</CardTitle>
              <CardDescription>
                Share a short introduction (recommended: 60-90 seconds). The clip records at 640×360
                with audio. Once captured you can replay it or submit to the backend placeholder for
                future processing.
              </CardDescription>
            </CardHeader>
          </Card>
        </section>

        {!isMediaReady ? (
          <section>
            <Card className="border border-dashed border-[#7F56FF]/30 bg-card/80 text-center">
              <CardContent className="py-12">
                <p className="text-sm font-medium text-foreground">
                  Browser recording is unavailable.
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Please switch to a modern browser such as Chrome or Firefox to continue.
                </p>
              </CardContent>
            </Card>
          </section>
        ) : (
          <>
            <section className="grid gap-6 lg:grid-cols-2">
              <Card className="border-[#7F56FF]/20 dark:bg-[#0F0A1F]">
                <CardHeader>
                  <CardTitle>Live preview</CardTitle>
                  <CardDescription>
                    Allow camera and microphone access when prompted. The preview is muted locally so
                    you can record without echo.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#7F56FF]/25 bg-black">
                    <video
                      ref={liveVideoRef}
                      className="h-full w-full object-cover"
                      muted
                      playsInline
                    />
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      className="bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]"
                      disabled={isRecording || isInitializing}
                      onClick={handleStartRecording}
                    >
                      {isInitializing ? "Initializing..." : "Start recording"}
                    </Button>
                    <Button
                      variant="secondary"
                      disabled={!isRecording}
                      onClick={handleStopRecording}
                    >
                      Stop recording
                    </Button>
                    <Button
                      className="text-foreground"
                      disabled={isRecording || (!recordedUrl && !streamRef.current)}
                      onClick={handleResetRecording}
                      variant="outline"
                    >
                      Reset
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/60 dark:bg-[#0F0A1F]">
                <CardHeader>
                  <CardTitle>Playback & submit</CardTitle>
                  <CardDescription>
                    Review your recording before submitting. You can re-record as many times as you
                    like before final submission.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video w-full overflow-hidden rounded-xl border border-border/70 bg-black">
                    {recordedUrl ? (
                      <video
                        key={recordedUrl}
                        ref={playbackVideoRef}
                        className="h-full w-full"
                        controls
                        playsInline
                        src={recordedUrl}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                        Recording preview will appear here.
                      </div>
                    )}
                  </div>
                  <Button
                    className="w-full bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]"
                    disabled={!recordedUrl || isSubmitting}
                    onClick={handleSubmitRecording}
                  >
                    {isSubmitting ? "Submitting..." : "Submit recording"}
                  </Button>
                </CardContent>
              </Card>
            </section>

            <section>
              <Card className="border-[#7F56FF]/20 dark:bg-[#0F0A1F]">
                <CardContent className="space-y-3 py-5">
                  {statusMessage ? (
                    <p
                      className={`text-sm ${
                        statusTone === "success"
                          ? "text-green-600 dark:text-green-400"
                          : "text-[#7F56FF] dark:text-[#B9A5FF]"
                      }`}
                    >
                      {statusMessage}
                    </p>
                  ) : null}
                  {errorMessage ? <p className="text-sm text-destructive">{errorMessage}</p> : null}
                  <p className="text-xs text-muted-foreground">
                    Backend integration is pending; the submit action currently stores the clip in
                    memory only. Once APIs are available, this workflow will hand off the recording
                    securely.
                  </p>
                </CardContent>
              </Card>
            </section>
          </>
        )}
      </main>

      <footer className="px-6 pb-10 text-xs text-muted-foreground md:px-12">
        This recording experience is part of the Zeil Hackathon recruitment prototype.
      </footer>
    </div>
  );
}
