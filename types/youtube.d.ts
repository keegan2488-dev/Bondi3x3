interface YTPlayer {
  destroy: () => void;
  getCurrentTime: () => number;
}

interface Window {
  YT?: {
    Player: new (
      id: string,
      options: {
        events?: {
          onReady?: (event: { target: YTPlayer }) => void;
          onStateChange?: (event: { data: number }) => void;
        };
      },
    ) => YTPlayer;
    PlayerState: { ENDED: number };
  };
  onYouTubeIframeAPIReady?: () => void;
}
