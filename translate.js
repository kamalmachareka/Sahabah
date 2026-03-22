const sdk = require("microsoft-cognitiveservices-speech-sdk");

const key = "YOUR_KEY";
const region = "YOUR_REGION";

const config = sdk.SpeechTranslationConfig.fromSubscription(key, region);

config.speechRecognitionLanguage = "ar-SA";
config.addTargetLanguage("en");

// English voice output
config.voiceName = "en-US-JennyNeural";

// INPUT = your microphone
const mic = sdk.AudioConfig.fromDefaultMicrophoneInput();

// OUTPUT = virtual cable (IMPORTANT)
const speaker = sdk.AudioConfig.fromSpeakerOutput();

const recognizer = new sdk.TranslationRecognizer(config, mic);
const synthesizer = new sdk.SpeechSynthesizer(config, speaker);

recognizer.recognized = (s, e) => {
    if (e.result.reason === sdk.ResultReason.TranslatedSpeech) {
        const text = e.result.translations.get("en");

        console.log("EN:", text);

        synthesizer.speakTextAsync(text);
    }
};

recognizer.startContinuousRecognitionAsync();