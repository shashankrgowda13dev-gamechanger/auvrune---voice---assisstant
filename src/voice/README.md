# Voice Control Module

This module handles wake word detection and voice input processing.

## Wake Word Detection

Uses offline whisper models for wake word detection:
- "Ultron" or custom wake words
- Speaker verification to ensure only authorized voices trigger the assistant

## Voice Commands

After wake word detection, the system listens for commands:
- Local task execution (open apps, read system info)
- AI-powered natural language commands
- Fallback to cloud API if local processing fails

## Configuration

```python
# Example voice configuration
WAKE_WORD = "Ultron"
SPEAKER_ID = "authorized_user_123"
LISTEN_TIMEOUT = 5  # seconds
```

## Safety

Built-in safety prompts check in before performing risky actions:
- User confirmation before system modifications
- Permission requests for file access
- Interruptible at any time with escape key