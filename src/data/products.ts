export interface ProductBundledModel {
  id: string
  name: string
  size: string
  category: 'English' | 'Multilingual' | 'Hinglish'
  note: string
  isDefault?: boolean
}

export interface ProductHighlight {
  title: string
  description: string
  icon: 'mic' | 'shield' | 'languages' | 'download'
}

export interface ProductInstallStep {
  step: string
  title: string
  description: string
}

export interface ProductListing {
  id: string
  name: string
  logoSrc: string
  tagline: string
  description: string
  version: string | null
  creator: string
  poweredBy: string
  platform: string
  installerFileName: string | null
  installerSize: string | null
  fullPackSize: string | null
  installerUrl: string | null
  repoUrl: string | null
  manifestUrl: string | null
  pakSha256: string | null
  linuxInstallerFileName: string | null
  linuxInstallerSize: string | null
  linuxFullPackSize: string | null
  linuxInstallerUrl: string | null
  linuxManifestUrl: string | null
  linuxPakSha256: string | null
  highlights: ProductHighlight[]
  bundledModels: ProductBundledModel[]
  installSteps: ProductInstallStep[]
}

export const whisperTypeProduct: ProductListing = {
  id: 'whispertype',
  name: 'WhisperType',
  logoSrc: '/img/06-whispertype-icon.svg',
  tagline: 'Offline AI voice typing for Windows & Linux.',
  description:
    'A local voice dictation app for Windows 10 and 11. Hold a push-to-talk key in any application, speak naturally in English or Hinglish, and release to type — processed 100% locally on your PC. WhisperType is an early release from AVIKRAT, available to download for Windows and Linux.',
  version: null,
  creator: 'Neeraj Kumhar',
  poweredBy: 'AVIKRAT',
  platform: 'Windows 10 / 11 & Linux (64-bit)',
  installerFileName: 'WhisperType-Setup.exe',
  installerSize: '23.2 MB',
  fullPackSize: '4.13 GB',
  installerUrl: 'https://huggingface.co/AVIKRAT/Whisper-Type/resolve/main/WhisperType-Setup.exe',
  linuxInstallerFileName: 'WhisperType-Setup-Linux.run',
  linuxInstallerSize: '31.1 MB',
  linuxFullPackSize: '4.11 GB',
  linuxInstallerUrl: 'https://huggingface.co/AVIKRAT/Whisper-Type/resolve/main/WhisperType-Setup-Linux.run',
  linuxManifestUrl: 'https://huggingface.co/AVIKRAT/Whisper-Type/resolve/main/whispertype-linux-manifest.json',
  linuxPakSha256: 'a00b8ba9c692546474baa13fb13109e0aeb4af52ae6f2adac6bf9b7570c6a2b3',
  repoUrl: 'https://huggingface.co/AVIKRAT/Whisper-Type',
  manifestUrl: 'https://huggingface.co/AVIKRAT/Whisper-Type/resolve/main/whispertype-manifest.json',
  pakSha256: 'c3d28323562deb9fd7c48767bbbbff62484a07025c8d185a200b3e22c33a2e29',
  highlights: [
    {
      title: 'Push-to-Talk Anywhere',
      description:
        'Hold Left Ctrl (or bind any custom key) inside browsers, code editors, terminals, or chat apps while a minimal floating pill tracks audio live.',
      icon: 'mic',
    },
    {
      title: '100% Local & Private',
      description:
        'Zero cloud audio uploads or API keys. Automatically runs on NVIDIA CUDA (float16) when available and falls back cleanly to fast CPU (int8).',
      icon: 'shield',
    },
    {
      title: 'English & Roman Hinglish',
      description:
        'Ships with faster-whisper models plus pre-converted Oriserve Whisper-Hindi2Hinglish models to dictate Hindi and English directly in Roman script.',
      icon: 'languages',
    },
    {
      title: 'Zero-Dependency Setup',
      description:
        'No Python, pip, or manual model downloads. The 23.2 MB setup wizard automatically fetches, SHA-256 verifies, and installs everything.',
      icon: 'download',
    },
  ],
  bundledModels: [
    {
      id: 'tiny.en',
      name: 'Tiny English',
      size: '72 MB',
      category: 'English',
      note: 'Ultra-low latency English dictation for quick notes on any CPU.',
    },
    {
      id: 'base.en',
      name: 'Base English',
      size: '139 MB',
      category: 'English',
      note: 'Balanced speed and accuracy — preselected as the default model.',
      isDefault: true,
    },
    {
      id: 'small',
      name: 'Small Multilingual',
      size: '461 MB',
      category: 'Multilingual',
      note: 'Accurate multi-language transcription across English, Hindi, and global languages.',
    },
    {
      id: 'mobiuslabsgmbh/faster-whisper-large-v3-turbo',
      name: 'Large v3 Turbo',
      size: '1.51 GB',
      category: 'Multilingual',
      note: 'High-accuracy turbo model for demanding technical and long-form dictation.',
    },
    {
      id: 'Oriserve/Whisper-Hindi2Hinglish-Swift',
      name: 'Hinglish Swift',
      size: '139 MB',
      category: 'Hinglish',
      note: 'Fast Roman-script Hinglish model pre-converted to CTranslate2.',
    },
    {
      id: 'Oriserve/Whisper-Hindi2Hinglish-Apex',
      name: 'Hinglish Apex',
      size: '1.51 GB',
      category: 'Hinglish',
      note: 'Highest-accuracy Hinglish transcription model for mixed Hindi-English speech.',
    },
  ],
  installSteps: [
    {
      step: '01',
      title: 'Download WhisperType-Setup.exe',
      description:
        'Click Download for Windows to grab the 23.2 MB standalone installer. Windows SmartScreen may ask for confirmation on new releases — click More info → Run anyway.',
    },
    {
      step: '02',
      title: 'Automatic Model Pack Setup',
      description:
        'Launch the setup wizard. It automatically downloads the 4.13 GB Balanced Model Pack from HuggingFace Hub with pause/resume support and SHA-256 verification.',
    },
    {
      step: '03',
      title: 'Hold Left Ctrl & Dictate',
      description:
        'Click into any text box across Windows, hold Left Ctrl while speaking, and release to insert transcribed text instantly.',
    },
  ],
}

export const products: ProductListing[] = [whisperTypeProduct]
