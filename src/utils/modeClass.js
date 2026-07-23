const MODE_CLASS = {
    video: "mh-mode-video",
    voice: "mh-mode-voice",
    chat: "mh-mode-chat",
    "face-to-face": "mh-mode-face-to-face",
    "in-person": "mh-mode-face-to-face",
};

export function modeClass(mode) {
    const key = (mode || "").toLowerCase();
    return `mh-mode-tag ${MODE_CLASS[key] || "mh-mode-voice"}`;
}
