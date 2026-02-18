
import { GoogleGenAI, Modality, Type } from "@google/genai";
import { Script, Trend } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateScript = async (
  topic: string,
  platform: string,
  tone: string,
  length: string,
  mediaData?: { data: string; mimeType: string }
): Promise<string> => {
  try {
    const prompt = `Write a viral short-form video script for ${platform}.
    Topic: ${topic}
    Tone: ${tone}
    Length: ${length} seconds.
    ${mediaData ? "I have attached a reference image. Please analyze its content/product and incorporate it into the script." : ""}
    Format:
    - Include visual cues in brackets [Like this]
    - Split into short, punchy lines for a teleprompter.
    - Start with a strong hook.`;

    const contents: any[] = [{ text: prompt }];
    if (mediaData) {
      contents.push({
        inlineData: {
          data: mediaData.data.split(',')[1],
          mimeType: mediaData.mimeType
        }
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: contents },
    });

    return response.text || "Failed to generate script.";
  } catch (error) {
    console.error("Gemini Script Generation Error:", error);
    return "Error generating script. Please check your connection.";
  }
};

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `Create a high-quality, professional, viral image for social media. Subject: ${prompt}` }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data returned");
  } catch (error) {
    console.error("Image Generation Error:", error);
    throw error;
  }
};

// Helper function to decode base64
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// Helper function to decode PCM data
async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const generateVoiceover = async (text: string, tone: string): Promise<AudioBuffer | null> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: text }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { 
                            voiceName: tone === 'Energetic' ? 'Fenrir' : (tone === 'Professional' ? 'Kore' : 'Puck') 
                        },
                    },
                },
            },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (!base64Audio) return null;
        const pcmData = decode(base64Audio);
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
        const audioBuffer = await decodeAudioData(pcmData, audioContext, 24000, 1);
        return audioBuffer;
    } catch (error) {
        console.error("TTS Error:", error);
        return null;
    }
};

export const generateAIVideo = async (prompt: string, aspectRatio: string = '9:16', resolution: string = '720p', referenceImage?: string): Promise<string> => {
    try {
        const videoAi = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const config: any = {
            model: 'veo-3.1-fast-generate-preview',
            prompt: prompt,
            config: {
                numberOfVideos: 1,
                resolution: resolution as any,
                aspectRatio: aspectRatio as any
            }
        };
        if (referenceImage) {
            config.image = {
                imageBytes: referenceImage.split(',')[1],
                mimeType: referenceImage.split(';')[0].split(':')[1]
            };
        }
        let operation = await videoAi.models.generateVideos(config);
        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, 10000));
            operation = await videoAi.operations.getVideosOperation({operation: operation});
        }
        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (downloadLink) {
            const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
            const blob = await response.blob();
            return URL.createObjectURL(blob);
        }
        throw new Error("No video generated");
    } catch (error) {
        console.error("Veo Video Generation Error:", error);
        throw error;
    }
};

export const analyzeTrends = async (): Promise<Trend[]> => {
    try {
         const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: "List 6 viral content trends (mix of specific audio tracks and general topics) for East African creators (Tanzania/Kenya). Include estimated view potential and growth percentage.",
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            id: { type: Type.STRING },
                            title: { type: Type.STRING },
                            category: { type: Type.STRING },
                            views: { type: Type.STRING },
                            growth: { type: Type.STRING },
                            type: { type: Type.STRING, enum: ["Audio", "Topic"] }
                        }
                    }
                }
            }
        });
        if (response.text) return JSON.parse(response.text) as Trend[];
        return [];
    } catch (e) {
        return [
            { id: '1', title: 'Amapiano Dance Challenge', category: 'Music', views: '1.2M', growth: '+15%', type: 'Audio' },
            { id: '2', title: 'POV: Living in Dar es Salaam', category: 'Lifestyle', views: '850K', growth: '+22%', type: 'Topic' },
            { id: '3', title: 'Tech Review: Tecno Phantom', category: 'Tech', views: '500K', growth: '+12%', type: 'Topic' },
        ];
    }
}
