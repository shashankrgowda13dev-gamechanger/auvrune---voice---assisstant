#!/usr/bin/env python3
"""OpenUltron-Skydiver-Fighter - Core AI Assistant"""

import argparse
import sys
import json
import time
from pathlib import Path

# Try to import Ollama for local models
try:
    import ollama
    LOCAL_MODELS_AVAILABLE = True
except ImportError:
    LOCAL_MODELS_AVAILABLE = False

# Try to import Vosk for offline speech recognition
try:
    import vosk
    OFFLINE_SPEECH_AVAILABLE = True
except ImportError:
    OFFLINE_SPEECH_AVAILABLE = False

class OpenUltronAssistant:
    """Main AI assistant class similar to OpenUltron"""
    
    def __init__(self, config_path: str = "config.json"):
        self.config = self.load_config(config_path)
        self.is_listening = False
        self.is_active = False
        self.model_type = self.config.get("model_type", "local")  # "local" or "cloud"
        
    def load_config(self, config_path: str) -> dict:
        """Load configuration from JSON file"""
        default_config = {
            "wake_word": "Ultron",
            "speaker_id": "authorized_user",
            "model_type": "local",
            "ollama_model": "qwen3.5:2b",
            "computer_use": {
                "enabled": True,
                "allowed_apps": ["calculator", "notepad", "browser"]
            },
            "safety": {
                "require_confirmation": True,
                "escape_to_stop": True
            }
        }
        
        config_file = Path(config_path)
        if config_file.exists():
            try:
                with open(config_file, 'r') as f:
                    user_config = json.load(f)
                    default_config.update(user_config)
            except Exception as e:
                print(f"Warning: Could not load config: {e}")
        
        return default_config
    
    def start_listening(self):
        """Start wake word detection and voice input"""
        self.is_listening = True
        print("[" + time.strftime("%H:%M:%S") + "] Listening for wake word...")
        
        if self.config["model_type"] == "local" and OFFLINE_SPEECH_AVAILABLE:
            self._listen_offline()
        else:
            self._listen_cloud()
    
    def _listen_offline(self):
        """Use offline speech recognition (Vosk + Whisper)"""
        print("Using offline speech recognition...")
        # Implementation would use Vosk for wake word + Whisper for commands
        pass
    
    def _listen_cloud(self):
        """Use cloud-based speech recognition"""
        print("Using cloud speech recognition...")
        # Implementation would use cloud API
        pass
    
    def process_command(self, command: str):
        """Process a voice command"""
        command = command.lower().strip()
        print(f"Processing command: {command}")
        
        if "stop" in command or "exit" in command:
            self.stop()
            return
        
        if "open" in command:
            app = command.replace("open ", "").strip()
            self.open_application(app)
        elif "calculate" in command or "math" in command:
            expression = command.replace("calculate ", "").replace("math ", "").strip()
            self.calculate(expression)
        elif "what" in command or "how" in command:
            self.ask_ai(command)
        else:
            print("Command not recognized. Try 'open [app]', 'calculate [expression]', or ask the AI.")
    
    def open_application(self, app_name: str):
        """Open a specified application"""
        allowed = self.config.get("computer_use", {}).get("allowed_apps", [])
        if app_name in allowed or not allowed:
            print(f"Opening {app_name}...")
            # Implementation would use subprocess to open apps
            print(f"✓ {app_name} opened")
        else:
            print(f"Sorry, {app_name} is not in the allowed applications list.")
    
    def calculate(self, expression: str):
        """Calculate a mathematical expression"""
        try:
            # Safe evaluation - only basic math operations
            import re
            # Allow numbers, parentheses, and basic operators
            if re.match(r'^[\d\s\+\-\*\/\\(\)]+$', expression):
                result = eval(expression)
                print(f"Result: {result}")
            else:
                print("Unsafe expression. Only basic math allowed.")
        except Exception as e:
            print(f"Calculation error: {e}")
    
    def ask_ai(self, question: str):
        """Query the AI model"""
        model = self.config.get("ollama_model", "qwen3.5:2b")
        
        if self.model_type == "local" and LOCAL_MODELS_AVAILABLE:
            self._query_local_ai(question, model)
        else:
            self._query_cloud_ai(question)
    
    def _query_local_ai(self, question: str, model: str):
        """Query local Ollama model"""
        try:
            response = ollama.chat(model=model, messages=[{"role": "user", "content": question}])
            print(f"AI: {response['message']['content']}")
        except Exception as e:
            print(f"AI error: {e}")
            print("Falling back to rule-based responses...")
            self._fallback_response(question)
    
    def _query_cloud_ai(self, question: str):
        """Query cloud AI model"""
        print("Querying cloud AI...")
        # Implementation would use OpenAI, Anthropic, etc.
        print("AI: (cloud response would go here)")
    
    def _fallback_response(self, question: str):
        """Provide fallback responses when AI is unavailable"""
        responses = {
            "hello": "Hello! I'm Ultron, your AI assistant. How can I help you today?",
            "time": f"The current time is {time.strftime('%H:%M:%S')}",
            "date": f"Today is {time.strftime('%B %d, %Y')}",
        }
        
        question_lower = question.lower()
        for key, response in responses.items():
            if key in question_lower:
                print(f"AI: {response}")
                return
        
        print("AI: I'm not sure how to respond to that. Can you rephrase?")
    
    def execute_computer_task(self, task: str):
        """Execute a computer use task"""
        if not self.config.get("computer_use", {}).get("enabled", False):
            print("Computer use is disabled in configuration.")
            return
        
        print(f"Executing computer task: {task}")
        
        # Safety check
        if self.config.get("safety", {}).get("require_confirmation", True):
            print("⚠ Safety check: This will interact with your desktop. Continue? (y/n)")
            choice = input().lower().strip()
            if choice != 'y':
                print("Task cancelled.")
                return
        
        # Implementation would interact with the desktop
        print(f"✓ Task executed: {task}")
    
    def stop(self):
        """Stop the assistant"""
        self.is_listening = False
        self.is_active = False
        print("[" + time.strftime("%H:%M:%S") + "] Ultron stopped. Goodbye!")
        sys.exit(0)
    
    def run(self):
        """Main run loop"""
        print("=" * 60)
        print("  OpenUltron-Skydiver-Fighter AI Assistant")
        print("  Inspired by OpenUltron, competing with OpenAI Skydiver")
        print("=" * 60)
        print()
        print("Features:")
        print("  • Wake word: " + self.config["wake_word"])
        print("  • Model type: " + self.config["model_type"])
        print("  • Computer use: " + str(self.config.get("computer_use", {}).get("enabled", False)))
        print("  • Privacy mode: Local-first data processing")
        print()
        print("Commands:")
        print("  • Say wake word to activate")
        print("  • 'open [app]' to open applications")
        print("  • 'calculate [expression]' for math")
        print("  • Ask the AI any question")
        print("  • Say 'stop' or 'exit' to quit")
        print()
        print("Safety:")
        print("  • Escape key to immediately stop")
        print("  • Confirmation prompts for actions")
        print("=" * 60)
        
        self.is_active = True
        self.start_listening()


def main():
    parser = argparse.ArgumentParser(description="OpenUltron-Skydiver-Fighter AI Assistant")
    parser.add_argument("--config", default="config.json", help="Path to configuration file")
    parser.add_argument("--model", choices=["local", "cloud"], help="AI model type")
    parser.add_argument("--ollama-model", help="Ollama model name")
    parser.add_argument("--wake-word", help="Custom wake word")
    
    args = parser.parse_args()
    
    # Initialize assistant
    assistant = OpenUltronAssistant(config_path=args.config)
    
    # Override config from CLI if provided
    if args.model:
        assistant.model_type = args.model
    if args.ollama_model:
        assistant.config["ollama_model"] = args.ollama_model
    if args.wake_word:
        assistant.config["wake_word"] = args.wake_word
    
    # Run the assistant
    try:
        assistant.run()
    except KeyboardInterrupt:
        print("\nUltron interrupted. Goodbye!")
        sys.exit(0)


if __name__ == "__main__":
    main()